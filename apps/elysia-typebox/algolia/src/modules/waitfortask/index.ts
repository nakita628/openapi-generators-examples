import { Elysia } from 'elysia'
import { ErrorBaseSchema, GetTaskResponseSchema, TaskStatusSchema } from '../../components/schemas'
import { WaitfortaskModel } from './model'

export const waitfortask = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    GetTaskResponse: GetTaskResponseSchema,
    TaskStatus: TaskStatusSchema,
  })
  .get('/waitForTask', ({ query }) => { throw new Error('Not implemented') }, {
    query: WaitfortaskModel.waitForTaskQuery,
    response: { 200: 'GetTaskResponse', 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Wait for operation to complete',
      description:
        'Wait for a task to complete to ensure synchronized index updates.\n\nAll Algolia write operations are asynchronous. When you make a request for a write operation, for example, to add or update records in your index, Algolia creates a task on a queue and returns a taskID. The task itself runs separately, depending on the server load.\n',
      operationId: 'waitForTask',
    },
  })
