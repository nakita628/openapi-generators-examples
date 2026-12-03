import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetadataSchema, PortoutCommentSchema, PortoutDetailsSchema } from '../components'

const t = initTRPC.create()

export const portoutsRouter = t.router({
  getPortouts: t.procedure
    .input(
      type({
        'filter[carrier_name]?': 'string',
        'filter[spid]?': 'string',
        'filter[status]?':
          "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(PortoutDetailsSchema).array(), 'meta?': MetadataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortoutsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': PortoutDetailsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortoutsIdComments: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': type(PortoutCommentSchema).array(), 'meta?': MetadataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortoutsIdComments: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'body?': type('string').describe('Comment to post on this portout request'),
      }),
    )
    .output(type({ 'data?': PortoutCommentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPortoutsIdStatus: t.procedure
    .input(type({ id: 'string.uuid', status: "'authorized' | 'rejected'" }))
    .output(type({ 'data?': PortoutDetailsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
