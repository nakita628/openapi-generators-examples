import { Hono } from 'hono'
import { batchHandler, imagesHandler, qrcodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', batchHandler).route('/', imagesHandler).route('/', qrcodeHandler)

export default app
