import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateFqdnRequestSchema, FqdnSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const fqdnsRouter = t.router({
  getFqdns: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[connection_id]?': 'string',
        'filter[fqdn]?': 'string',
        'filter[port]?': 'number.integer',
        'filter[dns_record_type]?': 'string',
      }),
    )
    .output(type({ 'data?': type(FqdnSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFqdns: t.procedure
    .input(CreateFqdnRequestSchema)
    .output(type({ 'data?': FqdnSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFqdnsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': FqdnSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFqdnsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': FqdnSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFqdnsId: t.procedure
    .input(
      type({
        id: 'string',
        'connection_id?': type('string').describe(
          'ID of the FQDN connection to which this IP should be attached.',
        ),
        'dns_record_type?': type('string').describe(
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        ),
        'fqdn?': type('string').describe('FQDN represented by this resource.'),
        'port?': type('number.integer | null').describe(
          'Port to use when connecting to this FQDN.',
        ),
      }),
    )
    .output(type({ 'data?': FqdnSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
