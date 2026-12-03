import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponseSchema, ErrorSlowDownSchema, TranslateSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(TranslateSchema) } },
        description: 'Translated text',
      },
      '400': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Invalid request',
      },
      '403': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Banned',
      },
      '429': {
        content: { '*/*': { schema: resolver(ErrorSlowDownSchema) } },
        description: 'Slow down',
      },
      '500': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Translation error',
      },
    },
    summary: 'Translate text from a language to another',
    tags: ['translate'],
  }),
  validator(
    'form',
    v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
