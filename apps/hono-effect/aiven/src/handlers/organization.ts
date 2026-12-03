import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AIGatewayOrganizationBudgetSetRequestBodySchema,
  AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema,
  ApplicationUserAccessTokenCreateRequestBodySchema,
  ApplicationUserCreateRequestBodySchema,
  ApplicationUserUpdateRequestBodySchema,
  OrganizationAuthDomainLinkRequestBodySchema,
  OrganizationAddressCreateRequestBodySchema,
  OrganizationAddressUpdateRequestBodySchema,
  CustomCloudEnvironmentCreateRequestBodySchema,
  CustomCloudEnvironmentPermissionsSetRequestBodySchema,
  CustomCloudEnvironmentProvisionRequestBodySchema,
  CustomCloudEnvironmentUpdateRequestBodySchema,
  OrganizationDomainAddRequestBodySchema,
  OrganizationDomainUpdateRequestBodySchema,
  UserGroupCreateRequestBodySchema,
  UserGroupMembersUpdateRequestBodySchema,
  UserGroupUpdateRequestBodySchema,
  KafkaConnectCustomPluginClassUpdateRequestBodySchema,
  KafkaConnectCustomPluginFileCreateRequestBodySchema,
  KafkaConnectCustomPluginFileUpdateRequestBodySchema,
  KafkaConnectCustomPluginUpdateRequestBodySchema,
  OrganizationBillingGroupCreateRequestBodySchema,
  OrganizationBillingGroupUpdateRequestBodySchema,
  CreditCardCreateRequestBodySchema,
  OrganizationVpcCreateRequestBodySchema,
  OrganizationVpcPeeringConnectionCreateRequestBodySchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema,
  OrganizationVpcUpdateRequestBodySchema,
  OrganizationAuthenticationConfigUpdateRequestBodySchema,
  OrganizationBillingReportReadRequestBodySchema,
  OrganizationEventLogsDownloadRequestBodySchema,
  OrganizationEventLogsGetRequestBodySchema,
  OrganizationGovernanceAccessCreateRequestBodySchema,
  OrganizationIPAllowListSetRequestBodySchema,
  OrganizationProjectsCreateRequestBodySchema,
  OrganizationProjectsUpdateRequestBodySchema,
  OrganizationServiceLogCountsGetRequestBodySchema,
  OrganizationServiceLogsGetRequestBodySchema,
  OrganizationUpdateRequestBodySchema,
  OrganizationUserInvitationAcceptRequestBodySchema,
  OrganizationUserInviteRequestBodySchema,
  ProjectEventLogsDownloadRequestBodySchema,
  ProjectEventLogsGetRequestBodySchema,
  VcsIntegrationRepositoryFileScanRequestBodySchema,
  PermissionsSetRequestBodySchema,
  PermissionsUpdateRequestBodySchema,
  ManagedAgentsAgentCreateRequestBodySchema,
  ManagedAgentsAgentScheduleCreateRequestBodySchema,
  ManagedAgentsAgentScheduleUpdateRequestBodySchema,
  ManagedAgentsAgentUpdateRequestBodySchema,
  ManagedAgentsEnvIntegrationCreateRequestBodySchema,
  ManagedAgentsMessageSendRequestBodySchema,
  ManagedAgentsSessionCreateRequestBodySchema,
  UpgradePipelineStepCreateRequestBodySchema,
  UpgradePipelineStepUpdateRequestBodySchema,
  OrganizationUserUpdateRequestBodySchema,
} from '../components'

export const organizationHandler = new Hono()
  .put(
    '/organization/:organization_id/ai-gateway/budget',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIGatewayOrganizationBudgetSetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_name: Schema.optionalKey(Schema.String),
          owner_user_id: Schema.optionalKey(Schema.String),
          owner_type: Schema.optionalKey(Schema.Literals(['human', 'application_user'])),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, owner_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ApplicationUserAccessTokenCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          token_prefix: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationUserCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationUserUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, authentication_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, authentication_method_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAuthDomainLinkRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          authentication_method_id: Schema.String,
          domain_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAddressCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, address_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, address_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAddressUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomCloudEnvironmentCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomCloudEnvironmentUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CustomCloudEnvironmentPermissionsSetRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          custom_cloud_environment_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomCloudEnvironmentProvisionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationDomainAddRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationDomainUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserGroupCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserGroupUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_group_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserGroupMembersUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ plugin_name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_class_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_class_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(KafkaConnectCustomPluginClassUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KafkaConnectCustomPluginUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(KafkaConnectCustomPluginFileUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_file_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, plugin_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationBillingGroupCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationBillingGroupUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, billing_group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          starting_date: Schema.optionalKey(Schema.String),
          ending_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/emissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          billing_group_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          starting_time: Schema.optionalKey(Schema.String),
          ending_time: Schema.optionalKey(Schema.String),
          granularity: Schema.optionalKey(Schema.Literals(['day', 'month'])),
          group_by: Schema.optionalKey(Schema.Literals(['none', 'project', 'billing_group'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreditCardCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-methods',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpcs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpcs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationVpcCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationVpcUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationVpcPeeringConnectionCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          organization_vpc_id: Schema.String,
          peering_connection_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          organization_vpc_id: Schema.String,
          peering_connection_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, organization_vpc_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/authentication',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationAuthenticationConfigUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationBillingReportReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recursive: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationEventLogsDownloadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationEventLogsGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
          resource_name: Schema.optionalKey(Schema.String),
          owner_user_group_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/governance/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationGovernanceAccessCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, access_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationIPAllowListSetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationProjectsCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationProjectsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          service_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationServiceLogCountsGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project_id: Schema.String,
          service_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationServiceLogsGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_email: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationUserInvitationAcceptRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUserInviteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectEventLogsDownloadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectEventLogsGetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          vcs_integration_id: Schema.String,
          remote_repository_id: Schema.String,
        }),
      ),
    ),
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
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          vcs_integration_id: Schema.String,
          remote_repository_id: Schema.String,
          commit_sha: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          vcs_integration_id: Schema.String,
          remote_repository_id: Schema.String,
          commit_sha: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(VcsIntegrationRepositoryFileScanRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, vcs_integration_id: Schema.String }),
      ),
    ),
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
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionsSetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          resource_type: Schema.Literals(['project', 'organization', 'organization_unit']),
          resource_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionsUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagedAgentsAgentCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ManagedAgentsAgentScheduleCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          schedule_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ManagedAgentsAgentScheduleUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagedAgentsAgentUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ManagedAgentsEnvIntegrationCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, project: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          session_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
          session_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagedAgentsMessageSendRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
        }),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          project: Schema.String,
          agent_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManagedAgentsSessionCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
          source_project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          source_service_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          destination_project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          destination_service_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpgradePipelineStepCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          step_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpgradePipelineStepUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUserUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_application_users: Schema.optionalKey(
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
    '/organization/:organization_id/user/:member_user_id/reset_password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          member_user_id: Schema.String,
          token_prefix: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, member_user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
