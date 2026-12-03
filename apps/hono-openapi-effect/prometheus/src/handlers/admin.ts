import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  DeleteSeriesOutputBodySchema,
  CleanTombstonesOutputBodySchema,
  SnapshotOutputBodySchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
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
              schema: resolver(Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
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
              schema: resolver(Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SnapshotOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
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
              schema: resolver(Schema.toStandardSchemaV1(SnapshotOutputBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
