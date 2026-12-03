import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

const t = initTRPC.create()

export const wellsRouter = t.router({
  getWells: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(WellListSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTags: t.procedure
    .input(type({ 'search?': 'string', 'ordering?': 'string' }))
    .output(type(WellTagSearchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTagFiles: t.procedure
    .input(type({ tag: 'string' }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsWellTagNumber: t.procedure
    .input(type({ well_tag_number: 'number.integer' }))
    .output(WellDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
