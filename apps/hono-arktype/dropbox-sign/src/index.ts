import { Hono } from 'hono'
import {
  accountHandler,
  apiAppHandler,
  apiKeyHandler,
  bulkSendJobHandler,
  documentHandler,
  embeddedHandler,
  faxHandler,
  faxLineHandler,
  oauthHandler,
  reportHandler,
  signatureRequestHandler,
  teamHandler,
  templateHandler,
  unclaimedDraftHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', apiAppHandler)
  .route('/', apiKeyHandler)
  .route('/', bulkSendJobHandler)
  .route('/', documentHandler)
  .route('/', embeddedHandler)
  .route('/', faxHandler)
  .route('/', faxLineHandler)
  .route('/', oauthHandler)
  .route('/', reportHandler)
  .route('/', signatureRequestHandler)
  .route('/', teamHandler)
  .route('/', templateHandler)
  .route('/', unclaimedDraftHandler)

export default app
