import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ChannelTypeSchema,
  GetProgramsDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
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
    sValidator('query', z.object({ providerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ChannelMappings',
    sValidator(
      'json',
      SetChannelMappingDtoSchema.meta({ description: 'Set channel mapping dto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels',
    sValidator(
      'query',
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isLiked: z.stringbool().exactOptional(),
        isDisliked: z.stringbool().exactOptional(),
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
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z.stringbool().default(false).exactOptional(),
        addCurrentProgram: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels/:channelId',
    sValidator('param', z.object({ channelId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/GuideInfo', (c) => { throw new Error('Not implemented') })
  .get('/LiveTv/Info', (c) => { throw new Error('Not implemented') })
  .post(
    '/LiveTv/ListingProviders',
    sValidator(
      'query',
      z.object({
        pw: z.string().exactOptional(),
        validateListings: z.stringbool().default(false).exactOptional(),
        validateLogin: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ListingsProviderInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/ListingProviders',
    sValidator('query', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/ListingProviders/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/ListingProviders/Lineups',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        location: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/ListingProviders/SchedulesDirect/Countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    sValidator('param', z.object({ recordingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    sValidator(
      'param',
      z.object({ streamId: z.string(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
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
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        minStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        maxStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        minEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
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
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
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
        seriesTimerId: z.string().exactOptional(),
        librarySeriesId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Programs',
    sValidator('json', GetProgramsDtoSchema.meta({ description: 'Get programs dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/:programId',
    sValidator('param', z.object({ programId: z.string() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/Recommended',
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
        isAiring: z.stringbool().exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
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
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings',
    sValidator(
      'query',
      z.object({
        channelId: z.string().exactOptional(),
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
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z.stringbool().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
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
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isLibraryItem: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    sValidator('param', z.object({ recordingId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    sValidator('param', z.object({ recordingId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Folders',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers',
    sValidator(
      'query',
      z.object({ sortBy: z.string().exactOptional(), sortOrder: SortOrderSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers',
    sValidator('json', SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string() })),
    sValidator('json', SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    sValidator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers',
    sValidator(
      'query',
      z.object({
        channelId: z.string().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        isScheduled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/Timers', sValidator('json', TimerInfoDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/LiveTv/Timers/:timerId', sValidator('param', z.object({ timerId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/LiveTv/Timers/:timerId',
    sValidator('param', z.object({ timerId: z.string() })),
    sValidator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    sValidator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/Defaults',
    sValidator('query', z.object({ programId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/LiveTv/TunerHosts', sValidator('json', TunerHostInfoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/LiveTv/TunerHosts',
    sValidator('query', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/LiveTv/TunerHosts/Types', (c) => { throw new Error('Not implemented') })
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    sValidator('param', z.object({ tunerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discover',
    sValidator(
      'query',
      z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    sValidator(
      'query',
      z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
