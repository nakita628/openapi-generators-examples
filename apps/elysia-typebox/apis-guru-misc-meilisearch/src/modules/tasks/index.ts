import { Elysia, t } from 'elysia'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.getAllTasksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description: 'Get all tasks',
      operationId: 'getAllTasks',
    },
  })
  .delete('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.deleteTasksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete tasks',
      description: 'Delete tasks',
      operationId: 'deleteTasks',
    },
  })
  .get('/tasks/0', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Get one task',
      description: 'Get one task',
      operationId: 'getOneTask',
    },
  })
  .post('/tasks/cancel', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.cancelTasksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Cancel tasks',
      description: 'Cancel tasks',
      operationId: 'cancelTasks',
    },
  })
