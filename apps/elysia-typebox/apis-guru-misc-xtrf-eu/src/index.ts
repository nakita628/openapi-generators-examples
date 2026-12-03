import { Elysia } from 'elysia'
import { accounting } from './modules/accounting'
import { browser } from './modules/browser'
import { customers } from './modules/customers'
import { dictionaries } from './modules/dictionaries'
import { files } from './modules/files'
import { jobs } from './modules/jobs'
import { license } from './modules/license'
import { macros } from './modules/macros'
import { projects } from './modules/projects'
import { providers } from './modules/providers'
import { quotes } from './modules/quotes'
import { reports } from './modules/reports'
import { services } from './modules/services'
import { subscription } from './modules/subscription'
import { tasks } from './modules/tasks'
import { users } from './modules/users'
import { v2 } from './modules/v2'

export const app = new Elysia()
  .use(accounting)
  .use(browser)
  .use(customers)
  .use(dictionaries)
  .use(files)
  .use(jobs)
  .use(license)
  .use(macros)
  .use(projects)
  .use(providers)
  .use(quotes)
  .use(reports)
  .use(services)
  .use(subscription)
  .use(tasks)
  .use(users)
  .use(v2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
