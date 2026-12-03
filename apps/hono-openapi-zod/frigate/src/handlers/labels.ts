import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ camera: z.string().default('').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
