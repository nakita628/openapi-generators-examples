import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuoteSchema, QuoteVersionsPaginatedSchema, QuotesPaginatedSchema } from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotes: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'status[]?': type("'draft' | 'approved' | 'voided'").array(),
        'order_type[]?': type(
          "'subscription_creation' | 'subscription_amendment' | 'one_off'",
        ).array(),
        'number[]?': type(type('string').and(/^QT-\d{4}-\d{4,}$/)).array(),
        'owner_id[]?': 'string.uuid[]',
        'external_customer_id[]?': 'string[]',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(QuotesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoIdVersions: t.procedure
    .input(
      type({ lago_id: 'string.uuid', 'page?': 'number.integer', 'per_page?': 'number.integer' }),
    )
    .output(QuoteVersionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
