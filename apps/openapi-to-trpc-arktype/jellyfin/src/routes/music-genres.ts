import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const MusicGenresRouter = t.router({
  getMusicGenresNameImagesImageType: t.procedure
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
  headMusicGenresNameImagesImageType: t.procedure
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
  getMusicGenresNameImagesImageTypeImageIndex: t.procedure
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
  headMusicGenresNameImagesImageTypeImageIndex: t.procedure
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
  getMusicGenresNameInstantMix: t.procedure
    .input(
      type({
        name: 'string',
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
  getMusicGenresInstantMix: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
  getMusicGenresGenreName: t.procedure
    .input(type({ genreName: 'string', 'userId?': 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
