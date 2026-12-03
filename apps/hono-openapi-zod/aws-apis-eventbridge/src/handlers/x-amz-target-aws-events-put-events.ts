import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  PutEventsResponseSchema,
  PutEventsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsPutEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutEvents',
  describeRoute({
    operationId: 'PutEvents',
    description:
      '<p>Sends custom events to Amazon EventBridge so that they can be matched to rules.</p> <note> <p>PutEvents will only process nested JSON up to 1100 levels deep.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutEventsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.PutEvents'),
    }),
  ),
  validator('json', PutEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
