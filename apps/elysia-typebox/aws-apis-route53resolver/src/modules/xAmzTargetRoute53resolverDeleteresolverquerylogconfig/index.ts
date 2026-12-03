import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ArnSchema,
  CountSchema,
  CreatorRequestIdSchema,
  DeleteResolverQueryLogConfigRequestSchema,
  DeleteResolverQueryLogConfigResponseSchema,
  DestinationArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverQueryLogConfigSchema,
  ResolverQueryLogConfigNameSchema,
  ResolverQueryLogConfigStatusSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ShareStatusSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDeleteresolverquerylogconfigModel } from './model'

export const xAmzTargetRoute53resolverDeleteresolverquerylogconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    Count: CountSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DeleteResolverQueryLogConfigRequest: DeleteResolverQueryLogConfigRequestSchema,
    DeleteResolverQueryLogConfigResponse: DeleteResolverQueryLogConfigResponseSchema,
    DestinationArn: DestinationArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverQueryLogConfig: ResolverQueryLogConfigSchema,
    ResolverQueryLogConfigName: ResolverQueryLogConfigNameSchema,
    ResolverQueryLogConfigStatus: ResolverQueryLogConfigStatusSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ShareStatus: ShareStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverDeleteresolverquerylogconfigModel.DeleteResolverQueryLogConfigHeaders,
    body: 'DeleteResolverQueryLogConfigRequest',
    response: {
      200: 'DeleteResolverQueryLogConfigResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InvalidRequestException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a query logging configuration. When you delete a configuration, Resolver stops logging DNS queries for all of the Amazon VPCs that are associated with the configuration. This also applies if the query logging configuration is shared with other Amazon Web Services accounts, and the other accounts have associated VPCs with the shared configuration.</p> <p>Before you can delete a query logging configuration, you must first disassociate all VPCs from the configuration. See <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>.</p> <p>If you used Resource Access Manager (RAM) to share a query logging configuration with other accounts, you must stop sharing the configuration before you can delete a configuration. The accounts that you shared the configuration with can first disassociate VPCs that they associated with the configuration, but that\'s not necessary. If you stop sharing the configuration, those VPCs are automatically disassociated from the configuration.</p>',
      operationId: 'DeleteResolverQueryLogConfig',
    },
  })
