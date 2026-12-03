import { initTRPC } from '@trpc/server'
import { assignTerminalsRouter } from './assign-terminals'
import { findTerminalRouter } from './find-terminal'
import { getStoresUnderAccountRouter } from './get-stores-under-account'
import { getTerminalDetailsRouter } from './get-terminal-details'
import { getTerminalsUnderAccountRouter } from './get-terminals-under-account'

const t = initTRPC.create()

export const appRouter = t.router({
  assignTerminals: assignTerminalsRouter,
  findTerminal: findTerminalRouter,
  getStoresUnderAccount: getStoresUnderAccountRouter,
  getTerminalDetails: getTerminalDetailsRouter,
  getTerminalsUnderAccount: getTerminalsUnderAccountRouter,
})
