import { Elysia } from 'elysia'
import {
  GetResolverRuleAssociationRequestSchema,
  GetResolverRuleAssociationResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NameSchema,
  ResolverRuleAssociationSchema,
  ResolverRuleAssociationStatusSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverruleassociationModel } from './model'

export const xAmzTargetRoute53resolverGetresolverruleassociation = new Elysia()
  .model({
    GetResolverRuleAssociationRequest: GetResolverRuleAssociationRequestSchema,
    GetResolverRuleAssociationResponse: GetResolverRuleAssociationResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Name: NameSchema,
    ResolverRuleAssociation: ResolverRuleAssociationSchema,
    ResolverRuleAssociationStatus: ResolverRuleAssociationStatusSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverGetresolverruleassociationModel.GetResolverRuleAssociationHeaders,
    body: 'GetResolverRuleAssociationRequest',
    response: {
      200: 'GetResolverRuleAssociationResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>. ',
      operationId: 'GetResolverRuleAssociation',
    },
  })
