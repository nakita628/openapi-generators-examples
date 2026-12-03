import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', AIGatewayOrganizationBudgetSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', AIGatewayOrganizationKeyBudgetsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'project_name?': 'string',
        'owner_user_id?': 'string',
        'owner_type?': "'human' | 'application_user'",
        'include_revoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    sValidator('param', type({ organization_id: 'string', owner_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    sValidator('json', ApplicationUserAccessTokenCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    sValidator(
      'param',
      type({ organization_id: 'string', user_id: 'string', token_prefix: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application-users',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', ApplicationUserCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    sValidator('json', ApplicationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator('param', type({ organization_id: 'string', authentication_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    sValidator('param', type({ organization_id: 'string', authentication_method_id: 'string' })),
    sValidator('json', OrganizationAuthDomainLinkRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    sValidator(
      'param',
      type({ organization_id: 'string', authentication_method_id: 'string', domain_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    sValidator('param', type({ organization_id: 'string', billing_group_id: 'string' })),
    sValidator('query', type({ 'since?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    sValidator('param', type({ organization_id: 'string', billing_group_id: 'string' })),
    sValidator('query', type({ 'since?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/addresses',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/addresses',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationAddressCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', type({ organization_id: 'string', address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', type({ organization_id: 'string', address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    sValidator('param', type({ organization_id: 'string', address_id: 'string' })),
    sValidator('json', OrganizationAddressUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', CustomCloudEnvironmentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    sValidator('json', CustomCloudEnvironmentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    sValidator('json', CustomCloudEnvironmentPermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    sValidator('param', type({ organization_id: 'string', custom_cloud_environment_id: 'string' })),
    sValidator('json', CustomCloudEnvironmentProvisionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/domains',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationDomainAddRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    sValidator('json', OrganizationDomainUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user-groups',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', UserGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', type({ organization_id: 'string', user_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', type({ organization_id: 'string', user_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    sValidator('param', type({ organization_id: 'string', user_group_id: 'string' })),
    sValidator('json', UserGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', type({ organization_id: 'string', user_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    sValidator('param', type({ organization_id: 'string', user_group_id: 'string' })),
    sValidator('json', UserGroupMembersUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('query', type({ 'plugin_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', type({ organization_id: 'string', plugin_class_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    sValidator('param', type({ organization_id: 'string', plugin_class_name: 'string' })),
    sValidator('json', KafkaConnectCustomPluginClassUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    sValidator('json', KafkaConnectCustomPluginUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    sValidator('param', type({ organization_id: 'string', plugin_file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', KafkaConnectCustomPluginFileCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', type({ organization_id: 'string', plugin_file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', type({ organization_id: 'string', plugin_file_id: 'string' })),
    sValidator('json', KafkaConnectCustomPluginFileUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    sValidator('param', type({ organization_id: 'string', plugin_file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    sValidator('param', type({ organization_id: 'string', plugin_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-groups',
    sValidator('param', type({ organization_id: 'string' })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-groups',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationBillingGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', type({ organization_id: 'string', billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', type({ organization_id: 'string', billing_group_id: 'string' })),
    sValidator('json', OrganizationBillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    sValidator('param', type({ organization_id: 'string', billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    sValidator('param', type({ organization_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    sValidator('param', type({ organization_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    sValidator('param', type({ organization_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoices',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'billing_group_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'starting_date?': 'string',
        'ending_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    sValidator('param', type({ organization_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/emissions',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'project_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'billing_group_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'starting_time?': 'string',
        'ending_time?': 'string',
        'granularity?': "'day' | 'month'",
        'group_by?': "'none' | 'project' | 'billing_group'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    sValidator('param', type({ organization_id: 'string', payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', CreditCardCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', type({ organization_id: 'string', payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    sValidator('param', type({ organization_id: 'string', payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    sValidator('param', type({ organization_id: 'string', payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/payment-methods',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpcs',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpcs',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationVpcCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    sValidator('json', OrganizationVpcUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    sValidator('json', OrganizationVpcPeeringConnectionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        organization_vpc_id: 'string',
        peering_connection_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        organization_vpc_id: 'string',
        peering_connection_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    sValidator('json', OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2RequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    sValidator('param', type({ organization_id: 'string', organization_vpc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/authentication',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationAuthenticationConfigUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/billing-report',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationBillingReportReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        recursive: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/event-logs',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access',
    sValidator('param', type({ organization_id: 'string' })),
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
        'resource_name?': 'string',
        'owner_user_group_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/governance/access',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationGovernanceAccessCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    sValidator('param', type({ organization_id: 'string', access_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', type({ organization_id: 'string', access_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    sValidator('param', type({ organization_id: 'string', access_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationIPAllowListSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/projects',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('query', type({ 'billing_group_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/projects',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationProjectsCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', type({ organization_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', type({ organization_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    sValidator('param', type({ organization_id: 'string', project_id: 'string' })),
    sValidator('json', OrganizationProjectsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    sValidator(
      'param',
      type({ organization_id: 'string', project_id: 'string', service_id: 'string' }),
    ),
    sValidator('json', OrganizationServiceLogCountsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    sValidator(
      'param',
      type({ organization_id: 'string', project_id: 'string', service_id: 'string' }),
    ),
    sValidator('json', OrganizationServiceLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', type({ organization_id: 'string', user_email: 'string' })),
    sValidator('json', OrganizationUserInvitationAcceptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    sValidator('param', type({ organization_id: 'string', user_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/invitation',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/invitation',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', OrganizationUserInviteRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    sValidator('param', type({ organization_id: 'string', project_id: 'string' })),
    sValidator('json', ProjectEventLogsDownloadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    sValidator('param', type({ organization_id: 'string', project_id: 'string' })),
    sValidator('json', ProjectEventLogsGetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        vcs_integration_id: 'string',
        remote_repository_id: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        vcs_integration_id: 'string',
        remote_repository_id: 'string',
        commit_sha: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        vcs_integration_id: 'string',
        remote_repository_id: 'string',
        commit_sha: 'string',
      }),
    ),
    sValidator('json', VcsIntegrationRepositoryFileScanRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    sValidator('param', type({ organization_id: 'string', vcs_integration_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 30 & number.integer <= 100'),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
      }),
    ),
    sValidator('json', PermissionsSetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        resource_type: "'project' | 'organization' | 'organization_unit'",
        resource_id: 'string',
      }),
    ),
    sValidator('json', PermissionsUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', type({ organization_id: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    sValidator('param', type({ organization_id: 'string', project: 'string' })),
    sValidator('json', ManagedAgentsAgentCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    sValidator('param', type({ organization_id: 'string', project: 'string', agent_id: 'string' })),
    sValidator('json', ManagedAgentsAgentScheduleCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        schedule_id: 'string',
      }),
    ),
    sValidator('json', ManagedAgentsAgentScheduleUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    sValidator('param', type({ organization_id: 'string', project: 'string', agent_id: 'string' })),
    sValidator('json', ManagedAgentsAgentUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    sValidator(
      'param',
      type({ organization_id: 'string', project: 'string', environment: 'string' }),
    ),
    sValidator('json', ManagedAgentsEnvIntegrationCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    sValidator('param', type({ organization_id: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        session_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        project: 'string',
        agent_id: 'string',
        session_id: 'string',
      }),
    ),
    sValidator('json', ManagedAgentsMessageSendRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator('param', type({ organization_id: 'string', project: 'string', agent_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    sValidator('param', type({ organization_id: 'string', project: 'string', agent_id: 'string' })),
    sValidator('json', ManagedAgentsSessionCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', type({ organization_id: 'string' })),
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
        'source_project_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
        'source_service_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'destination_project_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
        'destination_service_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', UpgradePipelineStepCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    sValidator(
      'param',
      type({
        organization_id: 'string',
        step_id: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    sValidator('json', UpgradePipelineStepUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    sValidator('json', OrganizationUserUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_application_users?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:organization_id/user/:member_user_id/reset_password',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    sValidator(
      'param',
      type({ organization_id: 'string', member_user_id: 'string', token_prefix: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    sValidator('param', type({ organization_id: 'string', member_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
