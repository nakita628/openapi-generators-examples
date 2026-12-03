import { Elysia } from 'elysia'
import { accessors } from './modules/accessors'
import { networks } from './modules/networks'
import { invitations } from './modules/invitations'
import { tags } from './modules/tags'

export const app = new Elysia().use(accessors).use(networks).use(invitations).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
