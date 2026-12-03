import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, DevicePinnerSchema } from '../components'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      description: 'Retrieves information about an individual device pin.',
      operationId: 'get_device_pinners_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DevicePinnerSchema) } },
          description: 'Returns information about a single device pin.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get device pin',
      tags: ['Device pinners'],
    }),
    validator('param', v.object({ device_pinner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      description: 'Deletes an individual device pin.',
      operationId: 'delete_device_pinners_id',
      responses: {
        '204': { description: 'Returns an empty response when the pin has been deleted.' },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove device pin',
      tags: ['Device pinners'],
    }),
    validator('param', v.object({ device_pinner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
