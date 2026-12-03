import { Hono } from 'hono'
import { rootHandler, insHandler, ntp1Handler, testnetHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', insHandler)
  .route('/', ntp1Handler)
  .route('/', testnetHandler)

export default app
