import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListActionTypesOutputSchema,
  ListActionTypesInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709ListActionTypesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
  describeRoute({
    operationId: 'ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListActionTypesOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodePipeline_20150709.ListActionTypes'",
    }),
  ),
  validator('json', ListActionTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
