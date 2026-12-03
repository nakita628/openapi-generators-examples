import { Hono } from 'hono'
import { postQuantumTasksHandler } from '../routes'

export const quantumTasksHandler = new Hono().post(
  '/quantum-tasks',
  postQuantumTasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
