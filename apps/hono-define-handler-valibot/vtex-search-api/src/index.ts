import { Hono } from 'hono'
import { apiHandler, buscaautocompleteHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', buscaautocompleteHandler)

export default app
