import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DisassociateResolverQueryLogConfigRequestSchema,
  DisassociateResolverQueryLogConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverQueryLogConfigAssociationSchema,
  ResolverQueryLogConfigAssociationErrorSchema,
  ResolverQueryLogConfigAssociationErrorMessageSchema,
  ResolverQueryLogConfigAssociationStatusSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDisassociateresolverquerylogconfigModel } from './model'

export const xAmzTargetRoute53resolverDisassociateresolverquerylogconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DisassociateResolverQueryLogConfigRequest: DisassociateResolverQueryLogConfigRequestSchema,
    DisassociateResolverQueryLogConfigResponse: DisassociateResolverQueryLogConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverQueryLogConfigAssociation: ResolverQueryLogConfigAssociationSchema,
    ResolverQueryLogConfigAssociationError: ResolverQueryLogConfigAssociationErrorSchema,
    ResolverQueryLogConfigAssociationErrorMessage:
      ResolverQueryLogConfigAssociationErrorMessageSchema,
    ResolverQueryLogConfigAssociationStatus: ResolverQueryLogConfigAssociationStatusSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverDisassociateresolverquerylogconfigModel.DisassociateResolverQueryLogConfigHeaders,
      body: 'DisassociateResolverQueryLogConfigRequest',
      response: {
        200: 'DisassociateResolverQueryLogConfigResponse',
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
          '<p>Disassociates a VPC from a query logging configuration.</p> <note> <p>Before you can delete a query logging configuration, you must first disassociate all VPCs from the configuration. If you used Resource Access Manager (RAM) to share a query logging configuration with other accounts, VPCs can be disassociated from the configuration in the following ways:</p> <ul> <li> <p>The accounts that you shared the configuration with can disassociate VPCs from the configuration.</p> </li> <li> <p>You can stop sharing the configuration.</p> </li> </ul> </note>',
        operationId: 'DisassociateResolverQueryLogConfig',
      },
    },
  )
