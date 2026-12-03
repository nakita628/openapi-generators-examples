import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ mediaTypeExtension: "'.json'", stateName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
