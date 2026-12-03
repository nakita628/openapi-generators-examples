import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_revoked: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_expired: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          owner_user_id: Schema.optionalKey(Schema.String),
          owner_type: Schema.optionalKey(Schema.Literals(['human', 'application_user'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/ai-gateway/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AIGatewayKeyCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, key_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIGatewayKeyUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(999),
              ),
          ),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/models',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/budget',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/ai-gateway/budget',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/ai-gateway/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.optionalKey(Schema.String),
          starting_time: Schema.optionalKey(Schema.String),
          ending_time: Schema.optionalKey(Schema.String),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('day')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/clouds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by_proximity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/alerts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/project', (c) => { throw new Error('Not implemented') })
  .post(
    '/project',
    sValidator('json', Schema.toStandardSchemaV1(ProjectCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          file_format: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, file_format: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invite_verification_code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/invite/:invited_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, invited_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/privatelink-availability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
          cloud: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_type: Schema.String,
          service_plan: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types/:service_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_type: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service-types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectTagsReplaceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectTagsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/user/:user_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/user/:user_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, user_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VpcCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VpcPeeringConnectionCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_vpc: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VpcPeeringConnectionUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_vpc: Schema.String,
          peer_region: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          project_vpc_id: Schema.String,
          peer_cloud_account: Schema.String,
          peer_resource_group: Schema.String,
          peer_vpc: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, project_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/credits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/credits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          invoice_number: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/invoice',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/kms/ca',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CMKCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CMKUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String, cmk_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceClickHouseQueryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceClickHouseDatabaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          database: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceClickHousePasswordResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order_by: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('total_time:desc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          role_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceClickHouseUserCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          user_uuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationDeploymentRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateApplicationVersionRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceFlinkUpdateApplicationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkUpdateJarApplicationRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          application_version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          job_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
          deployment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          application_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceFlinkValidateApplicationVersionRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaConnectCreateConnectorRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaConnectEditConnectorRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          connector_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaNativeAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          kafka_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/quota',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaQuotaCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/topic',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicMessageListRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceKafkaTopicMessageProduceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceSchemaRegistryAclAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_registry_acl_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistryCompatibilityRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistryGlobalConfigPutRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          schema_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectConfigPutRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceSchemaRegistrySubjectVersionPostRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          subject_name: Schema.String,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          source_cluster: Schema.String,
          target_cluster: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MySQLServiceQueryStatisticsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceOpenSearchAclUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceOpenSearchAclSetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpenSearchIndexCloseMultipleRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          index_pattern: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpenSearchIndexOpenMultipleRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceOpenSearchSecurityResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceOpenSearchSecuritySetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
          snapshot_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          repository_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PGServiceQueryStatisticsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePGBouncerCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePGBouncerUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          pool_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service_types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectGetServiceLogsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectServiceTagsReplaceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectServiceTagsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceBackupToAnotherRegionReportRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/backups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceCancelQueryRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ServiceCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/db',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/db',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceDatabaseCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          dbname: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_unclean_poweroff: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/migration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceMetricsFetchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAWSUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAWSCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServicePrivatelinkAzureConnectionUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAzureUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrivatelinkAzureCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          privatelink_connection_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServicePrivatelinkGoogleConnectionCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceQueryActivityRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceServiceTypeUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/task',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceTaskCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          task_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceUserCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceUserCredentialsModifyRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          service_name: Schema.String,
          service_username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ServiceIntegrationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServiceIntegrationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/integration_endpoint',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceIntegrationEndpointCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_secrets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ServiceIntegrationEndpointUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, integration_endpoint_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_endpoint_types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/service/:service_name/integration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/integration_types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectStaticIPAssociateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ip-availability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, static_ip_address_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectStaticIPPatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project/static-ips',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/static-ips',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StaticIPCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project: Schema.String, service_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpgradePipelineStepValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
