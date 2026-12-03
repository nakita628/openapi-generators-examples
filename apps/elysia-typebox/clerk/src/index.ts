import { Elysia } from 'elysia'
import { publicModule } from './modules/public'
import { jwks } from './modules/jwks'
import { clients } from './modules/clients'
import { emailAddresses } from './modules/emailAddresses'
import { users } from './modules/users'
import { phoneNumbers } from './modules/phoneNumbers'
import { sessions } from './modules/sessions'
import { templates } from './modules/templates'
import { invitations } from './modules/invitations'
import { organizationInvitations } from './modules/organizationInvitations'
import { allowlistIdentifiers } from './modules/allowlistIdentifiers'
import { blocklistIdentifiers } from './modules/blocklistIdentifiers'
import { betaFeatures } from './modules/betaFeatures'
import { actorTokens } from './modules/actorTokens'
import { domains } from './modules/domains'
import { instance } from './modules/instance'
import { webhooks } from './modules/webhooks'
import { jwtTemplates } from './modules/jwtTemplates'
import { machines } from './modules/machines'
import { organizations } from './modules/organizations'
import { organizationRoles } from './modules/organizationRoles'
import { organizationDomains } from './modules/organizationDomains'
import { proxyChecks } from './modules/proxyChecks'
import { redirectUrls } from './modules/redirectUrls'
import { signInTokens } from './modules/signInTokens'
import { signUps } from './modules/signUps'
import { oauthApplications } from './modules/oauthApplications'
import { samlConnections } from './modules/samlConnections'
import { enterpriseConnections } from './modules/enterpriseConnections'
import { testingTokens } from './modules/testingTokens'
import { organizationMemberships } from './modules/organizationMemberships'
import { waitlistEntries } from './modules/waitlistEntries'
import { commerce } from './modules/commerce'
import { billing } from './modules/billing'
import { organizationPermissions } from './modules/organizationPermissions'
import { roleSets } from './modules/roleSets'
import { logs } from './modules/logs'
import { adminPortalLinkTokens } from './modules/adminPortalLinkTokens'
import { apiKeys } from './modules/apiKeys'
import { m2mTokens } from './modules/m2mTokens'

export const app = new Elysia()
  .use(publicModule)
  .use(jwks)
  .use(clients)
  .use(emailAddresses)
  .use(users)
  .use(phoneNumbers)
  .use(sessions)
  .use(templates)
  .use(invitations)
  .use(organizationInvitations)
  .use(allowlistIdentifiers)
  .use(blocklistIdentifiers)
  .use(betaFeatures)
  .use(actorTokens)
  .use(domains)
  .use(instance)
  .use(webhooks)
  .use(jwtTemplates)
  .use(machines)
  .use(organizations)
  .use(organizationRoles)
  .use(organizationDomains)
  .use(proxyChecks)
  .use(redirectUrls)
  .use(signInTokens)
  .use(signUps)
  .use(oauthApplications)
  .use(samlConnections)
  .use(enterpriseConnections)
  .use(testingTokens)
  .use(organizationMemberships)
  .use(waitlistEntries)
  .use(commerce)
  .use(billing)
  .use(organizationPermissions)
  .use(roleSets)
  .use(logs)
  .use(adminPortalLinkTokens)
  .use(apiKeys)
  .use(m2mTokens)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
