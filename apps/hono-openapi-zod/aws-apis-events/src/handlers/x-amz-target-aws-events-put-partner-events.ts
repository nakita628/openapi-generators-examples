import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.PutPartnerEvents'),
    }),
  ),
  validator('json', PutPartnerEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
