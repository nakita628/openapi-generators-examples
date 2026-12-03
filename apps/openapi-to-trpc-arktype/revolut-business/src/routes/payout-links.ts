import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePayoutLinkRequestSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkSchema,
  PayoutLinkStateSchema,
  PayoutLinksSchema,
} from '../components'

const t = initTRPC.create()

export const payoutLinksRouter = t.router({
  getPayoutLinks: t.procedure
    .input(
      type({
        'state?': type(PayoutLinkStateSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(PayoutLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinks: t.procedure
    .input(CreatePayoutLinkRequestSchema)
    .output(PayoutLinkInitialPropsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayoutLinksPayoutLinkId: t.procedure
    .input(type({ payout_link_id: 'string.uuid' }))
    .output(PayoutLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinksPayoutLinkIdCancel: t.procedure
    .input(type({ payout_link_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
