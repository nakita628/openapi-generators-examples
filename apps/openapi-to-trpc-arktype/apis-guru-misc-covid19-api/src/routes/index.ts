import { initTRPC } from '@trpc/server'
import { countryRouter } from './country'
import { helpRouter } from './help'
import { reportRouter } from './report'
import { totalsRouter } from './totals'

const t = initTRPC.create()

export const appRouter = t.router({
  country: countryRouter,
  help: helpRouter,
  report: reportRouter,
  totals: totalsRouter,
})
