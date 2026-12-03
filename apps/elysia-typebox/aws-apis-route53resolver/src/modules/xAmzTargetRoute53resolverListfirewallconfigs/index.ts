import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  FirewallConfigSchema,
  FirewallConfigListSchema,
  FirewallFailOpenStatusSchema,
  InternalServiceErrorExceptionSchema,
  ListFirewallConfigsMaxResultSchema,
  ListFirewallConfigsRequestSchema,
  ListFirewallConfigsResponseSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewallconfigsModel } from './model'

export const xAmzTargetRoute53resolverListfirewallconfigs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    FirewallConfig: FirewallConfigSchema,
    FirewallConfigList: FirewallConfigListSchema,
    FirewallFailOpenStatus: FirewallFailOpenStatusSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListFirewallConfigsMaxResult: ListFirewallConfigsMaxResultSchema,
    ListFirewallConfigsRequest: ListFirewallConfigsRequestSchema,
    ListFirewallConfigsResponse: ListFirewallConfigsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListFirewallConfigs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListfirewallconfigsModel.ListFirewallConfigsQuery,
    headers: XAmzTargetRoute53resolverListfirewallconfigsModel.ListFirewallConfigsHeaders,
    body: 'ListFirewallConfigsRequest',
    response: {
      200: 'ListFirewallConfigsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. </p> <p>A single call might return only a partial list of the configurations. For information, see <code>MaxResults</code>. </p>',
      operationId: 'ListFirewallConfigs',
    },
  })
