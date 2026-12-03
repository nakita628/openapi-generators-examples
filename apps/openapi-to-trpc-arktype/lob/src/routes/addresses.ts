import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressDeletionSchema,
  AddressEditableSchema,
  AddressSchema,
  AdrIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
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
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(AddressSchema).array().describe('list of addresses') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .input(AddressEditableSchema)
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAdrId: t.procedure
    .input(type({ adr_id: AdrIdSchema }))
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesAdrId: t.procedure
    .input(type({ adr_id: AdrIdSchema }))
    .output(AddressDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
