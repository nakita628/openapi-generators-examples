import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    summary: 'Get all languages',
    description: 'This method returns all the video languages that Vimeo supports.',
    operationId: 'get_languages',
    tags: ['Videos\\Languages'],
    responses: {
      '200': {
        description: 'The languages were returned.',
        content: {
          'application/vnd.vimeo.language+json': { schema: resolver(z.array(LanguageSchema)) },
        },
      },
    },
  }),
  validator('query', z.object({ filter: z.literal('texttracks').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
