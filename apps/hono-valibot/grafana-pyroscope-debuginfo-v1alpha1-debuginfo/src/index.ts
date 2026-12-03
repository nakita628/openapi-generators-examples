import { Hono } from 'hono'
import { debuginfoV1alpha1DebuginfoServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', debuginfoV1alpha1DebuginfoServiceHandler)

export default app
