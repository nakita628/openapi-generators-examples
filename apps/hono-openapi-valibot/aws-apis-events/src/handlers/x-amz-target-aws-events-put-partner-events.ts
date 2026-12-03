import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  PutPartnerEventsResponseSchema,
  PutPartnerEventsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsPutPartnerEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
  describeRoute({
    operationId: 'PutPartnerEvents',
    description:
      "This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutPartnerEventsResponseSchema) } },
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
      'x-amz-target': v.literal('AWSEvents.PutPartnerEvents'),
    }),
  ),
  validator('json', PutPartnerEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
