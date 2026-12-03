import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, ShortCodeSchema } from '../components'

const t = initTRPC.create()

export const shortCodesRouter = t.router({
  getShortCodes: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[messaging_profile_id]?': 'string',
      }),
    )
    .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShortCodesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': ShortCodeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShortCodesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        messaging_profile_id: type('string').describe('Unique identifier for a messaging profile.'),
      }),
    )
    .output(type({ 'data?': ShortCodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
