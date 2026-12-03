import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/public/v1/applications', tbValidator('json', ApplicationCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/applications/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/applications/:applicationId',
    tbValidator('param', Type.Object({ applicationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/applications/token',
    tbValidator('json', ApplicationTokenRequestWithGrantSchema),
    tbValidator('form', ApplicationTokenRequestWithGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs',
    tbValidator(
      'query',
      Type.Object({
        connectionId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        jobType: Type.Optional(JobTypeEnumSchema),
        workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        status: Type.Optional(JobStatusEnumSchema),
        createdAtStart: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtEnd: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtStart: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtEnd: Type.Optional(Type.String({ format: 'date-time' })),
        orderBy: Type.Optional(Type.String({ pattern: '\\w+|(ASC|DESC)' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/jobs', tbValidator('json', JobCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions',
    tbValidator('query', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/regions', tbValidator('json', RegionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/regions/:regionId',
    tbValidator('param', Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/regions/:regionId',
    tbValidator('param', Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    tbValidator('param', Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', RegionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    tbValidator(
      'query',
      Type.Object({ regionIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/dataplanes', tbValidator('json', DataplaneCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    tbValidator('param', Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    tbValidator('param', Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    tbValidator('param', Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DataplanePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    tbValidator(
      'query',
      Type.Object({
        type: ConnectorTypeSchema,
        workspaceId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    tbValidator('param', Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({ format: 'uuid' }),
        definitionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    tbValidator(
      'query',
      Type.Object({
        workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/sources', tbValidator('json', SourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/sources/:sourceId',
    tbValidator('param', Type.Object({ sourceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeSecretCoordinates: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/sources/:sourceId',
    tbValidator('param', Type.Object({ sourceId: Type.String() })),
    tbValidator('json', SourcePutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/sources/:sourceId',
    tbValidator('param', Type.Object({ sourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/sources/:sourceId',
    tbValidator('param', Type.Object({ sourceId: Type.String() })),
    tbValidator('json', SourcePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    tbValidator(
      'query',
      Type.Object({
        workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/destinations', tbValidator('json', DestinationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/destinations/:destinationId',
    tbValidator('param', Type.Object({ destinationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeSecretCoordinates: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/destinations/:destinationId',
    tbValidator('param', Type.Object({ destinationId: Type.String() })),
    tbValidator('json', DestinationPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    tbValidator('param', Type.Object({ destinationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    tbValidator('param', Type.Object({ destinationId: Type.String() })),
    tbValidator('json', DestinationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/oauth/callback',
    tbValidator(
      'query',
      Type.Object({ queryParams: Type.Optional(Type.Record(Type.String(), Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources/initiateOAuth',
    tbValidator('json', InitiateOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections',
    tbValidator(
      'query',
      Type.Object({
        workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/connections', tbValidator('json', ConnectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/connections/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/connections/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/connections/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('json', ConnectionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    tbValidator(
      'query',
      Type.Object({
        sourceId: Type.String(),
        destinationId: Type.Optional(Type.String()),
        ignoreCache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    tbValidator(
      'query',
      Type.Object({
        workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/workspaces', tbValidator('json', WorkspaceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ workspaceId: Type.String() })),
    tbValidator('json', WorkspaceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    tbValidator('param', Type.Object({ workspaceId: Type.String() })),
    tbValidator('json', WorkspaceOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String(),
        actorType: ActorTypeEnumSchema,
        name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    tbValidator('param', Type.Object({ permissionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    tbValidator('param', Type.Object({ permissionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    tbValidator('param', Type.Object({ permissionId: Type.String() })),
    tbValidator('json', PermissionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        organizationId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/permissions', tbValidator('json', PermissionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/public/v1/organizations', (c) => { throw new Error('Not implemented') })
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', OrganizationOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        actorType: ActorTypeEnumSchema,
        name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/users',
    tbValidator(
      'query',
      Type.Object({
        organizationId: Type.String(),
        ids: Type.Optional(Type.Array(Type.String())),
        emails: Type.Optional(Type.Array(Type.String({ format: 'email' }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups',
    tbValidator(
      'query',
      Type.Object({
        organizationId: Type.Optional(Type.String({ format: 'uuid' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/groups', tbValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GroupMemberAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    tbValidator('param', Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GroupPermissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({ format: 'uuid' }),
        permissionId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags',
    tbValidator(
      'query',
      Type.Object({ workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/tags', tbValidator('json', TagCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/tags/:tagId',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/tags/:tagId',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/tags/:tagId',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
    tbValidator('json', TagPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/widget_token',
    tbValidator('json', EmbeddedWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/scoped_token',
    tbValidator('json', EmbeddedScopedTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/public/v1/embedded/organizations', (c) => { throw new Error('Not implemented') })
