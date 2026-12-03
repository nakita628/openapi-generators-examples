import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNames: t.procedure
    .input(type({ name: 'string', 'list?': PossibleListsSchema }))
    .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
