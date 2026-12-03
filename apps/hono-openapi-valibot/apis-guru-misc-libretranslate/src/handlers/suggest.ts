import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('form', v.pipe(v.string(), v.metadata({ examples: ['es'] }))),
  (c) => { throw new Error('Not implemented') },
)
