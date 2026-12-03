import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceContentionFaultSchema,
  DescribeMetricCollectionTypesAnswerSchema,
} from '../components'

export const actionDescribeMetricCollectionTypesHandler = new Hono()
  .get(
    '/#Action=DescribeMetricCollectionTypes',
    describeRoute({
      operationId: 'GET_DescribeMetricCollectionTypes',
      description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeMetricCollectionTypesAnswerSchema) } },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeMetricCollectionTypes',
    describeRoute({
      operationId: 'POST_DescribeMetricCollectionTypes',
      description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeMetricCollectionTypesAnswerSchema) } },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DescribeMetricCollectionTypes'", Version: "'2011-01-01'" }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
