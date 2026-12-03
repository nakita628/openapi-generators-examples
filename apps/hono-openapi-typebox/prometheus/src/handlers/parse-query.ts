import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  ParseQueryOutputBodySchema,
  ParseQueryPostInputBodySchema,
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

export const parseQueryHandler = new Hono()
  .get(
    '/parse_query',
    describeRoute({
      tags: ['query'],
      summary: 'Parse a PromQL query',
      operationId: 'parse-query',
      responses: {
        '200': {
          description: 'Query parsed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParseQueryOutputBodySchema)),
              examples: {
                parsedQuery: {
                  summary: 'Parsed PromQL expression tree',
                  value: { data: { resultType: 'vector' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error parsing query.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parse_query',
    describeRoute({
      tags: ['query'],
      summary: 'Parse a PromQL query',
      operationId: 'parse-query-post',
      responses: {
        '200': {
          description: 'Query parsed successfully via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParseQueryOutputBodySchema)),
              examples: {
                parsedQuery: {
                  summary: 'Parsed PromQL expression tree',
                  value: { data: { resultType: 'vector' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error parsing query via POST.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator('form', toStandardSchemaV1(ParseQueryPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
