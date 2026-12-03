import { Hono } from 'hono'
import { doubleclicksearchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', doubleclicksearchHandler)

export default app
