import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'query',
      z.object({
        include_revoked: z.stringbool().exactOptional(),
        include_expired: z.stringbool().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(30).max(999),
          )
          .exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
        owner_user_id: z.string().exactOptional(),
        owner_type: z.enum(['human', 'application_user']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', AIGatewayKeyCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', z.object({ project: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', z.object({ project: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', z.object({ project: z.string(), key_id: z.string() })),
    sValidator('json', AIGatewayKeyUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(30).max(999),
          )
          .exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'query',
      z.object({
        key_id: z.string().exactOptional(),
        starting_time: z.string().exactOptional(),
        ending_time: z.string().exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('day').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    sValidator('param', z.object({ project: z.string() })),
    sValidator(
      'query',
      z.object({ sort_by_proximity: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/alerts',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project', (c) => { throw new Error('Not implemented') })
  .post('/project', sValidator('json', ProjectCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/project/:project', sValidator('param', z.object({ project: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ProjectUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/project/:project', sValidator('param', z.object({ project: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    sValidator(
      'param',
      z.object({ project: z.string(), file_format: z.string(), download_cookie: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    sValidator('param', z.object({ project: z.string(), file_format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/events',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    sValidator('param', z.object({ project: z.string(), invite_verification_code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    sValidator('param', z.object({ project: z.string(), invited_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    sValidator('param', z.object({ project: z.string(), service_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_type: z.string(),
        service_plan: z.string(),
        cloud: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    sValidator(
      'param',
      z.object({ project: z.string(), service_type: z.string(), service_plan: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    sValidator('param', z.object({ project: z.string(), service_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/tags', sValidator('param', z.object({ project: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/tags',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ProjectTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ProjectTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/users', sValidator('param', z.object({ project: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/user/:user_email',
    sValidator('param', z.object({ project: z.string(), user_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    sValidator('param', z.object({ project: z.string(), user_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/vpcs', sValidator('param', z.object({ project: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/vpcs',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', VpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', z.object({ project: z.string(), project_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', z.object({ project: z.string(), project_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    sValidator('param', z.object({ project: z.string(), project_vpc_id: z.string() })),
    sValidator('json', VpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_vpc: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    sValidator('param', z.object({ project: z.string(), project_vpc_id: z.string() })),
    sValidator('json', VpcPeeringConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_vpc: z.string(),
        peer_region: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        project_vpc_id: z.string(),
        peer_cloud_account: z.string(),
        peer_resource_group: z.string(),
        peer_vpc: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    sValidator('param', z.object({ project: z.string(), project_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/credits',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/credits',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      z.object({ project: z.string(), invoice_number: z.string(), download_cookie: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/kms/ca',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    sValidator('param', z.object({ project: z.string(), cmk_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', CMKCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', z.object({ project: z.string(), cmk_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', z.object({ project: z.string(), cmk_id: z.string() })),
    sValidator('json', CMKUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', z.object({ project: z.string(), cmk_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    sValidator('param', z.object({ project: z.string(), cmk_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceClickHouseQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceClickHouseDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), database: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), user_uuid: z.string() }),
    ),
    sValidator('json', ServiceClickHousePasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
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
        order_by: z
          .enum([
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
          ])
          .default('total_time:desc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), role_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceClickHouseUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), user_uuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceFlinkCreateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceFlinkCreateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkUpdateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkUpdateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        application_version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), job_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        application_id: z.string(),
        deployment_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), application_id: z.string() }),
    ),
    sValidator('json', ServiceFlinkValidateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaConnectCreateConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    sValidator('json', ServiceKafkaConnectEditConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        connector_name: z.string(),
        task_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), connector_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaNativeAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), kafka_acl_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaQuotaCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator(
      'query',
      z.object({ 'client-id': z.string().exactOptional(), user: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator(
      'query',
      z.object({ 'client-id': z.string().exactOptional(), user: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaTopicCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }),
    ),
    sValidator('json', ServiceKafkaTopicUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }),
    ),
    sValidator('json', ServiceKafkaTopicMessageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), topic_name: z.string() }),
    ),
    sValidator('json', ServiceKafkaTopicMessageProduceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceSchemaRegistryAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        schema_registry_acl_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    ),
    sValidator('json', ServiceSchemaRegistryCompatibilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), schema_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), subject_name: z.string() }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        subject_name: z.string(),
        version_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
      }),
    ),
    sValidator('json', ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        source_cluster: z.string(),
        target_cluster: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', MySQLServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchAclUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchAclSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), index_pattern: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchSecurityResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceOpenSearchSecuritySetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        repository_name: z.string(),
        snapshot_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), repository_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', PGServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServicePGBouncerCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), pool_name: z.string() }),
    ),
    sValidator('json', ServicePGBouncerUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), pool_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ProjectGetServiceLogsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ProjectServiceTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ProjectServiceTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceBackupToAnotherRegionReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceCancelQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('query', z.object({ include_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ServiceCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator(
      'query',
      z.object({
        maxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(250)
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), dbname: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('query', z.object({ include_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator(
      'query',
      z.object({ allow_unclean_poweroff: z.stringbool().default(true).exactOptional() }),
    ),
    sValidator('json', ServiceUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceMetricsFetchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServicePrivatelinkAWSUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServicePrivatelinkAWSCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
      }),
    ),
    sValidator('json', ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServicePrivatelinkAzureUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServicePrivatelinkAzureCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        service_name: z.string(),
        privatelink_connection_id: z.string(),
      }),
    ),
    sValidator('json', ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceQueryActivityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceServiceTypeUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceTaskCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), task_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', ServiceUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    ),
    sValidator('query', z.object({ include_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    ),
    sValidator('json', ServiceUserCredentialsModifyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    sValidator(
      'param',
      z.object({ project: z.string(), service_name: z.string(), service_username: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ServiceIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    sValidator('param', z.object({ project: z.string(), integration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    sValidator('param', z.object({ project: z.string(), integration_id: z.string() })),
    sValidator('json', ServiceIntegrationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    sValidator('param', z.object({ project: z.string(), integration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', ServiceIntegrationEndpointCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', z.object({ project: z.string(), integration_endpoint_id: z.string() })),
    sValidator('query', z.object({ include_secrets: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', z.object({ project: z.string(), integration_endpoint_id: z.string() })),
    sValidator('json', ServiceIntegrationEndpointUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', z.object({ project: z.string(), integration_endpoint_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', z.object({ project: z.string(), static_ip_address_id: z.string() })),
    sValidator('json', ProjectStaticIPAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', z.object({ project: z.string(), static_ip_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', z.object({ project: z.string(), static_ip_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', z.object({ project: z.string(), static_ip_address_id: z.string() })),
    sValidator('json', ProjectStaticIPPatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ips',
    sValidator('param', z.object({ project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips',
    sValidator('param', z.object({ project: z.string() })),
    sValidator('json', StaticIPCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    sValidator('param', z.object({ project: z.string(), service_name: z.string() })),
    sValidator('json', UpgradePipelineStepValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
