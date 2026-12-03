import { Hono } from 'hono'
import {
  accountHandler,
  actorsHandler,
  clientsHandler,
  defenderDevicesHandler,
  defenderPostureProvidersHandler,
  emailOtpAuthProvidersHandler,
  entraAuthProvidersHandler,
  entraDirectoriesHandler,
  githubAuthProvidersHandler,
  googleAuthProvidersHandler,
  googleDirectoriesHandler,
  groupsHandler,
  intuneDevicesHandler,
  intunePostureProvidersHandler,
  iruDevicesHandler,
  iruPostureProvidersHandler,
  logsHandler,
  oidcAuthProvidersHandler,
  oktaAuthProvidersHandler,
  oktaDirectoriesHandler,
  policiesHandler,
  postureFieldsHandler,
  resourcesHandler,
  santaDevicesHandler,
  santaPostureProvidersHandler,
  sentineloneDevicesHandler,
  sentinelonePostureProvidersHandler,
  sitesHandler,
  sophosDevicesHandler,
  sophosPostureProvidersHandler,
  x509AuthProviderHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', actorsHandler)
  .route('/', clientsHandler)
  .route('/', defenderDevicesHandler)
  .route('/', defenderPostureProvidersHandler)
  .route('/', emailOtpAuthProvidersHandler)
  .route('/', entraAuthProvidersHandler)
  .route('/', entraDirectoriesHandler)
  .route('/', githubAuthProvidersHandler)
  .route('/', googleAuthProvidersHandler)
  .route('/', googleDirectoriesHandler)
  .route('/', groupsHandler)
  .route('/', intuneDevicesHandler)
  .route('/', intunePostureProvidersHandler)
  .route('/', iruDevicesHandler)
  .route('/', iruPostureProvidersHandler)
  .route('/', logsHandler)
  .route('/', oidcAuthProvidersHandler)
  .route('/', oktaAuthProvidersHandler)
  .route('/', oktaDirectoriesHandler)
  .route('/', policiesHandler)
  .route('/', postureFieldsHandler)
  .route('/', resourcesHandler)
  .route('/', santaDevicesHandler)
  .route('/', santaPostureProvidersHandler)
  .route('/', sentineloneDevicesHandler)
  .route('/', sentinelonePostureProvidersHandler)
  .route('/', sitesHandler)
  .route('/', sophosDevicesHandler)
  .route('/', sophosPostureProvidersHandler)
  .route('/', x509AuthProviderHandler)

export default app
