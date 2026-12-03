import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AlexaForBusiness.SearchDevices'),
    }),
  ),
  validator('json', SearchDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
