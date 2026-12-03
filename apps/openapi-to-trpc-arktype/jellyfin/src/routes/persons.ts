import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const PersonsRouter = t.router({
  getPersonsNameImagesImageType: t.procedure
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
  headPersonsNameImagesImageType: t.procedure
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
  getPersonsNameImagesImageTypeImageIndex: t.procedure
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
  headPersonsNameImagesImageTypeImageIndex: t.procedure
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
  getPersons: t.procedure
    .input(
      type({
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string',
        'nameStartsWith?': 'string',
        'nameLessThan?': 'string',
        'nameStartsWithOrGreater?': 'string',
        'fields?': type(ItemFieldsSchema).array(),
        'filters?': type(ItemFilterSchema).array(),
        'isFavorite?': 'boolean',
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'excludePersonTypes?': 'string[]',
        'personTypes?': 'string[]',
        'parentId?': 'string.uuid',
        'appearsInItemId?': 'string.uuid',
        'userId?': 'string.uuid',
        'enableImages?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsName: t.procedure
    .input(type({ name: 'string', 'userId?': 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
