import { Hono } from 'hono'
import { metastoreV1TenantServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', metastoreV1TenantServiceHandler)

export default app
