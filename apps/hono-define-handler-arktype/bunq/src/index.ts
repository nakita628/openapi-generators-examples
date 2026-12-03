import { Hono } from 'hono'
import {
  attachmentPublicHandler,
  avatarHandler,
  deviceHandler,
  deviceServerHandler,
  healthCheckHandler,
  installationHandler,
  paymentServiceProviderCredentialHandler,
  sandboxUserCompanyHandler,
  sandboxUserPersonHandler,
  serverErrorHandler,
  sessionHandler,
  sessionServerHandler,
  userHandler,
  userCompanyHandler,
  userPaymentServiceProviderHandler,
  userPersonHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', attachmentPublicHandler)
  .route('/', avatarHandler)
  .route('/', deviceHandler)
  .route('/', deviceServerHandler)
  .route('/', healthCheckHandler)
  .route('/', installationHandler)
  .route('/', paymentServiceProviderCredentialHandler)
  .route('/', sandboxUserCompanyHandler)
  .route('/', sandboxUserPersonHandler)
  .route('/', serverErrorHandler)
  .route('/', sessionHandler)
  .route('/', sessionServerHandler)
  .route('/', userHandler)
  .route('/', userCompanyHandler)
  .route('/', userPaymentServiceProviderHandler)
  .route('/', userPersonHandler)

export default app
