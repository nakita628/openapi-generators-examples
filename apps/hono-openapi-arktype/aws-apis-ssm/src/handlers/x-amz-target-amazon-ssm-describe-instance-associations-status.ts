import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  DescribeInstanceAssociationsStatusResultSchema,
  DescribeInstanceAssociationsStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstanceAssociationsStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
  describeRoute({
    operationId: 'DescribeInstanceAssociationsStatus',
    description: 'The status of the associations for the managed node(s).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInstanceAssociationsStatusResultSchema) },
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
      'x-amz-target': "'AmazonSSM.DescribeInstanceAssociationsStatus'",
    }),
  ),
  validator('json', DescribeInstanceAssociationsStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
