import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ComicSchema } from '../components'

export const info0JsonHandler = new Hono().get(
  '/info.0.json',
  describeRoute({
    description: 'Fetch current comic and metadata.\n',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ComicSchema) } }, description: 'OK' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
