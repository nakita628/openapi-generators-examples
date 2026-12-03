import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const getRouter = t.router({
  getGetDelay: t.procedure
    .output(
      type({
        'delay?': 'number.integer',
        'next?': 'number.integer',
        'nextRelative?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetIdId: t.procedure
    .input(type({ id: 'number' }))
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetListPage: t.procedure
    .input(type({ page: 'number' }))
    .output(
      type({
        'filter?': 'string',
        page: type({
          'amount?': 'number.integer',
          'index?': 'number.integer',
          'total?': 'number.integer',
        }),
        skins: type(PartialSkinInfoSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetUuidUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(SkinInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
