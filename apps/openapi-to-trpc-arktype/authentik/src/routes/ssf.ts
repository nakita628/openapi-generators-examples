import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

const t = initTRPC.create()

export const ssfRouter = t.router({
  getSsfStreams: t.procedure
    .input(
      type({
        'delivery_method?': DeliveryMethodEnumSchema,
        'endpoint_url?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedSSFStreamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsfStreamsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(SSFStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsfStreamsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
