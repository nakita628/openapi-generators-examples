import * as z from 'zod'

export const CountrySchema = z
  .object({
    iso: z.string().exactOptional(),
    iso3: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Country model' })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const LanguageSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Language model' })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const PodcastSchema = z
  .object({
    author: z.string().exactOptional(),
    block: z.boolean().exactOptional(),
    categories: z.array(z.string()).refine((val) => new Set(val).size === val.length),
    copyright: z.string().exactOptional(),
    country: z.string().exactOptional(),
    description: z.string(),
    explicit: z.boolean().exactOptional(),
    image: z.string().exactOptional(),
    key: z.string().exactOptional(),
    keywords: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    language: z.string(),
    link: z.string().exactOptional(),
    ownerEmail: z.string().exactOptional(),
    ownerName: z.string().exactOptional(),
    showType: z.string().exactOptional(),
    subtitle: z.string().exactOptional(),
    summary: z.string(),
    title: z.string(),
  })
  .meta({ description: 'Podcast model' })
  .meta({ ref: 'Podcast' })

export type Podcast = z.infer<typeof PodcastSchema>

export const PodcastCategorySchema = z
  .object({
    id: z.string().exactOptional(),
    parent: z.string().exactOptional(),
    text: z.string().exactOptional(),
  })
  .meta({ description: 'PodcastCategory model' })
  .meta({ ref: 'PodcastCategory' })

export type PodcastCategory = z.infer<typeof PodcastCategorySchema>

export const PodcastEpisodeSchema = z
  .object({
    author: z.string().exactOptional(),
    block: z.boolean().exactOptional(),
    description: z.string(),
    duration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    episode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    episodeType: z.string().exactOptional(),
    explicit: z.boolean().exactOptional(),
    fileUrl: z.string().exactOptional(),
    image: z.string().exactOptional(),
    key: z.string().exactOptional(),
    link: z.string().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }),
    season: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    subtitle: z.string().exactOptional(),
    summary: z.string(),
    tags: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    title: z.string(),
  })
  .meta({ description: 'PodcastEpisode model' })
  .meta({ ref: 'PodcastEpisode' })

export type PodcastEpisode = z.infer<typeof PodcastEpisodeSchema>

export const PodcastEpisodeListSchema = z
  .object({
    items: z.array(PodcastEpisodeSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'List of PodcastEpisode' })
  .meta({ ref: 'PodcastEpisodeList' })

export type PodcastEpisodeList = z.infer<typeof PodcastEpisodeListSchema>

export const PodcastFiltersSchema = z
  .object({
    category: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    country: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    language: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    podcastType: z.enum(['podcasts', 'shows']).exactOptional(),
  })
  .meta({ description: 'Filters for podcast search' })
  .meta({ ref: 'PodcastFilters' })

export type PodcastFilters = z.infer<typeof PodcastFiltersSchema>

export const PodcastSearchParamsSchema = z
  .object({
    filters: PodcastFiltersSchema.exactOptional(),
    hitsPerPage: z.int32().min(1).max(1000).default(10).exactOptional(),
    page: z.int32().min(1).default(1).exactOptional(),
    query: z.string().exactOptional(),
  })
  .meta({ description: 'Podcast search params' })
  .meta({ ref: 'PodcastSearchParams' })

export type PodcastSearchParams = z.infer<typeof PodcastSearchParamsSchema>

export const PodcastSearchResultsSchema = z
  .object({
    hits: z.array(PodcastSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Podcast search results' })
  .meta({ ref: 'PodcastSearchResults' })

export type PodcastSearchResults = z.infer<typeof PodcastSearchResultsSchema>

export const StationSchema = z
  .object({
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    description: z.string().exactOptional(),
    genre: z.string().exactOptional(),
    key: z.string().exactOptional(),
    language: z.string().exactOptional(),
    logo: z.string().exactOptional(),
    name: z.string().exactOptional(),
    stream: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ description: 'Station model' })
  .meta({ ref: 'Station' })

export type Station = z.infer<typeof StationSchema>

export const StationFiltersSchema = z
  .object({
    country: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    genre: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    language: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'Filters for station search' })
  .meta({ ref: 'StationFilters' })

export type StationFilters = z.infer<typeof StationFiltersSchema>

export const StationGenreSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'StationGenre model' })
  .meta({ ref: 'StationGenre' })

export type StationGenre = z.infer<typeof StationGenreSchema>

export const StationListSchema = z
  .object({
    items: z.array(StationSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'List of Station' })
  .meta({ ref: 'StationList' })

export type StationList = z.infer<typeof StationListSchema>

export const StationSearchParamsSchema = z
  .object({
    filters: StationFiltersSchema.exactOptional(),
    hitsPerPage: z.int32().min(1).max(1000).default(10).exactOptional(),
    page: z.int32().min(1).default(1).exactOptional(),
    query: z.string().exactOptional(),
  })
  .meta({ description: 'Station search params' })
  .meta({ ref: 'StationSearchParams' })

export type StationSearchParams = z.infer<typeof StationSearchParamsSchema>

export const StationSearchResultsSchema = z
  .object({
    hits: z.array(StationSchema).exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Station search results' })
  .meta({ ref: 'StationSearchResults' })

export type StationSearchResults = z.infer<typeof StationSearchResultsSchema>

export const APIKeySecurityScheme = { in: 'header', name: 'x-zeno-api-key', type: 'apiKey' }
