import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinksSchema, NetworkSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworks: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'q?': 'string',
        'ad_rep_account_id?': 'string.uuid',
        'ad_deal_status?': type(
          "'active' | 'inactive' | 'pending_active' | 'pending_inactive'",
        ).array(),
        'sort?': type("'created_at' | 'name' | 'updated_at'").array(),
      }),
    )
    .output(type({ 'data?': type(NetworkSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NetworkSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
