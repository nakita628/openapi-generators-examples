import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ObjectOfEverythingSchema } from '../components'

export const topLevelObjectHandler = new Hono().post(
  '/top-level-object/of-everything',
  describeRoute({
    summary: 'Object of Everything',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(ObjectOfEverythingSchema) } },
      },
    },
  }),
  validator('json', ObjectOfEverythingSchema),
  (c) => { throw new Error('Not implemented') },
)
