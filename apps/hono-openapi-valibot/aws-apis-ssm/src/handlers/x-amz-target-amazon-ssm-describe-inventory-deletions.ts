import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribeInventoryDeletionsResultSchema,
  DescribeInventoryDeletionsRequestSchema,
  InvalidDeletionIdExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInventoryDeletionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
  describeRoute({
    operationId: 'DescribeInventoryDeletions',
    description: 'Describes a specific delete inventory operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInventoryDeletionsResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidDeletionIdException',
        content: { 'application/json': { schema: resolver(InvalidDeletionIdExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribeInventoryDeletions'),
    }),
  ),
  validator('json', DescribeInventoryDeletionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
