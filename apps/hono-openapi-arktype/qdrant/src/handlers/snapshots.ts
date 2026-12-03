import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, SnapshotDescriptionSchema, UsageSchema } from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'List of storage snapshots',
      description: 'Get list of snapshots of the whole storage',
      operationId: 'list_full_snapshots',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'usage?': type(UsageSchema).or('unknown | null'),
                  'time?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Time spent to process this request'),
                  'status?': 'string',
                  'result?': type(SnapshotDescriptionSchema).array(),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Create storage snapshot',
      description: 'Create new snapshot of the whole storage',
      operationId: 'create_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'time?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Time spent to process this request'),
                  'status?': 'string',
                  'result?': SnapshotDescriptionSchema,
                }),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'time?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Time spent to process this request'),
                  'status?': 'string',
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download storage snapshot',
      description: 'Download specified snapshot of the whole storage as a file',
      operationId: 'get_full_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      operationId: 'delete_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'time?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Time spent to process this request'),
                  'status?': 'string',
                  'result?': 'boolean',
                }),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'time?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Time spent to process this request'),
                  'status?': 'string',
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ snapshot_name: 'string' })),
    validator(
      'query',
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
