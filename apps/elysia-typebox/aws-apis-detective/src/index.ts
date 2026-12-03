import { Elysia } from 'elysia'
import { invitation } from './modules/invitation'
import { graph } from './modules/graph'
import { membership } from './modules/membership'
import { orgs } from './modules/orgs'
import { graphs } from './modules/graphs'
import { invitations } from './modules/invitations'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(invitation)
  .use(graph)
  .use(membership)
  .use(orgs)
  .use(graphs)
  .use(invitations)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
