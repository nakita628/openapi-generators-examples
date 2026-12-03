import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceExistsExceptionSchema,
  AssociateResolverQueryLogConfigResponseSchema,
  AssociateResolverQueryLogConfigRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
  describeRoute({
    operationId: 'AssociateResolverQueryLogConfig',
    description:
      '<p>Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one <code>AssociateResolverQueryLogConfig</code> request for each VPC.</p> <note> <p>The VPCs that you associate with a query logging configuration must be in the same Region as the configuration.</p> </note> <p>To remove a VPC from a query logging configuration, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateResolverQueryLogConfigResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceExistsException',
        content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '486': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '487': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.AssociateResolverQueryLogConfig'),
    }),
  ),
  validator('json', AssociateResolverQueryLogConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
