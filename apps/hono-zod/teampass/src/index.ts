import { Hono } from 'hono'
import {
  authHandler,
  authorizeHandler,
  authorizeTokenHandler,
  devicePairingHandler,
  folderHandler,
  itemHandler,
  miscHandler,
  offlineVaultHandler,
  openapiJsonHandler,
  secureSendHandler,
  userHandler,
  webauthnHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', authorizeHandler)
  .route('/', authorizeTokenHandler)
  .route('/', devicePairingHandler)
  .route('/', folderHandler)
  .route('/', itemHandler)
  .route('/', miscHandler)
  .route('/', offlineVaultHandler)
  .route('/', openapiJsonHandler)
  .route('/', secureSendHandler)
  .route('/', userHandler)
  .route('/', webauthnHandler)

export default app
