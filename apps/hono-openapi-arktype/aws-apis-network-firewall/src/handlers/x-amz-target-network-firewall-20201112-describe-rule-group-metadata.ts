import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  DescribeRuleGroupMetadataResponseSchema,
  DescribeRuleGroupMetadataRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
  describeRoute({
    operationId: 'DescribeRuleGroupMetadata',
    description:
      'High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeRuleGroupMetadataResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'NetworkFirewall_20201112.DescribeRuleGroupMetadata'",
    }),
  ),
  validator('json', DescribeRuleGroupMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
