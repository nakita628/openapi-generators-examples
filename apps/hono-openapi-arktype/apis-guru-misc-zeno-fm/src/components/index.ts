import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CountrySchema = type({ 'iso?': 'string', 'iso3?': 'string', 'name?': 'string' })
  .describe('Country model')
  .configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const LanguageSchema = type({ 'name?': 'string' })
  .describe('Language model')
  .configure({ ref: 'Language' })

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
})
  .describe('Podcast model')
  .configure({ ref: 'Podcast' })

export type Podcast = typeof PodcastSchema.infer

export const PodcastCategorySchema = type({
  'id?': 'string',
  'parent?': 'string',
  'text?': 'string',
})
  .describe('PodcastCategory model')
  .configure({ ref: 'PodcastCategory' })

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
})
  .describe('PodcastEpisode model')
  .configure({ ref: 'PodcastEpisode' })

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
})
  .describe('List of PodcastEpisode')
  .configure({ ref: 'PodcastEpisodeList' })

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
})
  .describe('Filters for podcast search')
  .configure({ ref: 'PodcastFilters' })

export type PodcastFilters = typeof PodcastFiltersSchema.infer

export const PodcastSearchParamsSchema = type({
  'filters?': PodcastFiltersSchema,
  'hitsPerPage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'query?': 'string',
})
  .describe('Podcast search params')
  .configure({ ref: 'PodcastSearchParams' })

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
})
  .describe('Podcast search results')
  .configure({ ref: 'PodcastSearchResults' })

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
})
  .describe('Station model')
  .configure({ ref: 'Station' })

export type Station = typeof StationSchema.infer

export const StationFiltersSchema = type({
  'country?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'genre?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'language?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
})
  .describe('Filters for station search')
  .configure({ ref: 'StationFilters' })

export type StationFilters = typeof StationFiltersSchema.infer

export const StationGenreSchema = type({ 'name?': 'string' })
  .describe('StationGenre model')
  .configure({ ref: 'StationGenre' })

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
})
  .describe('List of Station')
  .configure({ ref: 'StationList' })

export type StationList = typeof StationListSchema.infer

export const StationSearchParamsSchema = type({
  'filters?': StationFiltersSchema,
  'hitsPerPage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'query?': 'string',
})
  .describe('Station search params')
  .configure({ ref: 'StationSearchParams' })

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
})
  .describe('Station search results')
  .configure({ ref: 'StationSearchResults' })

export type StationSearchResults = typeof StationSearchResultsSchema.infer

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }
