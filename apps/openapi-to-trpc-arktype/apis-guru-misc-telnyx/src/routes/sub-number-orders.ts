import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationMetaSchema,
  SubNumberOrderSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const subNumberOrdersRouter = t.router({
  getSubNumberOrders: t.procedure
    .input(
      type({
        'filter[user_id]?': 'string.uuid',
        'filter[order_request_id]?': 'string.uuid',
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': 'string',
        'filter[phone_numbers_count]?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(SubNumberOrderSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubNumberOrdersSubNumberOrderId: t.procedure
    .input(type({ sub_number_order_id: 'string', 'filter[include_phone_numbers]?': 'boolean' }))
    .output(type({ 'data?': SubNumberOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubNumberOrdersSubNumberOrderId: t.procedure
    .input(
      type({
        sub_number_order_id: 'string',
        'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
      }),
    )
    .output(type({ 'data?': SubNumberOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
