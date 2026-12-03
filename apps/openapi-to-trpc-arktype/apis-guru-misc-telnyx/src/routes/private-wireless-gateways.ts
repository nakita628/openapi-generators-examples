import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, PrivateWirelessGatewaySchema } from '../components'

const t = initTRPC.create()

export const privateWirelessGatewaysRouter = t.router({
  getPrivateWirelessGateways: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[name]?': 'string',
        'filter[ip_range]?': 'string',
        'filter[region_code]?': 'string',
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
      }),
    )
    .output(
      type({ 'data?': type(PrivateWirelessGatewaySchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivateWirelessGateways: t.procedure
    .input(
      type({
        name: type('string').describe('The private wireless gateway name.'),
        network_id: type('string.uuid').describe(
          'The identification of the related network resource.',
        ),
      }),
    )
    .output(type({ 'data?': PrivateWirelessGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateWirelessGatewaysId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': PrivateWirelessGatewaySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateWirelessGatewaysId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': PrivateWirelessGatewaySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
