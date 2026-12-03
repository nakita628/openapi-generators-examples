import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ChannelTypeSchema,
  GetProgramsDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ListingsProviderInfoSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoSchema,
  TunerHostInfoSchema,
} from '../components'

export const liveTvHandler = new Hono()
  .get(
    '/LiveTv/ChannelMappingOptions',
    sValidator(
      'query',
      z.object({
        providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/ChannelMappings', sValidator('json', SetChannelMappingDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/Channels',
    sValidator(
      'query',
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are favorites, or not.' }),
          )
          .exactOptional(),
        isLiked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are liked, or not.' }),
          )
          .exactOptional(),
        isDisliked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are disliked, or not.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: '"Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. Key to sort by.' }),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Optional. Incorporate favorite and like status into channel sorting.',
          })
          .exactOptional(),
        addCurrentProgram: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Adds current program info to each channel.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels/:channelId',
    sValidator('param', z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) })),
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/GuideInfo', (c) => { throw new Error('Not implemented') })
  .get('/LiveTv/Info', (c) => { throw new Error('Not implemented') })
  .post(
    '/LiveTv/ListingProviders',
    sValidator(
      'query',
      z.object({
        pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
        validateListings: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate listings.' })
          .exactOptional(),
        validateLogin: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate login.' })
          .exactOptional(),
      }),
    ),
    sValidator('json', ListingsProviderInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/ListingProviders',
    sValidator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/ListingProviders/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/ListingProviders/Lineups',
    sValidator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
        type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
        location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
        country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/ListingProviders/SchedulesDirect/Countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    sValidator(
      'param',
      z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    sValidator(
      'param',
      z.object({
        streamId: z.string().meta({ description: 'Stream id.' }),
        container: z.string().meta({ description: 'Container type.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs',
    sValidator(
      'query',
      z.object({
        channelIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The channels to return guide information for.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id.' })
          .exactOptional(),
        minStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere start date.' })
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        maxStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere start date.' })
          .exactOptional(),
        minEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere end date.' })
          .exactOptional(),
        maxEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere end date.' })
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
          })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genre ids to return guide information for.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series timer id.' })
          .exactOptional(),
        librarySeriesId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by library series id.' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/Programs', sValidator('json', GetProgramsDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/Programs/Recommended',
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. filter by user id.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/:programId',
    sValidator('param', z.object({ programId: z.string().meta({ description: 'Program id.' }) })),
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings',
    sValidator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isLibraryItem: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter for is library item.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Folders',
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Groups',
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Groups/:groupId',
    sValidator('param', z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Series',
    sValidator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        groupId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recording group.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    sValidator('param', z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) })),
    sValidator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    sValidator('param', z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers',
    sValidator(
      'query',
      z.object({
        sortBy: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Sort by SortName or Priority.' })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/SeriesTimers', sValidator('json', SeriesTimerInfoDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    sValidator('json', SeriesTimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers',
    sValidator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by timers belonging to a series timer.' })
          .exactOptional(),
        isActive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are active.' }),
          )
          .exactOptional(),
        isScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are scheduled.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/Timers', sValidator('json', TimerInfoDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/Timers/Defaults',
    sValidator(
      'query',
      z.object({
        programId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. To attach default values based on a program.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    sValidator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    sValidator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/TunerHosts', sValidator('json', TunerHostInfoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/LiveTv/TunerHosts',
    sValidator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/TunerHosts/Types', (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/Tuners/Discover',
    sValidator(
      'query',
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    sValidator(
      'query',
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    sValidator('param', z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
