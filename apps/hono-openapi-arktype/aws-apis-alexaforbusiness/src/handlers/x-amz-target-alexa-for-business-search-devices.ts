import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AlexaForBusiness.SearchDevices'",
    }),
  ),
  validator('json', SearchDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
