import * as v from 'valibot'

export const CountrySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ iso: v.string(), iso3: v.string(), name: v.string() })),
    v.description('Country model'),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const LanguageSchema = v.pipe(
  v.pipe(v.partial(v.object({ name: v.string() })), v.description('Language model')),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const PodcastSchema = v.pipe(
  v.pipe(
    v.object({
      author: v.optional(v.string()),
      block: v.optional(v.boolean()),
      categories: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      copyright: v.optional(v.string()),
      country: v.optional(v.string()),
      description: v.string(),
      explicit: v.optional(v.boolean()),
      image: v.optional(v.string()),
      key: v.optional(v.string()),
      keywords: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      language: v.string(),
      link: v.optional(v.string()),
      ownerEmail: v.optional(v.string()),
      ownerName: v.optional(v.string()),
      showType: v.optional(v.string()),
      subtitle: v.optional(v.string()),
      summary: v.string(),
      title: v.string(),
    }),
    v.description('Podcast model'),
  ),
  v.metadata({ ref: 'Podcast' }),
)

export type Podcast = v.InferOutput<typeof PodcastSchema>

export const PodcastCategorySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.string(), parent: v.string(), text: v.string() })),
    v.description('PodcastCategory model'),
  ),
  v.metadata({ ref: 'PodcastCategory' }),
)

export type PodcastCategory = v.InferOutput<typeof PodcastCategorySchema>

export const PodcastEpisodeSchema = v.pipe(
  v.pipe(
    v.object({
      author: v.optional(v.string()),
      block: v.optional(v.boolean()),
      description: v.string(),
      duration: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      episode: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      episodeType: v.optional(v.string()),
      explicit: v.optional(v.boolean()),
      fileUrl: v.optional(v.string()),
      image: v.optional(v.string()),
      key: v.optional(v.string()),
      link: v.optional(v.string()),
      publishDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      season: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subtitle: v.optional(v.string()),
      summary: v.string(),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      title: v.string(),
    }),
    v.description('PodcastEpisode model'),
  ),
  v.metadata({ ref: 'PodcastEpisode' }),
)

export type PodcastEpisode = v.InferOutput<typeof PodcastEpisodeSchema>

export const PodcastEpisodeListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.array(PodcastEpisodeSchema),
        total: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('List of PodcastEpisode'),
  ),
  v.metadata({ ref: 'PodcastEpisodeList' }),
)

export type PodcastEpisodeList = v.InferOutput<typeof PodcastEpisodeListSchema>

export const PodcastFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        country: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        language: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        podcastType: v.picklist(['podcasts', 'shows']),
      }),
    ),
    v.description('Filters for podcast search'),
  ),
  v.metadata({ ref: 'PodcastFilters' }),
)

export type PodcastFilters = v.InferOutput<typeof PodcastFiltersSchema>

export const PodcastSearchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      filters: v.optional(PodcastFiltersSchema),
      hitsPerPage: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        10,
      ),
      page: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      query: v.optional(v.string()),
    }),
    v.description('Podcast search params'),
  ),
  v.metadata({ ref: 'PodcastSearchParams' }),
)

export type PodcastSearchParams = v.InferOutput<typeof PodcastSearchParamsSchema>

export const PodcastSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hits: v.array(PodcastSchema),
        total: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('Podcast search results'),
  ),
  v.metadata({ ref: 'PodcastSearchResults' }),
)

export type PodcastSearchResults = v.InferOutput<typeof PodcastSearchResultsSchema>

export const StationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.string(),
        country: v.string(),
        description: v.string(),
        genre: v.string(),
        key: v.string(),
        language: v.string(),
        logo: v.string(),
        name: v.string(),
        stream: v.string(),
        website: v.string(),
      }),
    ),
    v.description('Station model'),
  ),
  v.metadata({ ref: 'Station' }),
)

export type Station = v.InferOutput<typeof StationSchema>

export const StationFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        genre: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        language: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('Filters for station search'),
  ),
  v.metadata({ ref: 'StationFilters' }),
)

export type StationFilters = v.InferOutput<typeof StationFiltersSchema>

export const StationGenreSchema = v.pipe(
  v.pipe(v.partial(v.object({ name: v.string() })), v.description('StationGenre model')),
  v.metadata({ ref: 'StationGenre' }),
)

export type StationGenre = v.InferOutput<typeof StationGenreSchema>

export const StationListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.array(StationSchema),
        total: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('List of Station'),
  ),
  v.metadata({ ref: 'StationList' }),
)

export type StationList = v.InferOutput<typeof StationListSchema>

export const StationSearchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      filters: v.optional(StationFiltersSchema),
      hitsPerPage: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        10,
      ),
      page: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      query: v.optional(v.string()),
    }),
    v.description('Station search params'),
  ),
  v.metadata({ ref: 'StationSearchParams' }),
)

export type StationSearchParams = v.InferOutput<typeof StationSearchParamsSchema>

export const StationSearchResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hits: v.array(StationSchema),
        total: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    v.description('Station search results'),
  ),
  v.metadata({ ref: 'StationSearchResults' }),
)

export type StationSearchResults = v.InferOutput<typeof StationSearchResultsSchema>

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }
