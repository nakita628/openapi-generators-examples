import { initTRPC } from '@trpc/server'
import { channelsRouter } from './channels'
import { pushRouter } from './push'
import { keysRouter } from './keys'
import { statsRouter } from './stats'
import { timeRouter } from './time'

const t = initTRPC.create()

export const appRouter = t.router({
  channels: channelsRouter,
  push: pushRouter,
  keys: keysRouter,
  stats: statsRouter,
  time: timeRouter,
})
