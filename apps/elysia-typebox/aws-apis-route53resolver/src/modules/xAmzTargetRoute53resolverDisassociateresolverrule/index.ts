import { Elysia } from 'elysia'
import {
  DisassociateResolverRuleRequestSchema,
  DisassociateResolverRuleResponseSchema,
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
import { XAmzTargetRoute53resolverDisassociateresolverruleModel } from './model'

export const xAmzTargetRoute53resolverDisassociateresolverrule = new Elysia()
  .model({
    DisassociateResolverRuleRequest: DisassociateResolverRuleRequestSchema,
    DisassociateResolverRuleResponse: DisassociateResolverRuleResponseSchema,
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
  .post('/#X-Amz-Target=Route53Resolver.DisassociateResolverRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverDisassociateresolverruleModel.DisassociateResolverRuleHeaders,
    body: 'DisassociateResolverRuleRequest',
    response: {
      200: 'DisassociateResolverRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the association between a specified Resolver rule and a specified VPC.</p> <important> <p>If you disassociate a Resolver rule from a VPC, Resolver stops forwarding DNS queries for the domain name that you specified in the Resolver rule. </p> </important>',
      operationId: 'DisassociateResolverRule',
    },
  })
