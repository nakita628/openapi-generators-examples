import { Elysia } from 'elysia'
import { cqactionsHtml } from './modules/cqactionsHtml'
import { apps } from './modules/apps'
import { bin } from './modules/bin'
import { crx } from './modules/crx'
import { etc } from './modules/etc'
import { libs } from './modules/libs'
import { system } from './modules/system'
import { keystore } from './modules/keystore'
import { root } from './modules/root'

export const app = new Elysia()
  .use(cqactionsHtml)
  .use(apps)
  .use(bin)
  .use(crx)
  .use(etc)
  .use(libs)
  .use(system)
  .use(keystore)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
