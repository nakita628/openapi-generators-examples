import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectProtocolVersionSchema,
  ConnectErrorSchema,
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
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

export const metastoreV1CompactionServiceHandler = new Hono()
  .post(
    '/metastore.v1.CompactionService/DeleteDatasets',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      description:
        'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
      operationId: 'metastore.v1.CompactionService.DeleteDatasets',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetastoreV1DeleteDatasetsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MetastoreV1DeleteDatasetsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.CompactionService/ListCompactionJobs',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary: 'Read-only snapshot of queued and assigned jobs.',
      description: 'Read-only snapshot of queued and assigned jobs.',
      operationId: 'metastore.v1.CompactionService.ListCompactionJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetastoreV1ListCompactionJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MetastoreV1ListCompactionJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.CompactionService/PollCompactionJobs',
    describeRoute({
      tags: ['metastore.v1.CompactionService'],
      summary: 'Used to both retrieve jobs and update the jobs status at the same time.',
      description: 'Used to both retrieve jobs and update the jobs status at the same time.',
      operationId: 'metastore.v1.CompactionService.PollCompactionJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetastoreV1PollCompactionJobsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MetastoreV1PollCompactionJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
