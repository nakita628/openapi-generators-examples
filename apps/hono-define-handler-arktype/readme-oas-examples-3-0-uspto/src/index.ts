import { Hono } from 'hono'
import { rootHandler, datasetHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', datasetHandler)

export default app
