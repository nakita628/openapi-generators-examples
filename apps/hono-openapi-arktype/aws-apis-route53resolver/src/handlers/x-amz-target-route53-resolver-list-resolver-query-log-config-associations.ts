import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListResolverQueryLogConfigAssociationsResponseSchema,
  ListResolverQueryLogConfigAssociationsRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    describeRoute({
      operationId: 'ListResolverQueryLogConfigAssociations',
      description:
        'Lists information about associations between Amazon VPCs and query logging configurations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListResolverQueryLogConfigAssociationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.ListResolverQueryLogConfigAssociations'",
      }),
    ),
    validator('json', ListResolverQueryLogConfigAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
