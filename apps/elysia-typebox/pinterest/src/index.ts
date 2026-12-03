import { Elysia } from 'elysia'
import { adAccounts } from './modules/adAccounts'
import { advancedAuction } from './modules/advancedAuction'
import { boards } from './modules/boards'
import { businessAccess } from './modules/businessAccess'
import { businesses } from './modules/businesses'
import { catalogs } from './modules/catalogs'
import { collaborativeCatalogs } from './modules/collaborativeCatalogs'
import { integrations } from './modules/integrations'
import { media } from './modules/media'
import { mediaLibrary } from './modules/mediaLibrary'
import { merchant } from './modules/merchant'
import { notifications } from './modules/notifications'
import { oauth } from './modules/oauth'
import { overlayAssignmentRules } from './modules/overlayAssignmentRules'
import { overlays } from './modules/overlays'
import { pins } from './modules/pins'
import { resources } from './modules/resources'
import { search } from './modules/search'
import { terms } from './modules/terms'
import { trends } from './modules/trends'
import { userAccount } from './modules/userAccount'
import { users } from './modules/users'

export const app = new Elysia()
  .use(adAccounts)
  .use(advancedAuction)
  .use(boards)
  .use(businessAccess)
  .use(businesses)
  .use(catalogs)
  .use(collaborativeCatalogs)
  .use(integrations)
  .use(media)
  .use(mediaLibrary)
  .use(merchant)
  .use(notifications)
  .use(oauth)
  .use(overlayAssignmentRules)
  .use(overlays)
  .use(pins)
  .use(resources)
  .use(search)
  .use(terms)
  .use(trends)
  .use(userAccount)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
