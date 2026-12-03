import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AIGatewayKeyCreateRequestBodySchema,
  AIGatewayKeyUpdateRequestBodySchema,
  ProjectCreateRequestBodySchema,
  ProjectTagsReplaceRequestBodySchema,
  ProjectTagsUpdateRequestBodySchema,
  ProjectUpdateRequestBodySchema,
  VpcCreateRequestBodySchema,
  VpcPeeringConnectionCreateRequestBodySchema,
  VpcPeeringConnectionUpdateRequestBodySchema,
  CMKCreateRequestBodySchema,
  CMKUpdateRequestBodySchema,
  ServiceClickHouseDatabaseCreateRequestBodySchema,
  ServiceClickHousePasswordResetRequestBodySchema,
  ServiceClickHouseQueryRequestBodySchema,
  ServiceClickHouseUserCreateRequestBodySchema,
  ServiceFlinkCreateApplicationRequestBodySchema,
  ServiceFlinkCreateApplicationDeploymentRequestBodySchema,
  ServiceFlinkCreateApplicationVersionRequestBodySchema,
  ServiceFlinkCreateJarApplicationRequestBodySchema,
  ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema,
  ServiceFlinkUpdateApplicationRequestBodySchema,
  ServiceFlinkUpdateJarApplicationRequestBodySchema,
  ServiceFlinkValidateApplicationVersionRequestBodySchema,
  ServiceKafkaAclAddRequestBodySchema,
  ServiceKafkaConnectCreateConnectorRequestBodySchema,
  ServiceKafkaConnectEditConnectorRequestBodySchema,
  ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema,
  ServiceKafkaNativeAclAddRequestBodySchema,
  ServiceKafkaQuotaCreateRequestBodySchema,
  ServiceKafkaTopicCreateRequestBodySchema,
  ServiceKafkaTopicMessageListRequestBodySchema,
  ServiceKafkaTopicMessageProduceRequestBodySchema,
  ServiceKafkaTopicUpdateRequestBodySchema,
  ServiceSchemaRegistryAclAddRequestBodySchema,
  ServiceSchemaRegistryCompatibilityRequestBodySchema,
  ServiceSchemaRegistryGlobalConfigPutRequestBodySchema,
  ServiceSchemaRegistrySubjectConfigPutRequestBodySchema,
  ServiceSchemaRegistrySubjectVersionPostRequestBodySchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema,
  MySQLServiceQueryStatisticsRequestBodySchema,
  ServiceOpenSearchAclSetRequestBodySchema,
  ServiceOpenSearchAclUpdateRequestBodySchema,
  ServiceOpenSearchIndexCloseMultipleRequestBodySchema,
  ServiceOpenSearchIndexOpenMultipleRequestBodySchema,
  ServiceOpenSearchSecurityResetRequestBodySchema,
  ServiceOpenSearchSecuritySetRequestBodySchema,
  ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema,
  PGServiceQueryStatisticsRequestBodySchema,
  ServicePGBouncerCreateRequestBodySchema,
  ServicePGBouncerUpdateRequestBodySchema,
  ProjectGetServiceLogsRequestBodySchema,
  ProjectServiceTagsReplaceRequestBodySchema,
  ProjectServiceTagsUpdateRequestBodySchema,
  ServiceBackupToAnotherRegionReportRequestBodySchema,
  ServiceCancelQueryRequestBodySchema,
  ServiceCreateRequestBodySchema,
  ServiceDatabaseCreateRequestBodySchema,
  ServiceMetricsFetchRequestBodySchema,
  ServicePrivatelinkAWSCreateRequestBodySchema,
  ServicePrivatelinkAWSUpdateRequestBodySchema,
  ServicePrivatelinkAzureConnectionUpdateRequestBodySchema,
  ServicePrivatelinkAzureCreateRequestBodySchema,
  ServicePrivatelinkAzureUpdateRequestBodySchema,
  ServicePrivatelinkGoogleConnectionCreateRequestBodySchema,
  ServiceQueryActivityRequestBodySchema,
  ServiceServiceTypeUpdateRequestBodySchema,
  ServiceTaskCreateRequestBodySchema,
  ServiceUpdateRequestBodySchema,
  ServiceUserCreateRequestBodySchema,
  ServiceUserCredentialsModifyRequestBodySchema,
  ServiceIntegrationCreateRequestBodySchema,
  ServiceIntegrationEndpointCreateRequestBodySchema,
  ServiceIntegrationEndpointUpdateRequestBodySchema,
  ServiceIntegrationUpdateRequestBodySchema,
  ProjectStaticIPAssociateRequestBodySchema,
  ProjectStaticIPPatchRequestBodySchema,
  StaticIPCreateRequestBodySchema,
  UpgradePipelineStepValidateRequestBodySchema,
} from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project/ai-gateway/keys',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_revoked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_expired: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
          order_by: v.picklist(['asc', 'desc']),
          owner_user_id: v.string(),
          owner_type: v.picklist(['human', 'application_user']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', AIGatewayKeyCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', v.object({ project: v.string(), key_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', v.object({ project: v.string(), key_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', v.object({ project: v.string(), key_id: v.string() })),
    sValidator('json', AIGatewayKeyUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(999),
          ),
          order_by: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'query',
      v.object({
        key_id: v.optional(v.string()),
        starting_time: v.optional(v.string()),
        ending_time: v.optional(v.string()),
        granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'day'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'query',
      v.object({
        sort_by_proximity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/alerts',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project', (c) => { throw new Error('Not implemented') })
  .post('/project', sValidator('json', ProjectCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/project/:project', sValidator('param', v.object({ project: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ProjectUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/project/:project', sValidator('param', v.object({ project: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    sValidator(
      'param',
      v.object({ project: v.string(), file_format: v.string(), download_cookie: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    sValidator('param', v.object({ project: v.string(), file_format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/events',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    sValidator('param', v.object({ project: v.string(), invite_verification_code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    sValidator('param', v.object({ project: v.string(), invited_email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    sValidator('param', v.object({ project: v.string(), service_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_type: v.string(),
        service_plan: v.string(),
        cloud: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    sValidator(
      'param',
      v.object({ project: v.string(), service_type: v.string(), service_plan: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    sValidator('param', v.object({ project: v.string(), service_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/tags', sValidator('param', v.object({ project: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/tags',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ProjectTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ProjectTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/users', sValidator('param', v.object({ project: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/user/:user_email',
    sValidator('param', v.object({ project: v.string(), user_email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    sValidator('param', v.object({ project: v.string(), user_email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/vpcs', sValidator('param', v.object({ project: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/vpcs',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', VpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', v.object({ project: v.string(), project_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', v.object({ project: v.string(), project_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    sValidator('param', v.object({ project: v.string(), project_vpc_id: v.string() })),
    sValidator('json', VpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        project_vpc_id: v.string(),
        peer_cloud_account: v.string(),
        peer_vpc: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    sValidator('param', v.object({ project: v.string(), project_vpc_id: v.string() })),
    sValidator('json', VpcPeeringConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        project_vpc_id: v.string(),
        peer_cloud_account: v.string(),
        peer_vpc: v.string(),
        peer_region: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        project_vpc_id: v.string(),
        peer_cloud_account: v.string(),
        peer_resource_group: v.string(),
        peer_vpc: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    sValidator('param', v.object({ project: v.string(), project_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/credits',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/credits',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      v.object({ project: v.string(), invoice_number: v.string(), download_cookie: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/kms/ca',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    sValidator('param', v.object({ project: v.string(), cmk_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', CMKCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', v.object({ project: v.string(), cmk_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', v.object({ project: v.string(), cmk_id: v.string() })),
    sValidator('json', CMKUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', v.object({ project: v.string(), cmk_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    sValidator('param', v.object({ project: v.string(), cmk_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceClickHouseQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceClickHouseDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), database: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), user_uuid: v.string() }),
    ),
    sValidator('json', ServiceClickHousePasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order_by: v.optional(
          v.picklist([
            'calls:asc',
            'calls:desc',
            'min_time:asc',
            'min_time:desc',
            'max_time:asc',
            'max_time:desc',
            'mean_time:asc',
            'mean_time:desc',
            'p95_time:asc',
            'p95_time:desc',
            'stddev_time:asc',
            'stddev_time:desc',
            'total_time:asc',
            'total_time:desc',
          ]),
          'total_time:desc',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), role_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceClickHouseUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), user_uuid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceFlinkCreateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceFlinkCreateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkUpdateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkUpdateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        application_version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), job_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        application_id: v.string(),
        deployment_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), application_id: v.string() }),
    ),
    sValidator('json', ServiceFlinkValidateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaConnectCreateConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    sValidator('json', ServiceKafkaConnectEditConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        connector_name: v.string(),
        task_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), connector_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaNativeAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), kafka_acl_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaQuotaCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('query', v.partial(v.object({ 'client-id': v.string(), user: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('query', v.partial(v.object({ 'client-id': v.string(), user: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaTopicCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }),
    ),
    sValidator('json', ServiceKafkaTopicUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }),
    ),
    sValidator('json', ServiceKafkaTopicMessageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), topic_name: v.string() }),
    ),
    sValidator('json', ServiceKafkaTopicMessageProduceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceSchemaRegistryAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        schema_registry_acl_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    ),
    sValidator('json', ServiceSchemaRegistryCompatibilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), schema_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), subject_name: v.string() }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        subject_name: v.string(),
        version_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        source_cluster: v.string(),
        target_cluster: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        source_cluster: v.string(),
        target_cluster: v.string(),
      }),
    ),
    sValidator('json', ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        source_cluster: v.string(),
        target_cluster: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', MySQLServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchAclUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchAclSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), index_pattern: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchSecurityResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceOpenSearchSecuritySetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        repository_name: v.string(),
        snapshot_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), repository_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', PGServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServicePGBouncerCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), pool_name: v.string() }),
    ),
    sValidator('json', ServicePGBouncerUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), pool_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ProjectGetServiceLogsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ProjectServiceTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ProjectServiceTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceBackupToAnotherRegionReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceCancelQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    sValidator('param', v.object({ project: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ServiceCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator(
      'query',
      v.object({
        maxItems: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '250',
          ),
          v.metadata({ default: 250 }),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), dbname: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator(
      'query',
      v.object({
        allow_unclean_poweroff: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', ServiceUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceMetricsFetchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServicePrivatelinkAWSUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServicePrivatelinkAWSCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        privatelink_connection_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        privatelink_connection_id: v.string(),
      }),
    ),
    sValidator('json', ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServicePrivatelinkAzureUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServicePrivatelinkAzureCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      v.object({
        project: v.string(),
        service_name: v.string(),
        privatelink_connection_id: v.string(),
      }),
    ),
    sValidator('json', ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceQueryActivityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceServiceTypeUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceTaskCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), task_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', ServiceUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    ),
    sValidator('json', ServiceUserCredentialsModifyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    sValidator(
      'param',
      v.object({ project: v.string(), service_name: v.string(), service_username: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ServiceIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    sValidator('param', v.object({ project: v.string(), integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    sValidator('param', v.object({ project: v.string(), integration_id: v.string() })),
    sValidator('json', ServiceIntegrationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    sValidator('param', v.object({ project: v.string(), integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', ServiceIntegrationEndpointCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', v.object({ project: v.string(), integration_endpoint_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_secrets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', v.object({ project: v.string(), integration_endpoint_id: v.string() })),
    sValidator('json', ServiceIntegrationEndpointUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', v.object({ project: v.string(), integration_endpoint_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', v.object({ project: v.string(), static_ip_address_id: v.string() })),
    sValidator('json', ProjectStaticIPAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', v.object({ project: v.string(), static_ip_address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', v.object({ project: v.string(), static_ip_address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', v.object({ project: v.string(), static_ip_address_id: v.string() })),
    sValidator('json', ProjectStaticIPPatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ips',
    sValidator('param', v.object({ project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips',
    sValidator('param', v.object({ project: v.string() })),
    sValidator('json', StaticIPCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    sValidator('param', v.object({ project: v.string(), service_name: v.string() })),
    sValidator('json', UpgradePipelineStepValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
