import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResultResponseSchema } from '../components'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  describeRoute({
    description: 'This GET-Method returns the URL where the result can downloaded from.',
    operationId: 'results_read',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResultResponseSchema)) },
        },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
      '403': { description: 'FORBIDDEN' },
    },
    summary: 'Get the result from image processing',
    tags: ['results'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ result_file_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
