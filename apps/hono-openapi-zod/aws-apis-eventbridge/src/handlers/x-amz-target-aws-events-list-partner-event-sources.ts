import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.ListPartnerEventSources'),
    }),
  ),
  validator('json', ListPartnerEventSourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
