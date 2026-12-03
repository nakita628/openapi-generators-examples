import { Elysia } from 'elysia'
import { root } from './modules/root'
import { name } from './modules/name'
import { adminEvents } from './modules/adminEvents'
import { attackDetection } from './modules/attackDetection'
import { authentication } from './modules/authentication'
import { clearKeysCache } from './modules/clearKeysCache'
import { clearRealmCache } from './modules/clearRealmCache'
import { clearUserCache } from './modules/clearUserCache'
import { clientDescriptionConverter } from './modules/clientDescriptionConverter'
import { clientRegistrationPolicy } from './modules/clientRegistrationPolicy'
import { clientScopes } from './modules/clientScopes'
import { clientSessionStats } from './modules/clientSessionStats'
import { clients } from './modules/clients'
import { clientsInitialAccess } from './modules/clientsInitialAccess'
import { components } from './modules/components'
import { credentialRegistrators } from './modules/credentialRegistrators'
import { defaultDefaultClientScopes } from './modules/defaultDefaultClientScopes'
import { defaultGroups } from './modules/defaultGroups'
import { defaultOptionalClientScopes } from './modules/defaultOptionalClientScopes'
import { events } from './modules/events'
import { groupByPath } from './modules/groupByPath'
import { groups } from './modules/groups'
import { identityProvider } from './modules/identityProvider'
import { keys } from './modules/keys'
import { logoutAll } from './modules/logoutAll'
import { partialExport } from './modules/partialExport'
import { partialimport } from './modules/partialimport'
import { pushRevocation } from './modules/pushRevocation'
import { roles } from './modules/roles'
import { rolesById } from './modules/rolesById'
import { sessions } from './modules/sessions'
import { testldapconnection } from './modules/testldapconnection'
import { testsmtpconnection } from './modules/testsmtpconnection'
import { userStorage } from './modules/userStorage'
import { users } from './modules/users'
import { usersManagementPermissions } from './modules/usersManagementPermissions'

export const app = new Elysia()
  .use(root)
  .use(name)
  .use(adminEvents)
  .use(attackDetection)
  .use(authentication)
  .use(clearKeysCache)
  .use(clearRealmCache)
  .use(clearUserCache)
  .use(clientDescriptionConverter)
  .use(clientRegistrationPolicy)
  .use(clientScopes)
  .use(clientSessionStats)
  .use(clients)
  .use(clientsInitialAccess)
  .use(components)
  .use(credentialRegistrators)
  .use(defaultDefaultClientScopes)
  .use(defaultGroups)
  .use(defaultOptionalClientScopes)
  .use(events)
  .use(groupByPath)
  .use(groups)
  .use(identityProvider)
  .use(keys)
  .use(logoutAll)
  .use(partialExport)
  .use(partialimport)
  .use(pushRevocation)
  .use(roles)
  .use(rolesById)
  .use(sessions)
  .use(testldapconnection)
  .use(testsmtpconnection)
  .use(userStorage)
  .use(users)
  .use(usersManagementPermissions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
