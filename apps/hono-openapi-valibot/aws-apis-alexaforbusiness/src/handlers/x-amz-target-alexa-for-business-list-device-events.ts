import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ListDeviceEventsResponseSchema,
  ListDeviceEventsRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListDeviceEventsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
  describeRoute({
    operationId: 'ListDeviceEvents',
    description:
      'Lists the device event history, including device connection status, for up to 30 days.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeviceEventsResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AlexaForBusiness.ListDeviceEvents'),
    }),
  ),
  validator('json', ListDeviceEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
