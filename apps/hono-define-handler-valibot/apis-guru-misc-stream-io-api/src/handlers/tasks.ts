import { Hono } from 'hono'
import { getTasksIdHandler } from '../routes'

export const tasksHandler = new Hono().get(
  '/tasks/:id',
  getTasksIdHandler(async (c) => { throw new Error('Not implemented') }),
)
