import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.PutPartnerEvents'",
    }),
  ),
  validator('json', PutPartnerEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
