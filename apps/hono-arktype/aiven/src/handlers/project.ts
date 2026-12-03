import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ project: 'string' })),
    sValidator(
      'query',
      type({
        'include_revoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 999'),
        'order_by?': "'asc' | 'desc'",
        'owner_user_id?': 'string',
        'owner_type?': "'human' | 'application_user'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', AIGatewayKeyCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', type({ project: 'string', key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', type({ project: 'string', key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator('param', type({ project: 'string', key_id: 'string' })),
    sValidator('json', AIGatewayKeyUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    sValidator('param', type({ project: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 999'),
        'order_by?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    sValidator('param', type({ project: 'string' })),
    sValidator(
      'query',
      type({
        'key_id?': 'string',
        'starting_time?': 'string',
        'ending_time?': 'string',
        'granularity?': "'minute' | 'hour' | 'day'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    sValidator('param', type({ project: 'string' })),
    sValidator(
      'query',
      type({
        'sort_by_proximity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/alerts', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/project', (c) => { throw new Error('Not implemented') })
  .post('/project', sValidator('json', ProjectCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/project/:project', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ProjectUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/project/:project', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    sValidator(
      'param',
      type({ project: 'string', file_format: 'string', download_cookie: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    sValidator('param', type({ project: 'string', file_format: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/events', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/project/:project/invite', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/invite/:invite_verification_code',
    sValidator('param', type({ project: 'string', invite_verification_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    sValidator('param', type({ project: 'string', invited_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    sValidator('param', type({ project: 'string', service_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    sValidator(
      'param',
      type({ project: 'string', service_type: 'string', service_plan: 'string', cloud: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    sValidator(
      'param',
      type({ project: 'string', service_type: 'string', service_plan: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    sValidator('param', type({ project: 'string', service_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/tags', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/tags',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ProjectTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ProjectTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/users', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/project/:project/user/:user_email',
    sValidator('param', type({ project: 'string', user_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    sValidator('param', type({ project: 'string', user_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/vpcs', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/vpcs',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', VpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', type({ project: 'string', project_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator('param', type({ project: 'string', project_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    sValidator('param', type({ project: 'string', project_vpc_id: 'string' })),
    sValidator('json', VpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      type({
        project: 'string',
        project_vpc_id: 'string',
        peer_cloud_account: 'string',
        peer_vpc: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    sValidator('param', type({ project: 'string', project_vpc_id: 'string' })),
    sValidator('json', VpcPeeringConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    sValidator(
      'param',
      type({
        project: 'string',
        project_vpc_id: 'string',
        peer_cloud_account: 'string',
        peer_vpc: 'string',
        peer_region: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      type({
        project: 'string',
        project_vpc_id: 'string',
        peer_cloud_account: 'string',
        peer_resource_group: 'string',
        peer_vpc: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    sValidator('param', type({ project: 'string', project_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/credits', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/project/:project/credits', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      type({ project: 'string', invoice_number: 'string', download_cookie: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/invoice', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/project/:project/kms/ca', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    sValidator('param', type({ project: 'string', cmk_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', CMKCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', type({ project: 'string', cmk_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', type({ project: 'string', cmk_id: 'string' })),
    sValidator('json', CMKUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator('param', type({ project: 'string', cmk_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    sValidator('param', type({ project: 'string', cmk_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceClickHouseQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceClickHouseDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    sValidator('param', type({ project: 'string', service_name: 'string', database: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    sValidator('param', type({ project: 'string', service_name: 'string', user_uuid: 'string' })),
    sValidator('json', ServiceClickHousePasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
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
        'order_by?':
          "'calls:asc' | 'calls:desc' | 'min_time:asc' | 'min_time:desc' | 'max_time:asc' | 'max_time:desc' | 'mean_time:asc' | 'mean_time:desc' | 'p95_time:asc' | 'p95_time:desc' | 'stddev_time:asc' | 'stddev_time:desc' | 'total_time:asc' | 'total_time:desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    sValidator('param', type({ project: 'string', service_name: 'string', role_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceClickHouseUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    sValidator('param', type({ project: 'string', service_name: 'string', user_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceFlinkCreateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkCreateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceFlinkCreateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkUpdateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        application_version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        application_version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkUpdateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        application_version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        application_version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    sValidator('param', type({ project: 'string', service_name: 'string', job_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        application_id: 'string',
        deployment_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', application_id: 'string' }),
    ),
    sValidator('json', ServiceFlinkValidateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaConnectCreateConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    sValidator('json', ServiceKafkaConnectEditConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        connector_name: 'string',
        task_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', connector_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaNativeAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', kafka_acl_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaQuotaCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('query', type({ 'client-id?': 'string', 'user?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('query', type({ 'client-id?': 'string', 'user?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaTopicCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator('param', type({ project: 'string', service_name: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator('param', type({ project: 'string', service_name: 'string', topic_name: 'string' })),
    sValidator('json', ServiceKafkaTopicUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator('param', type({ project: 'string', service_name: 'string', topic_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    sValidator('param', type({ project: 'string', service_name: 'string', topic_name: 'string' })),
    sValidator('json', ServiceKafkaTopicMessageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    sValidator('param', type({ project: 'string', service_name: 'string', topic_name: 'string' })),
    sValidator('json', ServiceKafkaTopicMessageProduceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceSchemaRegistryAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', schema_registry_acl_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    ),
    sValidator('json', ServiceSchemaRegistryCompatibilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    sValidator('param', type({ project: 'string', service_name: 'string', schema_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', subject_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', subject_name: 'string' }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', subject_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', subject_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', subject_name: 'string' }),
    ),
    sValidator('json', ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        subject_name: 'string',
        version_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        source_cluster: 'string',
        target_cluster: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        source_cluster: 'string',
        target_cluster: 'string',
      }),
    ),
    sValidator('json', ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        source_cluster: 'string',
        target_cluster: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', MySQLServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchAclUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchAclSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', index_pattern: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', index_pattern: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', index_pattern: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchSecurityResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceOpenSearchSecuritySetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', repository_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', repository_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    sValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    sValidator(
      'param',
      type({
        project: 'string',
        service_name: 'string',
        repository_name: 'string',
        snapshot_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', repository_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', PGServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServicePGBouncerCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator('param', type({ project: 'string', service_name: 'string', pool_name: 'string' })),
    sValidator('json', ServicePGBouncerUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator('param', type({ project: 'string', service_name: 'string', pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ProjectGetServiceLogsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ProjectServiceTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ProjectServiceTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceBackupToAnotherRegionReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceCancelQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    sValidator('param', type({ project: 'string' })),
    sValidator(
      'query',
      type({
        'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ServiceCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator(
      'query',
      type({
        'maxItems?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    sValidator('param', type({ project: 'string', service_name: 'string', dbname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator(
      'query',
      type({
        'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator(
      'query',
      type({
        'allow_unclean_poweroff?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', ServiceUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceMetricsFetchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServicePrivatelinkAWSUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServicePrivatelinkAWSCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', privatelink_connection_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', privatelink_connection_id: 'string' }),
    ),
    sValidator('json', ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServicePrivatelinkAzureUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServicePrivatelinkAzureCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', privatelink_connection_id: 'string' }),
    ),
    sValidator('json', ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceQueryActivityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceServiceTypeUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceTaskCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    sValidator('param', type({ project: 'string', service_name: 'string', task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', ServiceUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', service_username: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', service_username: 'string' }),
    ),
    sValidator('json', ServiceUserCredentialsModifyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', service_username: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    sValidator(
      'param',
      type({ project: 'string', service_name: 'string', service_username: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ServiceIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    sValidator('param', type({ project: 'string', integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    sValidator('param', type({ project: 'string', integration_id: 'string' })),
    sValidator('json', ServiceIntegrationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    sValidator('param', type({ project: 'string', integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', ServiceIntegrationEndpointCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', type({ project: 'string', integration_endpoint_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', type({ project: 'string', integration_endpoint_id: 'string' })),
    sValidator('json', ServiceIntegrationEndpointUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator('param', type({ project: 'string', integration_endpoint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', type({ project: 'string', static_ip_address_id: 'string' })),
    sValidator('json', ProjectStaticIPAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator('param', type({ project: 'string', static_ip_address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    sValidator('param', type({ project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', type({ project: 'string', static_ip_address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator('param', type({ project: 'string', static_ip_address_id: 'string' })),
    sValidator('json', ProjectStaticIPPatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project/:project/static-ips', sValidator('param', type({ project: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/project/:project/static-ips',
    sValidator('param', type({ project: 'string' })),
    sValidator('json', StaticIPCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    sValidator('param', type({ project: 'string', service_name: 'string' })),
    sValidator('json', UpgradePipelineStepValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
