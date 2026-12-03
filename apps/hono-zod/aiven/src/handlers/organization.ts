import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', AIGatewayOrganizationBudgetSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        project_name: z.string().exactOptional(),
        owner_user_id: z.string().exactOptional(),
        owner_type: z.enum(['human', 'application_user']).exactOptional(),
        include_revoked: z.stringbool().exactOptional(),
        include_expired: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    sValidator('param', z.object({ organization_id: z.string(), owner_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    sValidator('json', ApplicationUserAccessTokenCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), user_id: z.string(), token_prefix: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', ApplicationUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    sValidator('json', ApplicationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), authentication_method_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), authentication_method_id: z.string() }),
    ),
    sValidator('json', OrganizationAuthDomainLinkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        authentication_method_id: z.string(),
        domain_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    sValidator('param', z.object({ organization_id: z.string(), billing_group_id: z.string() })),
    sValidator('query', z.object({ since: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    sValidator('param', z.object({ organization_id: z.string(), billing_group_id: z.string() })),
    sValidator('query', z.object({ since: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/addresses',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/addresses',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationAddressCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', z.object({ organization_id: z.string(), address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', z.object({ organization_id: z.string(), address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', z.object({ organization_id: z.string(), address_id: z.string() })),
    sValidator('json', OrganizationAddressUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', CustomCloudEnvironmentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentPermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }),
    ),
    sValidator('json', CustomCloudEnvironmentProvisionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/domains',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationDomainAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    sValidator('json', OrganizationDomainUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user-groups',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', UserGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', z.object({ organization_id: z.string(), user_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', z.object({ organization_id: z.string(), user_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', z.object({ organization_id: z.string(), user_group_id: z.string() })),
    sValidator('json', UserGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', z.object({ organization_id: z.string(), user_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', z.object({ organization_id: z.string(), user_group_id: z.string() })),
    sValidator('json', UserGroupMembersUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('query', z.object({ plugin_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', z.object({ organization_id: z.string(), plugin_class_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', z.object({ organization_id: z.string(), plugin_class_name: z.string() })),
    sValidator('json', KafkaConnectCustomPluginClassUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    sValidator('json', KafkaConnectCustomPluginUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    sValidator('param', z.object({ organization_id: z.string(), plugin_file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', KafkaConnectCustomPluginFileCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', z.object({ organization_id: z.string(), plugin_file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', z.object({ organization_id: z.string(), plugin_file_id: z.string() })),
    sValidator('json', KafkaConnectCustomPluginFileUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', z.object({ organization_id: z.string(), plugin_file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    sValidator('param', z.object({ organization_id: z.string(), plugin_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-groups',
    sValidator('param', z.object({ organization_id: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-groups',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationBillingGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', z.object({ organization_id: z.string(), billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', z.object({ organization_id: z.string(), billing_group_id: z.string() })),
    sValidator('json', OrganizationBillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', z.object({ organization_id: z.string(), billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    sValidator('param', z.object({ organization_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    sValidator('param', z.object({ organization_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    sValidator('param', z.object({ organization_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoices',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        billing_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        starting_date: z.string().exactOptional(),
        ending_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    sValidator('param', z.object({ organization_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/emissions',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        project_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        billing_group_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        starting_time: z.string().exactOptional(),
        ending_time: z.string().exactOptional(),
        granularity: z.enum(['day', 'month']).exactOptional(),
        group_by: z.enum(['none', 'project', 'billing_group']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    sValidator('param', z.object({ organization_id: z.string(), payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', CreditCardCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', z.object({ organization_id: z.string(), payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', z.object({ organization_id: z.string(), payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    sValidator('param', z.object({ organization_id: z.string(), payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-methods',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpcs',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpcs',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationVpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    sValidator('json', OrganizationVpcUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    sValidator('json', OrganizationVpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        organization_vpc_id: z.string(),
        peering_connection_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        organization_vpc_id: z.string(),
        peering_connection_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    sValidator('json', OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    sValidator('param', z.object({ organization_id: z.string(), organization_vpc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/authentication',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationAuthenticationConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-report',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationBillingReportReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('query', z.object({ recursive: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access',
    sValidator('param', z.object({ organization_id: z.string() })),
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
        resource_name: z.string().exactOptional(),
        owner_user_group_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/governance/access',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationGovernanceAccessCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    sValidator('param', z.object({ organization_id: z.string(), access_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', z.object({ organization_id: z.string(), access_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', z.object({ organization_id: z.string(), access_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationIPAllowListSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/projects',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('query', z.object({ billing_group_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/projects',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationProjectsCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', z.object({ organization_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', z.object({ organization_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', z.object({ organization_id: z.string(), project_id: z.string() })),
    sValidator('json', OrganizationProjectsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project_id: z.string(), service_id: z.string() }),
    ),
    sValidator('json', OrganizationServiceLogCountsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project_id: z.string(), service_id: z.string() }),
    ),
    sValidator('json', OrganizationServiceLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', z.object({ organization_id: z.string(), user_email: z.string() })),
    sValidator('json', OrganizationUserInvitationAcceptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', z.object({ organization_id: z.string(), user_email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invitation',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', OrganizationUserInviteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    sValidator('param', z.object({ organization_id: z.string(), project_id: z.string() })),
    sValidator('json', ProjectEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    sValidator('param', z.object({ organization_id: z.string(), project_id: z.string() })),
    sValidator('json', ProjectEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        vcs_integration_id: z.string(),
        remote_repository_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(30).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        vcs_integration_id: z.string(),
        remote_repository_id: z.string(),
        commit_sha: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        vcs_integration_id: z.string(),
        remote_repository_id: z.string(),
        commit_sha: z.string(),
      }),
    ),
    sValidator('json', VcsIntegrationRepositoryFileScanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    sValidator('param', z.object({ organization_id: z.string(), vcs_integration_id: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(30).max(100),
          )
          .exactOptional(),
        search: z.string().max(256).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
      }),
    ),
    sValidator('json', PermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
      }),
    ),
    sValidator('json', PermissionsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', z.object({ organization_id: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', z.object({ organization_id: z.string(), project: z.string() })),
    sValidator('json', ManagedAgentsAgentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project: z.string(), agent_id: z.string() }),
    ),
    sValidator('json', ManagedAgentsAgentScheduleCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        schedule_id: z.string(),
      }),
    ),
    sValidator('json', ManagedAgentsAgentScheduleUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project: z.string(), agent_id: z.string() }),
    ),
    sValidator('json', ManagedAgentsAgentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project: z.string(), environment: z.string() }),
    ),
    sValidator('json', ManagedAgentsEnvIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    sValidator('param', z.object({ organization_id: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        session_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        session_id: z.string(),
      }),
    ),
    sValidator('json', ManagedAgentsMessageSendRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project: z.string(), agent_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator(
      'param',
      z.object({ organization_id: z.string(), project: z.string(), agent_id: z.string() }),
    ),
    sValidator('json', ManagedAgentsSessionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', z.object({ organization_id: z.string() })),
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
        source_project_name: z.string().max(63).exactOptional(),
        source_service_name: z.string().max(36).exactOptional(),
        destination_project_name: z.string().max(63).exactOptional(),
        destination_service_name: z.string().max(36).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', UpgradePipelineStepCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator('param', z.object({ organization_id: z.string(), step_id: z.string().length(36) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator('param', z.object({ organization_id: z.string(), step_id: z.string().length(36) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator('param', z.object({ organization_id: z.string(), step_id: z.string().length(36) })),
    sValidator('json', UpgradePipelineStepUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    sValidator('json', OrganizationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('query', z.object({ include_application_users: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user/:member_user_id/reset_password',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    sValidator(
      'param',
      z.object({
        organization_id: z.string(),
        member_user_id: z.string(),
        token_prefix: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    sValidator('param', z.object({ organization_id: z.string(), member_user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
