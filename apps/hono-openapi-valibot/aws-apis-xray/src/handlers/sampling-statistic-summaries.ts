import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetSamplingStatisticSummariesResultSchema,
} from '../components'

export const samplingStatisticSummariesHandler = new Hono().post(
  '/SamplingStatisticSummaries',
  describeRoute({
    operationId: 'GetSamplingStatisticSummaries',
    description: 'Retrieves information about recent sampling results for all sampling rules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetSamplingStatisticSummariesResultSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(v.object({ NextToken: v.pipe(v.string(), v.description('Pagination token.')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
