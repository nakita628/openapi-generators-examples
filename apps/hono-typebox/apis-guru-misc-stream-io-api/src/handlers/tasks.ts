import { Hono } from 'hono'

export const tasksHandler = new Hono().get('/tasks/:id', (c) => { throw new Error('Not implemented') })
