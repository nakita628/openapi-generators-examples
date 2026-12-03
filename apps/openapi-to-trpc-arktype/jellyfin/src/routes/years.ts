import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const YearsRouter = t.router({
  getYears: t.procedure
    .input(
      type({
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortOrder?': type(SortOrderSchema).array(),
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'mediaTypes?': type(MediaTypeSchema).array(),
        'sortBy?': type(ItemSortBySchema).array(),
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'userId?': 'string.uuid',
        'recursive?': 'boolean',
        'enableImages?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYearsYear: t.procedure
    .input(
      type({
        year: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'string.uuid',
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
