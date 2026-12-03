import { Hono } from 'hono'
import {
  rootHandler,
  messengerHandler,
  providerHandler,
  viberServiceMsgHandler,
  whatsappHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', messengerHandler)
  .route('/', viberServiceMsgHandler)
  .route('/', whatsappHandler)
  .route('/', providerHandler)

export default app
