import { initTRPC } from '@trpc/server'
import { invitationRouter } from './invitation'
import { graphRouter } from './graph'
import { membershipRouter } from './membership'
import { orgsRouter } from './orgs'
import { graphsRouter } from './graphs'
import { invitationsRouter } from './invitations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  invitation: invitationRouter,
  graph: graphRouter,
  membership: membershipRouter,
  orgs: orgsRouter,
  graphs: graphsRouter,
  invitations: invitationsRouter,
  tags: tagsRouter,
})
