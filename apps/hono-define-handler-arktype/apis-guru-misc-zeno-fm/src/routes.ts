import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CountrySchema = type({
  'iso?': 'string',
  'iso3?': 'string',
  'name?': 'string',
}).describe('Country model')

export type Country = typeof CountrySchema.infer

export const LanguageSchema = type({ 'name?': 'string' }).describe('Language model')

export type Language = typeof LanguageSchema.infer

export const PodcastSchema = type({
  'author?': 'string',
  'block?': 'boolean',
  categories: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'copyright?': 'string',
  'country?': 'string',
  description: 'string',
  'explicit?': 'boolean',
  'image?': 'string',
  'key?': 'string',
  'keywords?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  language: 'string',
  'link?': 'string',
  'ownerEmail?': 'string',
  'ownerName?': 'string',
  'showType?': 'string',
  'subtitle?': 'string',
  summary: 'string',
  title: 'string',
}).describe('Podcast model')

export type Podcast = typeof PodcastSchema.infer

export const PodcastCategorySchema = type({
  'id?': 'string',
  'parent?': 'string',
  'text?': 'string',
}).describe('PodcastCategory model')

export type PodcastCategory = typeof PodcastCategorySchema.infer

export const PodcastEpisodeSchema = type({
  'author?': 'string',
  'block?': 'boolean',
  description: 'string',
  'duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'episode?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'episodeType?': 'string',
  'explicit?': 'boolean',
  'fileUrl?': 'string',
  'image?': 'string',
  'key?': 'string',
  'link?': 'string',
  publishDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'season?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'subtitle?': 'string',
  summary: 'string',
  'tags?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  title: 'string',
}).describe('PodcastEpisode model')

export type PodcastEpisode = typeof PodcastEpisodeSchema.infer

export const PodcastEpisodeListSchema = type({
  'items?': type(PodcastEpisodeSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('List of PodcastEpisode')

export type PodcastEpisodeList = typeof PodcastEpisodeListSchema.infer

export const PodcastFiltersSchema = type({
  'category?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'country?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'language?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'podcastType?': "'podcasts' | 'shows'",
}).describe('Filters for podcast search')

export type PodcastFilters = typeof PodcastFiltersSchema.infer

export const PodcastSearchParamsSchema = type({
  'filters?': PodcastFiltersSchema,
  'hitsPerPage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'query?': 'string',
}).describe('Podcast search params')

export type PodcastSearchParams = typeof PodcastSearchParamsSchema.infer

export const PodcastSearchResultsSchema = type({
  'hits?': type(PodcastSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Podcast search results')

export type PodcastSearchResults = typeof PodcastSearchResultsSchema.infer

export const StationSchema = type({
  'city?': 'string',
  'country?': 'string',
  'description?': 'string',
  'genre?': 'string',
  'key?': 'string',
  'language?': 'string',
  'logo?': 'string',
  'name?': 'string',
  'stream?': 'string',
  'website?': 'string',
}).describe('Station model')

export type Station = typeof StationSchema.infer

export const StationFiltersSchema = type({
  'country?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'genre?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'language?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
}).describe('Filters for station search')

export type StationFilters = typeof StationFiltersSchema.infer

export const StationGenreSchema = type({ 'name?': 'string' }).describe('StationGenre model')

export type StationGenre = typeof StationGenreSchema.infer

export const StationListSchema = type({
  'items?': type(StationSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('List of Station')

export type StationList = typeof StationListSchema.infer

export const StationSearchParamsSchema = type({
  'filters?': StationFiltersSchema,
  'hitsPerPage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'query?': 'string',
}).describe('Station search params')

export type StationSearchParams = typeof StationSearchParamsSchema.infer

export const StationSearchResultsSchema = type({
  'hits?': type(StationSchema).array(),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Station search results')

export type StationSearchResults = typeof StationSearchResultsSchema.infer

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }

export const getApiV2PodcastsCategoriesHandler = defineHandler({})

export const getApiV2PodcastsCountriesHandler = defineHandler({})

export const postApiV2PodcastsCreateHandler = defineHandler({
  form: {
    '~standard': type({
      file_logo: 'File',
      podcast: type({
        'author?': 'string',
        'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        categories: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'copyright?': 'string',
        'country?': 'string',
        description: 'string',
        'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'image?': 'string',
        'key?': 'string',
        'keywords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        language: 'string',
        'link?': 'string',
        'ownerEmail?': 'string',
        'ownerName?': 'string',
        'showType?': 'string',
        'subtitle?': 'string',
        summary: 'string',
        title: 'string',
      }).describe('Podcast model'),
    })['~standard'],
  },
})

export const getApiV2PodcastsLanguagesHandler = defineHandler({})

export const postApiV2PodcastsSearchHandler = defineHandler({
  json: { '~standard': PodcastSearchParamsSchema['~standard'] },
})

export const getApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string' })['~standard'] },
})

export const putApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'file_logo?': 'File',
      podcast: type({
        'author?': 'string',
        'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        categories: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'copyright?': 'string',
        'country?': 'string',
        description: 'string',
        'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'image?': 'string',
        'key?': 'string',
        'keywords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        language: 'string',
        'link?': 'string',
        'ownerEmail?': 'string',
        'ownerName?': 'string',
        'showType?': 'string',
        'subtitle?': 'string',
        summary: 'string',
        title: 'string',
      }).describe('Podcast model'),
    })['~standard'],
  },
})

export const deleteApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string' })['~standard'] },
})

export const getApiV2PodcastsPodcastKeyEpisodesHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
})

export const postApiV2PodcastsPodcastKeyEpisodesCreateHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string' })['~standard'] },
  form: {
    '~standard': type({
      episode: type({
        'author?': 'string',
        'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        description: 'string',
        'duration?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'episode?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'episodeType?': 'string',
        'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fileUrl?': 'string',
        'image?': 'string',
        'key?': 'string',
        'link?': 'string',
        publishDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'season?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subtitle?': 'string',
        summary: 'string',
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        title: 'string',
      }).describe('PodcastEpisode model'),
      file_logo: 'File',
      file_media: 'File',
    })['~standard'],
  },
})

export const getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string', episodeKey: 'string' })['~standard'] },
})

export const putApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string', episodeKey: 'string' })['~standard'] },
  form: {
    '~standard': type({
      episode: type({
        'author?': 'string',
        'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        description: 'string',
        'duration?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'episode?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'episodeType?': 'string',
        'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fileUrl?': 'string',
        'image?': 'string',
        'key?': 'string',
        'link?': 'string',
        publishDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'season?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subtitle?': 'string',
        summary: 'string',
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        title: 'string',
      }).describe('PodcastEpisode model'),
      'file_logo?': 'File',
    })['~standard'],
  },
})

export const deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: { '~standard': type({ podcastKey: 'string', episodeKey: 'string' })['~standard'] },
})

export const getApiV2StationsCountriesHandler = defineHandler({})

export const getApiV2StationsGenresHandler = defineHandler({})

export const getApiV2StationsLanguagesHandler = defineHandler({})

export const getApiV2StationsListHandler = defineHandler({
  query: { '~standard': type({ 'page?': 'string', 'hitsPerPage?': 'string' })['~standard'] },
})

export const postApiV2StationsSearchHandler = defineHandler({
  json: { '~standard': StationSearchParamsSchema['~standard'] },
})
