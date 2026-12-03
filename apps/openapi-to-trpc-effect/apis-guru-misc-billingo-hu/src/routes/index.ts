import { initTRPC } from '@trpc/server'
import { bankAccountsRouter } from './bank-accounts'
import { currenciesRouter } from './currencies'
import { documentBlocksRouter } from './document-blocks'
import { documentsRouter } from './documents'
import { organizationRouter } from './organization'
import { partnersRouter } from './partners'
import { productsRouter } from './products'
import { utilsRouter } from './utils'

const t = initTRPC.create()

export const appRouter = t.router({
  bankAccounts: bankAccountsRouter,
  currencies: currenciesRouter,
  documentBlocks: documentBlocksRouter,
  documents: documentsRouter,
  organization: organizationRouter,
  partners: partnersRouter,
  products: productsRouter,
  utils: utilsRouter,
})
