import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', OrganizationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ filtered_metrics: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus/discovery',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ filtered_metrics: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles/:roleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        roleId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/roles/:roleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        roleId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/roles/:roleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        roleId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas/:quotaCode',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ format: 'uuid' }), quotaCode: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/serviceProfiles',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        region_id: Type.Optional(Type.String()),
        byoc_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/previews',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/previews/:previewId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ format: 'uuid' }), previewId: Type.String() }),
    ),
    tbValidator('json', PublicPreviewPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', InstanceServiceQueryApiEndpointsPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/state',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServiceStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServiceScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServiceReplicaScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServicePasswordPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServicPrivateEndpointePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('query', Type.Object({ filtered_metrics: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ScalingSchedulePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpgradeWindowPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', JwtProviderPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        jwtProviderName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        jwtProviderName: Type.String(),
      }),
    ),
    tbValidator('json', JwtProviderPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        jwtProviderName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ServiceClickhouseSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        settingName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        settingName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        backupId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        snapshotId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', BackupConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', SnapshotConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ReplicaAwareRoutingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', BackupBucketPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', BackupBucketPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/keys',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ApiKeyPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        keyId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        keyId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/keys/:keyId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        keyId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ApiKeyPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', MemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/invitations',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InvitationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        invitationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        invitationId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String({ format: 'date-time' })),
        to_date: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities/:activityId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ format: 'uuid' }), activityId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notifications',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String({ examples: ['warning'] })),
        type: Type.Optional(Type.String()),
        resource_id: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String({ examples: ['service'] })),
        from_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-10-01T00:00:00Z'] }),
        ),
        to_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-10-08T00:00:00Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notificationTypes',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        type: Type.Optional(Type.String({ examples: ['service_backup_failed'] })),
        resource_id: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String({ examples: ['service'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', MemberNotificationSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/usageCost',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date' }),
        to_date: Type.String({ format: 'date' }),
        filter: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/inferenceUsageCost',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date' }),
        to_date: Type.String({ format: 'date' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activeBalances',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
  .get(
    '/v1/organizations/:organizationId/creditBalances',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipeSettingsPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipeSchemaDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipeScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickPipeId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipeStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickPipesCdcScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackDashboardId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackDashboardId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackDashboardId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
        tag: Type.Optional(Type.Array(Type.String({ maxLength: 32 }), { maxItems: 50 })),
        search: Type.Optional(Type.String({ maxLength: 512 })),
        source: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('saved_search'),
              Type.Literal('tile'),
              Type.Literal('inline'),
            ]),
          ),
        ),
        state: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ALERT'),
              Type.Literal('OK'),
              Type.Literal('INSUFFICIENT_DATA'),
              Type.Literal('DISABLED'),
              Type.Literal('PENDING'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackCreateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSourceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSourceId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSourceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackAlertId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackAlertId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackUpdateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackAlertId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackAlertId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackSilenceAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackAlertId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackWebhookId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackWebhookId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackCreateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackRoleId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackRoleId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackUpdateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackRoleId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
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
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSavedSearchId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSavedSearchId: Type.String(),
      }),
    ),
    tbValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        clickStackSavedSearchId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PostgresServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/prometheus',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresServiceRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresServiceSetPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/state',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresServiceSetStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresServiceReadReplicaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date-time' }),
        to_date: Type.String({ format: 'date-time' }),
        bucket_size_seconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresPrivateEndpointPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', PostgresPrivateEndpointPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date-time' }),
        to_date: Type.String({ format: 'date-time' }),
        db_name: Type.Optional(Type.String()),
        db_user: Type.Optional(Type.String()),
        db_operation: Type.Optional(Type.String()),
        app: Type.Optional(Type.String()),
        sort_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('total_duration'),
              Type.Literal('avg_duration'),
              Type.Literal('call_count'),
              Type.Literal('total_blks_read'),
              Type.Literal('total_cpu_time'),
              Type.Literal('error_count'),
              Type.Literal('max_duration'),
              Type.Literal('p50_duration'),
              Type.Literal('p95_duration'),
              Type.Literal('p99_duration'),
              Type.Literal('total_rows'),
              Type.Literal('total_shared_blks_hit'),
              Type.Literal('total_wal_bytes'),
            ],
            { default: 'total_duration' },
          ),
        ),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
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
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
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
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
        queryId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        db_name: Type.String(),
        db_user: Type.String(),
        db_operation: Type.String(),
        app: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date-time' }),
        to_date: Type.String({ format: 'date-time' }),
        db_name: Type.Optional(Type.String()),
        db_user: Type.Optional(Type.String()),
        app: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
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
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/logs',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        postgresId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.String({ format: 'date-time' }),
        to_date: Type.String({ format: 'date-time' }),
        body_contains: Type.Optional(Type.String()),
        severity: Type.Optional(
          Type.Union([
            Type.Literal('DEBUG'),
            Type.Literal('LOG'),
            Type.Literal('INFO'),
            Type.Literal('NOTICE'),
            Type.Literal('WARNING'),
            Type.Literal('ERROR'),
            Type.Literal('FATAL'),
            Type.Literal('PANIC'),
          ]),
        ),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2000,
              () => 'must be <= 2000',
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
  .get(
    '/v1/organizations/:organizationId/privateEndpointConfig',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ cloud_provider: Type.String(), region_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ByocInfrastructurePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/validate',
    tbValidator('param', Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ByocInfrastructureValidatePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ByocInfrastructureEnrollmentTokenPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ByocInfrastructurePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        byocInfrastructureId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ByocCustomerAuthorizedAccessPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', CreateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        reversePrivateEndpointId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        reversePrivateEndpointId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ format: 'uuid' }),
        serviceId: Type.String({ format: 'uuid' }),
        reversePrivateEndpointId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    tbValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        endpointId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested Query API endpoint.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        endpointId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested Query API endpoint.',
        }),
      }),
    ),
    tbValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        endpointId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested Query API endpoint.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    tbValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        queryId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested saved query.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        queryId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested saved query.',
        }),
      }),
    ),
    tbValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
        queryId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested saved query.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfUploads/url',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v1/organizations/:organizationId/udfs',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
      }),
    ),
    tbValidator('json', UdfCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        version: Type.Optional(
          Type.Integer({
            exclusiveMinimum: 0,
            description: 'Version to attach. When omitted, the latest ready version is attached.',
            examples: [1],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
        serviceId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
      }),
    ),
    tbValidator('json', UdfVersionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
          description: 'ID of the requested organization.',
        }),
        functionName: Type.String({
          pattern: '^[A-Za-z][A-Za-z0-9_]*$',
          description: 'Name of the UDF.',
        }),
        version: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) > 0,
            () => 'must be > 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
