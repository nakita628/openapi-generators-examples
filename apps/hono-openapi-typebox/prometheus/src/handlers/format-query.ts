import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  FormatQueryOutputBodySchema,
  FormatQueryPostInputBodySchema,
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

export const formatQueryHandler = new Hono()
  .get(
    '/format_query',
    describeRoute({
      tags: ['query'],
      summary: 'Format a PromQL query',
      operationId: 'format-query',
      responses: {
        '200': {
          description: 'Query formatted successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormatQueryOutputBodySchema)),
              examples: {
                formattedQuery: {
                  summary: 'Formatted PromQL query',
                  value: {
                    data: 'sum by(job, status) (rate(http_requests_total[5m]))',
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error formatting query.',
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
    '/format_query',
    describeRoute({
      tags: ['query'],
      summary: 'Format a PromQL query',
      operationId: 'format-query-post',
      responses: {
        '200': {
          description: 'Query formatting completed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormatQueryOutputBodySchema)),
              examples: {
                formattedQuery: {
                  summary: 'Formatted PromQL query',
                  value: {
                    data: 'sum by(job, status) (rate(http_requests_total[5m]))',
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error formatting query.',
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
    validator('form', toStandardSchemaV1(FormatQueryPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
