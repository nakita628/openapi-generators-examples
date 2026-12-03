import { Effect, Schema, SchemaTransformation } from 'effect'

export const CountrySchema = Schema.Struct({
  iso: Schema.optionalKey(Schema.String),
  iso3: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Country model' })
  .annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const LanguageSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'Language model' })
  .annotate({ identifier: 'Language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const PodcastSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  block: Schema.optionalKey(Schema.Boolean),
  categories: Schema.Array(Schema.String).check(Schema.isUnique()),
  copyright: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  description: Schema.String,
  explicit: Schema.optionalKey(Schema.Boolean),
  image: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  keywords: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  language: Schema.String,
  link: Schema.optionalKey(Schema.String),
  ownerEmail: Schema.optionalKey(Schema.String),
  ownerName: Schema.optionalKey(Schema.String),
  showType: Schema.optionalKey(Schema.String),
  subtitle: Schema.optionalKey(Schema.String),
  summary: Schema.String,
  title: Schema.String,
})
  .annotate({ description: 'Podcast model' })
  .annotate({ identifier: 'Podcast' })

export type Podcast = Schema.Schema.Type<typeof PodcastSchema>

export const PodcastCategorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  parent: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'PodcastCategory model' })
  .annotate({ identifier: 'PodcastCategory' })

export type PodcastCategory = Schema.Schema.Type<typeof PodcastCategorySchema>

export const PodcastEpisodeSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  block: Schema.optionalKey(Schema.Boolean),
  description: Schema.String,
  duration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  episode: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  episodeType: Schema.optionalKey(Schema.String),
  explicit: Schema.optionalKey(Schema.Boolean),
  fileUrl: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(Schema.String),
  publishDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  season: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  subtitle: Schema.optionalKey(Schema.String),
  summary: Schema.String,
  tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  title: Schema.String,
})
  .annotate({ description: 'PodcastEpisode model' })
  .annotate({ identifier: 'PodcastEpisode' })

export type PodcastEpisode = Schema.Schema.Type<typeof PodcastEpisodeSchema>

export const PodcastEpisodeListSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})
  .annotate({ description: 'List of PodcastEpisode' })
  .annotate({ identifier: 'PodcastEpisodeList' })

export type PodcastEpisodeList = Schema.Schema.Type<typeof PodcastEpisodeListSchema>

export const PodcastFiltersSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  country: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  language: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  podcastType: Schema.optionalKey(Schema.Literals(['podcasts', 'shows'])),
})
  .annotate({ description: 'Filters for podcast search' })
  .annotate({ identifier: 'PodcastFilters' })

export type PodcastFilters = Schema.Schema.Type<typeof PodcastFiltersSchema>

export const PodcastSearchParamsSchema = Schema.Struct({
  filters: Schema.optionalKey(PodcastFiltersSchema),
  hitsPerPage: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
  page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  query: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Podcast search params' })
  .annotate({ identifier: 'PodcastSearchParams' })

export type PodcastSearchParams = Schema.Schema.Type<typeof PodcastSearchParamsSchema>

export const PodcastSearchResultsSchema = Schema.Struct({
  hits: Schema.optionalKey(Schema.Array(PodcastSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})
  .annotate({ description: 'Podcast search results' })
  .annotate({ identifier: 'PodcastSearchResults' })

export type PodcastSearchResults = Schema.Schema.Type<typeof PodcastSearchResultsSchema>

export const StationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  genre: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  stream: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Station model' })
  .annotate({ identifier: 'Station' })

export type Station = Schema.Schema.Type<typeof StationSchema>

export const StationFiltersSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  genre: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  language: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
})
  .annotate({ description: 'Filters for station search' })
  .annotate({ identifier: 'StationFilters' })

export type StationFilters = Schema.Schema.Type<typeof StationFiltersSchema>

export const StationGenreSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'StationGenre model' })
  .annotate({ identifier: 'StationGenre' })

export type StationGenre = Schema.Schema.Type<typeof StationGenreSchema>

export const StationListSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(StationSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})
  .annotate({ description: 'List of Station' })
  .annotate({ identifier: 'StationList' })

export type StationList = Schema.Schema.Type<typeof StationListSchema>

export const StationSearchParamsSchema = Schema.Struct({
  filters: Schema.optionalKey(StationFiltersSchema),
  hitsPerPage: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
  page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  query: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Station search params' })
  .annotate({ identifier: 'StationSearchParams' })

export type StationSearchParams = Schema.Schema.Type<typeof StationSearchParamsSchema>

export const StationSearchResultsSchema = Schema.Struct({
  hits: Schema.optionalKey(Schema.Array(StationSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})
  .annotate({ description: 'Station search results' })
  .annotate({ identifier: 'StationSearchResults' })

export type StationSearchResults = Schema.Schema.Type<typeof StationSearchResultsSchema>

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }
