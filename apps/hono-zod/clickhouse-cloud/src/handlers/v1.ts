import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', OrganizationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('query', z.object({ filtered_metrics: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/prometheus/discovery',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('query', z.object({ filtered_metrics: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/roles',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.uuid(), roleId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.uuid(), roleId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.uuid(), roleId: z.uuid() })),
    sValidator('json', RoleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/quotas/:quotaCode',
    sValidator('param', z.object({ organizationId: z.uuid(), quotaCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/serviceProfiles',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({ region_id: z.string().exactOptional(), byoc_id: z.uuid().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/previews',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/previews/:previewId',
    sValidator('param', z.object({ organizationId: z.uuid(), previewId: z.string() })),
    sValidator('json', PublicPreviewPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', ServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', InstanceServiceQueryApiEndpointsPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/state',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServiceStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServiceScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServiceReplicaScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServicePasswordPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServicPrivateEndpointePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('query', z.object({ filtered_metrics: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ScalingSchedulePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', UpgradeWindowPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', JwtProviderPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    ),
    sValidator('json', JwtProviderPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ServiceClickhouseSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), backupId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), snapshotId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', BackupConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', SnapshotConfigurationPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ReplicaAwareRoutingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', BackupBucketPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', BackupBucketPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/keys',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', ApiKeyPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', z.object({ organizationId: z.uuid(), keyId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', z.object({ organizationId: z.uuid(), keyId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/keys/:keyId',
    sValidator('param', z.object({ organizationId: z.uuid(), keyId: z.uuid() })),
    sValidator('json', ApiKeyPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.uuid() })),
    sValidator('json', MemberPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/invitations',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', InvitationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', z.object({ organizationId: z.uuid(), invitationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', z.object({ organizationId: z.uuid(), invitationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activities/:activityId',
    sValidator('param', z.object({ organizationId: z.uuid(), activityId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notifications',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        severity: z
          .string()
          .meta({ examples: ['warning'] })
          .exactOptional(),
        type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        resource_type: z
          .string()
          .meta({ examples: ['service'] })
          .exactOptional(),
        from_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-10-01T00:00:00Z'] })
          .exactOptional(),
        to_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-10-08T00:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/notificationTypes',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        type: z
          .string()
          .meta({ examples: ['service_backup_failed'] })
          .exactOptional(),
        resource_id: z.string().exactOptional(),
        resource_type: z
          .string()
          .meta({ examples: ['service'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    sValidator('param', z.object({ organizationId: z.uuid(), userId: z.uuid() })),
    sValidator('json', MemberNotificationSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/usageCost',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.date(),
        to_date: z.iso.date(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/inferenceUsageCost',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('query', z.object({ from_date: z.iso.date(), to_date: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/activeBalances',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/creditBalances',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickPipePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    sValidator('json', ClickPipePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    sValidator('json', ClickPipeSettingsPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickPipeSchemaDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    sValidator('json', ClickPipeScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }),
    ),
    sValidator('json', ClickPipeStatePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickPipesCdcScalingPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackDashboardId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackDashboardId: z.string(),
      }),
    ),
    sValidator('json', ClickStackUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackDashboardId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(32)).max(50),
          )
          .exactOptional(),
        search: z.string().max(512).exactOptional(),
        source: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['saved_search', 'tile', 'inline'])),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackCreateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackSourceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackSourceId: z.string() }),
    ),
    sValidator('json', ClickStackSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackSourceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    ),
    sValidator('json', ClickStackUpdateAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    ),
    sValidator('json', ClickStackSilenceAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackWebhookId: z.string() }),
    ),
    sValidator('json', ClickStackWebhookInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackWebhookId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackCreateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }),
    ),
    sValidator('json', ClickStackUpdateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackSavedSearchId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackSavedSearchId: z.string(),
      }),
    ),
    sValidator('json', ClickStackSavedSearchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackSavedSearchId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', PostgresServicePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/prometheus',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresServicePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresServiceRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresServiceSetPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/state',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresServiceSetStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresServiceReadReplicaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresInstanceConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        bucket_size_seconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresPrivateEndpointPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator('json', PostgresPrivateEndpointPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        db_name: z.string().exactOptional(),
        db_user: z.string().exactOptional(),
        db_operation: z.string().exactOptional(),
        app: z.string().exactOptional(),
        sort_by: z
          .enum([
            'total_duration',
            'avg_duration',
            'call_count',
            'total_blks_read',
            'total_cpu_time',
            'error_count',
            'max_duration',
            'p50_duration',
            'p95_duration',
            'p99_duration',
            'total_rows',
            'total_shared_blks_hit',
            'total_wal_bytes',
          ])
          .default('total_duration')
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    sValidator(
      'param',
      z.object({ organizationId: z.uuid(), postgresId: z.uuid(), queryId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        db_name: z.string(),
        db_user: z.string(),
        db_operation: z.string(),
        app: z.string().exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        db_name: z.string().exactOptional(),
        db_user: z.string().exactOptional(),
        app: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/logs',
    sValidator('param', z.object({ organizationId: z.uuid(), postgresId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        body_contains: z.string().exactOptional(),
        severity: z
          .enum(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC'])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/privateEndpointConfig',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('query', z.object({ cloud_provider: z.string(), region_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', ByocInfrastructurePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/validate',
    sValidator('param', z.object({ organizationId: z.uuid() })),
    sValidator('json', ByocInfrastructureValidatePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    sValidator('json', ByocInfrastructureEnrollmentTokenPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    sValidator('json', ByocInfrastructurePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    sValidator('param', z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() })),
    sValidator('json', ByocCustomerAuthorizedAccessPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    sValidator('param', z.object({ organizationId: z.uuid(), serviceId: z.uuid() })),
    sValidator('json', CreateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        reversePrivateEndpointId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        reversePrivateEndpointId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        reversePrivateEndpointId: z.uuid(),
      }),
    ),
    sValidator('json', UpdateReversePrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    sValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    sValidator('json', PublicQueryApiEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    sValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
      }),
    ),
    sValidator('json', PublicSavedQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfUploads/url',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
      }),
    ),
    sValidator('json', UdfCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        version: z
          .int()
          .gt(0)
          .meta({
            description: 'Version to attach. When omitted, the latest ready version is attached.',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    ),
    sValidator('json', UdfVersionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    sValidator(
      'param',
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .meta({ description: 'Version number of the UDF.', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
