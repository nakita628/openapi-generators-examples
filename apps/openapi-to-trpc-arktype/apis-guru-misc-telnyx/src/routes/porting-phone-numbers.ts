import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

const t = initTRPC.create()

export const portingPhoneNumbersRouter = t.router({
  getPortingPhoneNumbers: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[porting_order_id]?': 'string.uuid',
        'filter[phone_number]?': 'string',
        'filter[activation_status]?': ActivationStatusSchema,
        'filter[portability_status]?': PortabilityStatusSchema,
      }),
    )
    .output(type({ 'data?': type(PhoneNumberSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
