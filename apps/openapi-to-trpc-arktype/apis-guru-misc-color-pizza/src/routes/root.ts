import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(type({ 'list?': PossibleListsSchema, 'values?': 'string', 'noduplicates?': 'boolean' }))
    .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
