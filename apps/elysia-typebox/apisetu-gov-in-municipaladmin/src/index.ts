import { Elysia } from 'elysia'
import { kecer } from './modules/kecer'
import { tapcn } from './modules/tapcn'
import { tdlcs } from './modules/tdlcs'
import { ugdcn } from './modules/ugdcn'

export const app = new Elysia().use(kecer).use(tapcn).use(tdlcs).use(ugdcn)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
