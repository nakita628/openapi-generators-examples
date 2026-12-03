import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const abilitiesRouter = t.router({
  getAbilities: t.procedure
    .output(
      type({
        abilities: type(type('string').describe('A single ability, as a name.'))
          .array()
          .describe('The set of abilities your account has.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAbilitiesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
