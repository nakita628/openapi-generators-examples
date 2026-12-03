import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        sort: z
          .enum(['name', 'state', 'lastUsedAt', 'createdAt'])
          .default('lastUsedAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ follow: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
