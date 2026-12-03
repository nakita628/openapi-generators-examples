import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserItemDataDtoSchema } from '../components'

const t = initTRPC.create()

export const UserFavoriteItemsRouter = t.router({
  postUserFavoriteItemsItemId: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFavoriteItemsItemId: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
