import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NumberOrderPhoneNumberSchema,
  PaginationMetaSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrderPhoneNumbersRouter = t.router({
  getNumberOrderPhoneNumbers: t.procedure
    .output(
      type({ 'data?': type(NumberOrderPhoneNumberSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(type({ number_order_phone_number_id: 'string' }))
    .output(type({ 'data?': NumberOrderPhoneNumberSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(
      type({
        number_order_phone_number_id: 'string',
        'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
      }),
    )
    .output(type({ 'data?': NumberOrderPhoneNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
