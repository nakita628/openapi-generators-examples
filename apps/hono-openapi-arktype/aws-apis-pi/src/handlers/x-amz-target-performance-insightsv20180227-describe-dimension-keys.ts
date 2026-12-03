import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeDimensionKeysResponseSchema,
  DescribeDimensionKeysRequestSchema,
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
  describeRoute({
    operationId: 'DescribeDimensionKeys',
    description:
      '<p>For a specific time period, retrieve the top <code>N</code> dimension keys for a metric. </p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDimensionKeysResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
      'x-amz-target': "'PerformanceInsightsv20180227.DescribeDimensionKeys'",
    }),
  ),
  validator('json', DescribeDimensionKeysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
