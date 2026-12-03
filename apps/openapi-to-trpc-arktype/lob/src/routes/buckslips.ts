import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
} from '../components'

const t = initTRPC.create()

export const buckslipsRouter = t.router({
  getBuckslips: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslips: t.procedure.input(BuckslipEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBuckslipsBuckslipId: t.procedure.input(type({ buckslip_id: BuckslipIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBuckslipsBuckslipId: t.procedure
    .input(type({ buckslip_id: BuckslipIdSchema }))
    .output(BuckslipDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuckslipsBuckslipId: t.procedure
    .input(
      type({
        buckslip_id: BuckslipIdSchema,
        'description?': BuckslipDescriptionSchema,
        'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
        'reorder_quantity?': type('number >= 5000 & number <= 10000000').describe(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuckslipsBuckslipIdOrders: t.procedure
    .input(
      type({
        buckslip_id: BuckslipIdSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckslipsBuckslipIdOrders: t.procedure
    .input(
      type({
        buckslip_id: BuckslipIdSchema,
        quantity: type('number.integer >= 5000 & number.integer <= 10000000').describe(
          'The quantity of buckslips in the order (minimum 5,000).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
