import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressCreateSchema,
  AddressSchema,
  PaginationMetaSchema,
  ValidateAddressRequestSchema,
  ValidateAddressResultSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[customer_reference][eq]?': 'string',
        'filter[customer_reference][contains]?': 'string',
        'filter[used_as_emergency]?': 'string',
        'filter[street_address][contains]?': 'string',
        'filter[address_book][eq]?': 'string',
        'sort?': "'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'",
      }),
    )
    .output(type({ 'data?': type(AddressSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .input(AddressCreateSchema)
    .output(type({ 'data?': AddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesActionsValidate: t.procedure
    .input(ValidateAddressRequestSchema)
    .output(type({ 'data?': ValidateAddressResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': AddressSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': AddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
