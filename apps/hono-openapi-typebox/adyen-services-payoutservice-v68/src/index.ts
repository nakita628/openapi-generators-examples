import { Hono } from 'hono'
import {
  confirmThirdPartyHandler,
  declineThirdPartyHandler,
  payoutHandler,
  storeDetailHandler,
  storeDetailAndSubmitThirdPartyHandler,
  submitThirdPartyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', confirmThirdPartyHandler)
  .route('/', declineThirdPartyHandler)
  .route('/', payoutHandler)
  .route('/', storeDetailHandler)
  .route('/', storeDetailAndSubmitThirdPartyHandler)
  .route('/', submitThirdPartyHandler)

export default app
