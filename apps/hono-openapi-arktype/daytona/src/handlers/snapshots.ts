import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UrlSchema,
  CreateSnapshotSchema,
  SnapshotDtoSchema,
  PaginatedSnapshotsSchema,
} from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    describeRoute({
      operationId: 'getAllSnapshots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedSnapshotsSchema) } },
          description: 'Paginated list of all snapshots',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all snapshots',
      tags: ['snapshots'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'name?': 'string',
        'sort?': "'name' | 'state' | 'lastUsedAt' | 'createdAt'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    describeRoute({
      operationId: 'createSnapshot',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SnapshotDtoSchema) } },
          description: 'The snapshot has been successfully created.',
        },
        '400': { description: 'Bad request - Snapshots with tag ":latest" are not allowed' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new snapshot',
      tags: ['snapshots'],
    }),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    validator('json', CreateSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id',
    describeRoute({
      operationId: 'getSnapshot',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SnapshotDtoSchema) } },
          description: 'The snapshot',
        },
        '404': { description: 'Snapshot not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot by ID or name',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:id',
    describeRoute({
      operationId: 'removeSnapshot',
      responses: { '200': { description: 'Snapshot has been deleted' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete snapshot',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs',
    describeRoute({
      deprecated: true,
      description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
      operationId: 'getSnapshotBuildLogs',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot build logs',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs-url',
    describeRoute({
      operationId: 'getSnapshotBuildLogsUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlSchema) } },
          description: 'The snapshot build logs URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot build logs URL',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/activate',
    describeRoute({
      operationId: 'activateSnapshot',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SnapshotDtoSchema) } },
          description: 'The snapshot has been successfully activated.',
        },
        '400': {
          description:
            'Bad request - Snapshot is already active, not in inactive state, or has associated snapshot runners',
        },
        '404': { description: 'Snapshot not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Activate a snapshot',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/deactivate',
    describeRoute({
      operationId: 'deactivateSnapshot',
      responses: { '204': { description: 'The snapshot has been successfully deactivated.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Deactivate a snapshot',
      tags: ['snapshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
