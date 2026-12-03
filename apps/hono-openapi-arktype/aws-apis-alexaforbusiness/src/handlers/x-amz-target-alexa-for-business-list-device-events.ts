import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AlexaForBusiness.ListDeviceEvents'",
    }),
  ),
  validator('json', ListDeviceEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
