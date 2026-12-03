import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { RequestSchema, ResponseSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ResponseSchema) } },
        description: 'Successful IP geolocation',
      },
      '401': { description: 'Invalid authentication.' },
      '403': { description: 'Monthly quota exceeded.' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Geolocate a given IP address',
    tags: ['Main'],
  }),
  validator('json', RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
