import { Elysia } from 'elysia'
import { api } from './modules/api'
import { archives } from './modules/archives'
import { branding } from './modules/branding'
import { changerequests } from './modules/changerequests'
import { compliance } from './modules/compliance'
import { cve } from './modules/cve'
import { datasources } from './modules/datasources'
import { directives } from './modules/directives'
import { groups } from './modules/groups'
import { info } from './modules/info'
import { inventories } from './modules/inventories'
import { methods } from './modules/methods'
import { nodes } from './modules/nodes'
import { parameters } from './modules/parameters'
import { rules } from './modules/rules'
import { scaleoutrelay } from './modules/scaleoutrelay'
import { secret } from './modules/secret'
import { settings } from './modules/settings'
import { status } from './modules/status'
import { system } from './modules/system'
import { techniques } from './modules/techniques'
import { usermanagement } from './modules/usermanagement'
import { users } from './modules/users'
import { validatedusers } from './modules/validatedusers'

export const app = new Elysia()
  .use(api)
  .use(archives)
  .use(branding)
  .use(changerequests)
  .use(compliance)
  .use(cve)
  .use(datasources)
  .use(directives)
  .use(groups)
  .use(info)
  .use(inventories)
  .use(methods)
  .use(nodes)
  .use(parameters)
  .use(rules)
  .use(scaleoutrelay)
  .use(secret)
  .use(settings)
  .use(status)
  .use(system)
  .use(techniques)
  .use(usermanagement)
  .use(users)
  .use(validatedusers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
