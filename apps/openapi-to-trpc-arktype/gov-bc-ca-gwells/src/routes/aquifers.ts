import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

const t = initTRPC.create()

export const aquifersRouter = t.router({
  getAquifers: t.procedure
    .input(
      type({
        'aquifer_id?': 'number',
        'ordering?': 'string',
        'search?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersNames: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(AquiferSerializerBasicSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferId: t.procedure
    .input(type({ aquifer_id: 'number.integer' }))
    .output(AquiferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferIdFiles: t.procedure
    .input(type({ aquifer_id: 'string' }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
