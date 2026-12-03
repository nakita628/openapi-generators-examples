import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { LanguagesSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(LanguagesSchema) } },
        description: 'List of languages',
      },
    },
    summary: 'Retrieve list of supported languages',
    tags: ['translate'],
  }),
  (c) => { throw new Error('Not implemented') },
)
