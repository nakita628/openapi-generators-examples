import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  DescribeResourcePolicyResponseSchema,
  DescribeResourcePolicyRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
  describeRoute({
    operationId: 'DescribeResourcePolicy',
    description:
      'Retrieves a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('NetworkFirewall_20201112.DescribeResourcePolicy'),
    }),
  ),
  validator('json', DescribeResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
