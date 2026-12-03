import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_revoked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_expired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 30,
                () => 'must be >= 30',
              ),
              (value) => Number(value) <= 999,
              () => 'must be <= 999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        owner_user_id: Type.Optional(Type.String()),
        owner_type: Type.Optional(
          Type.Union([Type.Literal('human'), Type.Literal('application_user')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', AIGatewayKeyCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    tbValidator('param', Type.Object({ project: Type.String(), key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    tbValidator('param', Type.Object({ project: Type.String(), key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    tbValidator('param', Type.Object({ project: Type.String(), key_id: Type.String() })),
    tbValidator('json', AIGatewayKeyUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 30,
                () => 'must be >= 30',
              ),
              (value) => Number(value) <= 999,
              () => 'must be <= 999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key_id: Type.Optional(Type.String()),
        starting_time: Type.Optional(Type.String()),
        ending_time: Type.Optional(Type.String()),
        granularity: Type.Optional(
          Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
            default: 'day',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort_by_proximity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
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
    '/project/:project/vpc-peering-connection-types',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/alerts',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project', (c) => { throw new Error('Not implemented') })
  .post('/project', tbValidator('json', ProjectCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/project/:project',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ProjectUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        file_format: Type.String(),
        download_cookie: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    tbValidator('param', Type.Object({ project: Type.String(), file_format: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/events',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), invite_verification_code: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    tbValidator('param', Type.Object({ project: Type.String(), invited_email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    tbValidator('param', Type.Object({ project: Type.String(), service_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_type: Type.String(),
        service_plan: Type.String(),
        cloud: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_type: Type.String(),
        service_plan: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    tbValidator('param', Type.Object({ project: Type.String(), service_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/tags',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/tags',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ProjectTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ProjectTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/users',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/user/:user_email',
    tbValidator('param', Type.Object({ project: Type.String(), user_email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    tbValidator('param', Type.Object({ project: Type.String(), user_email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', VpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    tbValidator('param', Type.Object({ project: Type.String(), project_vpc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    tbValidator('param', Type.Object({ project: Type.String(), project_vpc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    tbValidator('param', Type.Object({ project: Type.String(), project_vpc_id: Type.String() })),
    tbValidator('json', VpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        project_vpc_id: Type.String(),
        peer_cloud_account: Type.String(),
        peer_vpc: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    tbValidator('param', Type.Object({ project: Type.String(), project_vpc_id: Type.String() })),
    tbValidator('json', VpcPeeringConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        project_vpc_id: Type.String(),
        peer_cloud_account: Type.String(),
        peer_vpc: Type.String(),
        peer_region: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        project_vpc_id: Type.String(),
        peer_cloud_account: Type.String(),
        peer_resource_group: Type.String(),
        peer_vpc: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    tbValidator('param', Type.Object({ project: Type.String(), project_vpc_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/credits',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/credits',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        invoice_number: Type.String(),
        download_cookie: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/kms/ca',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    tbValidator('param', Type.Object({ project: Type.String(), cmk_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', CMKCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    tbValidator('param', Type.Object({ project: Type.String(), cmk_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    tbValidator('param', Type.Object({ project: Type.String(), cmk_id: Type.String() })),
    tbValidator('json', CMKUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    tbValidator('param', Type.Object({ project: Type.String(), cmk_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    tbValidator('param', Type.Object({ project: Type.String(), cmk_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceClickHouseQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceClickHouseDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), service_name: Type.String(), database: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        user_uuid: Type.String(),
      }),
    ),
    tbValidator('json', ServiceClickHousePasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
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
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('calls:asc'),
              Type.Literal('calls:desc'),
              Type.Literal('min_time:asc'),
              Type.Literal('min_time:desc'),
              Type.Literal('max_time:asc'),
              Type.Literal('max_time:desc'),
              Type.Literal('mean_time:asc'),
              Type.Literal('mean_time:desc'),
              Type.Literal('p95_time:asc'),
              Type.Literal('p95_time:desc'),
              Type.Literal('stddev_time:asc'),
              Type.Literal('stddev_time:desc'),
              Type.Literal('total_time:asc'),
              Type.Literal('total_time:desc'),
            ],
            { default: 'total_time:desc' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        role_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceClickHouseUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        user_uuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceFlinkCreateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkCreateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceFlinkCreateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkUpdateApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        application_version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        application_version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkUpdateJarApplicationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        application_version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        application_version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), service_name: Type.String(), job_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
        deployment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        application_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceFlinkValidateApplicationVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        kafka_acl_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaConnectCreateConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceKafkaConnectEditConnectorRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
        task_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        connector_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaNativeAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        kafka_acl_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        kafka_acl_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaQuotaCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'client-id': Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'client-id': Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaTopicCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        topic_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        topic_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceKafkaTopicUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        topic_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        topic_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceKafkaTopicMessageListRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        topic_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceKafkaTopicMessageProduceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceSchemaRegistryAclAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        schema_registry_acl_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    tbValidator('json', ServiceSchemaRegistryCompatibilityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        schema_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        subject_name: Type.String(),
        version_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        source_cluster: Type.String(),
        target_cluster: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        source_cluster: Type.String(),
        target_cluster: Type.String(),
      }),
    ),
    tbValidator('json', ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        source_cluster: Type.String(),
        target_cluster: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', MySQLServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchAclUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchAclSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        index_pattern: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        index_pattern: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        index_pattern: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchSecurityResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceOpenSearchSecuritySetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    tbValidator('json', ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
        snapshot_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        repository_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', PGServiceQueryStatisticsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServicePGBouncerCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        pool_name: Type.String(),
      }),
    ),
    tbValidator('json', ServicePGBouncerUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        pool_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ProjectGetServiceLogsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ProjectServiceTagsReplaceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ProjectServiceTagsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceBackupToAnotherRegionReportRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceCancelQueryRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_secrets: Type.Optional(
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
  .post(
    '/project/:project/service',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ServiceCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceDatabaseCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), service_name: Type.String(), dbname: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_secrets: Type.Optional(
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
    '/project/:project/service/:service_name',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        allow_unclean_poweroff: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ServiceUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceMetricsFetchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServicePrivatelinkAWSUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServicePrivatelinkAWSCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        privatelink_connection_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        privatelink_connection_id: Type.String(),
      }),
    ),
    tbValidator('json', ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServicePrivatelinkAzureUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServicePrivatelinkAzureCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        privatelink_connection_id: Type.String(),
      }),
    ),
    tbValidator('json', ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceQueryActivityRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceServiceTypeUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceTaskCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), service_name: Type.String(), task_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', ServiceUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        service_username: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_secrets: Type.Optional(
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
    '/project/:project/service/:service_name/user/:service_username',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        service_username: Type.String(),
      }),
    ),
    tbValidator('json', ServiceUserCredentialsModifyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        service_username: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    tbValidator(
      'param',
      Type.Object({
        project: Type.String(),
        service_name: Type.String(),
        service_username: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ServiceIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    tbValidator('param', Type.Object({ project: Type.String(), integration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    tbValidator('param', Type.Object({ project: Type.String(), integration_id: Type.String() })),
    tbValidator('json', ServiceIntegrationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    tbValidator('param', Type.Object({ project: Type.String(), integration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', ServiceIntegrationEndpointCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), integration_endpoint_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_secrets: Type.Optional(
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
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), integration_endpoint_id: Type.String() }),
    ),
    tbValidator('json', ServiceIntegrationEndpointUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), integration_endpoint_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), static_ip_address_id: Type.String() }),
    ),
    tbValidator('json', ProjectStaticIPAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), static_ip_address_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), static_ip_address_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    tbValidator(
      'param',
      Type.Object({ project: Type.String(), static_ip_address_id: Type.String() }),
    ),
    tbValidator('json', ProjectStaticIPPatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ips',
    tbValidator('param', Type.Object({ project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips',
    tbValidator('param', Type.Object({ project: Type.String() })),
    tbValidator('json', StaticIPCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    tbValidator('param', Type.Object({ project: Type.String(), service_name: Type.String() })),
    tbValidator('json', UpgradePipelineStepValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
