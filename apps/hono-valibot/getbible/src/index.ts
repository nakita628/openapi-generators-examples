import { Hono } from 'hono'
import {
  abbreviationHandler,
  abbreviationJsonHandler,
  abbreviationShaHandler,
  checksumJsonHandler,
  checksumShaHandler,
  checksumTxtHandler,
  openapiJsonHandler,
  openapiShaHandler,
  translationsJsonHandler,
  translationsShaHandler,
  translationsTxtHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', checksumJsonHandler)
  .route('/', checksumShaHandler)
  .route('/', checksumTxtHandler)
  .route('/', openapiJsonHandler)
  .route('/', openapiShaHandler)
  .route('/', translationsJsonHandler)
  .route('/', translationsShaHandler)
  .route('/', translationsTxtHandler)
  .route('/', abbreviationHandler)
  .route('/', abbreviationJsonHandler)
  .route('/', abbreviationShaHandler)

export default app
