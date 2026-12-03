import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  DeleteSeriesOutputBodySchema,
  CleanTombstonesOutputBodySchema,
  SnapshotOutputBodySchema,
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

export const adminHandler = new Hono()
  .put(
    '/admin/tsdb/delete_series',
    describeRoute({
      tags: ['admin'],
      summary: 'Delete series matching selectors via PUT',
      description: 'Deletes data for a selection of series in a time range using PUT method.',
      operationId: 'deleteSeriesPut',
      responses: {
        '200': {
          description: 'Series deleted successfully via PUT.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSeriesOutputBodySchema)),
              examples: {
                deletionSuccess: {
                  summary: 'Successful series deletion',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error deleting series via PUT.',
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'match[]': Type.Array(Type.String()),
          start: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/tsdb/delete_series',
    describeRoute({
      tags: ['admin'],
      summary: 'Delete series matching selectors',
      description: 'Deletes data for a selection of series in a time range.',
      operationId: 'deleteSeriesPost',
      responses: {
        '200': {
          description: 'Series deleted successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSeriesOutputBodySchema)),
              examples: {
                deletionSuccess: {
                  summary: 'Successful series deletion',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error deleting series.',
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'match[]': Type.Array(Type.String()),
          start: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/tsdb/clean_tombstones',
    describeRoute({
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB via PUT',
      description:
        'Removes deleted data from disk and cleans up existing tombstones using PUT method.',
      operationId: 'cleanTombstonesPut',
      responses: {
        '200': {
          description: 'Tombstones cleaned successfully via PUT.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CleanTombstonesOutputBodySchema)),
              examples: {
                tombstonesCleaned: {
                  summary: 'Tombstones cleaned successfully',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error cleaning tombstones via PUT.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/tsdb/clean_tombstones',
    describeRoute({
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB',
      description: 'Removes deleted data from disk and cleans up existing tombstones.',
      operationId: 'cleanTombstonesPost',
      responses: {
        '200': {
          description: 'Tombstones cleaned successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CleanTombstonesOutputBodySchema)),
              examples: {
                tombstonesCleaned: {
                  summary: 'Tombstones cleaned successfully',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error cleaning tombstones.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/tsdb/snapshot',
    describeRoute({
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB via PUT',
      description: 'Creates a snapshot of all current data using PUT method.',
      operationId: 'snapshotPut',
      responses: {
        '200': {
          description: 'Snapshot created successfully via PUT.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SnapshotOutputBodySchema)),
              examples: {
                snapshotCreated: {
                  summary: 'Snapshot created successfully',
                  value: { data: { name: '20260102T133700Z-a1b2c3d4e5f67890' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error creating snapshot via PUT.',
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ skip_head: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/tsdb/snapshot',
    describeRoute({
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB',
      description: 'Creates a snapshot of all current data.',
      operationId: 'snapshotPost',
      responses: {
        '200': {
          description: 'Snapshot created successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SnapshotOutputBodySchema)),
              examples: {
                snapshotCreated: {
                  summary: 'Snapshot created successfully',
                  value: { data: { name: '20260102T133700Z-a1b2c3d4e5f67890' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error creating snapshot.',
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ skip_head: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
