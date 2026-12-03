import { initTRPC } from '@trpc/server'
import { accountAccessConsentsRouter } from './account-access-consents'
import { accountsRouter } from './accounts'
import { partyRouter } from './party'
import { sandboxRouter } from './sandbox'

const t = initTRPC.create()

export const appRouter = t.router({
  accountAccessConsents: accountAccessConsentsRouter,
  accounts: accountsRouter,
  party: partyRouter,
  sandbox: sandboxRouter,
})
