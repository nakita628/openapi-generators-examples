import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResultResponseSchema } from '../components'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  describeRoute({
    description: 'This GET-Method returns the URL where the result can downloaded from.',
    operationId: 'results_read',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ResultResponseSchema) } },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
      '403': { description: 'FORBIDDEN' },
    },
    summary: 'Get the result from image processing',
    tags: ['results'],
  }),
  validator('param', v.object({ result_file_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
