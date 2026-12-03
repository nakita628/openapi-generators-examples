import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        sort: v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          follow: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
