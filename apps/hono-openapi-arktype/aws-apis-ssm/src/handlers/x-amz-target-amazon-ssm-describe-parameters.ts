import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  InvalidFilterValueSchema,
  DescribeParametersResultSchema,
  DescribeParametersRequestSchema,
  InvalidFilterOptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeParameters',
  describeRoute({
    operationId: 'DescribeParameters',
    description:
      '<p>Get information about a parameter.</p> <p>Request results are returned on a best-effort basis. If you specify <code>MaxResults</code> in the request, the response includes information up to the limit specified. The number of items returned, however, can be between zero and the value of <code>MaxResults</code>. If the service reaches an internal limit while processing the results, it stops the operation and returns the matching values up to that point and a <code>NextToken</code>. You can specify the <code>NextToken</code> in a subsequent call to get the next set of results.</p> <important> <p>If you change the KMS key alias for the KMS key used to encrypt a parameter, then you must also update the key alias the parameter uses to reference KMS. Otherwise, <code>DescribeParameters</code> retrieves whatever the original key alias was referencing.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeParametersResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
      },
      '482': {
        description: 'InvalidFilterOption',
        content: { 'application/json': { schema: resolver(InvalidFilterOptionSchema) } },
      },
      '483': {
        description: 'InvalidFilterValue',
        content: { 'application/json': { schema: resolver(InvalidFilterValueSchema) } },
      },
      '484': {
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
      'x-amz-target': "'AmazonSSM.DescribeParameters'",
    }),
  ),
  validator('json', DescribeParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
