import { Hono } from 'hono'
import {
  graphHandler,
  graphsHandler,
  invitationHandler,
  invitationsHandler,
  membershipHandler,
  orgsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', graphHandler)
  .route('/', graphsHandler)
  .route('/', invitationHandler)
  .route('/', invitationsHandler)
  .route('/', membershipHandler)
  .route('/', orgsHandler)
  .route('/', tagsHandler)

export default app
