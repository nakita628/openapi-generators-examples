import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateLocateRequestSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Locates: t.procedure
    .input(
      type({
        'page_token?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'status?': LocateStatusSchema,
        'symbol?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(ListLocatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locates: t.procedure
    .input(CreateLocateRequestSchema)
    .output(LocateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesLocateId: t.procedure
    .input(type({ locate_id: 'string.uuid' }))
    .output(LocateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesQuotes: t.procedure
    .input(type({ symbols: 'string' }))
    .output(ListLocateQuotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
