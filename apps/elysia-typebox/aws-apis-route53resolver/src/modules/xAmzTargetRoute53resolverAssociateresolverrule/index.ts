import { Elysia } from 'elysia'
import {
  AssociateResolverRuleRequestSchema,
  AssociateResolverRuleResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResolverRuleAssociationSchema,
  ResolverRuleAssociationStatusSchema,
  ResourceExistsExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverAssociateresolverruleModel } from './model'

export const xAmzTargetRoute53resolverAssociateresolverrule = new Elysia()
  .model({
    AssociateResolverRuleRequest: AssociateResolverRuleRequestSchema,
    AssociateResolverRuleResponse: AssociateResolverRuleResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResolverRuleAssociation: ResolverRuleAssociationSchema,
    ResolverRuleAssociationStatus: ResolverRuleAssociationStatusSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.AssociateResolverRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverAssociateresolverruleModel.AssociateResolverRuleHeaders,
    body: 'AssociateResolverRuleRequest',
    response: {
      200: 'AssociateResolverRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'LimitExceededException',
      483: 'InvalidParameterException',
      484: 'ResourceUnavailableException',
      485: 'ResourceExistsException',
      486: 'InternalServiceErrorException',
      487: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Associates a Resolver rule with a VPC. When you associate a rule with a VPC, Resolver forwards all DNS queries for the domain name that is specified in the rule and that originate in the VPC. The queries are forwarded to the IP addresses for the DNS resolvers that are specified in the rule. For more information about rules, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>. ',
      operationId: 'AssociateResolverRule',
    },
  })
