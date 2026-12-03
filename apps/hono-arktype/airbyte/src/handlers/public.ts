import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ applicationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/applications/:applicationId',
    sValidator('param', type({ applicationId: 'string' })),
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
      type({
        'connectionId?': 'string.uuid',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'jobType?': JobTypeEnumSchema,
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'status?': JobStatusEnumSchema,
        'createdAtStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'orderBy?': type('string').and(/\w+|(ASC|DESC)/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/jobs', sValidator('json', JobCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/jobs/:jobId',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    sValidator(
      'param',
      type({
        jobId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions',
    sValidator('query', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/regions', sValidator('json', RegionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/regions/:regionId',
    sValidator('param', type({ regionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/regions/:regionId',
    sValidator('param', type({ regionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    sValidator('param', type({ regionId: 'string.uuid' })),
    sValidator('json', RegionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    sValidator(
      'query',
      type({
        'regionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/dataplanes', sValidator('json', DataplaneCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', type({ dataplaneId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', type({ dataplaneId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator('param', type({ dataplaneId: 'string.uuid' })),
    sValidator('json', DataplanePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    sValidator('query', type({ type: ConnectorTypeSchema, 'workspaceId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    sValidator('json', CreateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    sValidator('json', UpdateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    sValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    sValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    sValidator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    sValidator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator('param', type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    sValidator(
      'query',
      type({
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/sources', sValidator('json', SourceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/sources/:sourceId',
    sValidator('param', type({ sourceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'includeSecretCoordinates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/sources/:sourceId',
    sValidator('param', type({ sourceId: 'string.uuid' })),
    sValidator('json', SourcePutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/sources/:sourceId',
    sValidator('param', type({ sourceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/sources/:sourceId',
    sValidator('param', type({ sourceId: 'string.uuid' })),
    sValidator('json', SourcePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    sValidator(
      'query',
      type({
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/destinations', sValidator('json', DestinationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/destinations/:destinationId',
    sValidator('param', type({ destinationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'includeSecretCoordinates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/destinations/:destinationId',
    sValidator('param', type({ destinationId: 'string.uuid' })),
    sValidator('json', DestinationPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    sValidator('param', type({ destinationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    sValidator('param', type({ destinationId: 'string.uuid' })),
    sValidator('json', DestinationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/oauth/callback',
    sValidator('query', type({ 'queryParams?': type({ '[string]': 'string' }) })),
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
      type({
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'tagIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/connections', sValidator('json', ConnectionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string.uuid' })),
    sValidator('json', ConnectionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    sValidator(
      'query',
      type({
        sourceId: 'string.uuid',
        'destinationId?': 'string.uuid',
        'ignoreCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    sValidator(
      'query',
      type({
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/workspaces', sValidator('json', WorkspaceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    sValidator('json', WorkspaceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    sValidator('param', type({ workspaceId: 'string.uuid' })),
    sValidator('json', WorkspaceOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      type({ workspaceId: 'string.uuid', actorType: ActorTypeEnumSchema, name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    sValidator('param', type({ permissionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    sValidator('param', type({ permissionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    sValidator('param', type({ permissionId: 'string.uuid' })),
    sValidator('json', PermissionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    sValidator('query', type({ 'userId?': 'string.uuid', 'organizationId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/permissions', sValidator('json', PermissionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/public/v1/organizations', (c) => { throw new Error('Not implemented') })
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', OrganizationOAuthCredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', actorType: ActorTypeEnumSchema, name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/users',
    sValidator(
      'query',
      type({
        organizationId: 'string.uuid',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'emails?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.email[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups',
    sValidator(
      'query',
      type({
        'organizationId?': 'string.uuid',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/groups', sValidator('json', GroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/public/v1/groups/:groupId',
    sValidator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId',
    sValidator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/groups/:groupId',
    sValidator('param', type({ groupId: 'string.uuid' })),
    sValidator('json', GroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string.uuid' })),
    sValidator('json', GroupMemberAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    sValidator('param', type({ groupId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    sValidator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    sValidator('param', type({ groupId: 'string.uuid' })),
    sValidator('json', GroupPermissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    sValidator('param', type({ groupId: 'string.uuid', permissionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags',
    sValidator(
      'query',
      type({
        'workspaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/public/v1/tags', sValidator('json', TagCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/public/v1/tags/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/public/v1/tags/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/public/v1/tags/:tagId',
    sValidator('param', type({ tagId: TagIdSchema })),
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
