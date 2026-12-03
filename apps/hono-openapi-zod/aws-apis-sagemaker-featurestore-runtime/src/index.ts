import { Hono } from 'hono'
import { batchGetRecordHandler, featureGroupHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', batchGetRecordHandler).route('/', featureGroupHandler)

export default app
