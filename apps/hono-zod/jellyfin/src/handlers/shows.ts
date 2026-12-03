import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageTypeSchema, ItemFieldsSchema, ItemSortBySchema } from '../components'

export const showsHandler = new Hono()
  .get(
    '/Shows/:itemId/Similar',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/:seriesId/Episodes',
    sValidator('param', z.object({ seriesId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonId: z.uuid().exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        startItemId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        sortBy: ItemSortBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/:seriesId/Seasons',
    sValidator('param', z.object({ seriesId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        isSpecialSeason: z.stringbool().exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/NextUp',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        seriesId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        nextUpDateCutoff: z.iso.datetime({ offset: true }).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableResumable: z.stringbool().default(true).exactOptional(),
        enableRewatching: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/Upcoming',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
