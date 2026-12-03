import { Hono } from 'hono'
import { imagesHandler, passportsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', imagesHandler).route('/', passportsHandler)

export default app
