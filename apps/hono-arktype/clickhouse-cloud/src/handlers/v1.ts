import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ScalingSchedulePostRequestSchema,
  RoleCreateRequestSchema,
  RoleUpdateRequestSchema,
  CreateReversePrivateEndpointSchema,
  UpdateReversePrivateEndpointSchema,
  ClickPipeSettingsPutRequestSchema,
  BackupBucketPostRequestSchema,
  BackupBucketPatchRequestSchema,
  ReplicaAwareRoutingPatchRequestSchema,
  ClickStackCreateAlertRequestSchema,
  ClickStackUpdateAlertRequestSchema,
  ClickStackCreateDashboardRequestSchema,
  ClickStackUpdateDashboardRequestSchema,
  ClickStackCreateRoleRequestSchema,
  ClickStackUpdateRoleRequestSchema,
  ClickStackSavedSearchInputSchema,
  ClickStackSourceSchema,
  ClickStackWebhookInputSchema,
  ClickStackSilenceAlertRequestSchema,
  ByocCustomerAuthorizedAccessPatchRequestSchema,
  PostgresServicePostRequestSchema,
  PostgresServicePatchRequestSchema,
  PostgresServiceRestoreRequestSchema,
  PostgresServiceSetPasswordSchema,
  PostgresServiceSetStateSchema,
  PostgresServiceReadReplicaRequestSchema,
  PostgresInstanceConfigSchema,
  PostgresPrivateEndpointPostRequestSchema,
  PostgresPrivateEndpointPatchRequestSchema,
  UpgradeWindowPutRequestSchema,
  JwtProviderPostRequestSchema,
  JwtProviderPutRequestSchema,
  OrganizationPatchRequestSchema,
  PublicPreviewPatchRequestSchema,
  InstanceServiceQueryApiEndpointsPostRequestSchema,
  ServicePostRequestSchema,
  ServicePatchRequestSchema,
  ServiceStatePatchRequestSchema,
  ServiceScalingPatchRequestSchema,
  ServiceReplicaScalingPatchRequestSchema,
  ServicePasswordPatchRequestSchema,
  ServicPrivateEndpointePostRequestSchema,
  ServiceClickhouseSettingsPatchRequestSchema,
  BackupConfigurationPatchRequestSchema,
  SnapshotConfigurationPatchRequestSchema,
  ApiKeyPostRequestSchema,
  ApiKeyPatchRequestSchema,
  MemberPatchRequestSchema,
  InvitationPostRequestSchema,
  MemberNotificationSettingsPatchRequestSchema,
  ClickPipePostRequestSchema,
  ClickPipeSchemaDiscoveryRequestSchema,
  ClickPipePatchRequestSchema,
  ClickPipeScalingPatchRequestSchema,
  ClickPipeStatePatchRequestSchema,
  ClickPipesCdcScalingPatchRequestSchema,
  ByocInfrastructurePostRequestSchema,
  ByocInfrastructureValidatePostRequestSchema,
  ByocInfrastructureEnrollmentTokenPostRequestSchema,
  ByocInfrastructurePatchRequestSchema,
  PublicQueryApiEndpointRequestSchema,
  PublicSavedQueryRequestSchema,
  UdfCreateRequestSchema,
  UdfVersionCreateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/organizations',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', OrganizationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('query', type({ 'filtered_metrics?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus/discovery',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('query', type({ 'filtered_metrics?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/roles',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', type({ organizationId: 'string.uuid', roleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', type({ organizationId: 'string.uuid', roleId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', type({ organizationId: 'string.uuid', roleId: 'string.uuid' })),
    sValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas/:quotaCode',
    sValidator('param', type({ organizationId: 'string.uuid', quotaCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/serviceProfiles',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('query', type({ 'region_id?': 'string', 'byoc_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/previews',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/previews/:previewId',
    sValidator('param', type({ organizationId: 'string.uuid', previewId: 'string' })),
    sValidator('json', PublicPreviewPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', ServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', InstanceServiceQueryApiEndpointsPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/state',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServiceStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServiceScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServiceReplicaScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServicePasswordPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServicPrivateEndpointePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('query', type({ 'filtered_metrics?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ScalingSchedulePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', UpgradeWindowPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', JwtProviderPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', jwtProviderName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', jwtProviderName: 'string' }),
    ),
    sValidator('json', JwtProviderPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', jwtProviderName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ServiceClickhouseSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', settingName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', settingName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', backupId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', snapshotId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', BackupConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', SnapshotConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ReplicaAwareRoutingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', BackupBucketPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', BackupBucketPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/keys',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', ApiKeyPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', type({ organizationId: 'string.uuid', keyId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', type({ organizationId: 'string.uuid', keyId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', type({ organizationId: 'string.uuid', keyId: 'string.uuid' })),
    sValidator('json', ApiKeyPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string.uuid' })),
    sValidator('json', MemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/invitations',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', InvitationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', type({ organizationId: 'string.uuid', invitationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', type({ organizationId: 'string.uuid', invitationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities/:activityId',
    sValidator('param', type({ organizationId: 'string.uuid', activityId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notifications',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'cursor?': 'string',
        'severity?': 'string',
        'type?': 'string',
        'resource_id?': 'string',
        'resource_type?': 'string',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notificationTypes',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'cursor?': 'string',
        'type?': 'string',
        'resource_id?': 'string',
        'resource_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    sValidator('param', type({ organizationId: 'string.uuid', userId: 'string.uuid' })),
    sValidator('json', MemberNotificationSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/usageCost',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/inferenceUsageCost',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activeBalances',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/creditBalances',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickPipePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    sValidator('json', ClickPipePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    sValidator('json', ClickPipeSettingsPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickPipeSchemaDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    sValidator('json', ClickPipeScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    ),
    sValidator('json', ClickPipeStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickPipesCdcScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      }),
    ),
    sValidator('json', ClickStackUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackDashboardId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'tag?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 50')),
        ),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'source?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'saved_search' | 'tile' | 'inline'").array(),
        ),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ALERT' | 'OK' | 'INSUFFICIENT_DATA' | 'DISABLED' | 'PENDING'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackCreateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      }),
    ),
    sValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    ),
    sValidator('json', ClickStackUpdateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    ),
    sValidator('json', ClickStackSilenceAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackWebhookId: 'string',
      }),
    ),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackWebhookId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackCreateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickStackRoleId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickStackRoleId: 'string' }),
    ),
    sValidator('json', ClickStackUpdateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickStackRoleId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      }),
    ),
    sValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSavedSearchId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', PostgresServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/prometheus',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresServiceRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresServiceSetPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/state',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresServiceSetStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresServiceReadReplicaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucket_size_seconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresPrivateEndpointPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator('json', PostgresPrivateEndpointPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'db_operation?': 'string',
        'app?': 'string',
        'sort_by?':
          "'total_duration' | 'avg_duration' | 'call_count' | 'total_blks_read' | 'total_cpu_time' | 'error_count' | 'max_duration' | 'p50_duration' | 'p95_duration' | 'p99_duration' | 'total_rows' | 'total_shared_blks_hit' | 'total_wal_bytes'",
        'sort_order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', postgresId: 'string.uuid', queryId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        db_name: 'string',
        db_user: 'string',
        db_operation: 'string',
        'app?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'app?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/logs',
    sValidator('param', type({ organizationId: 'string.uuid', postgresId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'body_contains?': 'string',
        'severity?':
          "'DEBUG' | 'LOG' | 'INFO' | 'NOTICE' | 'WARNING' | 'ERROR' | 'FATAL' | 'PANIC'",
        'sort_order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/privateEndpointConfig',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('query', type({ cloud_provider: 'string', region_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', ByocInfrastructurePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/validate',
    sValidator('param', type({ organizationId: 'string.uuid' })),
    sValidator('json', ByocInfrastructureValidatePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    sValidator('json', ByocInfrastructureEnrollmentTokenPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    sValidator('json', ByocInfrastructurePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    sValidator(
      'param',
      type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }),
    ),
    sValidator('json', ByocCustomerAuthorizedAccessPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    sValidator('param', type({ organizationId: 'string.uuid', serviceId: 'string.uuid' })),
    sValidator('json', CreateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        reversePrivateEndpointId: 'string.uuid',
      }),
    ),
    sValidator('json', UpdateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    sValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      }),
    ),
    sValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    sValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      }),
    ),
    sValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfUploads/url',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
      }),
    ),
    sValidator('json', UdfCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    sValidator(
      'json',
      type({
        'version?': type('number.integer > 0').describe(
          'Version to attach. When omitted, the latest ready version is attached.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100')
          .describe(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    ),
    sValidator('json', UdfVersionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    sValidator(
      'param',
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Version number of the UDF.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
