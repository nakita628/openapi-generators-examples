import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UpdateUserItemDataDtoSchema,
  UserItemDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const UserItemsRouter = t.router({
  getUserItemsItemIdUserData: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(UserItemDataDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsItemIdUserData: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        itemId: 'string.uuid',
        body: UpdateUserItemDataDtoSchema.describe(
          'This is used by the api to get information about a item user data.',
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserItemsResume: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'mediaTypes?': type(MediaTypeSchema).array(),
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'enableTotalRecordCount?': 'boolean',
        'enableImages?': 'boolean',
        'excludeActiveSessions?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsItemIdRating: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid', 'likes?': 'boolean' }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserItemsItemIdRating: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
