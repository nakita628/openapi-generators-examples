import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ListTerminologiesResponseSchema,
  ListTerminologiesRequestSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701ListTerminologiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
  describeRoute({
    operationId: 'ListTerminologies',
    description: 'Provides a list of custom terminologies associated with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTerminologiesResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AWSShineFrontendService_20170701.ListTerminologies'",
    }),
  ),
  validator('json', ListTerminologiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
