import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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

export const queryHandler = new Hono()
  .post(
    '/query',
    describeRoute({
      operationId: 'PostQuery',
      responses: {
        '200': {
          content: {
            'application/vnd.influx.arrow': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error processing query',
        },
      },
      summary: 'Query InfluxDB',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'accept-encoding': Schema.Literals(['gzip', 'identity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
            .annotate({
              description:
                'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
            }),
          'content-type': Schema.optionalKey(
            Schema.Literals(['application/json', 'application/vnd.flux']),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([QuerySchema, InfluxQLQuerySchema]))),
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
              schema: resolver(Schema.toStandardSchemaV1(AnalyzeQueryResponseSchema)),
            },
          },
          description: 'Query analyze results. Errors will be empty if the query is valid.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-type': Schema.optionalKey(Schema.Literal('application/json')),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuerySchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ASTResponseSchema)) },
          },
          description: 'Abstract syntax tree of the flux query.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Generate an Abstract Syntax Tree (AST) from a query',
      tags: ['Query'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-type': Schema.optionalKey(Schema.Literal('application/json')),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LanguageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    describeRoute({
      operationId: 'GetQuerySuggestions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FluxSuggestionsSchema)),
            },
          },
          description: 'Suggestions for next functions in call chain',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Retrieve query suggestions',
      tags: ['Query'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FluxSuggestionSchema)),
            },
          },
          description: 'Suggestions for next functions in call chain',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Any response other than 200 is an internal server error',
        },
      },
      summary: 'Retrieve query suggestions for a branching suggestion',
      tags: ['Query'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
