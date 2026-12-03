import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateIpRequestSchema, IpSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[connection_id]?': 'string',
        'filter[ip_address]?': 'string',
        'filter[port]?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(IpSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(CreateIpRequestSchema)
    .output(type({ 'data?': IpSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': IpSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': IpSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'connection_id?': type('string').describe(
          'ID of the IP Connection to which this IP should be attached.',
        ),
        ip_address: type('string').describe('IP adddress represented by this resource.'),
        'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
      }),
    )
    .output(type({ 'data?': IpSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
