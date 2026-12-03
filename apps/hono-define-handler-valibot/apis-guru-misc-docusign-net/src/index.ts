import { Hono } from 'hono'
import { serviceInformationHandler, v21Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', serviceInformationHandler).route('/', v21Handler)

export default app
