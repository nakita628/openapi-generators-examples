import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    operationId: 'get_languages',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.language+json': { schema: resolver(z.array(LanguageSchema)) },
        },
        description: 'The languages were returned.',
      },
    },
    summary: 'Get all languages',
    tags: ['Videos\\Languages'],
  }),
  validator('query', z.object({ filter: z.literal('texttracks').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
