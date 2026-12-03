import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.ListPartnerEventSources'),
    }),
  ),
  validator('json', ListPartnerEventSourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
