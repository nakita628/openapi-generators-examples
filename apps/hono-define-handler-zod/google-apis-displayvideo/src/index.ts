import { Hono } from 'hono'
import { downloadHandler, mediaHandler, v2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', downloadHandler).route('/', mediaHandler).route('/', v2Handler)

export default app
