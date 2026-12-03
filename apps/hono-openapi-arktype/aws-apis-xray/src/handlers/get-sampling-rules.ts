import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetSamplingRulesResultSchema,
} from '../components'

export const getSamplingRulesHandler = new Hono().post(
  '/GetSamplingRules',
  describeRoute({
    operationId: 'GetSamplingRules',
    description: 'Retrieves all sampling rules.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSamplingRulesResultSchema) } },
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
