import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const StudiosRouter = t.router({
  getStudiosNameImagesImageType: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        'imageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headStudiosNameImagesImageType: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        'imageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudiosNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headStudiosNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudios: t.procedure
    .input(
      type({
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'isFavorite?': 'boolean',
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'userId?': 'string.uuid',
        'nameStartsWithOrGreater?': 'string',
        'nameStartsWith?': 'string',
        'nameLessThan?': 'string',
        'enableImages?': 'boolean',
        'enableTotalRecordCount?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudiosName: t.procedure
    .input(type({ name: 'string', 'userId?': 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
