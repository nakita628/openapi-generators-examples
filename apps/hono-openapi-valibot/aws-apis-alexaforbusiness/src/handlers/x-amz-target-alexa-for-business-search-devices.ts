import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchDevicesResponseSchema, SearchDevicesRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchDevicesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
  describeRoute({
    operationId: 'SearchDevices',
    description: 'Searches devices and lists the ones that meet a set of filter criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchDevicesResponseSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.SearchDevices'),
    }),
  ),
  validator('json', SearchDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
