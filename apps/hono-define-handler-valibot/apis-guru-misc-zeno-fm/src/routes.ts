import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CountrySchema = v.pipe(
  v.partial(v.object({ iso: v.string(), iso3: v.string(), name: v.string() })),
  v.description('Country model'),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const LanguageSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Language model'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const PodcastSchema = v.pipe(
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
)

export type Podcast = v.InferOutput<typeof PodcastSchema>

export const PodcastCategorySchema = v.pipe(
  v.partial(v.object({ id: v.string(), parent: v.string(), text: v.string() })),
  v.description('PodcastCategory model'),
)

export type PodcastCategory = v.InferOutput<typeof PodcastCategorySchema>

export const PodcastEpisodeSchema = v.pipe(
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
)

export type PodcastEpisode = v.InferOutput<typeof PodcastEpisodeSchema>

export const PodcastEpisodeListSchema = v.pipe(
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
)

export type PodcastEpisodeList = v.InferOutput<typeof PodcastEpisodeListSchema>

export const PodcastFiltersSchema = v.pipe(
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
)

export type PodcastFilters = v.InferOutput<typeof PodcastFiltersSchema>

export const PodcastSearchParamsSchema = v.pipe(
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
)

export type PodcastSearchParams = v.InferOutput<typeof PodcastSearchParamsSchema>

export const PodcastSearchResultsSchema = v.pipe(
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
)

export type PodcastSearchResults = v.InferOutput<typeof PodcastSearchResultsSchema>

export const StationSchema = v.pipe(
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
)

export type Station = v.InferOutput<typeof StationSchema>

export const StationFiltersSchema = v.pipe(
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
)

export type StationFilters = v.InferOutput<typeof StationFiltersSchema>

export const StationGenreSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('StationGenre model'),
)

export type StationGenre = v.InferOutput<typeof StationGenreSchema>

export const StationListSchema = v.pipe(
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
)

export type StationList = v.InferOutput<typeof StationListSchema>

export const StationSearchParamsSchema = v.pipe(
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
)

export type StationSearchParams = v.InferOutput<typeof StationSearchParamsSchema>

export const StationSearchResultsSchema = v.pipe(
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
)

export type StationSearchResults = v.InferOutput<typeof StationSearchResultsSchema>

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }

export const getApiV2PodcastsCategoriesHandler = defineHandler({})

export const getApiV2PodcastsCountriesHandler = defineHandler({})

export const postApiV2PodcastsCreateHandler = defineHandler({
  form: v.object({
    file_logo: v.file(),
    podcast: v.pipe(
      v.object({
        author: v.optional(v.string()),
        block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        copyright: v.optional(v.string()),
        country: v.optional(v.string()),
        description: v.string(),
        explicit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        image: v.optional(v.string()),
        key: v.optional(v.string()),
        keywords: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  }),
})

export const getApiV2PodcastsLanguagesHandler = defineHandler({})

export const postApiV2PodcastsSearchHandler = defineHandler({ json: PodcastSearchParamsSchema })

export const getApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string() }),
})

export const putApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string() }),
  form: v.object({
    file_logo: v.optional(v.file()),
    podcast: v.pipe(
      v.object({
        author: v.optional(v.string()),
        block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        copyright: v.optional(v.string()),
        country: v.optional(v.string()),
        description: v.string(),
        explicit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        image: v.optional(v.string()),
        key: v.optional(v.string()),
        keywords: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  }),
})

export const deleteApiV2PodcastsPodcastKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string() }),
})

export const getApiV2PodcastsPodcastKeyEpisodesHandler = defineHandler({
  param: v.object({ podcastKey: v.string() }),
  query: v.object({ limit: v.optional(v.string(), '10'), offset: v.optional(v.string(), '0') }),
})

export const postApiV2PodcastsPodcastKeyEpisodesCreateHandler = defineHandler({
  param: v.object({ podcastKey: v.string() }),
  form: v.object({
    episode: v.pipe(
      v.object({
        author: v.optional(v.string()),
        block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        description: v.string(),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        episode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        episodeType: v.optional(v.string()),
        explicit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        subtitle: v.optional(v.string()),
        summary: v.string(),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        title: v.string(),
      }),
      v.description('PodcastEpisode model'),
    ),
    file_logo: v.file(),
    file_media: v.file(),
  }),
})

export const getApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string(), episodeKey: v.string() }),
})

export const putApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string(), episodeKey: v.string() }),
  form: v.object({
    episode: v.pipe(
      v.object({
        author: v.optional(v.string()),
        block: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        description: v.string(),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        episode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        episodeType: v.optional(v.string()),
        explicit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        subtitle: v.optional(v.string()),
        summary: v.string(),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        title: v.string(),
      }),
      v.description('PodcastEpisode model'),
    ),
    file_logo: v.optional(v.file()),
  }),
})

export const deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKeyHandler = defineHandler({
  param: v.object({ podcastKey: v.string(), episodeKey: v.string() }),
})

export const getApiV2StationsCountriesHandler = defineHandler({})

export const getApiV2StationsGenresHandler = defineHandler({})

export const getApiV2StationsLanguagesHandler = defineHandler({})

export const getApiV2StationsListHandler = defineHandler({
  query: v.object({ page: v.optional(v.string(), '1'), hitsPerPage: v.optional(v.string(), '10') }),
})

export const postApiV2StationsSearchHandler = defineHandler({ json: StationSearchParamsSchema })
