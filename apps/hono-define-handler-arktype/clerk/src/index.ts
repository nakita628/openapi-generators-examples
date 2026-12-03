import { Hono } from 'hono'
import {
  actorTokensHandler,
  adminPortalLinkTokensHandler,
  allowlistIdentifiersHandler,
  apiKeysHandler,
  betaFeaturesHandler,
  billingHandler,
  blocklistIdentifiersHandler,
  clientsHandler,
  commerceHandler,
  domainsHandler,
  emailAddressesHandler,
  enterpriseConnectionsHandler,
  instanceHandler,
  invitationsHandler,
  jwksHandler,
  jwtTemplatesHandler,
  logsHandler,
  m2mTokensHandler,
  machinesHandler,
  oauthApplicationsHandler,
  organizationDomainsHandler,
  organizationInvitationsHandler,
  organizationMembershipsHandler,
  organizationPermissionsHandler,
  organizationRolesHandler,
  organizationsHandler,
  phoneNumbersHandler,
  proxyChecksHandler,
  publicHandler,
  redirectUrlsHandler,
  roleSetsHandler,
  samlConnectionsHandler,
  sessionsHandler,
  signInTokensHandler,
  signUpsHandler,
  templatesHandler,
  testingTokensHandler,
  usersHandler,
  waitlistEntriesHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actorTokensHandler)
  .route('/', adminPortalLinkTokensHandler)
  .route('/', allowlistIdentifiersHandler)
  .route('/', apiKeysHandler)
  .route('/', betaFeaturesHandler)
  .route('/', billingHandler)
  .route('/', blocklistIdentifiersHandler)
  .route('/', clientsHandler)
  .route('/', commerceHandler)
  .route('/', domainsHandler)
  .route('/', emailAddressesHandler)
  .route('/', enterpriseConnectionsHandler)
  .route('/', instanceHandler)
  .route('/', invitationsHandler)
  .route('/', jwksHandler)
  .route('/', jwtTemplatesHandler)
  .route('/', logsHandler)
  .route('/', m2mTokensHandler)
  .route('/', machinesHandler)
  .route('/', oauthApplicationsHandler)
  .route('/', organizationDomainsHandler)
  .route('/', organizationInvitationsHandler)
  .route('/', organizationMembershipsHandler)
  .route('/', organizationPermissionsHandler)
  .route('/', organizationRolesHandler)
  .route('/', organizationsHandler)
  .route('/', phoneNumbersHandler)
  .route('/', proxyChecksHandler)
  .route('/', publicHandler)
  .route('/', redirectUrlsHandler)
  .route('/', roleSetsHandler)
  .route('/', samlConnectionsHandler)
  .route('/', sessionsHandler)
  .route('/', signInTokensHandler)
  .route('/', signUpsHandler)
  .route('/', templatesHandler)
  .route('/', testingTokensHandler)
  .route('/', usersHandler)
  .route('/', waitlistEntriesHandler)
  .route('/', webhooksHandler)

export default app
