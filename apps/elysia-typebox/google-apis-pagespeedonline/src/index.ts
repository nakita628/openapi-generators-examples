import { Elysia } from 'elysia'
import { pagespeedonline } from './modules/pagespeedonline'

export const app = new Elysia().use(pagespeedonline)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
