import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ListVpcIngressConnectionsResponseSchema,
  ListVpcIngressConnectionsRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerListVpcIngressConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
  describeRoute({
    operationId: 'ListVpcIngressConnections',
    description:
      'Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListVpcIngressConnectionsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AppRunner.ListVpcIngressConnections'),
    }),
  ),
  validator('json', ListVpcIngressConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
