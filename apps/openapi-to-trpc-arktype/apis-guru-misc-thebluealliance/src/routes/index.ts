import { initTRPC } from '@trpc/server'
import { districtRouter } from './district'
import { districtsRouter } from './districts'
import { eventRouter } from './event'
import { eventsRouter } from './events'
import { matchRouter } from './match'
import { statusRouter } from './status'
import { teamRouter } from './team'
import { teamsRouter } from './teams'

const t = initTRPC.create()

export const appRouter = t.router({
  district: districtRouter,
  districts: districtsRouter,
  event: eventRouter,
  events: eventsRouter,
  match: matchRouter,
  status: statusRouter,
  team: teamRouter,
  teams: teamsRouter,
})
