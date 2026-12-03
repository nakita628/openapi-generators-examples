import { Elysia } from 'elysia'
import { APIErrorSchema, ErrorResultSchema, GetTaskResponseSchema } from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ErrorResult: ErrorResultSchema,
    GetTaskResponse: GetTaskResponseSchema,
  })
  .get('/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTaskParams,
    response: { 200: 'GetTaskResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Tasks'],
      summary: 'Get status of a task',
      description: 'Gets status of a task',
      operationId: 'GetTask',
    },
  })
