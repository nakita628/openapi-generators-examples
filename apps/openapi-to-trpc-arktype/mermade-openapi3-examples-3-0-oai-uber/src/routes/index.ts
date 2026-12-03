import { initTRPC } from '@trpc/server'
import { productsRouter } from './products'
import { estimatesRouter } from './estimates'
import { meRouter } from './me'
import { historyRouter } from './history'

const t = initTRPC.create()

export const appRouter = t.router({
  products: productsRouter,
  estimates: estimatesRouter,
  me: meRouter,
  history: historyRouter,
})
