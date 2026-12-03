import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const YearsRouter = t.router({
  getYears: t.procedure
    .input(
      type({
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Skips over a given number of items within the results. Use for paging.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be excluded based on item type. This allows multiple, comma delimited.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be included based on item type. This allows multiple, comma delimited.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional. Filter by MediaType. Allows multiple, comma delimited.',
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'userId?': type('string.uuid | null').describe('User Id.'),
        'recursive?': type('boolean').describe('Search recursively.'),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYearsYear: t.procedure
    .input(
      type({
        year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The year.',
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
