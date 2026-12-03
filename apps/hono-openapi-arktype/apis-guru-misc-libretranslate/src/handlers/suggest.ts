import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, SuggestResponseSchema } from '../components'

export const suggestHandler = new Hono().post(
  '/suggest',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(SuggestResponseSchema) } },
        description: 'Success',
      },
      '403': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Not authorized',
      },
    },
    summary: 'Submit a suggestion to improve a translation',
    tags: ['feedback'],
  }),
  validator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
