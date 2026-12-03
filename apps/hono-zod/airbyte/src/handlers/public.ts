import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagIdSchema,
  ApplicationCreateSchema,
  ApplicationTokenRequestWithGrantSchema,
  ConnectionCreateRequestSchema,
  ConnectionPatchRequestSchema,
  JobCreateRequestSchema,
  JobStatusEnumSchema,
  JobTypeEnumSchema,
  SourceCreateRequestSchema,
  SourcePutRequestSchema,
  SourcePatchRequestSchema,
  TagCreateRequestSchema,
  TagPatchRequestSchema,
  InitiateOauthRequestSchema,
  WorkspaceOAuthCredentialsRequestSchema,
  OrganizationOAuthCredentialsRequestSchema,
  ConnectorTypeSchema,
  DestinationCreateRequestSchema,
  DestinationPatchRequestSchema,
  DestinationPutRequestSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceUpdateRequestSchema,
  PermissionCreateRequestSchema,
  PermissionUpdateRequestSchema,
  GroupCreateRequestSchema,
  GroupUpdateRequestSchema,
  GroupMemberAddRequestSchema,
  GroupPermissionCreateRequestSchema,
  CreateDeclarativeSourceDefinitionRequestSchema,
  UpdateDeclarativeSourceDefinitionRequestSchema,
  CreateDefinitionRequestSchema,
  UpdateDefinitionRequestSchema,
  ActorTypeEnumSchema,
  RegionCreateRequestSchema,
  RegionPatchRequestSchema,
  DataplaneCreateRequestSchema,
  DataplanePatchRequestSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedScopedTokenRequestSchema,
} from '../components'

export const publicHandler = new Hono()
  .get('/public', (c) => { throw new Error('Not implemented') })
  .get('/public/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/public/v1/applications', (c) => { throw new Error('Not implemented') })
  .post('/public/v1/applications', sValidator('json', ApplicationCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/applications/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/applications/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/applications/token',
    sValidator('json', ApplicationTokenRequestWithGrantSchema),
    sValidator('form', ApplicationTokenRequestWithGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs',
    sValidator(
      'query',
      z.object({
        connectionId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        jobType: JobTypeEnumSchema.exactOptional(),
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        status: JobStatusEnumSchema.exactOptional(),
        createdAtStart: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtStart: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
        orderBy: z
          .string()
          .regex(/\w+|(ASC|DESC)/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/jobs', sValidator('json', JobCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/jobs/:jobId',
    sValidator('param', z.object({ jobId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    sValidator('param', z.object({ jobId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/public/v1/regions', sValidator('query', z.object({ organizationId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/public/v1/regions', sValidator('json', RegionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/regions/:regionId',
    sValidator('param', z.object({ regionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/regions/:regionId',
    sValidator('param', z.object({ regionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    sValidator('param', z.object({ regionId: z.uuid() })),
    sValidator('json', RegionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    sValidator(
      'query',
      z.object({
        regionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/dataplanes', sValidator('json', DataplaneCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', z.object({ dataplaneId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', z.object({ dataplaneId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', z.object({ dataplaneId: z.uuid() })),
    sValidator('json', DataplanePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    sValidator(
      'query',
      z.object({ type: ConnectorTypeSchema, workspaceId: z.uuid().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    sValidator('json', CreateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    sValidator('json', UpdateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    sValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    sValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    sValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    sValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', z.object({ workspaceId: z.uuid(), definitionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    sValidator(
      'query',
      z.object({
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/sources', sValidator('json', SourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/sources/:sourceId',
    sValidator('param', z.object({ sourceId: z.uuid() })),
    sValidator('query', z.object({ includeSecretCoordinates: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/sources/:sourceId',
    sValidator('param', z.object({ sourceId: z.uuid() })),
    sValidator('json', SourcePutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/sources/:sourceId',
    sValidator('param', z.object({ sourceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/sources/:sourceId',
    sValidator('param', z.object({ sourceId: z.uuid() })),
    sValidator('json', SourcePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    sValidator(
      'query',
      z.object({
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/destinations', sValidator('json', DestinationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/destinations/:destinationId',
    sValidator('param', z.object({ destinationId: z.uuid() })),
    sValidator('query', z.object({ includeSecretCoordinates: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/destinations/:destinationId',
    sValidator('param', z.object({ destinationId: z.uuid() })),
    sValidator('json', DestinationPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    sValidator('param', z.object({ destinationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    sValidator('param', z.object({ destinationId: z.uuid() })),
    sValidator('json', DestinationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/oauth/callback',
    sValidator(
      'query',
      z.object({ queryParams: z.record(z.string(), z.string()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources/initiateOAuth',
    sValidator('json', InitiateOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections',
    sValidator(
      'query',
      z.object({
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/connections', sValidator('json', ConnectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.uuid() })),
    sValidator('json', ConnectionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    sValidator(
      'query',
      z.object({
        sourceId: z.uuid(),
        destinationId: z.uuid().exactOptional(),
        ignoreCache: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    sValidator(
      'query',
      z.object({
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/workspaces', sValidator('json', WorkspaceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    sValidator('json', WorkspaceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    sValidator('param', z.object({ workspaceId: z.uuid() })),
    sValidator('json', WorkspaceOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      z.object({ workspaceId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    sValidator('param', z.object({ permissionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    sValidator('param', z.object({ permissionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    sValidator('param', z.object({ permissionId: z.uuid() })),
    sValidator('json', PermissionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    sValidator(
      'query',
      z.object({ userId: z.uuid().exactOptional(), organizationId: z.uuid().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/permissions', sValidator('json', PermissionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/public/v1/organizations', (c) => { throw new Error('Not implemented') })
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', OrganizationOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/users',
    sValidator(
      'query',
      z.object({
        organizationId: z.uuid(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups',
    sValidator(
      'query',
      z.object({
        organizationId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/groups', sValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/groups/:groupId',
    sValidator('param', z.object({ groupId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId',
    sValidator('param', z.object({ groupId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/groups/:groupId',
    sValidator('param', z.object({ groupId: z.uuid() })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/members',
    sValidator('param', z.object({ groupId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/members',
    sValidator('param', z.object({ groupId: z.uuid() })),
    sValidator('json', GroupMemberAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    sValidator('param', z.object({ groupId: z.uuid(), userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    sValidator('param', z.object({ groupId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    sValidator('param', z.object({ groupId: z.uuid() })),
    sValidator('json', GroupPermissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    sValidator('param', z.object({ groupId: z.uuid(), permissionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags',
    sValidator(
      'query',
      z.object({
        workspaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/tags', sValidator('json', TagCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/public/v1/tags/:tagId', sValidator('param', z.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/public/v1/tags/:tagId',
    sValidator('param', z.object({ tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/tags/:tagId',
    sValidator('param', z.object({ tagId: TagIdSchema })),
    sValidator('json', TagPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/widget_token',
    sValidator('json', EmbeddedWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/scoped_token',
    sValidator('json', EmbeddedScopedTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/public/v1/embedded/organizations', (c) => { throw new Error('Not implemented') })
