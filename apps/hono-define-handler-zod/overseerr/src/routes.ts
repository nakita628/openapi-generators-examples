import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserSchema = z.object({
  id: z.int().meta({ examples: [1], readOnly: true }),
  email: z.string().meta({ examples: ['hey@itsme.com'], readOnly: true }),
  username: z.string().exactOptional(),
  plexToken: z.string().meta({ readOnly: true }).exactOptional(),
  plexUsername: z.string().meta({ readOnly: true }).exactOptional(),
  userType: z
    .int()
    .meta({ examples: [1], readOnly: true })
    .exactOptional(),
  permissions: z
    .number()
    .meta({ examples: [0] })
    .exactOptional(),
  avatar: z.string().meta({ readOnly: true }).exactOptional(),
  createdAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  updatedAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  requestCount: z
    .number()
    .meta({ examples: [5], readOnly: true })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserSettingsSchema = z.object({
  locale: z.string().exactOptional(),
  region: z.string().exactOptional(),
  originalLanguage: z.string().exactOptional(),
})

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const MainSettingsSchema = z.object({
  apiKey: z.string().meta({ readOnly: true }).exactOptional(),
  appLanguage: z
    .string()
    .meta({ examples: ['en'] })
    .exactOptional(),
  applicationTitle: z
    .string()
    .meta({ examples: ['Overseerr'] })
    .exactOptional(),
  applicationUrl: z
    .string()
    .meta({ examples: ['https://os.example.com'] })
    .exactOptional(),
  trustProxy: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  csrfProtection: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  hideAvailable: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  partialRequestsEnabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  localLogin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  newPlexLogin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  defaultPermissions: z
    .number()
    .meta({ examples: [32] })
    .exactOptional(),
})

export type MainSettings = z.infer<typeof MainSettingsSchema>

export const PlexLibrarySchema = z.object({
  id: z.string(),
  name: z.string().meta({ examples: ['Movies'] }),
  enabled: z.boolean().meta({ examples: [false] }),
})

export type PlexLibrary = z.infer<typeof PlexLibrarySchema>

export const PlexSettingsSchema = z.object({
  name: z.string().meta({ examples: ['Main Server'], readOnly: true }),
  machineId: z.string().meta({ examples: ['1234123412341234'], readOnly: true }),
  ip: z.string().meta({ examples: ['127.0.0.1'] }),
  port: z.number().meta({ examples: [32400] }),
  useSsl: z.boolean().nullable().exactOptional(),
  libraries: z.array(PlexLibrarySchema).meta({ readOnly: true }).exactOptional(),
  webAppUrl: z
    .string()
    .nullable()
    .meta({ examples: ['https://app.plex.tv/desktop'] })
    .exactOptional(),
})

export type PlexSettings = z.infer<typeof PlexSettingsSchema>

export const PlexConnectionSchema = z.object({
  protocol: z.string().meta({ examples: ['https'] }),
  address: z.string().meta({ examples: ['127.0.0.1'] }),
  port: z.number().meta({ examples: [32400] }),
  uri: z
    .string()
    .meta({ examples: ['https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400'] }),
  local: z.boolean().meta({ examples: [true] }),
  status: z
    .number()
    .meta({ examples: [200] })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['OK'] })
    .exactOptional(),
})

export type PlexConnection = z.infer<typeof PlexConnectionSchema>

export const PlexDeviceSchema = z.object({
  name: z.string().meta({ examples: ['My Plex Server'] }),
  product: z.string().meta({ examples: ['Plex Media Server'] }),
  productVersion: z.string().meta({ examples: ['1.21'] }),
  platform: z.string().meta({ examples: ['Linux'] }),
  platformVersion: z
    .string()
    .meta({ examples: ['default/linux/amd64/17.1/systemd'] })
    .exactOptional(),
  device: z.string().meta({ examples: ['PC'] }),
  clientIdentifier: z.string().meta({ examples: ['85a943ce-a0cc-4d2a-a4ec-f74f06e40feb'] }),
  createdAt: z.string().meta({ examples: ['2021-01-01T00:00:00.000Z'] }),
  lastSeenAt: z.string().meta({ examples: ['2021-01-01T00:00:00.000Z'] }),
  provides: z.array(z.string().meta({ examples: ['server'] })),
  owned: z.boolean().meta({ examples: [true] }),
  ownerID: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  home: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  sourceTitle: z
    .string()
    .meta({ examples: ['xyzabc'] })
    .exactOptional(),
  accessToken: z
    .string()
    .meta({ examples: ['supersecretaccesstoken'] })
    .exactOptional(),
  publicAddress: z
    .string()
    .meta({ examples: ['127.0.0.1'] })
    .exactOptional(),
  httpsRequired: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  synced: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  relay: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  dnsRebindingProtection: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  natLoopbackSupported: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  publicAddressMatches: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  presence: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  connection: z.array(PlexConnectionSchema),
})

export type PlexDevice = z.infer<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = z.object({
  hostname: z
    .string()
    .nullable()
    .meta({ examples: ['tautulli.example.com'] })
    .exactOptional(),
  port: z
    .number()
    .nullable()
    .meta({ examples: [8181] })
    .exactOptional(),
  useSsl: z.boolean().nullable().exactOptional(),
  apiKey: z.string().nullable().exactOptional(),
  externalUrl: z.string().nullable().exactOptional(),
})

export type TautulliSettings = z.infer<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = z.object({
  id: z
    .number()
    .meta({ examples: [0], readOnly: true })
    .exactOptional(),
  name: z.string().meta({ examples: ['Radarr Main'] }),
  hostname: z.string().meta({ examples: ['127.0.0.1'] }),
  port: z.number().meta({ examples: [7878] }),
  apiKey: z.string().meta({ examples: ['exampleapikey'] }),
  useSsl: z.boolean().meta({ examples: [false] }),
  baseUrl: z.string().exactOptional(),
  activeProfileId: z.number().meta({ examples: [1] }),
  activeProfileName: z.string().meta({ examples: ['720p/1080p'] }),
  activeDirectory: z.string().meta({ examples: ['/movies'] }),
  is4k: z.boolean().meta({ examples: [false] }),
  minimumAvailability: z.string().meta({ examples: ['In Cinema'] }),
  isDefault: z.boolean().meta({ examples: [false] }),
  externalUrl: z
    .string()
    .meta({ examples: ['http://radarr.example.com'] })
    .exactOptional(),
  syncEnabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  preventSearch: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type RadarrSettings = z.infer<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = z.object({
  id: z
    .number()
    .meta({ examples: [0], readOnly: true })
    .exactOptional(),
  name: z.string().meta({ examples: ['Sonarr Main'] }),
  hostname: z.string().meta({ examples: ['127.0.0.1'] }),
  port: z.number().meta({ examples: [8989] }),
  apiKey: z.string().meta({ examples: ['exampleapikey'] }),
  useSsl: z.boolean().meta({ examples: [false] }),
  baseUrl: z.string().exactOptional(),
  activeProfileId: z.number().meta({ examples: [1] }),
  activeProfileName: z.string().meta({ examples: ['720p/1080p'] }),
  activeDirectory: z.string().meta({ examples: ['/tv/'] }),
  activeLanguageProfileId: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  activeAnimeProfileId: z.number().nullable().exactOptional(),
  activeAnimeLanguageProfileId: z.number().nullable().exactOptional(),
  activeAnimeProfileName: z
    .string()
    .nullable()
    .meta({ examples: ['720p/1080p'] })
    .exactOptional(),
  activeAnimeDirectory: z.string().nullable().exactOptional(),
  is4k: z.boolean().meta({ examples: [false] }),
  enableSeasonFolders: z.boolean().meta({ examples: [false] }),
  isDefault: z.boolean().meta({ examples: [false] }),
  externalUrl: z
    .string()
    .meta({ examples: ['http://radarr.example.com'] })
    .exactOptional(),
  syncEnabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  preventSearch: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type SonarrSettings = z.infer<typeof SonarrSettingsSchema>

export const ServarrTagSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  label: z
    .string()
    .meta({ examples: ['A Label'] })
    .exactOptional(),
})

export type ServarrTag = z.infer<typeof ServarrTagSchema>

export const PublicSettingsSchema = z.object({
  initialized: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type PublicSettings = z.infer<typeof PublicSettingsSchema>

type MediaInfoType = {
  id?: number
  tmdbId?: number
  tvdbId?: number | null
  status?: number
  requests?: z.infer<typeof MediaRequestSchema>[]
  createdAt?: string
  updatedAt?: string
}

export const MediaInfoSchema: z.ZodType<MediaInfoType> = z.object({
  id: z.number().meta({ readOnly: true }).exactOptional(),
  tmdbId: z.number().meta({ readOnly: true }).exactOptional(),
  tvdbId: z.number().nullable().meta({ readOnly: true }).exactOptional(),
  status: z
    .number()
    .meta({
      description:
        'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
      examples: [0],
    })
    .exactOptional(),
  requests: z
    .array(z.lazy(() => MediaRequestSchema))
    .meta({ readOnly: true })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })
    .exactOptional(),
  updatedAt: z
    .string()
    .meta({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })
    .exactOptional(),
})

export type MediaInfo = z.infer<typeof MediaInfoSchema>

type MediaRequestType = {
  id: number
  status: number
  media?: z.infer<typeof MediaInfoSchema>
  createdAt?: string
  updatedAt?: string
  requestedBy?: z.infer<typeof UserSchema>
  modifiedBy?: z.infer<typeof UserSchema> | (string | null)
  is4k?: boolean
  serverId?: number
  profileId?: number
  rootFolder?: string
}

export const MediaRequestSchema: z.ZodType<MediaRequestType> = z.object({
  id: z.number().meta({ examples: [123], readOnly: true }),
  status: z
    .number()
    .meta({
      description: 'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
      examples: [0],
      readOnly: true,
    }),
  media: z.lazy(() => MediaInfoSchema).exactOptional(),
  createdAt: z
    .string()
    .meta({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })
    .exactOptional(),
  updatedAt: z
    .string()
    .meta({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })
    .exactOptional(),
  requestedBy: UserSchema.exactOptional(),
  modifiedBy: z.union([UserSchema, z.string().nullable()]).exactOptional(),
  is4k: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  serverId: z.number().exactOptional(),
  profileId: z.number().exactOptional(),
  rootFolder: z.string().exactOptional(),
})

export type MediaRequest = z.infer<typeof MediaRequestSchema>

export const MovieResultSchema = z.object({
  id: z.number().meta({ examples: [1234] }),
  mediaType: z.string(),
  popularity: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  posterPath: z.string().exactOptional(),
  backdropPath: z.string().exactOptional(),
  voteCount: z.number().exactOptional(),
  voteAverage: z.number().exactOptional(),
  genreIds: z.array(z.number()).exactOptional(),
  overview: z
    .string()
    .meta({ examples: ['Overview of the movie'] })
    .exactOptional(),
  originalLanguage: z
    .string()
    .meta({ examples: ['en'] })
    .exactOptional(),
  title: z.string().meta({ examples: ['Movie Title'] }),
  originalTitle: z
    .string()
    .meta({ examples: ['Original Movie Title'] })
    .exactOptional(),
  releaseDate: z.string().exactOptional(),
  adult: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  video: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
})

export type MovieResult = z.infer<typeof MovieResultSchema>

export const TvResultSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1234] })
    .exactOptional(),
  mediaType: z.string().exactOptional(),
  popularity: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  posterPath: z.string().exactOptional(),
  backdropPath: z.string().exactOptional(),
  voteCount: z.number().exactOptional(),
  voteAverage: z.number().exactOptional(),
  genreIds: z.array(z.number()).exactOptional(),
  overview: z
    .string()
    .meta({ examples: ['Overview of the movie'] })
    .exactOptional(),
  originalLanguage: z
    .string()
    .meta({ examples: ['en'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['TV Show Name'] })
    .exactOptional(),
  originalName: z
    .string()
    .meta({ examples: ['Original TV Show Name'] })
    .exactOptional(),
  originCountry: z.array(z.string()).exactOptional(),
  firstAirDate: z.string().exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
})

export type TvResult = z.infer<typeof TvResultSchema>

export const PersonResultSchema = z.object({
  id: z
    .number()
    .meta({ examples: [12345] })
    .exactOptional(),
  profilePath: z.string().exactOptional(),
  adult: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  mediaType: z.string().default('person').exactOptional(),
  knownFor: z.array(z.xor([MovieResultSchema, TvResultSchema])).exactOptional(),
})

export type PersonResult = z.infer<typeof PersonResultSchema>

export const GenreSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Adventure'] })
    .exactOptional(),
})

export type Genre = z.infer<typeof GenreSchema>

export const CompanySchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  logo_path: z.string().nullable().exactOptional(),
  name: z.string().exactOptional(),
})

export type Company = z.infer<typeof CompanySchema>

export const ProductionCompanySchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  logoPath: z.string().nullable().exactOptional(),
  originCountry: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type ProductionCompany = z.infer<typeof ProductionCompanySchema>

export const NetworkSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  logoPath: z.string().nullable().exactOptional(),
  originCountry: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Network = z.infer<typeof NetworkSchema>

export const RelatedVideoSchema = z.object({
  url: z
    .string()
    .meta({ examples: ['https://www.youtube.com/watch?v=9qhL2_UxXM0/'] })
    .exactOptional(),
  key: z
    .string()
    .meta({ examples: ['9qhL2_UxXM0'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Trailer for some movie (1978)'] })
    .exactOptional(),
  size: z
    .number()
    .meta({ examples: [1080] })
    .exactOptional(),
  type: z
    .enum([
      'Clip',
      'Teaser',
      'Trailer',
      'Featurette',
      'Opening Credits',
      'Behind the Scenes',
      'Bloopers',
    ])
    .meta({ examples: ['Trailer'] })
    .exactOptional(),
  site: z.literal('YouTube').exactOptional(),
})

export type RelatedVideo = z.infer<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = z.object({
  englishName: z
    .string()
    .nullable()
    .meta({ examples: ['English'] })
    .exactOptional(),
  iso_639_1: z
    .string()
    .meta({ examples: ['en'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['English'] })
    .exactOptional(),
})

export type SpokenLanguage = z.infer<typeof SpokenLanguageSchema>

export const CastSchema = z.object({
  id: z
    .number()
    .meta({ examples: [123] })
    .exactOptional(),
  castId: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  character: z
    .string()
    .meta({ examples: ['Some Character Name'] })
    .exactOptional(),
  creditId: z.string().exactOptional(),
  gender: z.number().exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Some Persons Name'] })
    .exactOptional(),
  order: z.number().exactOptional(),
  profilePath: z.string().nullable().exactOptional(),
})

export type Cast = z.infer<typeof CastSchema>

export const CrewSchema = z.object({
  id: z
    .number()
    .meta({ examples: [123] })
    .exactOptional(),
  creditId: z.string().exactOptional(),
  gender: z.number().exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Some Persons Name'] })
    .exactOptional(),
  job: z.string().exactOptional(),
  department: z.string().exactOptional(),
  profilePath: z.string().nullable().exactOptional(),
})

export type Crew = z.infer<typeof CrewSchema>

export const ExternalIdsSchema = z.object({
  facebookId: z.string().nullable().exactOptional(),
  freebaseId: z.string().nullable().exactOptional(),
  freebaseMid: z.string().nullable().exactOptional(),
  imdbId: z.string().nullable().exactOptional(),
  instagramId: z.string().nullable().exactOptional(),
  tvdbId: z.number().nullable().exactOptional(),
  tvrageId: z.number().nullable().exactOptional(),
  twitterId: z.string().nullable().exactOptional(),
})

export type ExternalIds = z.infer<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = z.object({
  displayPriority: z.number().exactOptional(),
  logoPath: z.string().exactOptional(),
  id: z.number().exactOptional(),
  name: z.string().exactOptional(),
})

export type WatchProviderDetails = z.infer<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = z.array(
  z.object({
    iso_3166_1: z.string().exactOptional(),
    link: z.string().exactOptional(),
    buy: z.array(WatchProviderDetailsSchema).exactOptional(),
    flatrate: z.any().exactOptional(),
  }),
)

export type WatchProviders = z.infer<typeof WatchProvidersSchema>

export const MovieDetailsSchema = z.object({
  id: z
    .number()
    .meta({ examples: [123], readOnly: true })
    .exactOptional(),
  imdbId: z
    .string()
    .meta({ examples: ['tt123'] })
    .exactOptional(),
  adult: z.boolean().exactOptional(),
  backdropPath: z.string().exactOptional(),
  posterPath: z.string().exactOptional(),
  budget: z
    .number()
    .meta({ examples: [1000000] })
    .exactOptional(),
  genres: z.array(GenreSchema).exactOptional(),
  homepage: z.string().exactOptional(),
  relatedVideos: z.array(RelatedVideoSchema).exactOptional(),
  originalLanguage: z.string().exactOptional(),
  originalTitle: z.string().exactOptional(),
  overview: z.string().exactOptional(),
  popularity: z.number().exactOptional(),
  productionCompanies: z.array(ProductionCompanySchema).exactOptional(),
  productionCountries: z
    .array(z.object({ iso_3166_1: z.string().exactOptional(), name: z.string().exactOptional() }))
    .exactOptional(),
  releaseDate: z.string().exactOptional(),
  releases: z
    .object({
      results: z
        .array(
          z.object({
            iso_3166_1: z
              .string()
              .meta({ examples: ['US'] })
              .exactOptional(),
            rating: z.string().nullable().exactOptional(),
            release_dates: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['PG-13'] })
                    .exactOptional(),
                  iso_639_1: z.string().nullable().exactOptional(),
                  note: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Blu ray'] })
                    .exactOptional(),
                  release_date: z
                    .string()
                    .meta({ examples: ['2017-07-12T00:00:00.000Z'] })
                    .exactOptional(),
                  type: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  revenue: z.number().nullable().exactOptional(),
  runtime: z.number().exactOptional(),
  spokenLanguages: z.array(SpokenLanguageSchema).exactOptional(),
  status: z.string().exactOptional(),
  tagline: z.string().exactOptional(),
  title: z.string().exactOptional(),
  video: z.boolean().exactOptional(),
  voteAverage: z.number().exactOptional(),
  voteCount: z.number().exactOptional(),
  credits: z
    .object({
      cast: z.array(CastSchema).exactOptional(),
      crew: z.array(CrewSchema).exactOptional(),
    })
    .exactOptional(),
  collection: z
    .object({
      id: z
        .number()
        .meta({ examples: [1] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['A collection'] })
        .exactOptional(),
      posterPath: z.string().exactOptional(),
      backdropPath: z.string().exactOptional(),
    })
    .exactOptional(),
  externalIds: ExternalIdsSchema.exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
  watchProviders: z.array(WatchProvidersSchema).exactOptional(),
})

export type MovieDetails = z.infer<typeof MovieDetailsSchema>

export const EpisodeSchema = z.object({
  id: z.number().exactOptional(),
  name: z.string().exactOptional(),
  airDate: z.string().nullable().exactOptional(),
  episodeNumber: z.number().exactOptional(),
  overview: z.string().exactOptional(),
  productionCode: z.string().exactOptional(),
  seasonNumber: z.number().exactOptional(),
  showId: z.number().exactOptional(),
  stillPath: z.string().nullable().exactOptional(),
  voteAverage: z.number().exactOptional(),
  voteCount: z.number().exactOptional(),
})

export type Episode = z.infer<typeof EpisodeSchema>

export const SeasonSchema = z.object({
  id: z.number().exactOptional(),
  airDate: z.string().nullable().exactOptional(),
  episodeCount: z.number().exactOptional(),
  name: z.string().exactOptional(),
  overview: z.string().exactOptional(),
  posterPath: z.string().exactOptional(),
  seasonNumber: z.number().exactOptional(),
  episodes: z.array(EpisodeSchema).exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const KeywordSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['anime'] })
    .exactOptional(),
})

export type Keyword = z.infer<typeof KeywordSchema>

export const TvDetailsSchema = z.object({
  id: z
    .number()
    .meta({ examples: [123] })
    .exactOptional(),
  backdropPath: z.string().exactOptional(),
  posterPath: z.string().exactOptional(),
  contentRatings: z
    .object({
      results: z
        .array(
          z.object({
            iso_3166_1: z
              .string()
              .meta({ examples: ['US'] })
              .exactOptional(),
            rating: z
              .string()
              .meta({ examples: ['TV-14'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  createdBy: z
    .array(
      z.object({
        id: z.number().exactOptional(),
        name: z.string().exactOptional(),
        gender: z.number().exactOptional(),
        profilePath: z.string().nullable().exactOptional(),
      }),
    )
    .exactOptional(),
  episodeRunTime: z.array(z.number()).exactOptional(),
  firstAirDate: z.string().exactOptional(),
  genres: z.array(GenreSchema).exactOptional(),
  homepage: z.string().exactOptional(),
  inProduction: z.boolean().exactOptional(),
  languages: z.array(z.string()).exactOptional(),
  lastAirDate: z.string().exactOptional(),
  lastEpisodeToAir: EpisodeSchema.exactOptional(),
  name: z.string().exactOptional(),
  nextEpisodeToAir: EpisodeSchema.exactOptional(),
  networks: z.array(ProductionCompanySchema).exactOptional(),
  numberOfEpisodes: z.number().exactOptional(),
  numberOfSeason: z.number().exactOptional(),
  originCountry: z.array(z.string()).exactOptional(),
  originalLanguage: z.string().exactOptional(),
  originalName: z.string().exactOptional(),
  overview: z.string().exactOptional(),
  popularity: z.number().exactOptional(),
  productionCompanies: z.array(ProductionCompanySchema).exactOptional(),
  productionCountries: z
    .array(z.object({ iso_3166_1: z.string().exactOptional(), name: z.string().exactOptional() }))
    .exactOptional(),
  spokenLanguages: z.array(SpokenLanguageSchema).exactOptional(),
  seasons: z.array(SeasonSchema).exactOptional(),
  status: z.string().exactOptional(),
  tagline: z.string().exactOptional(),
  type: z.string().exactOptional(),
  voteAverage: z.number().exactOptional(),
  voteCount: z.number().exactOptional(),
  credits: z
    .object({
      cast: z.array(CastSchema).exactOptional(),
      crew: z.array(CrewSchema).exactOptional(),
    })
    .exactOptional(),
  externalIds: ExternalIdsSchema.exactOptional(),
  keywords: z.array(KeywordSchema).exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
  watchProviders: z.array(WatchProvidersSchema).exactOptional(),
})

export type TvDetails = z.infer<typeof TvDetailsSchema>

export const ServiceProfileSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['720p/1080p'] })
    .exactOptional(),
})

export type ServiceProfile = z.infer<typeof ServiceProfileSchema>

export const PageInfoSchema = z.object({
  page: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  pages: z
    .number()
    .meta({ examples: [10] })
    .exactOptional(),
  results: z
    .number()
    .meta({ examples: [100] })
    .exactOptional(),
})

export type PageInfo = z.infer<typeof PageInfoSchema>

export const DiscordSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      botUsername: z.string().exactOptional(),
      botAvatarUrl: z.string().exactOptional(),
      webhookUrl: z.string().exactOptional(),
      enableMentions: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type DiscordSettings = z.infer<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z.object({ webhookUrl: z.string().exactOptional() }).exactOptional(),
})

export type SlackSettings = z.infer<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
})

export type WebPushSettings = z.infer<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      webhookUrl: z.string().exactOptional(),
      authHeader: z.string().exactOptional(),
      jsonPayload: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type WebhookSettings = z.infer<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      botUsername: z.string().exactOptional(),
      botAPI: z.string().exactOptional(),
      chatId: z.string().exactOptional(),
      sendSilently: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type TelegramSettings = z.infer<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      accessToken: z.string().exactOptional(),
      channelTag: z.string().nullable().exactOptional(),
    })
    .exactOptional(),
})

export type PushbulletSettings = z.infer<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      accessToken: z.string().exactOptional(),
      userToken: z.string().exactOptional(),
      sound: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PushoverSettings = z.infer<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({ url: z.string().exactOptional(), token: z.string().exactOptional() })
    .exactOptional(),
})

export type GotifySettings = z.infer<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({ webhookUrl: z.string().exactOptional(), profileName: z.string().exactOptional() })
    .exactOptional(),
})

export type LunaSeaSettings = z.infer<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  types: z
    .number()
    .meta({ examples: [2] })
    .exactOptional(),
  options: z
    .object({
      emailFrom: z
        .string()
        .meta({ examples: ['no-reply@example.com'] })
        .exactOptional(),
      senderName: z
        .string()
        .meta({ examples: ['Overseerr'] })
        .exactOptional(),
      smtpHost: z
        .string()
        .meta({ examples: ['127.0.0.1'] })
        .exactOptional(),
      smtpPort: z
        .number()
        .meta({ examples: [465] })
        .exactOptional(),
      secure: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      ignoreTls: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      requireTls: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      authUser: z.string().nullable().exactOptional(),
      authPass: z.string().nullable().exactOptional(),
      allowSelfSigned: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type NotificationEmailSettings = z.infer<typeof NotificationEmailSettingsSchema>

export const JobSchema = z.object({
  id: z
    .string()
    .meta({ examples: ['job-name'] })
    .exactOptional(),
  type: z.enum(['process', 'command']).exactOptional(),
  interval: z.enum(['short', 'long', 'fixed']).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['A Job Name'] })
    .exactOptional(),
  nextExecutionTime: z
    .string()
    .meta({ examples: ['2020-09-02T05:02:23.000Z'] })
    .exactOptional(),
  running: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type Job = z.infer<typeof JobSchema>

export const PersonDetailsSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z.string().exactOptional(),
  deathday: z.string().exactOptional(),
  knownForDepartment: z.string().exactOptional(),
  alsoKnownAs: z.array(z.string()).exactOptional(),
  gender: z.string().exactOptional(),
  biography: z.string().exactOptional(),
  popularity: z.string().exactOptional(),
  placeOfBirth: z.string().exactOptional(),
  profilePath: z.string().exactOptional(),
  adult: z.boolean().exactOptional(),
  imdbId: z.string().exactOptional(),
  homepage: z.string().exactOptional(),
})

export type PersonDetails = z.infer<typeof PersonDetailsSchema>

export const CreditCastSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  originalLanguage: z.string().exactOptional(),
  episodeCount: z.number().exactOptional(),
  overview: z.string().exactOptional(),
  originCountry: z.array(z.string()).exactOptional(),
  originalName: z.string().exactOptional(),
  voteCount: z.number().exactOptional(),
  name: z.string().exactOptional(),
  mediaType: z.string().exactOptional(),
  popularity: z.number().exactOptional(),
  creditId: z.string().exactOptional(),
  backdropPath: z.string().exactOptional(),
  firstAirDate: z.string().exactOptional(),
  voteAverage: z.number().exactOptional(),
  genreIds: z.array(z.number()).exactOptional(),
  posterPath: z.string().exactOptional(),
  originalTitle: z.string().exactOptional(),
  video: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
  adult: z.boolean().exactOptional(),
  releaseDate: z.string().exactOptional(),
  character: z.string().exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
})

export type CreditCast = z.infer<typeof CreditCastSchema>

export const CreditCrewSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  originalLanguage: z.string().exactOptional(),
  episodeCount: z.number().exactOptional(),
  overview: z.string().exactOptional(),
  originCountry: z.array(z.string()).exactOptional(),
  originalName: z.string().exactOptional(),
  voteCount: z.number().exactOptional(),
  name: z.string().exactOptional(),
  mediaType: z.string().exactOptional(),
  popularity: z.number().exactOptional(),
  creditId: z.string().exactOptional(),
  backdropPath: z.string().exactOptional(),
  firstAirDate: z.string().exactOptional(),
  voteAverage: z.number().exactOptional(),
  genreIds: z.array(z.number()).exactOptional(),
  posterPath: z.string().exactOptional(),
  originalTitle: z.string().exactOptional(),
  video: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
  adult: z.boolean().exactOptional(),
  releaseDate: z.string().exactOptional(),
  department: z.string().exactOptional(),
  job: z.string().exactOptional(),
  mediaInfo: MediaInfoSchema.exactOptional(),
})

export type CreditCrew = z.infer<typeof CreditCrewSchema>

export const CollectionSchema = z.object({
  id: z
    .number()
    .meta({ examples: [123] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['A Movie Collection'] })
    .exactOptional(),
  overview: z
    .string()
    .meta({ examples: ['Overview of collection'] })
    .exactOptional(),
  posterPath: z.string().exactOptional(),
  backdropPath: z.string().exactOptional(),
  parts: z.array(MovieResultSchema).exactOptional(),
})

export type Collection = z.infer<typeof CollectionSchema>

export const SonarrSeriesSchema = z.object({
  title: z
    .string()
    .meta({ examples: ['COVID-25'] })
    .exactOptional(),
  sortTitle: z
    .string()
    .meta({ examples: ['covid 25'] })
    .exactOptional(),
  seasonCount: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['upcoming'] })
    .exactOptional(),
  overview: z
    .string()
    .meta({ examples: ['The thread is picked up again by Marianne Schmidt which ...'] })
    .exactOptional(),
  network: z
    .string()
    .meta({ examples: ['CBS'] })
    .exactOptional(),
  airTime: z
    .string()
    .meta({ examples: ['02:15'] })
    .exactOptional(),
  images: z
    .array(
      z.object({
        coverType: z
          .string()
          .meta({ examples: ['banner'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            examples: [
              '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
            ],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  remotePoster: z
    .string()
    .meta({ examples: ['https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg'] })
    .exactOptional(),
  seasons: z
    .array(
      z.object({
        seasonNumber: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        monitored: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  year: z
    .number()
    .meta({ examples: [2015] })
    .exactOptional(),
  path: z.string().exactOptional(),
  profileId: z.number().exactOptional(),
  languageProfileId: z.number().exactOptional(),
  seasonFolder: z.boolean().exactOptional(),
  monitored: z.boolean().exactOptional(),
  useSceneNumbering: z.boolean().exactOptional(),
  runtime: z.number().exactOptional(),
  tvdbId: z
    .number()
    .meta({ examples: [12345] })
    .exactOptional(),
  tvRageId: z.number().exactOptional(),
  tvMazeId: z.number().exactOptional(),
  firstAired: z.string().exactOptional(),
  lastInfoSync: z.string().nullable().exactOptional(),
  seriesType: z.string().exactOptional(),
  cleanTitle: z.string().exactOptional(),
  imdbId: z.string().exactOptional(),
  titleSlug: z.string().exactOptional(),
  certification: z.string().exactOptional(),
  genres: z.array(z.string()).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  added: z.string().exactOptional(),
  ratings: z
    .array(z.object({ votes: z.number().exactOptional(), value: z.number().exactOptional() }))
    .exactOptional(),
  qualityProfileId: z.number().exactOptional(),
  id: z.number().nullable().exactOptional(),
  rootFolderPath: z.string().nullable().exactOptional(),
  addOptions: z
    .array(
      z.object({
        ignoreEpisodesWithFiles: z.boolean().nullable().exactOptional(),
        ignoreEpisodesWithoutFiles: z.boolean().nullable().exactOptional(),
        searchForMissingEpisodes: z.boolean().nullable().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SonarrSeries = z.infer<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = z.object({
  discord: z.number().exactOptional(),
  email: z.number().exactOptional(),
  pushbullet: z.number().exactOptional(),
  pushover: z.number().exactOptional(),
  slack: z.number().exactOptional(),
  telegram: z.number().exactOptional(),
  webhook: z.number().exactOptional(),
  webpush: z.number().exactOptional(),
})

export type NotificationAgentTypes = z.infer<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = z.object({
  notificationTypes: NotificationAgentTypesSchema.exactOptional(),
  emailEnabled: z.boolean().exactOptional(),
  pgpKey: z.string().nullable().exactOptional(),
  discordEnabled: z.boolean().exactOptional(),
  discordEnabledTypes: z.number().nullable().exactOptional(),
  discordId: z.string().nullable().exactOptional(),
  pushbulletAccessToken: z.string().nullable().exactOptional(),
  pushoverApplicationToken: z.string().nullable().exactOptional(),
  pushoverUserKey: z.string().nullable().exactOptional(),
  pushoverSound: z.string().nullable().exactOptional(),
  telegramEnabled: z.boolean().exactOptional(),
  telegramBotUsername: z.string().nullable().exactOptional(),
  telegramChatId: z.string().nullable().exactOptional(),
  telegramSendSilently: z.boolean().nullable().exactOptional(),
})

export type UserSettingsNotifications = z.infer<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  user: UserSchema.exactOptional(),
  message: z
    .string()
    .meta({ examples: ['A comment'] })
    .exactOptional(),
})

export type IssueComment = z.infer<typeof IssueCommentSchema>

export const IssueSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  issueType: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  media: MediaInfoSchema.exactOptional(),
  createdBy: UserSchema.exactOptional(),
  modifiedBy: UserSchema.exactOptional(),
  comments: z.array(IssueCommentSchema).exactOptional(),
})

export type Issue = z.infer<typeof IssueSchema>

export const DiscoverSliderSchema = z.object({
  id: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  type: z.number().meta({ examples: [1] }),
  title: z.string().nullable(),
  isBuiltIn: z.boolean().exactOptional(),
  enabled: z.boolean(),
  data: z
    .string()
    .nullable()
    .meta({ examples: ['1234'] }),
})

export type DiscoverSlider = z.infer<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = z.object({
  iso_3166_1: z.string().exactOptional(),
  english_name: z.string().exactOptional(),
  native_name: z.string().exactOptional(),
})

export type WatchProviderRegion = z.infer<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }

export const getStatusHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ examples: ['1.0.0'] })
      .exactOptional(),
    commitTag: z.string().exactOptional(),
    updateAvailable: z.boolean().exactOptional(),
    commitsBehind: z.number().exactOptional(),
    restartRequired: z.boolean().exactOptional(),
  }),
})

export const getStatusAppdataHandler = defineHandler({
  response: z.object({
    appData: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    appDataPath: z
      .string()
      .meta({ examples: ['/app/config'] })
      .exactOptional(),
  }),
})

export const getSettingsMainHandler = defineHandler({ response: MainSettingsSchema })

export const postSettingsMainHandler = defineHandler({
  json: MainSettingsSchema,
  response: MainSettingsSchema,
})

export const postSettingsMainRegenerateHandler = defineHandler({ response: MainSettingsSchema })

export const getSettingsPlexHandler = defineHandler({ response: PlexSettingsSchema })

export const postSettingsPlexHandler = defineHandler({
  json: PlexSettingsSchema,
  response: PlexSettingsSchema,
})

export const getSettingsPlexLibraryHandler = defineHandler({
  query: z.object({
    sync: z.string().nullable().exactOptional(),
    enable: z.string().nullable().exactOptional(),
  }),
  response: z.array(PlexLibrarySchema),
})

export const getSettingsPlexSyncHandler = defineHandler({
  response: z.object({
    running: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    progress: z
      .number()
      .meta({ examples: [0] })
      .exactOptional(),
    total: z
      .number()
      .meta({ examples: [100] })
      .exactOptional(),
    currentLibrary: PlexLibrarySchema.exactOptional(),
    libraries: z.array(PlexLibrarySchema).exactOptional(),
  }),
})

export const postSettingsPlexSyncHandler = defineHandler({
  json: z.object({
    cancel: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    start: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z.object({
    running: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    progress: z
      .number()
      .meta({ examples: [0] })
      .exactOptional(),
    total: z
      .number()
      .meta({ examples: [100] })
      .exactOptional(),
    currentLibrary: PlexLibrarySchema.exactOptional(),
    libraries: z.array(PlexLibrarySchema).exactOptional(),
  }),
})

export const getSettingsPlexDevicesServersHandler = defineHandler({
  response: z.array(PlexDeviceSchema),
})

export const getSettingsPlexUsersHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.string().exactOptional(),
      title: z.string().exactOptional(),
      username: z.string().exactOptional(),
      email: z.string().exactOptional(),
      thumb: z.string().exactOptional(),
    }),
  ),
})

export const getSettingsTautulliHandler = defineHandler({ response: TautulliSettingsSchema })

export const postSettingsTautulliHandler = defineHandler({
  json: TautulliSettingsSchema,
  response: TautulliSettingsSchema,
})

export const getSettingsRadarrHandler = defineHandler({ response: z.array(RadarrSettingsSchema) })

export const postSettingsRadarrHandler = defineHandler({
  json: RadarrSettingsSchema,
  response: RadarrSettingsSchema,
})

export const postSettingsRadarrTestHandler = defineHandler({
  json: z.object({
    hostname: z.string().meta({ examples: ['127.0.0.1'] }),
    port: z.number().meta({ examples: [7878] }),
    apiKey: z.string().meta({ examples: ['yourapikey'] }),
    useSsl: z.boolean().meta({ examples: [false] }),
    baseUrl: z.string().exactOptional(),
  }),
  response: z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }),
})

export const putSettingsRadarrRadarrIdHandler = defineHandler({
  param: z.object({
    radarrId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RadarrSettingsSchema,
  response: RadarrSettingsSchema,
})

export const deleteSettingsRadarrRadarrIdHandler = defineHandler({
  param: z.object({
    radarrId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RadarrSettingsSchema,
})

export const getSettingsRadarrRadarrIdProfilesHandler = defineHandler({
  param: z.object({
    radarrId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(ServiceProfileSchema),
})

export const getSettingsSonarrHandler = defineHandler({ response: z.array(SonarrSettingsSchema) })

export const postSettingsSonarrHandler = defineHandler({
  json: SonarrSettingsSchema,
  response: SonarrSettingsSchema,
})

export const postSettingsSonarrTestHandler = defineHandler({
  json: z.object({
    hostname: z.string().meta({ examples: ['127.0.0.1'] }),
    port: z.number().meta({ examples: [8989] }),
    apiKey: z.string().meta({ examples: ['yourapikey'] }),
    useSsl: z.boolean().meta({ examples: [false] }),
    baseUrl: z.string().exactOptional(),
  }),
  response: z.object({ profiles: z.array(ServiceProfileSchema).exactOptional() }),
})

export const putSettingsSonarrSonarrIdHandler = defineHandler({
  param: z.object({
    sonarrId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SonarrSettingsSchema,
  response: SonarrSettingsSchema,
})

export const deleteSettingsSonarrSonarrIdHandler = defineHandler({
  param: z.object({
    sonarrId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SonarrSettingsSchema,
})

export const getSettingsPublicHandler = defineHandler({ response: PublicSettingsSchema })

export const postSettingsInitializeHandler = defineHandler({ response: PublicSettingsSchema })

export const getSettingsJobsHandler = defineHandler({ response: z.array(JobSchema) })

export const postSettingsJobsJobIdRunHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  response: JobSchema,
})

export const postSettingsJobsJobIdCancelHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  response: JobSchema,
})

export const postSettingsJobsJobIdScheduleHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: z.object({
    schedule: z
      .string()
      .meta({ examples: ['0 */5 * * * *'] })
      .exactOptional(),
  }),
  response: JobSchema,
})

export const getSettingsCacheHandler = defineHandler({
  response: z.object({
    imageCache: z
      .object({
        tmdb: z
          .object({
            size: z
              .number()
              .meta({ examples: [123456] })
              .exactOptional(),
            imageCount: z
              .number()
              .meta({ examples: [123] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    apiCaches: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['cache-id'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['cache name'] })
            .exactOptional(),
          stats: z
            .object({
              hits: z.number().exactOptional(),
              misses: z.number().exactOptional(),
              keys: z.number().exactOptional(),
              ksize: z.number().exactOptional(),
              vsize: z.number().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postSettingsCacheCacheIdFlushHandler = defineHandler({
  param: z.object({ cacheId: z.string() }),
})

export const getSettingsLogsHandler = defineHandler({
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [25] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
    filter: z.enum(['debug', 'info', 'warn', 'error']).nullable().default('debug').exactOptional(),
    search: z
      .string()
      .nullable()
      .meta({ examples: ['plex'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      label: z
        .string()
        .meta({ examples: ['server'] })
        .exactOptional(),
      level: z
        .string()
        .meta({ examples: ['info'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Server ready on port 5055'] })
        .exactOptional(),
      timestamp: z
        .string()
        .meta({ examples: ['2020-12-15T16:20:00.069Z'] })
        .exactOptional(),
    }),
  ),
})

export const getSettingsNotificationsEmailHandler = defineHandler({
  response: NotificationEmailSettingsSchema,
})

export const postSettingsNotificationsEmailHandler = defineHandler({
  json: NotificationEmailSettingsSchema,
  response: NotificationEmailSettingsSchema,
})

export const postSettingsNotificationsEmailTestHandler = defineHandler({
  json: NotificationEmailSettingsSchema,
})

export const getSettingsNotificationsDiscordHandler = defineHandler({
  response: DiscordSettingsSchema,
})

export const postSettingsNotificationsDiscordHandler = defineHandler({
  json: DiscordSettingsSchema,
  response: DiscordSettingsSchema,
})

export const postSettingsNotificationsDiscordTestHandler = defineHandler({
  json: DiscordSettingsSchema,
})

export const getSettingsNotificationsLunaseaHandler = defineHandler({
  response: LunaSeaSettingsSchema,
})

export const postSettingsNotificationsLunaseaHandler = defineHandler({
  json: LunaSeaSettingsSchema,
  response: LunaSeaSettingsSchema,
})

export const postSettingsNotificationsLunaseaTestHandler = defineHandler({
  json: LunaSeaSettingsSchema,
})

export const getSettingsNotificationsPushbulletHandler = defineHandler({
  response: PushbulletSettingsSchema,
})

export const postSettingsNotificationsPushbulletHandler = defineHandler({
  json: PushbulletSettingsSchema,
  response: PushbulletSettingsSchema,
})

export const postSettingsNotificationsPushbulletTestHandler = defineHandler({
  json: PushbulletSettingsSchema,
})

export const getSettingsNotificationsPushoverHandler = defineHandler({
  response: PushoverSettingsSchema,
})

export const postSettingsNotificationsPushoverHandler = defineHandler({
  json: PushoverSettingsSchema,
  response: PushoverSettingsSchema,
})

export const postSettingsNotificationsPushoverTestHandler = defineHandler({
  json: PushoverSettingsSchema,
})

export const getSettingsNotificationsPushoverSoundsHandler = defineHandler({
  query: z.object({ token: z.string() }),
  response: z.array(
    z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
  ),
})

export const getSettingsNotificationsGotifyHandler = defineHandler({
  response: GotifySettingsSchema,
})

export const postSettingsNotificationsGotifyHandler = defineHandler({
  json: GotifySettingsSchema,
  response: GotifySettingsSchema,
})

export const postSettingsNotificationsGotifyTestHandler = defineHandler({
  json: GotifySettingsSchema,
})

export const getSettingsNotificationsSlackHandler = defineHandler({ response: SlackSettingsSchema })

export const postSettingsNotificationsSlackHandler = defineHandler({
  json: SlackSettingsSchema,
  response: SlackSettingsSchema,
})

export const postSettingsNotificationsSlackTestHandler = defineHandler({
  json: SlackSettingsSchema,
})

export const getSettingsNotificationsTelegramHandler = defineHandler({
  response: TelegramSettingsSchema,
})

export const postSettingsNotificationsTelegramHandler = defineHandler({
  json: TelegramSettingsSchema,
  response: TelegramSettingsSchema,
})

export const postSettingsNotificationsTelegramTestHandler = defineHandler({
  json: TelegramSettingsSchema,
})

export const getSettingsNotificationsWebpushHandler = defineHandler({
  response: WebPushSettingsSchema,
})

export const postSettingsNotificationsWebpushHandler = defineHandler({
  json: WebPushSettingsSchema,
  response: WebPushSettingsSchema,
})

export const postSettingsNotificationsWebpushTestHandler = defineHandler({
  json: WebPushSettingsSchema,
})

export const getSettingsNotificationsWebhookHandler = defineHandler({
  response: WebhookSettingsSchema,
})

export const postSettingsNotificationsWebhookHandler = defineHandler({
  json: WebhookSettingsSchema,
  response: WebhookSettingsSchema,
})

export const postSettingsNotificationsWebhookTestHandler = defineHandler({
  json: WebhookSettingsSchema,
})

export const getSettingsDiscoverHandler = defineHandler({ response: z.array(DiscoverSliderSchema) })

export const postSettingsDiscoverHandler = defineHandler({
  json: z.array(DiscoverSliderSchema),
  response: z.array(DiscoverSliderSchema),
})

export const putSettingsDiscoverSliderIdHandler = defineHandler({
  param: z.object({
    sliderId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({
    title: z
      .string()
      .meta({ examples: ['Slider Title'] })
      .exactOptional(),
    type: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
  response: DiscoverSliderSchema,
})

export const deleteSettingsDiscoverSliderIdHandler = defineHandler({
  param: z.object({
    sliderId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: DiscoverSliderSchema,
})

export const postSettingsDiscoverAddHandler = defineHandler({
  json: z.object({
    title: z
      .string()
      .meta({ examples: ['New Slider'] })
      .exactOptional(),
    type: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    data: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
  response: DiscoverSliderSchema,
})

export const getSettingsDiscoverResetHandler = defineHandler({})

export const getSettingsAboutHandler = defineHandler({
  response: z.object({
    version: z
      .string()
      .meta({ examples: ['1.0.0'] })
      .exactOptional(),
    totalRequests: z
      .number()
      .meta({ examples: [100] })
      .exactOptional(),
    totalMediaItems: z
      .number()
      .meta({ examples: [100] })
      .exactOptional(),
    tz: z
      .string()
      .nullable()
      .meta({ examples: ['Asia/Tokyo'] })
      .exactOptional(),
    appDataPath: z
      .string()
      .meta({ examples: ['/app/config'] })
      .exactOptional(),
  }),
})

export const getAuthMeHandler = defineHandler({ response: UserSchema })

export const postAuthPlexHandler = defineHandler({
  json: z.object({ authToken: z.string() }),
  response: UserSchema,
})

export const postAuthLocalHandler = defineHandler({
  json: z.object({ email: z.string(), password: z.string() }),
  response: UserSchema,
})

export const postAuthLogoutHandler = defineHandler({
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: z.object({ email: z.string() }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postAuthResetPasswordGuidHandler = defineHandler({
  param: z.object({
    guid: z.string().meta({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }),
  }),
  json: z.object({ password: z.string() }),
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getUserHandler = defineHandler({
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [20] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
    sort: z
      .enum(['created', 'updated', 'requests', 'displayname'])
      .default('created')
      .exactOptional(),
  }),
  response: z.object({
    pageInfo: PageInfoSchema.exactOptional(),
    results: z.array(UserSchema).exactOptional(),
  }),
})

export const putUserHandler = defineHandler({
  json: z.object({ ids: z.array(z.int()).exactOptional(), permissions: z.int().exactOptional() }),
  response: z.array(UserSchema),
})

export const postUserHandler = defineHandler({
  json: z.object({
    email: z
      .string()
      .meta({ examples: ['hey@itsme.com'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    permissions: z.number().exactOptional(),
  }),
  response: UserSchema,
})

export const postUserImportFromPlexHandler = defineHandler({
  json: z.object({ plexIds: z.array(z.string()).exactOptional() }),
  response: z.array(UserSchema),
})

export const postUserRegisterPushSubscriptionHandler = defineHandler({
  json: z.object({
    endpoint: z.string(),
    auth: z.string(),
    p256dh: z.string(),
    userAgent: z.string().exactOptional(),
  }),
})

export const getUserUserIdPushSubscriptionsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    endpoint: z.string().exactOptional(),
    p256dh: z.string().exactOptional(),
    auth: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
  }),
})

export const getUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    endpoint: z.string(),
  }),
  response: z.object({
    endpoint: z.string().exactOptional(),
    p256dh: z.string().exactOptional(),
    auth: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
  }),
})

export const deleteUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    endpoint: z.string(),
  }),
})

export const getUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: UserSchema,
})

export const putUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: UserSchema,
})

export const getUserUserIdRequestsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [20] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
  }),
  response: z.object({
    pageInfo: PageInfoSchema.exactOptional(),
    results: z.array(MediaRequestSchema).exactOptional(),
  }),
})

export const getUserUserIdQuotaHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    movie: z
      .object({
        days: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        limit: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        used: z
          .number()
          .meta({ examples: [6] })
          .exactOptional(),
        remaining: z
          .number()
          .meta({ examples: [4] })
          .exactOptional(),
        restricted: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      })
      .exactOptional(),
    tv: z
      .object({
        days: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        limit: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        used: z
          .number()
          .meta({ examples: [6] })
          .exactOptional(),
        remaining: z
          .number()
          .meta({ examples: [4] })
          .exactOptional(),
        restricted: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getUserUserIdWatchlistHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    totalPages: z.number().exactOptional(),
    totalResults: z.number().exactOptional(),
    results: z
      .array(
        z.object({
          tmdbId: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          ratingKey: z.string().exactOptional(),
          type: z.string().exactOptional(),
          title: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getUserUserIdSettingsMainHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    username: z
      .string()
      .meta({ examples: ['Mr User'] })
      .exactOptional(),
  }),
})

export const postUserUserIdSettingsMainHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({ username: z.string().nullable().exactOptional() }),
  response: z.object({
    username: z
      .string()
      .meta({ examples: ['Mr User'] })
      .exactOptional(),
  }),
})

export const getUserUserIdSettingsPasswordHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    hasPassword: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postUserUserIdSettingsPasswordHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({
    currentPassword: z.string().nullable().exactOptional(),
    newPassword: z.string(),
  }),
})

export const getUserUserIdSettingsNotificationsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: UserSettingsNotificationsSchema,
})

export const postUserUserIdSettingsNotificationsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: UserSettingsNotificationsSchema,
  response: UserSettingsNotificationsSchema,
})

export const getUserUserIdSettingsPermissionsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    permissions: z
      .number()
      .meta({ examples: [2] })
      .exactOptional(),
  }),
})

export const postUserUserIdSettingsPermissionsHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({ permissions: z.number() }),
  response: z.object({
    permissions: z
      .number()
      .meta({ examples: [2] })
      .exactOptional(),
  }),
})

export const getUserUserIdWatchDataHandler = defineHandler({
  param: z.object({
    userId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    recentlyWatched: z.array(MediaInfoSchema).exactOptional(),
    playCount: z.number().exactOptional(),
  }),
})

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['Mulan'] }),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z
      .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
      .exactOptional(),
  }),
})

export const getSearchKeywordHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['christmas'] }),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(KeywordSchema).exactOptional(),
  }),
})

export const getSearchCompanyHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['Disney'] }),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(CompanySchema).exactOptional(),
  }),
})

export const getDiscoverMoviesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    genre: z
      .string()
      .meta({ examples: [18] })
      .exactOptional(),
    studio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    keywords: z
      .string()
      .meta({ examples: ['1,2'] })
      .exactOptional(),
    sortBy: z
      .string()
      .meta({ examples: ['popularity.desc'] })
      .exactOptional(),
    primaryReleaseDateGte: z
      .string()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    primaryReleaseDateLte: z
      .string()
      .meta({ examples: ['2023-01-01'] })
      .exactOptional(),
    withRuntimeGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [60] })
      .exactOptional(),
    withRuntimeLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [120] })
      .exactOptional(),
    voteAverageGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7] })
      .exactOptional(),
    voteAverageLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    voteCountGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7] })
      .exactOptional(),
    voteCountLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    watchRegion: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    watchProviders: z
      .string()
      .meta({ examples: ['8|9'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverMoviesGenreGenreIdHandler = defineHandler({
  param: z.object({ genreId: z.string().meta({ examples: ['1'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    genre: GenreSchema.exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverMoviesLanguageLanguageHandler = defineHandler({
  param: z.object({ language: z.string().meta({ examples: ['en'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    language: SpokenLanguageSchema.exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverMoviesStudioStudioIdHandler = defineHandler({
  param: z.object({ studioId: z.string().meta({ examples: ['1'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    studio: ProductionCompanySchema.exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverMoviesUpcomingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverTvHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    genre: z
      .string()
      .meta({ examples: [18] })
      .exactOptional(),
    network: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    keywords: z
      .string()
      .meta({ examples: ['1,2'] })
      .exactOptional(),
    sortBy: z
      .string()
      .meta({ examples: ['popularity.desc'] })
      .exactOptional(),
    firstAirDateGte: z
      .string()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    firstAirDateLte: z
      .string()
      .meta({ examples: ['2023-01-01'] })
      .exactOptional(),
    withRuntimeGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [60] })
      .exactOptional(),
    withRuntimeLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [120] })
      .exactOptional(),
    voteAverageGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7] })
      .exactOptional(),
    voteAverageLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    voteCountGte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7] })
      .exactOptional(),
    voteCountLte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    watchRegion: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    watchProviders: z
      .string()
      .meta({ examples: ['8|9'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getDiscoverTvLanguageLanguageHandler = defineHandler({
  param: z.object({ language: z.string().meta({ examples: ['en'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    language: SpokenLanguageSchema.exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getDiscoverTvGenreGenreIdHandler = defineHandler({
  param: z.object({ genreId: z.string().meta({ examples: ['1'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    genre: GenreSchema.exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getDiscoverTvNetworkNetworkIdHandler = defineHandler({
  param: z.object({ networkId: z.string().meta({ examples: ['1'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    network: NetworkSchema.exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getDiscoverTvUpcomingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getDiscoverTrendingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z
      .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
      .exactOptional(),
  }),
})

export const getDiscoverKeywordKeywordIdMoviesHandler = defineHandler({
  param: z.object({
    keywordId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [207317] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getDiscoverGenresliderMovieHandler = defineHandler({
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z
        .number()
        .meta({ examples: [1] })
        .exactOptional(),
      backdrops: z.array(z.string()).exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Genre Name'] })
        .exactOptional(),
    }),
  ),
})

export const getDiscoverGenresliderTvHandler = defineHandler({
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z
        .number()
        .meta({ examples: [1] })
        .exactOptional(),
      backdrops: z.array(z.string()).exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Genre Name'] })
        .exactOptional(),
    }),
  ),
})

export const getDiscoverWatchlistHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    totalPages: z.number().exactOptional(),
    totalResults: z.number().exactOptional(),
    results: z
      .array(
        z.object({
          tmdbId: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          ratingKey: z.string().exactOptional(),
          type: z.string().exactOptional(),
          title: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getRequestHandler = defineHandler({
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [20] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
    filter: z
      .enum([
        'all',
        'approved',
        'available',
        'pending',
        'processing',
        'unavailable',
        'failed',
        'deleted',
        'completed',
      ])
      .nullable()
      .exactOptional(),
    sort: z.enum(['added', 'modified']).default('added').exactOptional(),
    requestedBy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [1] }),
      )
      .exactOptional(),
  }),
  response: z.object({
    pageInfo: PageInfoSchema.exactOptional(),
    results: z.array(MediaRequestSchema).exactOptional(),
  }),
})

export const postRequestHandler = defineHandler({
  json: z.object({
    mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
    mediaId: z.number().meta({ examples: [123] }),
    tvdbId: z
      .number()
      .meta({ examples: [123] })
      .exactOptional(),
    seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
    is4k: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    serverId: z.number().exactOptional(),
    profileId: z.number().exactOptional(),
    rootFolder: z.string().exactOptional(),
    languageProfileId: z.number().exactOptional(),
    userId: z.number().nullable().exactOptional(),
  }),
  response: MediaRequestSchema,
})

export const getRequestCountHandler = defineHandler({
  response: z.object({
    total: z.number().exactOptional(),
    movie: z.number().exactOptional(),
    tv: z.number().exactOptional(),
    pending: z.number().exactOptional(),
    approved: z.number().exactOptional(),
    declined: z.number().exactOptional(),
    processing: z.number().exactOptional(),
    available: z.number().exactOptional(),
  }),
})

export const getRequestRequestIdHandler = defineHandler({
  param: z.object({ requestId: z.string() }),
  response: MediaRequestSchema,
})

export const putRequestRequestIdHandler = defineHandler({
  param: z.object({ requestId: z.string() }),
  json: z.object({
    mediaType: z.enum(['movie', 'tv']),
    seasons: z.array(z.number().min(0)).exactOptional(),
    is4k: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    serverId: z.number().exactOptional(),
    profileId: z.number().exactOptional(),
    rootFolder: z.string().exactOptional(),
    languageProfileId: z.number().exactOptional(),
    userId: z.number().nullable().exactOptional(),
  }),
  response: MediaRequestSchema,
})

export const deleteRequestRequestIdHandler = defineHandler({
  param: z.object({ requestId: z.string() }),
})

export const postRequestRequestIdRetryHandler = defineHandler({
  param: z.object({ requestId: z.string().meta({ examples: ['1'] }) }),
  response: MediaRequestSchema,
})

export const postRequestRequestIdStatusHandler = defineHandler({
  param: z.object({
    requestId: z.string().meta({ examples: ['1'] }),
    status: z.enum(['approve', 'decline']),
  }),
  response: MediaRequestSchema,
})

export const getMovieMovieIdHandler = defineHandler({
  param: z.object({
    movieId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [337401] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: MovieDetailsSchema,
})

export const getMovieMovieIdRecommendationsHandler = defineHandler({
  param: z.object({
    movieId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [337401] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getMovieMovieIdSimilarHandler = defineHandler({
  param: z.object({
    movieId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [337401] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(MovieResultSchema).exactOptional(),
  }),
})

export const getMovieMovieIdRatingsHandler = defineHandler({
  param: z.object({
    movieId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [337401] }),
  }),
  response: z.object({
    title: z
      .string()
      .meta({ examples: ['Mulan'] })
      .exactOptional(),
    year: z
      .number()
      .meta({ examples: [2020] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
      .exactOptional(),
    criticsScore: z
      .number()
      .meta({ examples: [85] })
      .exactOptional(),
    criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
    audienceScore: z
      .number()
      .meta({ examples: [65] })
      .exactOptional(),
    audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
  }),
})

export const getMovieMovieIdRatingscombinedHandler = defineHandler({
  param: z.object({
    movieId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [337401] }),
  }),
  response: z.object({
    rt: z
      .object({
        title: z
          .string()
          .meta({ examples: ['Mulan'] })
          .exactOptional(),
        year: z
          .number()
          .meta({ examples: [2020] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [85] })
          .exactOptional(),
        criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
        audienceScore: z
          .number()
          .meta({ examples: [65] })
          .exactOptional(),
        audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
      })
      .exactOptional(),
    imdb: z
      .object({
        title: z
          .string()
          .meta({ examples: ['I am Legend'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://www.imdb.com/title/tt0480249'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [6.5] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getTvTvIdHandler = defineHandler({
  param: z.object({
    tvId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [76479] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: TvDetailsSchema,
})

export const getTvTvIdSeasonSeasonIdHandler = defineHandler({
  param: z.object({
    tvId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [76479] }),
    seasonId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: SeasonSchema,
})

export const getTvTvIdRecommendationsHandler = defineHandler({
  param: z.object({
    tvId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [76479] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getTvTvIdSimilarHandler = defineHandler({
  param: z.object({
    tvId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [76479] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    page: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .number()
      .meta({ examples: [20] })
      .exactOptional(),
    totalResults: z
      .number()
      .meta({ examples: [200] })
      .exactOptional(),
    results: z.array(TvResultSchema).exactOptional(),
  }),
})

export const getTvTvIdRatingsHandler = defineHandler({
  param: z.object({
    tvId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [76479] }),
  }),
  response: z.object({
    title: z
      .string()
      .meta({ examples: ['The Boys'] })
      .exactOptional(),
    year: z
      .number()
      .meta({ examples: [2019] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
      .exactOptional(),
    criticsScore: z
      .number()
      .meta({ examples: [85] })
      .exactOptional(),
    criticsRating: z.enum(['Rotten', 'Fresh']).exactOptional(),
  }),
})

export const getPersonPersonIdHandler = defineHandler({
  param: z.object({
    personId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [287] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: PersonDetailsSchema,
})

export const getPersonPersonIdCombinedCreditsHandler = defineHandler({
  param: z.object({
    personId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [287] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.object({
    cast: z.array(CreditCastSchema).exactOptional(),
    crew: z.array(CreditCrewSchema).exactOptional(),
    id: z.number().exactOptional(),
  }),
})

export const getMediaHandler = defineHandler({
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [20] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
    filter: z
      .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
      .nullable()
      .exactOptional(),
    sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
  }),
  response: z.object({
    pageInfo: PageInfoSchema.exactOptional(),
    results: z.array(MediaInfoSchema).exactOptional(),
  }),
})

export const deleteMediaMediaIdHandler = defineHandler({ param: z.object({ mediaId: z.string() }) })

export const postMediaMediaIdStatusHandler = defineHandler({
  param: z.object({
    mediaId: z.string(),
    status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
  }),
  json: z.object({
    is4k: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: MediaInfoSchema,
})

export const getMediaMediaIdWatchDataHandler = defineHandler({
  param: z.object({ mediaId: z.string() }),
  response: z.object({
    data: z
      .object({
        playCount7Days: z.number().exactOptional(),
        playCount30Days: z.number().exactOptional(),
        playCount: z.number().exactOptional(),
        users: z.array(UserSchema).exactOptional(),
      })
      .exactOptional(),
    data4k: z
      .object({
        playCount7Days: z.number().exactOptional(),
        playCount30Days: z.number().exactOptional(),
        playCount: z.number().exactOptional(),
        users: z.array(UserSchema).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getCollectionCollectionIdHandler = defineHandler({
  param: z.object({
    collectionId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [537982] }),
  }),
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: CollectionSchema,
})

export const getServiceRadarrHandler = defineHandler({ response: z.array(RadarrSettingsSchema) })

export const getServiceRadarrRadarrIdHandler = defineHandler({
  param: z.object({
    radarrId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
  response: z.object({
    server: RadarrSettingsSchema.exactOptional(),
    profiles: ServiceProfileSchema.exactOptional(),
  }),
})

export const getServiceSonarrHandler = defineHandler({ response: z.array(SonarrSettingsSchema) })

export const getServiceSonarrSonarrIdHandler = defineHandler({
  param: z.object({
    sonarrId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
  response: z.object({
    server: SonarrSettingsSchema.exactOptional(),
    profiles: ServiceProfileSchema.exactOptional(),
  }),
})

export const getServiceSonarrLookupTmdbIdHandler = defineHandler({
  param: z.object({
    tmdbId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] }),
  }),
  response: z.array(SonarrSeriesSchema),
})

export const getRegionsHandler = defineHandler({
  response: z.array(
    z.object({
      iso_3166_1: z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      english_name: z
        .string()
        .meta({ examples: ['United States of America'] })
        .exactOptional(),
    }),
  ),
})

export const getLanguagesHandler = defineHandler({
  response: z.array(
    z.object({
      iso_639_1: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
      english_name: z
        .string()
        .meta({ examples: ['English'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['English'] })
        .exactOptional(),
    }),
  ),
})

export const getStudioStudioIdHandler = defineHandler({
  param: z.object({
    studioId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2] }),
  }),
  response: ProductionCompanySchema,
})

export const getNetworkNetworkIdHandler = defineHandler({
  param: z.object({
    networkId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] }),
  }),
  response: ProductionCompanySchema,
})

export const getGenresMovieHandler = defineHandler({
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z
        .number()
        .meta({ examples: [10751] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Family'] })
        .exactOptional(),
    }),
  ),
})

export const getGenresTvHandler = defineHandler({
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z
        .number()
        .meta({ examples: [18] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Drama'] })
        .exactOptional(),
    }),
  ),
})

export const getBackdropsHandler = defineHandler({ response: z.array(z.string()) })

export const getIssueHandler = defineHandler({
  query: z.object({
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [20] }),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [0] }),
      )
      .exactOptional(),
    sort: z.enum(['added', 'modified']).default('added').exactOptional(),
    filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
    requestedBy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ examples: [1] }),
      )
      .exactOptional(),
  }),
  response: z.object({
    pageInfo: PageInfoSchema.exactOptional(),
    results: z.array(IssueSchema).exactOptional(),
  }),
})

export const postIssueHandler = defineHandler({
  json: z.object({
    issueType: z.number().exactOptional(),
    message: z.string().exactOptional(),
    mediaId: z.number().exactOptional(),
  }),
  response: IssueSchema,
})

export const getIssueCountHandler = defineHandler({
  response: z.object({
    total: z.number().exactOptional(),
    video: z.number().exactOptional(),
    audio: z.number().exactOptional(),
    subtitles: z.number().exactOptional(),
    others: z.number().exactOptional(),
    open: z.number().exactOptional(),
    closed: z.number().exactOptional(),
  }),
})

export const getIssueIssueIdHandler = defineHandler({
  param: z.object({
    issueId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] }),
  }),
  response: IssueSchema,
})

export const deleteIssueIssueIdHandler = defineHandler({ param: z.object({ issueId: z.string() }) })

export const postIssueIssueIdCommentHandler = defineHandler({
  param: z.object({
    issueId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] }),
  }),
  json: z.object({ message: z.string() }),
  response: IssueSchema,
})

export const postIssueIssueIdStatusHandler = defineHandler({
  param: z.object({
    issueId: z.string().meta({ examples: ['1'] }),
    status: z.enum(['open', 'resolved']),
  }),
  response: IssueSchema,
})

export const getIssueCommentCommentIdHandler = defineHandler({
  param: z.object({ commentId: z.string().meta({ examples: [1] }) }),
  response: IssueCommentSchema,
})

export const putIssueCommentCommentIdHandler = defineHandler({
  param: z.object({ commentId: z.string().meta({ examples: [1] }) }),
  json: z.object({ message: z.string().exactOptional() }),
  response: IssueCommentSchema,
})

export const deleteIssueCommentCommentIdHandler = defineHandler({
  param: z.object({ commentId: z.string() }),
})

export const getKeywordKeywordIdHandler = defineHandler({
  param: z.object({
    keywordId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] }),
  }),
  response: KeywordSchema,
})

export const getWatchprovidersRegionsHandler = defineHandler({
  response: z.array(WatchProviderRegionSchema),
})

export const getWatchprovidersMoviesHandler = defineHandler({
  query: z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }),
  response: z.array(WatchProviderDetailsSchema),
})

export const getWatchprovidersTvHandler = defineHandler({
  query: z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }),
  response: z.array(WatchProviderDetailsSchema),
})
