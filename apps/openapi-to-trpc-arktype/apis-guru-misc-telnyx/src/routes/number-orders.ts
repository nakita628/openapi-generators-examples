import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNumberOrderRequestSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrdersRouter = t.router({
  getNumberOrders: t.procedure
    .input(
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers_count]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[requirements_met]?': 'boolean',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(NumberOrderSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberOrders: t.procedure
    .input(CreateNumberOrderRequestSchema)
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrdersNumberOrderId: t.procedure
    .input(type({ number_order_id: 'string' }))
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrdersNumberOrderId: t.procedure
    .input(
      type({
        number_order_id: 'string',
        'created_at?': type('string').describe(
          'An ISO 8901 datetime string denoting when the number order was created.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'id?': 'string.uuid',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'phone_numbers_count?': type('number.integer').describe(
          'The count of phone numbers in the number order.',
        ),
        'record_type?': 'string',
        'requirements_met?': type('boolean').describe(
          'True if all requirements are met for every phone number, false otherwise.',
        ),
        'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
        'updated_at?': type('string').describe(
          'An ISO 8901 datetime string for when the number order was updated.',
        ),
      }),
    )
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
