import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const SongsRouter = t.router({
  getSongsItemIdInstantMix: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
        'enableImages?': 'boolean',
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
