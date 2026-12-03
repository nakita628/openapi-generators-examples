import { Elysia } from 'elysia'
import { ErrorBaseSchema, GetTaskResponseSchema, TaskStatusSchema } from '../../components/schemas'
import { WaitforapptaskModel } from './model'

export const waitforapptask = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    GetTaskResponse: GetTaskResponseSchema,
    TaskStatus: TaskStatusSchema,
  })
  .get('/waitForAppTask', ({ query }) => { throw new Error('Not implemented') }, {
    query: WaitforapptaskModel.waitForAppTaskQuery,
    response: { 200: 'GetTaskResponse', 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Wait for application-level operation to complete',
      description: 'Wait for a application-level task to complete.',
      operationId: 'waitForAppTask',
    },
  })
