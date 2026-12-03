import { t } from 'elysia'

export const CountrySchema = t.Object(
  { iso: t.Optional(t.String()), iso3: t.Optional(t.String()), name: t.Optional(t.String()) },
  { description: 'Country model' },
)

export const LanguageSchema = t.Object(
  { name: t.Optional(t.String()) },
  { description: 'Language model' },
)

export const PodcastSchema = t.Object(
  {
    author: t.Optional(t.String()),
    block: t.Optional(t.Boolean()),
    categories: t.Array(t.String(), { uniqueItems: true }),
    copyright: t.Optional(t.String()),
    country: t.Optional(t.String()),
    description: t.String(),
    explicit: t.Optional(t.Boolean()),
    image: t.Optional(t.String()),
    key: t.Optional(t.String()),
    keywords: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    language: t.String(),
    link: t.Optional(t.String()),
    ownerEmail: t.Optional(t.String()),
    ownerName: t.Optional(t.String()),
    showType: t.Optional(t.String()),
    subtitle: t.Optional(t.String()),
    summary: t.String(),
    title: t.String(),
  },
  { description: 'Podcast model' },
)

export const PodcastCategorySchema = t.Object(
  { id: t.Optional(t.String()), parent: t.Optional(t.String()), text: t.Optional(t.String()) },
  { description: 'PodcastCategory model' },
)

export const PodcastEpisodeSchema = t.Object(
  {
    author: t.Optional(t.String()),
    block: t.Optional(t.Boolean()),
    description: t.String(),
    duration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    episode: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    episodeType: t.Optional(t.String()),
    explicit: t.Optional(t.Boolean()),
    fileUrl: t.Optional(t.String()),
    image: t.Optional(t.String()),
    key: t.Optional(t.String()),
    link: t.Optional(t.String()),
    publishDate: t.Date(),
    season: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    subtitle: t.Optional(t.String()),
    summary: t.String(),
    tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    title: t.String(),
  },
  { description: 'PodcastEpisode model' },
)

export const PodcastEpisodeListSchema = t.Object(
  {
    items: t.Optional(t.Array(PodcastEpisodeSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'List of PodcastEpisode' },
)

export const PodcastFiltersSchema = t.Object(
  {
    category: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    country: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    language: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    podcastType: t.Optional(t.UnionEnum(['podcasts', 'shows'], { default: undefined })),
  },
  { description: 'Filters for podcast search' },
)

export const PodcastSearchParamsSchema = t.Object(
  {
    filters: t.Optional(PodcastFiltersSchema),
    hitsPerPage: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    query: t.Optional(t.String()),
  },
  { description: 'Podcast search params' },
)

export const PodcastSearchResultsSchema = t.Object(
  {
    hits: t.Optional(t.Array(PodcastSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Podcast search results' },
)

export const StationSchema = t.Object(
  {
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    description: t.Optional(t.String()),
    genre: t.Optional(t.String()),
    key: t.Optional(t.String()),
    language: t.Optional(t.String()),
    logo: t.Optional(t.String()),
    name: t.Optional(t.String()),
    stream: t.Optional(t.String()),
    website: t.Optional(t.String()),
  },
  { description: 'Station model' },
)

export const StationFiltersSchema = t.Object(
  {
    country: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    genre: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    language: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  },
  { description: 'Filters for station search' },
)

export const StationGenreSchema = t.Object(
  { name: t.Optional(t.String()) },
  { description: 'StationGenre model' },
)

export const StationListSchema = t.Object(
  {
    items: t.Optional(t.Array(StationSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'List of Station' },
)

export const StationSearchParamsSchema = t.Object(
  {
    filters: t.Optional(StationFiltersSchema),
    hitsPerPage: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    query: t.Optional(t.String()),
  },
  { description: 'Station search params' },
)

export const StationSearchResultsSchema = t.Object(
  {
    hits: t.Optional(t.Array(StationSchema)),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'Station search results' },
)
