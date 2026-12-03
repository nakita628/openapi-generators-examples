import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAWireTransferParametersSchema,
  WireTransferListSchema,
  WireTransferSchema,
} from '../components'

const t = initTRPC.create()

export const wireTransfersRouter = t.router({
  getWireTransfers: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'account_id?': type('string').describe(
          'Filter Wire Transfers to those belonging to the specified Account.',
        ),
        'external_account_id?': type('string').describe(
          'Filter Wire Transfers to those made to the specified External Account.',
        ),
        'created_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      }),
    )
    .output(WireTransferListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfers: t.procedure
    .input(CreateAWireTransferParametersSchema)
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireTransfersWireTransferId: t.procedure
    .input(
      type({ wire_transfer_id: type('string').describe('The identifier of the Wire Transfer.') }),
    )
    .output(WireTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfersWireTransferIdApprove: t.procedure
    .input(
      type({
        wire_transfer_id: type('string').describe(
          'The identifier of the Wire Transfer to approve.',
        ),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfersWireTransferIdCancel: t.procedure
    .input(
      type({
        wire_transfer_id: type('string').describe(
          'The identifier of the pending Wire Transfer to cancel.',
        ),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
