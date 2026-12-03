import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    operationId: 'get_languages',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.language+json': { schema: resolver(type(LanguageSchema).array()) },
        },
        description: 'The languages were returned.',
      },
    },
    summary: 'Get all languages',
    tags: ['Videos\\Languages'],
  }),
  validator('query', type({ 'filter?': "'texttracks'" })),
  (c) => { throw new Error('Not implemented') },
)
