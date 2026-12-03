import { initTRPC } from '@trpc/server'
import { clustersRouter } from './clusters'
import { clusterRegistrationsRouter } from './cluster-registrations'
import { addonsRouter } from './addons'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  clusters: clustersRouter,
  clusterRegistrations: clusterRegistrationsRouter,
  addons: addonsRouter,
  tags: tagsRouter,
})
