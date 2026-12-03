import { initTRPC } from '@trpc/server'
import { domainsRouter } from './domains'
import { entriesRouter } from './entries'
import { filtersRouter } from './filters'
import { grammaticalFeaturesRouter } from './grammatical-features'
import { inflectionsRouter } from './inflections'
import { languagesRouter } from './languages'
import { lexicalcategoriesRouter } from './lexicalcategories'
import { regionsRouter } from './regions'
import { registersRouter } from './registers'
import { searchRouter } from './search'
import { statsRouter } from './stats'
import { wordlistRouter } from './wordlist'

const t = initTRPC.create()

export const appRouter = t.router({
  domains: domainsRouter,
  entries: entriesRouter,
  filters: filtersRouter,
  grammaticalFeatures: grammaticalFeaturesRouter,
  inflections: inflectionsRouter,
  languages: languagesRouter,
  lexicalcategories: lexicalcategoriesRouter,
  regions: regionsRouter,
  registers: registersRouter,
  search: searchRouter,
  stats: statsRouter,
  wordlist: wordlistRouter,
})
