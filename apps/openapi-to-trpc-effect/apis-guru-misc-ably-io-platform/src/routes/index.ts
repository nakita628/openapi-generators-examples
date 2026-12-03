import { initTRPC } from '@trpc/server'
import { channelsRouter } from './channels'
import { keysRouter } from './keys'
import { pushRouter } from './push'
import { statsRouter } from './stats'
import { timeRouter } from './time'

const t = initTRPC.create()

export const appRouter = t.router({
  channels: channelsRouter,
  keys: keysRouter,
  push: pushRouter,
  stats: statsRouter,
  time: timeRouter,
})
