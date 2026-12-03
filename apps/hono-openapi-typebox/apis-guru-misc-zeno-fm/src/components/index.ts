import { Type, type Static } from 'typebox'

export const CountrySchema = Type.Object(
  {
    iso: Type.Optional(Type.String()),
    iso3: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Country', description: 'Country model' },
)

export type Country = Static<typeof CountrySchema>

export const LanguageSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'Language', description: 'Language model' },
)

export type Language = Static<typeof LanguageSchema>

export const PodcastSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    block: Type.Optional(Type.Boolean()),
    categories: Type.Array(Type.String(), { uniqueItems: true }),
    copyright: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    description: Type.String(),
    explicit: Type.Optional(Type.Boolean()),
    image: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    language: Type.String(),
    link: Type.Optional(Type.String()),
    ownerEmail: Type.Optional(Type.String()),
    ownerName: Type.Optional(Type.String()),
    showType: Type.Optional(Type.String()),
    subtitle: Type.Optional(Type.String()),
    summary: Type.String(),
    title: Type.String(),
  },
  { ref: 'Podcast', description: 'Podcast model' },
)

export type Podcast = Static<typeof PodcastSchema>

export const PodcastCategorySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    parent: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'PodcastCategory', description: 'PodcastCategory model' },
)

export type PodcastCategory = Static<typeof PodcastCategorySchema>

export const PodcastEpisodeSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    block: Type.Optional(Type.Boolean()),
    description: Type.String(),
    duration: Type.Optional(Type.Integer()),
    episode: Type.Optional(Type.Integer()),
    episodeType: Type.Optional(Type.String()),
    explicit: Type.Optional(Type.Boolean()),
    fileUrl: Type.Optional(Type.String()),
    image: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    publishDate: Type.String({ format: 'date-time' }),
    season: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    subtitle: Type.Optional(Type.String()),
    summary: Type.String(),
    tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    title: Type.String(),
  },
  { ref: 'PodcastEpisode', description: 'PodcastEpisode model' },
)

export type PodcastEpisode = Static<typeof PodcastEpisodeSchema>

export const PodcastEpisodeListSchema = Type.Object(
  { items: Type.Optional(Type.Array(PodcastEpisodeSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'PodcastEpisodeList', description: 'List of PodcastEpisode' },
)

export type PodcastEpisodeList = Static<typeof PodcastEpisodeListSchema>

export const PodcastFiltersSchema = Type.Object(
  {
    category: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    country: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    language: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    podcastType: Type.Optional(Type.Union([Type.Literal('podcasts'), Type.Literal('shows')])),
  },
  { ref: 'PodcastFilters', description: 'Filters for podcast search' },
)

export type PodcastFilters = Static<typeof PodcastFiltersSchema>

export const PodcastSearchParamsSchema = Type.Object(
  {
    filters: Type.Optional(PodcastFiltersSchema),
    hitsPerPage: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000, default: 10 })),
    page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
    query: Type.Optional(Type.String()),
  },
  { ref: 'PodcastSearchParams', description: 'Podcast search params' },
)

export type PodcastSearchParams = Static<typeof PodcastSearchParamsSchema>

export const PodcastSearchResultsSchema = Type.Object(
  { hits: Type.Optional(Type.Array(PodcastSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'PodcastSearchResults', description: 'Podcast search results' },
)

export type PodcastSearchResults = Static<typeof PodcastSearchResultsSchema>

export const StationSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    genre: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    stream: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'Station', description: 'Station model' },
)

export type Station = Static<typeof StationSchema>

export const StationFiltersSchema = Type.Object(
  {
    country: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    genre: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    language: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'StationFilters', description: 'Filters for station search' },
)

export type StationFilters = Static<typeof StationFiltersSchema>

export const StationGenreSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'StationGenre', description: 'StationGenre model' },
)

export type StationGenre = Static<typeof StationGenreSchema>

export const StationListSchema = Type.Object(
  { items: Type.Optional(Type.Array(StationSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'StationList', description: 'List of Station' },
)

export type StationList = Static<typeof StationListSchema>

export const StationSearchParamsSchema = Type.Object(
  {
    filters: Type.Optional(StationFiltersSchema),
    hitsPerPage: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000, default: 10 })),
    page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
    query: Type.Optional(Type.String()),
  },
  { ref: 'StationSearchParams', description: 'Station search params' },
)

export type StationSearchParams = Static<typeof StationSearchParamsSchema>

export const StationSearchResultsSchema = Type.Object(
  { hits: Type.Optional(Type.Array(StationSchema)), total: Type.Optional(Type.Integer()) },
  { ref: 'StationSearchResults', description: 'Station search results' },
)

export type StationSearchResults = Static<typeof StationSearchResultsSchema>

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }
