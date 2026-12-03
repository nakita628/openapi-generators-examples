import { Elysia } from 'elysia'
import { openapi } from './modules/openapi'
import { application } from './modules/application'
import { authorize } from './modules/authorize'
import { events } from './modules/events'
import { github } from './modules/github'
import { logsSocket } from './modules/logsSocket'
import { logs } from './modules/logs'
import { newsfeeds } from './modules/newsfeeds'
import { notifications } from './modules/notifications'
import { oauth } from './modules/oauth'
import { openapiType } from './modules/openapiType'
import { organisations } from './modules/organisations'
import { passwordForgotten } from './modules/passwordForgotten'
import { payments } from './modules/payments'
import { products } from './modules/products'
import { self } from './modules/self'
import { summary } from './modules/summary'
import { users } from './modules/users'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'
import { v4 } from './modules/v4'
import { vendor } from './modules/vendor'

export const app = new Elysia()
  .use(openapi)
  .use(application)
  .use(authorize)
  .use(events)
  .use(github)
  .use(logsSocket)
  .use(logs)
  .use(newsfeeds)
  .use(notifications)
  .use(oauth)
  .use(openapiType)
  .use(organisations)
  .use(passwordForgotten)
  .use(payments)
  .use(products)
  .use(self)
  .use(summary)
  .use(users)
  .use(v2)
  .use(v3)
  .use(v4)
  .use(vendor)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
