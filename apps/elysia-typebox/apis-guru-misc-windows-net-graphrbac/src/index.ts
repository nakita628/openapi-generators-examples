import { Elysia } from 'elysia'
import { applications } from './modules/applications'
import { deletedapplications } from './modules/deletedapplications'
import { domains } from './modules/domains'
import { getobjectsbyobjectids } from './modules/getobjectsbyobjectids'
import { groups } from './modules/groups'
import { ismemberof } from './modules/ismemberof'
import { me } from './modules/me'
import { oauth2permissiongrants } from './modules/oauth2permissiongrants'
import { serviceprincipals } from './modules/serviceprincipals'
import { serviceprincipalsbyappid } from './modules/serviceprincipalsbyappid'
import { users } from './modules/users'

export const app = new Elysia()
  .use(applications)
  .use(deletedapplications)
  .use(domains)
  .use(getobjectsbyobjectids)
  .use(groups)
  .use(ismemberof)
  .use(me)
  .use(oauth2permissiongrants)
  .use(serviceprincipals)
  .use(serviceprincipalsbyappid)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
