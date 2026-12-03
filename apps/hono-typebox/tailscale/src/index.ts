import { Hono } from 'hono'
import {
  deviceHandler,
  deviceInvitesHandler,
  organizationsHandler,
  postureHandler,
  tailnetHandler,
  userInvitesHandler,
  usersHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', deviceHandler)
  .route('/', deviceInvitesHandler)
  .route('/', organizationsHandler)
  .route('/', postureHandler)
  .route('/', tailnetHandler)
  .route('/', userInvitesHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)

export default app
