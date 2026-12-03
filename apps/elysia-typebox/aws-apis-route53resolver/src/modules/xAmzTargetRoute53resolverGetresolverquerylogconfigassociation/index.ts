import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetResolverQueryLogConfigAssociationRequestSchema,
  GetResolverQueryLogConfigAssociationResponseSchema,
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
import { XAmzTargetRoute53resolverGetresolverquerylogconfigassociationModel } from './model'

export const xAmzTargetRoute53resolverGetresolverquerylogconfigassociation = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetResolverQueryLogConfigAssociationRequest: GetResolverQueryLogConfigAssociationRequestSchema,
    GetResolverQueryLogConfigAssociationResponse:
      GetResolverQueryLogConfigAssociationResponseSchema,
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
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverGetresolverquerylogconfigassociationModel.GetResolverQueryLogConfigAssociationHeaders,
      body: 'GetResolverQueryLogConfigAssociationRequest',
      response: {
        200: 'GetResolverQueryLogConfigAssociationResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidRequestException',
        482: 'InvalidParameterException',
        483: 'InternalServiceErrorException',
        484: 'ThrottlingException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC.',
        operationId: 'GetResolverQueryLogConfigAssociation',
      },
    },
  )
