import { initTRPC } from '@trpc/server'
import { hypernymsRouter } from './hypernyms'
import { hyponymsRouter } from './hyponyms'
import { inflectionsRouter } from './inflections'
import { lmRouter } from './lm'
import { sensesRouter } from './senses'
import { valuesRouter } from './values'

const t = initTRPC.create()

export const appRouter = t.router({
  hypernyms: hypernymsRouter,
  hyponyms: hyponymsRouter,
  inflections: inflectionsRouter,
  lm: lmRouter,
  senses: sensesRouter,
  values: valuesRouter,
})
