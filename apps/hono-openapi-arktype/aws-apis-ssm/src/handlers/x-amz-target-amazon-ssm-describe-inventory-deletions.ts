import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AmazonSSM.DescribeInventoryDeletions'",
    }),
  ),
  validator('json', DescribeInventoryDeletionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
