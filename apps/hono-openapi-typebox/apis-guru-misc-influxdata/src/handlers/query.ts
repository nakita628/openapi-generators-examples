import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  ErrorSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  InfluxQLQuerySchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queryHandler = new Hono()
  .post(
    '/query',
    describeRoute({
      operationId: 'PostQuery',
      responses: {
        '200': {
          content: {
            'application/vnd.influx.arrow': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      'result,table,_start,_stop,_time,region,host,_value mean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:00Z,east,A,15.43 mean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:20Z,east,B,59.25 mean,0,2018-05-08T20:50:00Z,2018-05-08T20:51:00Z,2018-05-08T20:50:40Z,east,C,52.62\n',
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Query results',
          headers: {
            'Content-Encoding': {
              description:
                'The Content-Encoding entity header is used to compress the media-type.  When present, its value indicates which encodings were applied to the entity-body',
              schema: {
                default: 'identity',
                description:
                  'Specifies that the response in the body is encoded with gzip or not encoded with identity.',
                enum: ['gzip', 'identity'],
                type: 'string',
              },
            },
            'Trace-Id': {
              description:
                "The Trace-Id header reports the request's trace ID, if one was generated.",
              schema: { description: "Specifies the request's trace ID.", type: 'string' },
            },
          },
        },
        '429': {
          description:
            'Token is temporarily over quota. The Retry-After header describes when to try the read again.',
          headers: {
            'Retry-After': {
              description:
                'A non-negative decimal integer indicating the seconds to delay after the response is received.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error processing query',
        },
      },
      summary: 'Query InfluxDB',
      tags: ['Query'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'accept-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
              default: 'identity',
            }),
          ),
          'content-type': Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('application/vnd.flux')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Union([QuerySchema, InfluxQLQuerySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    describeRoute({
      operationId: 'PostQueryAnalyze',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyzeQueryResponseSchema)),
            },
          },
          description: 'Query analyze results. Errors will be empty if the query is valid.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
          headers: {
            'X-Influx-Error': {
              description: 'Error string describing the problem',
              schema: { type: 'string' },
            },
            'X-Influx-Reference': {
              description: 'Reference code unique to the error type',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Analyze an InfluxQL or Flux query',
      tags: ['Query'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.Literal('application/json')),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/ast',
    describeRoute({
      description: 'Analyzes flux query and generates a query specification.',
      operationId: 'PostQueryAst',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ASTResponseSchema)) },
          },
          description: 'Abstract syntax tree of the flux query.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Generate an Abstract Syntax Tree (AST) from a query',
      tags: ['Query'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.Literal('application/json')),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LanguageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    describeRoute({
      operationId: 'GetQuerySuggestions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FluxSuggestionsSchema)) },
          },
          description: 'Suggestions for next functions in call chain',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Retrieve query suggestions',
      tags: ['Query'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    describeRoute({
      operationId: 'GetQuerySuggestionsName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FluxSuggestionSchema)) },
          },
          description: 'Suggestions for next functions in call chain',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Retrieve query suggestions for a branching suggestion',
      tags: ['Query'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
