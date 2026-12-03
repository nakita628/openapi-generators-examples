import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  FirewallConfigSchema,
  FirewallFailOpenStatusSchema,
  InternalServiceErrorExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateFirewallConfigRequestSchema,
  UpdateFirewallConfigResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverUpdatefirewallconfigModel } from './model'

export const xAmzTargetRoute53resolverUpdatefirewallconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    FirewallConfig: FirewallConfigSchema,
    FirewallFailOpenStatus: FirewallFailOpenStatusSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFirewallConfigRequest: UpdateFirewallConfigRequestSchema,
    UpdateFirewallConfigResponse: UpdateFirewallConfigResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverUpdatefirewallconfigModel.UpdateFirewallConfigHeaders,
    body: 'UpdateFirewallConfigRequest',
    response: {
      200: 'UpdateFirewallConfigResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
      operationId: 'UpdateFirewallConfig',
    },
  })
