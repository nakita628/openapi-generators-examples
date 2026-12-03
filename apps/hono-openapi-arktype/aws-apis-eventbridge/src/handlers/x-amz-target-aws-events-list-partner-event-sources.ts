import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  ListPartnerEventSourcesResponseSchema,
  ListPartnerEventSourcesRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListPartnerEventSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
  describeRoute({
    operationId: 'ListPartnerEventSources',
    description:
      'An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPartnerEventSourcesResponseSchema) },
        },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'OperationDisabledException',
        content: { 'application/json': { schema: resolver(OperationDisabledExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.ListPartnerEventSources'",
    }),
  ),
  validator('json', ListPartnerEventSourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
