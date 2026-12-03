import { Hono } from 'hono'
import { notesHandler, tasksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', notesHandler).route('/', tasksHandler)

export default app
