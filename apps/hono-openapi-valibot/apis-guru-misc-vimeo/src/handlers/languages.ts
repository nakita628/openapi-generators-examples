import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    operationId: 'get_languages',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.language+json': { schema: resolver(v.array(LanguageSchema)) },
        },
        description: 'The languages were returned.',
      },
    },
    summary: 'Get all languages',
    tags: ['Videos\\Languages'],
  }),
  validator('query', v.partial(v.object({ filter: v.literal('texttracks') }))),
  (c) => { throw new Error('Not implemented') },
)
