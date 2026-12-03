import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  DescribeInstanceInformationResultSchema,
  DescribeInstanceInformationRequestSchema,
  InvalidInstanceInformationFilterValueSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstanceInformationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
  describeRoute({
    operationId: 'DescribeInstanceInformation',
    description:
      "<p>Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated.</p> <p>If you specify one or more node IDs, the operation returns information for those managed nodes. If you don't specify node IDs, it returns information for all your managed nodes. If you specify a node ID that isn't valid or a node that you don't own, you receive an error.</p> <note> <p>The <code>IamRole</code> field returned for this API operation is the Identity and Access Management (IAM) role assigned to on-premises managed nodes. This operation does not return the IAM role for EC2 instances.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInstanceInformationResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '483': {
        description: 'InvalidInstanceInformationFilterValue',
        content: {
          'application/json': { schema: resolver(InvalidInstanceInformationFilterValueSchema) },
        },
      },
      '484': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribeInstanceInformation'),
    }),
  ),
  validator('json', DescribeInstanceInformationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
