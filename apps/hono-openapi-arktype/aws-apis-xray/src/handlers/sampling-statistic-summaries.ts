import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'NextToken?': 'string' })),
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
  validator('json', type({ 'NextToken?': type('string').describe('Pagination token.') })),
  (c) => { throw new Error('Not implemented') },
)
