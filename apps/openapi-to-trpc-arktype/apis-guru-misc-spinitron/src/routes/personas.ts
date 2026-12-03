import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseIndexResponseSchema, PersonaSchema } from '../components'

const t = initTRPC.create()

export const personasRouter = t.router({
  getPersonas: t.procedure
    .input(
      type({
        'name?': 'string',
        'count?': 'number.integer >= 1',
        'page?': 'number.integer >= 1',
        'fields?': 'string[]',
        'expand?': 'string[]',
      }),
    )
    .output(type(BaseIndexResponseSchema).and(type({ 'items?': type(PersonaSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonasId: t.procedure
    .input(type({ id: 'number.integer', 'fields?': 'string[]', 'expand?': 'string[]' }))
    .output(PersonaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
