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
  getPersons: t.procedure
    .input(
      type({
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'searchTerm?': type('string | null').describe('The search term.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe('Optional. Specify additional filters to apply.'),
        'isFavorite?': type('boolean | null').describe(
          'Optional filter by items that are marked as favorite, or not. userId is required.',
        ),
        'enableUserData?': type('boolean | null').describe('Optional, include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional, the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'excludePersonTypes?': type('string[] | null').describe(
          'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
        ),
        'personTypes?': type('string[] | null').describe(
          'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
        ),
        'appearsInItemId?': type('string.uuid | null').describe(
          'Optional. If specified, person results will be filtered on items related to said persons.',
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsName: t.procedure
    .input(
      type({
        name: type('string').describe('Person name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsNameImagesImageType: t.procedure
    .input(
      type({
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPersonsNameImagesImageType: t.procedure
    .input(
      type({
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPersonsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
