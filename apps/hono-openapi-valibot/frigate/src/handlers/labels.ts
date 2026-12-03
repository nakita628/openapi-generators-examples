import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema } from '../components'

export const labelsHandler = new Hono().get(
  '/labels',
  describeRoute({
    tags: ['App'],
    summary: 'Get Labels',
    operationId: 'get_labels_labels_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Any authenticated user.',
  }),
  validator('query', v.object({ camera: v.optional(v.string(), '') })),
  (c) => { throw new Error('Not implemented') },
)
