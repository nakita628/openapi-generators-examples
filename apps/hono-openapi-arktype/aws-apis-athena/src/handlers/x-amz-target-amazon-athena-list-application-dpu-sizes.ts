import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ListApplicationDPUSizesOutputSchema,
  ListApplicationDPUSizesInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListApplicationDpuSizesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
  describeRoute({
    operationId: 'ListApplicationDPUSizes',
    description:
      'Returns the supported DPU sizes for the supported application runtimes (for example, <code>Athena notebook version 1</code>). ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationDPUSizesOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.ListApplicationDPUSizes'",
    }),
  ),
  validator('json', ListApplicationDPUSizesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
