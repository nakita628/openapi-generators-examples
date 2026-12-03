import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StatePageSchema } from '../components'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': { content: { '*/*': { schema: resolver(StatePageSchema) } }, description: 'OK' },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator('param', z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
