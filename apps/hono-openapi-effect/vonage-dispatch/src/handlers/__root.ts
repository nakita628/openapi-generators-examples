import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, ResponseSchema, CreateWorkflowSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    operationId: 'createWorkflow',
    responses: {
      '202': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
        },
        description: 'Accepted',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Bad Request',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Create a workflow',
  }),
  validator('json', Schema.toStandardSchemaV1(CreateWorkflowSchema)),
  (c) => { throw new Error('Not implemented') },
)
