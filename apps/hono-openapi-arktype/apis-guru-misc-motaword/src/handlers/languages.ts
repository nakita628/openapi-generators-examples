import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    description: 'Get a list of supported languages',
    operationId: 'getLanguages',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(LanguageSchema).array()) } },
        description: 'A list of supported languages',
      },
    },
    security: [],
    summary: 'List of supported languages',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
