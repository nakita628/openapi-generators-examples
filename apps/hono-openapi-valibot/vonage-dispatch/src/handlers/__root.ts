import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErrorSchema, ResponseSchema, CreateWorkflowSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    operationId: 'createWorkflow',
    responses: {
      '202': {
        content: { 'application/json': { schema: resolver(ResponseSchema) } },
        description: 'Accepted',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Bad Request',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Create a workflow',
  }),
  validator('json', CreateWorkflowSchema),
  (c) => { throw new Error('Not implemented') },
)
