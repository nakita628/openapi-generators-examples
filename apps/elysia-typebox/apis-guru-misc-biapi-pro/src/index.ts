import { Elysia } from 'elysia'
import { accountTypes } from './modules/accountTypes'
import { admin } from './modules/admin'
import { auth } from './modules/auth'
import { banks } from './modules/banks'
import { categories } from './modules/categories'
import { categorize } from './modules/categorize'
import { certificate } from './modules/certificate'
import { clients } from './modules/clients'
import { config } from './modules/config'
import { connections } from './modules/connections'
import { connectors } from './modules/connectors'
import { incidents } from './modules/incidents'
import { invoicing } from './modules/invoicing'
import { logs } from './modules/logs'
import { monitoring } from './modules/monitoring'
import { providers } from './modules/providers'
import { psd2Registrations } from './modules/psd2Registrations'
import { publickey } from './modules/publickey'
import { test } from './modules/test'
import { users } from './modules/users'
import { webauth } from './modules/webauth'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(accountTypes)
  .use(admin)
  .use(auth)
  .use(banks)
  .use(categories)
  .use(categorize)
  .use(certificate)
  .use(clients)
  .use(config)
  .use(connections)
  .use(connectors)
  .use(incidents)
  .use(invoicing)
  .use(logs)
  .use(monitoring)
  .use(providers)
  .use(psd2Registrations)
  .use(publickey)
  .use(test)
  .use(users)
  .use(webauth)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
