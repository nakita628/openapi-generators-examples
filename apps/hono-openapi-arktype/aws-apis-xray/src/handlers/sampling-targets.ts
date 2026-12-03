import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetSamplingTargetsResultSchema,
  SamplingStatisticsDocumentSchema,
} from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
  describeRoute({
    operationId: 'GetSamplingTargets',
    description:
      'Requests a sampling quota for rules that the service is using to sample requests. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSamplingTargetsResultSchema) } },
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
  validator(
    'json',
    type({
      SamplingStatisticsDocuments: type(type(SamplingStatisticsDocumentSchema).array())
        .and(type('unknown[] <= 25'))
        .describe('Information about rules that the service is using to sample requests.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
