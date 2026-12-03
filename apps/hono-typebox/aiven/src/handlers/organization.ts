import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', AIGatewayOrganizationBudgetSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project_name: Type.Optional(Type.String()),
        owner_user_id: Type.Optional(Type.String()),
        owner_type: Type.Optional(
          Type.Union([Type.Literal('human'), Type.Literal('application_user')]),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), owner_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    tbValidator('json', ApplicationUserAccessTokenCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        user_id: Type.String(),
        token_prefix: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', ApplicationUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    tbValidator('json', ApplicationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), authentication_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), authentication_method_id: Type.String() }),
    ),
    tbValidator('json', OrganizationAuthDomainLinkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        authentication_method_id: Type.String(),
        domain_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), billing_group_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), billing_group_id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ since: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/addresses',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/addresses',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationAddressCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), address_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), address_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), address_id: Type.String() }),
    ),
    tbValidator('json', OrganizationAddressUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', CustomCloudEnvironmentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    tbValidator('json', CustomCloudEnvironmentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    tbValidator('json', CustomCloudEnvironmentPermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), custom_cloud_environment_id: Type.String() }),
    ),
    tbValidator('json', CustomCloudEnvironmentProvisionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/domains',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationDomainAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    tbValidator('json', OrganizationDomainUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user-groups',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', UserGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_group_id: Type.String() }),
    ),
    tbValidator('json', UserGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_group_id: Type.String() }),
    ),
    tbValidator('json', UserGroupMembersUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('query', Type.Object({ plugin_name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_class_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_class_name: Type.String() }),
    ),
    tbValidator('json', KafkaConnectCustomPluginClassUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    tbValidator('json', KafkaConnectCustomPluginUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_file_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', KafkaConnectCustomPluginFileCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_file_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_file_id: Type.String() }),
    ),
    tbValidator('json', KafkaConnectCustomPluginFileUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_file_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), plugin_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-groups',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-groups',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationBillingGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), billing_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), billing_group_id: Type.String() }),
    ),
    tbValidator('json', OrganizationBillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), billing_group_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoices',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        billing_group_ids: Type.Optional(Type.Array(Type.Any())),
        state: Type.Optional(Type.Array(Type.Any())),
        starting_date: Type.Optional(Type.String()),
        ending_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/emissions',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        project_id: Type.Optional(Type.Array(Type.Any())),
        billing_group_id: Type.Optional(Type.Array(Type.Any())),
        starting_time: Type.Optional(Type.String()),
        ending_time: Type.Optional(Type.String()),
        granularity: Type.Optional(Type.Union([Type.Literal('day'), Type.Literal('month')])),
        group_by: Type.Optional(
          Type.Union([
            Type.Literal('none'),
            Type.Literal('project'),
            Type.Literal('billing_group'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', CreditCardCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-methods',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpcs',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpcs',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationVpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    tbValidator('json', OrganizationVpcUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    tbValidator('json', OrganizationVpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        organization_vpc_id: Type.String(),
        peering_connection_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        organization_vpc_id: Type.String(),
        peering_connection_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    tbValidator('json', OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), organization_vpc_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/authentication',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationAuthenticationConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-report',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationBillingReportReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        recursive: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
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
        resource_name: Type.Optional(Type.String()),
        owner_user_group_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/governance/access',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationGovernanceAccessCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    tbValidator('param', Type.Object({ organization_id: Type.String(), access_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), access_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), access_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationIPAllowListSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/projects',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('query', Type.Object({ billing_group_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/projects',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationProjectsCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), project_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), project_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), project_id: Type.String() }),
    ),
    tbValidator('json', OrganizationProjectsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project_id: Type.String(),
        service_id: Type.String(),
      }),
    ),
    tbValidator('json', OrganizationServiceLogCountsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project_id: Type.String(),
        service_id: Type.String(),
      }),
    ),
    tbValidator('json', OrganizationServiceLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_email: Type.String() }),
    ),
    tbValidator('json', OrganizationUserInvitationAcceptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), user_email: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invitation',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', OrganizationUserInviteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), project_id: Type.String() }),
    ),
    tbValidator('json', ProjectEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), project_id: Type.String() }),
    ),
    tbValidator('json', ProjectEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        vcs_integration_id: Type.String(),
        remote_repository_id: Type.String(),
      }),
    ),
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
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        vcs_integration_id: Type.String(),
        remote_repository_id: Type.String(),
        commit_sha: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        vcs_integration_id: Type.String(),
        remote_repository_id: Type.String(),
        commit_sha: Type.String(),
      }),
    ),
    tbValidator('json', VcsIntegrationRepositoryFileScanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), vcs_integration_id: Type.String() }),
    ),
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String({ maxLength: 256 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        resource_type: Type.Union([
          Type.Literal('project'),
          Type.Literal('organization'),
          Type.Literal('organization_unit'),
        ]),
        resource_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        resource_type: Type.Union([
          Type.Literal('project'),
          Type.Literal('organization'),
          Type.Literal('organization_unit'),
        ]),
        resource_id: Type.String(),
      }),
    ),
    tbValidator('json', PermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        resource_type: Type.Union([
          Type.Literal('project'),
          Type.Literal('organization'),
          Type.Literal('organization_unit'),
        ]),
        resource_id: Type.String(),
      }),
    ),
    tbValidator('json', PermissionsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    tbValidator('param', Type.Object({ organization_id: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    tbValidator('param', Type.Object({ organization_id: Type.String(), project: Type.String() })),
    tbValidator('json', ManagedAgentsAgentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsAgentScheduleCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
        schedule_id: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsAgentScheduleUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsAgentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsEnvIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    tbValidator('param', Type.Object({ organization_id: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
        session_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
        session_id: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsMessageSendRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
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
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        project: Type.String(),
        agent_id: Type.String(),
      }),
    ),
    tbValidator('json', ManagedAgentsSessionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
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
        source_project_name: Type.Optional(Type.String({ maxLength: 63 })),
        source_service_name: Type.Optional(Type.String({ maxLength: 36 })),
        destination_project_name: Type.Optional(Type.String({ maxLength: 63 })),
        destination_service_name: Type.Optional(Type.String({ maxLength: 36 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', UpgradePipelineStepCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        step_id: Type.String({ minLength: 36, maxLength: 36 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        step_id: Type.String({ minLength: 36, maxLength: 36 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        step_id: Type.String({ minLength: 36, maxLength: 36 }),
      }),
    ),
    tbValidator('json', UpgradePipelineStepUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    tbValidator('json', OrganizationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_application_users: Type.Optional(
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
    '/organization/:organization_id/user/:member_user_id/reset_password',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    tbValidator(
      'param',
      Type.Object({
        organization_id: Type.String(),
        member_user_id: Type.String(),
        token_prefix: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), member_user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
