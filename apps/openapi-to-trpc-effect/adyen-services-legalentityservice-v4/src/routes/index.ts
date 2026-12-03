import { initTRPC } from '@trpc/server'
import { businessLinesRouter } from './business-lines'
import { documentsRouter } from './documents'
import { legalEntitiesRouter } from './legal-entities'
import { themesRouter } from './themes'
import { transferInstrumentsRouter } from './transfer-instruments'

const t = initTRPC.create()

export const appRouter = t.router({
  businessLines: businessLinesRouter,
  documents: documentsRouter,
  legalEntities: legalEntitiesRouter,
  themes: themesRouter,
  transferInstruments: transferInstrumentsRouter,
})
