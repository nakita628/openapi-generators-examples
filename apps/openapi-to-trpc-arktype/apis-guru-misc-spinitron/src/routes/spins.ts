import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseIndexResponseSchema, SpinSchema } from '../components'

const t = initTRPC.create()

export const spinsRouter = t.router({
  getSpins: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'playlist_id?': 'number.integer',
        'show_id?': 'number.integer',
        'count?': 'number.integer >= 1',
        'page?': 'number.integer >= 1',
        'fields?': 'string[]',
        'expand?': 'string[]',
      }),
    )
    .output(type(BaseIndexResponseSchema).and(type({ 'items?': type(SpinSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpins: t.procedure.output(SpinSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpinsId: t.procedure
    .input(type({ id: 'number.integer', 'fields?': 'string[]', 'expand?': 'string[]' }))
    .output(SpinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
