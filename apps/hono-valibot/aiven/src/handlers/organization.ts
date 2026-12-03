import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', AIGatewayOrganizationBudgetSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          project_name: v.string(),
          owner_user_id: v.string(),
          owner_type: v.picklist(['human', 'application_user']),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    sValidator('param', v.object({ organization_id: v.string(), owner_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    sValidator('json', ApplicationUserAccessTokenCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), user_id: v.string(), token_prefix: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', ApplicationUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    sValidator('json', ApplicationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), authentication_method_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), authentication_method_id: v.string() }),
    ),
    sValidator('json', OrganizationAuthDomainLinkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        authentication_method_id: v.string(),
        domain_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    sValidator('param', v.object({ organization_id: v.string(), billing_group_id: v.string() })),
    sValidator('query', v.partial(v.object({ since: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    sValidator('param', v.object({ organization_id: v.string(), billing_group_id: v.string() })),
    sValidator('query', v.partial(v.object({ since: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/addresses',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/addresses',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationAddressCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', v.object({ organization_id: v.string(), address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', v.object({ organization_id: v.string(), address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', v.object({ organization_id: v.string(), address_id: v.string() })),
    sValidator('json', OrganizationAddressUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', CustomCloudEnvironmentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentPermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentProvisionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/domains',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationDomainAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    sValidator('json', OrganizationDomainUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user-groups',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', UserGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', v.object({ organization_id: v.string(), user_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', v.object({ organization_id: v.string(), user_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', v.object({ organization_id: v.string(), user_group_id: v.string() })),
    sValidator('json', UserGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', v.object({ organization_id: v.string(), user_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', v.object({ organization_id: v.string(), user_group_id: v.string() })),
    sValidator('json', UserGroupMembersUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('query', v.partial(v.object({ plugin_name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', v.object({ organization_id: v.string(), plugin_class_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', v.object({ organization_id: v.string(), plugin_class_name: v.string() })),
    sValidator('json', KafkaConnectCustomPluginClassUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    sValidator('json', KafkaConnectCustomPluginUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    sValidator('param', v.object({ organization_id: v.string(), plugin_file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', KafkaConnectCustomPluginFileCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', v.object({ organization_id: v.string(), plugin_file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', v.object({ organization_id: v.string(), plugin_file_id: v.string() })),
    sValidator('json', KafkaConnectCustomPluginFileUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', v.object({ organization_id: v.string(), plugin_file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    sValidator('param', v.object({ organization_id: v.string(), plugin_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-groups',
    sValidator('param', v.object({ organization_id: v.string() })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-groups',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationBillingGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', v.object({ organization_id: v.string(), billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', v.object({ organization_id: v.string(), billing_group_id: v.string() })),
    sValidator('json', OrganizationBillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', v.object({ organization_id: v.string(), billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    sValidator('param', v.object({ organization_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    sValidator('param', v.object({ organization_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    sValidator('param', v.object({ organization_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoices',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          billing_group_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          state: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          starting_date: v.string(),
          ending_date: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    sValidator('param', v.object({ organization_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/emissions',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          project_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          billing_group_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          starting_time: v.string(),
          ending_time: v.string(),
          granularity: v.picklist(['day', 'month']),
          group_by: v.picklist(['none', 'project', 'billing_group']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    sValidator('param', v.object({ organization_id: v.string(), payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', CreditCardCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', v.object({ organization_id: v.string(), payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', v.object({ organization_id: v.string(), payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    sValidator('param', v.object({ organization_id: v.string(), payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-methods',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpcs',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpcs',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationVpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    sValidator('json', OrganizationVpcUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    sValidator('json', OrganizationVpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peering_connection_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peering_connection_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    sValidator('json', OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    sValidator('param', v.object({ organization_id: v.string(), organization_vpc_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/authentication',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationAuthenticationConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-report',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationBillingReportReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.object({
        recursive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access',
    sValidator('param', v.object({ organization_id: v.string() })),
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
          resource_name: v.string(),
          owner_user_group_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/governance/access',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationGovernanceAccessCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    sValidator('param', v.object({ organization_id: v.string(), access_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', v.object({ organization_id: v.string(), access_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', v.object({ organization_id: v.string(), access_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationIPAllowListSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/projects',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('query', v.partial(v.object({ billing_group_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/projects',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationProjectsCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', v.object({ organization_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', v.object({ organization_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', v.object({ organization_id: v.string(), project_id: v.string() })),
    sValidator('json', OrganizationProjectsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project_id: v.string(), service_id: v.string() }),
    ),
    sValidator('json', OrganizationServiceLogCountsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project_id: v.string(), service_id: v.string() }),
    ),
    sValidator('json', OrganizationServiceLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', v.object({ organization_id: v.string(), user_email: v.string() })),
    sValidator('json', OrganizationUserInvitationAcceptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', v.object({ organization_id: v.string(), user_email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invitation',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', OrganizationUserInviteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    sValidator('param', v.object({ organization_id: v.string(), project_id: v.string() })),
    sValidator('json', ProjectEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    sValidator('param', v.object({ organization_id: v.string(), project_id: v.string() })),
    sValidator('json', ProjectEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(100),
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
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
        commit_sha: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        remote_repository_id: v.string(),
        commit_sha: v.string(),
      }),
    ),
    sValidator('json', VcsIntegrationRepositoryFileScanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    sValidator('param', v.object({ organization_id: v.string(), vcs_integration_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
            v.maxValue(100),
          ),
          search: v.pipe(v.string(), v.maxCodePoints(256)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
      }),
    ),
    sValidator('json', PermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
      }),
    ),
    sValidator('json', PermissionsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', v.object({ organization_id: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', v.object({ organization_id: v.string(), project: v.string() })),
    sValidator('json', ManagedAgentsAgentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project: v.string(), agent_id: v.string() }),
    ),
    sValidator('json', ManagedAgentsAgentScheduleCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        schedule_id: v.string(),
      }),
    ),
    sValidator('json', ManagedAgentsAgentScheduleUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project: v.string(), agent_id: v.string() }),
    ),
    sValidator('json', ManagedAgentsAgentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project: v.string(), environment: v.string() }),
    ),
    sValidator('json', ManagedAgentsEnvIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    sValidator('param', v.object({ organization_id: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        session_id: v.string(),
      }),
    ),
    sValidator('json', ManagedAgentsMessageSendRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project: v.string(), agent_id: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), project: v.string(), agent_id: v.string() }),
    ),
    sValidator('json', ManagedAgentsSessionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', v.object({ organization_id: v.string() })),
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
          source_project_name: v.pipe(v.string(), v.maxCodePoints(63)),
          source_service_name: v.pipe(v.string(), v.maxCodePoints(36)),
          destination_project_name: v.pipe(v.string(), v.maxCodePoints(63)),
          destination_service_name: v.pipe(v.string(), v.maxCodePoints(36)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', UpgradePipelineStepCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }),
    ),
    sValidator('json', UpgradePipelineStepUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    sValidator('json', OrganizationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_application_users: v.pipe(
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
    '/organization/:organization_id/user/:member_user_id/reset_password',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    sValidator(
      'param',
      v.object({
        organization_id: v.string(),
        member_user_id: v.string(),
        token_prefix: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    sValidator('param', v.object({ organization_id: v.string(), member_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
