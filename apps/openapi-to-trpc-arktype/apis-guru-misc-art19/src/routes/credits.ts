import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreditSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const creditsRouter = t.router({
  getCredits: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'creditable_id?': 'string.uuid',
        'creditable_type?': "'Series' | 'Season' | 'Episode'",
        'sort?': type("'created_at' | 'position' | 'updated_at'").array(),
      }),
    )
    .output(type({ 'data?': type(CreditSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': CreditSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
