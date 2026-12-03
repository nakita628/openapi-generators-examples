import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  EqlTypesEqlSearchResponseBaseSchema,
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

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Get async EQL search results',
      description:
        'Get the current status and available results for an async EQL search or a stored synchronous EQL search.',
      operationId: 'eql-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EqlTypesEqlSearchResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
          wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_eql/search/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Delete an async EQL search',
      description:
        'Delete an async EQL search or a stored synchronous EQL search.\nThe API also deletes results for the search.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
      operationId: 'eql-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_eql/search/status/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Get the async EQL status',
      description:
        'Get the current status for an async EQL search or a stored synchronous EQL search without returning results.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'eql-get-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: TypesIdSchema,
                    is_partial: Type.Boolean({
                      description:
                        'If true, the search request is still executing. If false, the search is completed.',
                    }),
                    is_running: Type.Boolean({
                      description:
                        'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
                    }),
                    start_time_in_millis: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    expiration_time_in_millis: Type.Optional(TypesEpochTimeUnitMillisSchema),
                    completion_status: Type.Optional(
                      Type.Number({
                        description:
                          'For a completed search shows the http status code of the completed search.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                EqlGetStatusResponseExample1: {
                  description:
                    'A successful response for getting status information for an async EQL search.',
                  value:
                    '{\n  "id": "FmNJRUZ1YWZCU3dHY1BIOUhaenVSRkEaaXFlZ3h4c1RTWFNocDdnY2FSaERnUTozNDE=",\n  "is_running" : true,\n  "is_partial" : true,\n  "start_time_in_millis" : 1611690235000,\n  "expiration_time_in_millis" : 1611690295000\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
