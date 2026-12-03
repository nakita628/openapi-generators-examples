import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { aggregatedRouter } from './aggregated'
import { clickstreamRouter } from './clickstream'
import { conversionsRouter } from './conversions'
import { datapointsRouter } from './datapoints'
import { domainsRouter } from './domains'
import { groupsRouter } from './groups'
import { hitsRouter } from './hits'
import { meRouter } from './me'
import { retargetingRouter } from './retargeting'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  aggregated: aggregatedRouter,
  clickstream: clickstreamRouter,
  conversions: conversionsRouter,
  datapoints: datapointsRouter,
  domains: domainsRouter,
  groups: groupsRouter,
  hits: hitsRouter,
  me: meRouter,
  retargeting: retargetingRouter,
  tags: tagsRouter,
})
