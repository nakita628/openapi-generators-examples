import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(DeleteSeriesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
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
              schema: resolver(DeleteSeriesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      z.object({
        'match[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
      }),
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
              schema: resolver(CleanTombstonesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
              schema: resolver(CleanTombstonesOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
              schema: resolver(SnapshotOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
    validator('query', z.object({ skip_head: z.string().exactOptional() })),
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
              schema: resolver(SnapshotOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
    validator('query', z.object({ skip_head: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
