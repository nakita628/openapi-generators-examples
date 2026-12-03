import { Hono } from 'hono'
import { fileStorageHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', fileStorageHandler)

export default app
