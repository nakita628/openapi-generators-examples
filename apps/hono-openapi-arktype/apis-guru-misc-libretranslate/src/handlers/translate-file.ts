import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, ErrorSlowDownSchema, TranslateFileSchema } from '../components'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(TranslateFileSchema) } },
        description: 'Translated file',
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
    summary: 'Translate file from a language to another',
    tags: ['translate'],
  }),
  validator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
