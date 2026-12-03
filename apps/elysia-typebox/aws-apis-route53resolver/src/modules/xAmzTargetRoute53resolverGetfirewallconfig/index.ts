import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  FirewallConfigSchema,
  FirewallFailOpenStatusSchema,
  GetFirewallConfigRequestSchema,
  GetFirewallConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetfirewallconfigModel } from './model'

export const xAmzTargetRoute53resolverGetfirewallconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    FirewallConfig: FirewallConfigSchema,
    FirewallFailOpenStatus: FirewallFailOpenStatusSchema,
    GetFirewallConfigRequest: GetFirewallConfigRequestSchema,
    GetFirewallConfigResponse: GetFirewallConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetFirewallConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetfirewallconfigModel.GetFirewallConfigHeaders,
    body: 'GetFirewallConfigRequest',
    response: {
      200: 'GetFirewallConfigResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
      operationId: 'GetFirewallConfig',
    },
  })
