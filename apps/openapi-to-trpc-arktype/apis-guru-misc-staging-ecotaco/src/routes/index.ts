import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { accountsRouter } from './accounts'
import { addressesRouter } from './addresses'
import { catchementAreasRouter } from './catchement-areas'
import { creditCardsRouter } from './credit-cards'
import { productsRouter } from './products'
import { promotionalCodesRouter } from './promotional-codes'
import { ridesRouter } from './rides'
import { ridesPagePagePerPagePerPageRouter } from './rides-page-page-per-page-per-page'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  accounts: accountsRouter,
  addresses: addressesRouter,
  catchementAreas: catchementAreasRouter,
  creditCards: creditCardsRouter,
  products: productsRouter,
  promotionalCodes: promotionalCodesRouter,
  rides: ridesRouter,
  ridesPagePagePerPagePerPage: ridesPagePagePerPagePerPageRouter,
})
