import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateResolverQueryLogConfigRequestSchema,
  AssociateResolverQueryLogConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResolverQueryLogConfigAssociationSchema,
  ResolverQueryLogConfigAssociationErrorSchema,
  ResolverQueryLogConfigAssociationErrorMessageSchema,
  ResolverQueryLogConfigAssociationStatusSchema,
  ResourceExistsExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverAssociateresolverquerylogconfigModel } from './model'

export const xAmzTargetRoute53resolverAssociateresolverquerylogconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateResolverQueryLogConfigRequest: AssociateResolverQueryLogConfigRequestSchema,
    AssociateResolverQueryLogConfigResponse: AssociateResolverQueryLogConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResolverQueryLogConfigAssociation: ResolverQueryLogConfigAssociationSchema,
    ResolverQueryLogConfigAssociationError: ResolverQueryLogConfigAssociationErrorSchema,
    ResolverQueryLogConfigAssociationErrorMessage:
      ResolverQueryLogConfigAssociationErrorMessageSchema,
    ResolverQueryLogConfigAssociationStatus: ResolverQueryLogConfigAssociationStatusSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverAssociateresolverquerylogconfigModel.AssociateResolverQueryLogConfigHeaders,
      body: 'AssociateResolverQueryLogConfigRequest',
      response: {
        200: 'AssociateResolverQueryLogConfigResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'InvalidRequestException',
        483: 'ResourceExistsException',
        484: 'LimitExceededException',
        485: 'InternalServiceErrorException',
        486: 'ThrottlingException',
        487: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one <code>AssociateResolverQueryLogConfig</code> request for each VPC.</p> <note> <p>The VPCs that you associate with a query logging configuration must be in the same Region as the configuration.</p> </note> <p>To remove a VPC from a query logging configuration, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>. </p>',
        operationId: 'AssociateResolverQueryLogConfig',
      },
    },
  )
