import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
  email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'], readOnly: true })),
  username: v.optional(v.string()),
  plexToken: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  plexUsername: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  userType: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
  ),
  permissions: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  avatar: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  createdAt: v.pipe(
    v.string(),
    v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  ),
  requestCount: v.optional(v.pipe(v.number(), v.metadata({ examples: [5], readOnly: true }))),
})

export type User = v.InferOutput<typeof UserSchema>

export const UserSettingsSchema = v.partial(
  v.object({ locale: v.string(), region: v.string(), originalLanguage: v.string() }),
)

export type UserSettings = v.InferOutput<typeof UserSettingsSchema>

export const MainSettingsSchema = v.partial(
  v.object({
    apiKey: v.pipe(v.string(), v.metadata({ readOnly: true })),
    appLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    applicationTitle: v.pipe(v.string(), v.metadata({ examples: ['Overseerr'] })),
    applicationUrl: v.pipe(v.string(), v.metadata({ examples: ['https://os.example.com'] })),
    trustProxy: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    csrfProtection: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    hideAvailable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    partialRequestsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    localLogin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    newPlexLogin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    defaultPermissions: v.pipe(v.number(), v.metadata({ examples: [32] })),
  }),
)

export type MainSettings = v.InferOutput<typeof MainSettingsSchema>

export const PlexLibrarySchema = v.object({
  id: v.string(),
  name: v.pipe(v.string(), v.metadata({ examples: ['Movies'] })),
  enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
})

export type PlexLibrary = v.InferOutput<typeof PlexLibrarySchema>

export const PlexSettingsSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Main Server'], readOnly: true })),
  machineId: v.pipe(v.string(), v.metadata({ examples: ['1234123412341234'], readOnly: true })),
  ip: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [32400] })),
  useSsl: v.optional(v.nullable(v.boolean())),
  libraries: v.optional(v.pipe(v.array(PlexLibrarySchema), v.metadata({ readOnly: true }))),
  webAppUrl: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://app.plex.tv/desktop'] })),
  ),
})

export type PlexSettings = v.InferOutput<typeof PlexSettingsSchema>

export const PlexConnectionSchema = v.object({
  protocol: v.pipe(v.string(), v.metadata({ examples: ['https'] })),
  address: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [32400] })),
  uri: v.pipe(
    v.string(),
    v.metadata({
      examples: ['https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400'],
    }),
  ),
  local: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  status: v.optional(v.pipe(v.number(), v.metadata({ examples: [200] }))),
  message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OK'] }))),
})

export type PlexConnection = v.InferOutput<typeof PlexConnectionSchema>

export const PlexDeviceSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['My Plex Server'] })),
  product: v.pipe(v.string(), v.metadata({ examples: ['Plex Media Server'] })),
  productVersion: v.pipe(v.string(), v.metadata({ examples: ['1.21'] })),
  platform: v.pipe(v.string(), v.metadata({ examples: ['Linux'] })),
  platformVersion: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['default/linux/amd64/17.1/systemd'] })),
  ),
  device: v.pipe(v.string(), v.metadata({ examples: ['PC'] })),
  clientIdentifier: v.pipe(
    v.string(),
    v.metadata({ examples: ['85a943ce-a0cc-4d2a-a4ec-f74f06e40feb'] }),
  ),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] })),
  lastSeenAt: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] })),
  provides: v.array(v.pipe(v.string(), v.metadata({ examples: ['server'] }))),
  owned: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  ownerID: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  home: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  sourceTitle: v.optional(v.pipe(v.string(), v.metadata({ examples: ['xyzabc'] }))),
  accessToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['supersecretaccesstoken'] }))),
  publicAddress: v.optional(v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] }))),
  httpsRequired: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  synced: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  relay: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  dnsRebindingProtection: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  natLoopbackSupported: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  publicAddressMatches: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  presence: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  connection: v.array(PlexConnectionSchema),
})

export type PlexDevice = v.InferOutput<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = v.partial(
  v.object({
    hostname: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['tautulli.example.com'] })),
    port: v.pipe(v.nullable(v.number()), v.metadata({ examples: [8181] })),
    useSsl: v.nullable(v.boolean()),
    apiKey: v.nullable(v.string()),
    externalUrl: v.nullable(v.string()),
  }),
)

export type TautulliSettings = v.InferOutput<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['Radarr Main'] })),
  hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
  apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
  useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  baseUrl: v.optional(v.string()),
  activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
  activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/movies'] })),
  is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  minimumAvailability: v.pipe(v.string(), v.metadata({ examples: ['In Cinema'] })),
  isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  externalUrl: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
  ),
  syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
})

export type RadarrSettings = v.InferOutput<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['Sonarr Main'] })),
  hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
  apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
  useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  baseUrl: v.optional(v.string()),
  activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
  activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/tv/'] })),
  activeLanguageProfileId: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
  activeAnimeProfileId: v.optional(v.nullable(v.number())),
  activeAnimeLanguageProfileId: v.optional(v.nullable(v.number())),
  activeAnimeProfileName: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['720p/1080p'] })),
  ),
  activeAnimeDirectory: v.optional(v.nullable(v.string())),
  is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  enableSeasonFolders: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  externalUrl: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
  ),
  syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
})

export type SonarrSettings = v.InferOutput<typeof SonarrSettingsSchema>

export const ServarrTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    label: v.pipe(v.string(), v.metadata({ examples: ['A Label'] })),
  }),
)

export type ServarrTag = v.InferOutput<typeof ServarrTagSchema>

export const PublicSettingsSchema = v.partial(
  v.object({ initialized: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
)

export type PublicSettings = v.InferOutput<typeof PublicSettingsSchema>

type MediaInfoType = {
  id?: number | undefined
  tmdbId?: number | undefined
  tvdbId?: (number | null) | undefined
  status?: number | undefined
  requests?: v.InferOutput<typeof MediaRequestSchema>[] | undefined
  createdAt?: string | undefined
  updatedAt?: string | undefined
}

export const MediaInfoSchema: v.GenericSchema<MediaInfoType> = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ readOnly: true })),
    tmdbId: v.pipe(v.number(), v.metadata({ readOnly: true })),
    tvdbId: v.pipe(v.nullable(v.number()), v.metadata({ readOnly: true })),
    status: v.pipe(
      v.number(),
      v.description(
        'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
      ),
      v.metadata({ examples: [0] }),
    ),
    requests: v.pipe(v.array(v.lazy(() => MediaRequestSchema)), v.metadata({ readOnly: true })),
    createdAt: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
    ),
  }),
)

export type MediaInfo = v.InferOutput<typeof MediaInfoSchema>

type MediaRequestType = {
  id: number
  status: number
  media?: v.InferOutput<typeof MediaInfoSchema> | undefined
  createdAt?: string | undefined
  updatedAt?: string | undefined
  requestedBy?: v.InferOutput<typeof UserSchema> | undefined
  modifiedBy?: (v.InferOutput<typeof UserSchema> | (string | null)) | undefined
  is4k?: boolean | undefined
  serverId?: number | undefined
  profileId?: number | undefined
  rootFolder?: string | undefined
}

export const MediaRequestSchema: v.GenericSchema<MediaRequestType> = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123], readOnly: true })),
  status: v.pipe(
    v.number(),
    v.description('Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED'),
    v.metadata({ examples: [0], readOnly: true }),
  ),
  media: v.optional(v.lazy(() => MediaInfoSchema)),
  createdAt: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })),
  ),
  updatedAt: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })),
  ),
  requestedBy: v.optional(UserSchema),
  modifiedBy: v.optional(v.union([UserSchema, v.nullable(v.string())])),
  is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  serverId: v.optional(v.number()),
  profileId: v.optional(v.number()),
  rootFolder: v.optional(v.string()),
})

export type MediaRequest = v.InferOutput<typeof MediaRequestSchema>

export const MovieResultSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1234] })),
  mediaType: v.string(),
  popularity: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  posterPath: v.optional(v.string()),
  backdropPath: v.optional(v.string()),
  voteCount: v.optional(v.number()),
  voteAverage: v.optional(v.number()),
  genreIds: v.optional(v.array(v.number())),
  overview: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Overview of the movie'] }))),
  originalLanguage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  title: v.pipe(v.string(), v.metadata({ examples: ['Movie Title'] })),
  originalTitle: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Original Movie Title'] }))),
  releaseDate: v.optional(v.string()),
  adult: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  video: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  mediaInfo: v.optional(MediaInfoSchema),
})

export type MovieResult = v.InferOutput<typeof MovieResultSchema>

export const TvResultSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1234] })),
    mediaType: v.string(),
    popularity: v.pipe(v.number(), v.metadata({ examples: [10] })),
    posterPath: v.string(),
    backdropPath: v.string(),
    voteCount: v.number(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    overview: v.pipe(v.string(), v.metadata({ examples: ['Overview of the movie'] })),
    originalLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['TV Show Name'] })),
    originalName: v.pipe(v.string(), v.metadata({ examples: ['Original TV Show Name'] })),
    originCountry: v.array(v.string()),
    firstAirDate: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type TvResult = v.InferOutput<typeof TvResultSchema>

export const PersonResultSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [12345] }))),
  profilePath: v.optional(v.string()),
  adult: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  mediaType: v.optional(v.string(), 'person'),
  knownFor: v.optional(v.array(v.union([MovieResultSchema, TvResultSchema]))),
})

export type PersonResult = v.InferOutput<typeof PersonResultSchema>

export const GenreSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Adventure'] })),
  }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const CompanySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logo_path: v.nullable(v.string()),
    name: v.string(),
  }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const ProductionCompanySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logoPath: v.nullable(v.string()),
    originCountry: v.string(),
    name: v.string(),
  }),
)

export type ProductionCompany = v.InferOutput<typeof ProductionCompanySchema>

export const NetworkSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logoPath: v.nullable(v.string()),
    originCountry: v.string(),
    name: v.string(),
  }),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const RelatedVideoSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://www.youtube.com/watch?v=9qhL2_UxXM0/'] }),
    ),
    key: v.pipe(v.string(), v.metadata({ examples: ['9qhL2_UxXM0'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Trailer for some movie (1978)'] })),
    size: v.pipe(v.number(), v.metadata({ examples: [1080] })),
    type: v.pipe(
      v.picklist([
        'Clip',
        'Teaser',
        'Trailer',
        'Featurette',
        'Opening Credits',
        'Behind the Scenes',
        'Bloopers',
      ]),
      v.metadata({ examples: ['Trailer'] }),
    ),
    site: v.literal('YouTube'),
  }),
)

export type RelatedVideo = v.InferOutput<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = v.partial(
  v.object({
    englishName: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['English'] })),
    iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
  }),
)

export type SpokenLanguage = v.InferOutput<typeof SpokenLanguageSchema>

export const CastSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    castId: v.pipe(v.number(), v.metadata({ examples: [1] })),
    character: v.pipe(v.string(), v.metadata({ examples: ['Some Character Name'] })),
    creditId: v.string(),
    gender: v.number(),
    name: v.pipe(v.string(), v.metadata({ examples: ['Some Persons Name'] })),
    order: v.number(),
    profilePath: v.nullable(v.string()),
  }),
)

export type Cast = v.InferOutput<typeof CastSchema>

export const CrewSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    creditId: v.string(),
    gender: v.number(),
    name: v.pipe(v.string(), v.metadata({ examples: ['Some Persons Name'] })),
    job: v.string(),
    department: v.string(),
    profilePath: v.nullable(v.string()),
  }),
)

export type Crew = v.InferOutput<typeof CrewSchema>

export const ExternalIdsSchema = v.partial(
  v.object({
    facebookId: v.nullable(v.string()),
    freebaseId: v.nullable(v.string()),
    freebaseMid: v.nullable(v.string()),
    imdbId: v.nullable(v.string()),
    instagramId: v.nullable(v.string()),
    tvdbId: v.nullable(v.number()),
    tvrageId: v.nullable(v.number()),
    twitterId: v.nullable(v.string()),
  }),
)

export type ExternalIds = v.InferOutput<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = v.partial(
  v.object({ displayPriority: v.number(), logoPath: v.string(), id: v.number(), name: v.string() }),
)

export type WatchProviderDetails = v.InferOutput<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = v.array(
  v.partial(
    v.object({
      iso_3166_1: v.string(),
      link: v.string(),
      buy: v.array(WatchProviderDetailsSchema),
      flatrate: v.any(),
    }),
  ),
)

export type WatchProviders = v.InferOutput<typeof WatchProvidersSchema>

export const MovieDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123], readOnly: true })),
    imdbId: v.pipe(v.string(), v.metadata({ examples: ['tt123'] })),
    adult: v.boolean(),
    backdropPath: v.string(),
    posterPath: v.string(),
    budget: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
    genres: v.array(GenreSchema),
    homepage: v.string(),
    relatedVideos: v.array(RelatedVideoSchema),
    originalLanguage: v.string(),
    originalTitle: v.string(),
    overview: v.string(),
    popularity: v.number(),
    productionCompanies: v.array(ProductionCompanySchema),
    productionCountries: v.array(v.partial(v.object({ iso_3166_1: v.string(), name: v.string() }))),
    releaseDate: v.string(),
    releases: v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
              rating: v.nullable(v.string()),
              release_dates: v.array(
                v.partial(
                  v.object({
                    certification: v.pipe(v.string(), v.metadata({ examples: ['PG-13'] })),
                    iso_639_1: v.nullable(v.string()),
                    note: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Blu ray'] })),
                    release_date: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2017-07-12T00:00:00.000Z'] }),
                    ),
                    type: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    revenue: v.nullable(v.number()),
    runtime: v.number(),
    spokenLanguages: v.array(SpokenLanguageSchema),
    status: v.string(),
    tagline: v.string(),
    title: v.string(),
    video: v.boolean(),
    voteAverage: v.number(),
    voteCount: v.number(),
    credits: v.partial(v.object({ cast: v.array(CastSchema), crew: v.array(CrewSchema) })),
    collection: v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['A collection'] })),
        posterPath: v.string(),
        backdropPath: v.string(),
      }),
    ),
    externalIds: ExternalIdsSchema,
    mediaInfo: MediaInfoSchema,
    watchProviders: v.array(WatchProvidersSchema),
  }),
)

export type MovieDetails = v.InferOutput<typeof MovieDetailsSchema>

export const EpisodeSchema = v.partial(
  v.object({
    id: v.number(),
    name: v.string(),
    airDate: v.nullable(v.string()),
    episodeNumber: v.number(),
    overview: v.string(),
    productionCode: v.string(),
    seasonNumber: v.number(),
    showId: v.number(),
    stillPath: v.nullable(v.string()),
    voteAverage: v.number(),
    voteCount: v.number(),
  }),
)

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const SeasonSchema = v.partial(
  v.object({
    id: v.number(),
    airDate: v.nullable(v.string()),
    episodeCount: v.number(),
    name: v.string(),
    overview: v.string(),
    posterPath: v.string(),
    seasonNumber: v.number(),
    episodes: v.array(EpisodeSchema),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const KeywordSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['anime'] })),
  }),
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const TvDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    backdropPath: v.string(),
    posterPath: v.string(),
    contentRatings: v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
              rating: v.pipe(v.string(), v.metadata({ examples: ['TV-14'] })),
            }),
          ),
        ),
      }),
    ),
    createdBy: v.array(
      v.partial(
        v.object({
          id: v.number(),
          name: v.string(),
          gender: v.number(),
          profilePath: v.nullable(v.string()),
        }),
      ),
    ),
    episodeRunTime: v.array(v.number()),
    firstAirDate: v.string(),
    genres: v.array(GenreSchema),
    homepage: v.string(),
    inProduction: v.boolean(),
    languages: v.array(v.string()),
    lastAirDate: v.string(),
    lastEpisodeToAir: EpisodeSchema,
    name: v.string(),
    nextEpisodeToAir: EpisodeSchema,
    networks: v.array(ProductionCompanySchema),
    numberOfEpisodes: v.number(),
    numberOfSeason: v.number(),
    originCountry: v.array(v.string()),
    originalLanguage: v.string(),
    originalName: v.string(),
    overview: v.string(),
    popularity: v.number(),
    productionCompanies: v.array(ProductionCompanySchema),
    productionCountries: v.array(v.partial(v.object({ iso_3166_1: v.string(), name: v.string() }))),
    spokenLanguages: v.array(SpokenLanguageSchema),
    seasons: v.array(SeasonSchema),
    status: v.string(),
    tagline: v.string(),
    type: v.string(),
    voteAverage: v.number(),
    voteCount: v.number(),
    credits: v.partial(v.object({ cast: v.array(CastSchema), crew: v.array(CrewSchema) })),
    externalIds: ExternalIdsSchema,
    keywords: v.array(KeywordSchema),
    mediaInfo: MediaInfoSchema,
    watchProviders: v.array(WatchProvidersSchema),
  }),
)

export type TvDetails = v.InferOutput<typeof TvDetailsSchema>

export const ServiceProfileSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  }),
)

export type ServiceProfile = v.InferOutput<typeof ServiceProfileSchema>

export const PageInfoSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
    pages: v.pipe(v.number(), v.metadata({ examples: [10] })),
    results: v.pipe(v.number(), v.metadata({ examples: [100] })),
  }),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const DiscordSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        botUsername: v.string(),
        botAvatarUrl: v.string(),
        webhookUrl: v.string(),
        enableMentions: v.boolean(),
      }),
    ),
  }),
)

export type DiscordSettings = v.InferOutput<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ webhookUrl: v.string() })),
  }),
)

export type SlackSettings = v.InferOutput<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
  }),
)

export type WebPushSettings = v.InferOutput<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({ webhookUrl: v.string(), authHeader: v.string(), jsonPayload: v.string() }),
    ),
  }),
)

export type WebhookSettings = v.InferOutput<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        botUsername: v.string(),
        botAPI: v.string(),
        chatId: v.string(),
        sendSilently: v.boolean(),
      }),
    ),
  }),
)

export type TelegramSettings = v.InferOutput<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ accessToken: v.string(), channelTag: v.nullable(v.string()) })),
  }),
)

export type PushbulletSettings = v.InferOutput<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({ accessToken: v.string(), userToken: v.string(), sound: v.string() }),
    ),
  }),
)

export type PushoverSettings = v.InferOutput<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ url: v.string(), token: v.string() })),
  }),
)

export type GotifySettings = v.InferOutput<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ webhookUrl: v.string(), profileName: v.string() })),
  }),
)

export type LunaSeaSettings = v.InferOutput<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        emailFrom: v.pipe(v.string(), v.metadata({ examples: ['no-reply@example.com'] })),
        senderName: v.pipe(v.string(), v.metadata({ examples: ['Overseerr'] })),
        smtpHost: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        smtpPort: v.pipe(v.number(), v.metadata({ examples: [465] })),
        secure: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ignoreTls: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        requireTls: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        authUser: v.nullable(v.string()),
        authPass: v.nullable(v.string()),
        allowSelfSigned: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
  }),
)

export type NotificationEmailSettings = v.InferOutput<typeof NotificationEmailSettingsSchema>

export const JobSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['job-name'] })),
    type: v.picklist(['process', 'command']),
    interval: v.picklist(['short', 'long', 'fixed']),
    name: v.pipe(v.string(), v.metadata({ examples: ['A Job Name'] })),
    nextExecutionTime: v.pipe(v.string(), v.metadata({ examples: ['2020-09-02T05:02:23.000Z'] })),
    running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const PersonDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.string(),
    deathday: v.string(),
    knownForDepartment: v.string(),
    alsoKnownAs: v.array(v.string()),
    gender: v.string(),
    biography: v.string(),
    popularity: v.string(),
    placeOfBirth: v.string(),
    profilePath: v.string(),
    adult: v.boolean(),
    imdbId: v.string(),
    homepage: v.string(),
  }),
)

export type PersonDetails = v.InferOutput<typeof PersonDetailsSchema>

export const CreditCastSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    originalLanguage: v.string(),
    episodeCount: v.number(),
    overview: v.string(),
    originCountry: v.array(v.string()),
    originalName: v.string(),
    voteCount: v.number(),
    name: v.string(),
    mediaType: v.string(),
    popularity: v.number(),
    creditId: v.string(),
    backdropPath: v.string(),
    firstAirDate: v.string(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    posterPath: v.string(),
    originalTitle: v.string(),
    video: v.boolean(),
    title: v.string(),
    adult: v.boolean(),
    releaseDate: v.string(),
    character: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type CreditCast = v.InferOutput<typeof CreditCastSchema>

export const CreditCrewSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    originalLanguage: v.string(),
    episodeCount: v.number(),
    overview: v.string(),
    originCountry: v.array(v.string()),
    originalName: v.string(),
    voteCount: v.number(),
    name: v.string(),
    mediaType: v.string(),
    popularity: v.number(),
    creditId: v.string(),
    backdropPath: v.string(),
    firstAirDate: v.string(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    posterPath: v.string(),
    originalTitle: v.string(),
    video: v.boolean(),
    title: v.string(),
    adult: v.boolean(),
    releaseDate: v.string(),
    department: v.string(),
    job: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type CreditCrew = v.InferOutput<typeof CreditCrewSchema>

export const CollectionSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['A Movie Collection'] })),
    overview: v.pipe(v.string(), v.metadata({ examples: ['Overview of collection'] })),
    posterPath: v.string(),
    backdropPath: v.string(),
    parts: v.array(MovieResultSchema),
  }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const SonarrSeriesSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.metadata({ examples: ['COVID-25'] })),
    sortTitle: v.pipe(v.string(), v.metadata({ examples: ['covid 25'] })),
    seasonCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['upcoming'] })),
    overview: v.pipe(
      v.string(),
      v.metadata({ examples: ['The thread is picked up again by Marianne Schmidt which ...'] }),
    ),
    network: v.pipe(v.string(), v.metadata({ examples: ['CBS'] })),
    airTime: v.pipe(v.string(), v.metadata({ examples: ['02:15'] })),
    images: v.array(
      v.partial(
        v.object({
          coverType: v.pipe(v.string(), v.metadata({ examples: ['banner'] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
              ],
            }),
          ),
        }),
      ),
    ),
    remotePoster: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg'] }),
    ),
    seasons: v.array(
      v.partial(
        v.object({
          seasonNumber: v.pipe(v.number(), v.metadata({ examples: [1] })),
          monitored: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
    year: v.pipe(v.number(), v.metadata({ examples: [2015] })),
    path: v.string(),
    profileId: v.number(),
    languageProfileId: v.number(),
    seasonFolder: v.boolean(),
    monitored: v.boolean(),
    useSceneNumbering: v.boolean(),
    runtime: v.number(),
    tvdbId: v.pipe(v.number(), v.metadata({ examples: [12345] })),
    tvRageId: v.number(),
    tvMazeId: v.number(),
    firstAired: v.string(),
    lastInfoSync: v.nullable(v.string()),
    seriesType: v.string(),
    cleanTitle: v.string(),
    imdbId: v.string(),
    titleSlug: v.string(),
    certification: v.string(),
    genres: v.array(v.string()),
    tags: v.array(v.string()),
    added: v.string(),
    ratings: v.array(v.partial(v.object({ votes: v.number(), value: v.number() }))),
    qualityProfileId: v.number(),
    id: v.nullable(v.number()),
    rootFolderPath: v.nullable(v.string()),
    addOptions: v.array(
      v.partial(
        v.object({
          ignoreEpisodesWithFiles: v.nullable(v.boolean()),
          ignoreEpisodesWithoutFiles: v.nullable(v.boolean()),
          searchForMissingEpisodes: v.nullable(v.boolean()),
        }),
      ),
    ),
  }),
)

export type SonarrSeries = v.InferOutput<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = v.partial(
  v.object({
    discord: v.number(),
    email: v.number(),
    pushbullet: v.number(),
    pushover: v.number(),
    slack: v.number(),
    telegram: v.number(),
    webhook: v.number(),
    webpush: v.number(),
  }),
)

export type NotificationAgentTypes = v.InferOutput<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = v.partial(
  v.object({
    notificationTypes: NotificationAgentTypesSchema,
    emailEnabled: v.boolean(),
    pgpKey: v.nullable(v.string()),
    discordEnabled: v.boolean(),
    discordEnabledTypes: v.nullable(v.number()),
    discordId: v.nullable(v.string()),
    pushbulletAccessToken: v.nullable(v.string()),
    pushoverApplicationToken: v.nullable(v.string()),
    pushoverUserKey: v.nullable(v.string()),
    pushoverSound: v.nullable(v.string()),
    telegramEnabled: v.boolean(),
    telegramBotUsername: v.nullable(v.string()),
    telegramChatId: v.nullable(v.string()),
    telegramSendSilently: v.nullable(v.boolean()),
  }),
)

export type UserSettingsNotifications = v.InferOutput<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    user: UserSchema,
    message: v.pipe(v.string(), v.metadata({ examples: ['A comment'] })),
  }),
)

export type IssueComment = v.InferOutput<typeof IssueCommentSchema>

export const IssueSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    issueType: v.pipe(v.number(), v.metadata({ examples: [1] })),
    media: MediaInfoSchema,
    createdBy: UserSchema,
    modifiedBy: UserSchema,
    comments: v.array(IssueCommentSchema),
  }),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const DiscoverSliderSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
  type: v.pipe(v.number(), v.metadata({ examples: [1] })),
  title: v.nullable(v.string()),
  isBuiltIn: v.optional(v.boolean()),
  enabled: v.boolean(),
  data: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1234'] })),
})

export type DiscoverSlider = v.InferOutput<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = v.partial(
  v.object({ iso_3166_1: v.string(), english_name: v.string(), native_name: v.string() }),
)

export type WatchProviderRegion = v.InferOutput<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }

export const getStatusHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
      commitTag: v.string(),
      updateAvailable: v.boolean(),
      commitsBehind: v.number(),
      restartRequired: v.boolean(),
    }),
  ),
})

export const getStatusAppdataHandler = defineHandler({
  response: v.partial(
    v.object({
      appData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
    }),
  ),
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
  query: v.partial(v.object({ sync: v.nullable(v.string()), enable: v.nullable(v.string()) })),
  response: v.array(PlexLibrarySchema),
})

export const getSettingsPlexSyncHandler = defineHandler({
  response: v.partial(
    v.object({
      running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      progress: v.pipe(v.number(), v.metadata({ examples: [0] })),
      total: v.pipe(v.number(), v.metadata({ examples: [100] })),
      currentLibrary: PlexLibrarySchema,
      libraries: v.array(PlexLibrarySchema),
    }),
  ),
})

export const postSettingsPlexSyncHandler = defineHandler({
  json: v.partial(
    v.object({
      cancel: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      start: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
  response: v.partial(
    v.object({
      running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      progress: v.pipe(v.number(), v.metadata({ examples: [0] })),
      total: v.pipe(v.number(), v.metadata({ examples: [100] })),
      currentLibrary: PlexLibrarySchema,
      libraries: v.array(PlexLibrarySchema),
    }),
  ),
})

export const getSettingsPlexDevicesServersHandler = defineHandler({
  response: v.array(PlexDeviceSchema),
})

export const getSettingsPlexUsersHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        id: v.string(),
        title: v.string(),
        username: v.string(),
        email: v.string(),
        thumb: v.string(),
      }),
    ),
  ),
})

export const getSettingsTautulliHandler = defineHandler({ response: TautulliSettingsSchema })

export const postSettingsTautulliHandler = defineHandler({
  json: TautulliSettingsSchema,
  response: TautulliSettingsSchema,
})

export const getSettingsRadarrHandler = defineHandler({ response: v.array(RadarrSettingsSchema) })

export const postSettingsRadarrHandler = defineHandler({
  json: RadarrSettingsSchema,
  response: RadarrSettingsSchema,
})

export const postSettingsRadarrTestHandler = defineHandler({
  json: v.object({
    hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
    port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
    apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
    useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    baseUrl: v.optional(v.string()),
  }),
  response: v.partial(v.object({ profiles: v.array(ServiceProfileSchema) })),
})

export const putSettingsRadarrRadarrIdHandler = defineHandler({
  param: v.object({
    radarrId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RadarrSettingsSchema,
  response: RadarrSettingsSchema,
})

export const deleteSettingsRadarrRadarrIdHandler = defineHandler({
  param: v.object({
    radarrId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RadarrSettingsSchema,
})

export const getSettingsRadarrRadarrIdProfilesHandler = defineHandler({
  param: v.object({
    radarrId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(ServiceProfileSchema),
})

export const getSettingsSonarrHandler = defineHandler({ response: v.array(SonarrSettingsSchema) })

export const postSettingsSonarrHandler = defineHandler({
  json: SonarrSettingsSchema,
  response: SonarrSettingsSchema,
})

export const postSettingsSonarrTestHandler = defineHandler({
  json: v.object({
    hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
    port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
    apiKey: v.pipe(v.string(), v.metadata({ examples: ['yourapikey'] })),
    useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    baseUrl: v.optional(v.string()),
  }),
  response: v.partial(v.object({ profiles: v.array(ServiceProfileSchema) })),
})

export const putSettingsSonarrSonarrIdHandler = defineHandler({
  param: v.object({
    sonarrId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SonarrSettingsSchema,
  response: SonarrSettingsSchema,
})

export const deleteSettingsSonarrSonarrIdHandler = defineHandler({
  param: v.object({
    sonarrId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SonarrSettingsSchema,
})

export const getSettingsPublicHandler = defineHandler({ response: PublicSettingsSchema })

export const postSettingsInitializeHandler = defineHandler({ response: PublicSettingsSchema })

export const getSettingsJobsHandler = defineHandler({ response: v.array(JobSchema) })

export const postSettingsJobsJobIdRunHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: JobSchema,
})

export const postSettingsJobsJobIdCancelHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: JobSchema,
})

export const postSettingsJobsJobIdScheduleHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  json: v.partial(
    v.object({ schedule: v.pipe(v.string(), v.metadata({ examples: ['0 */5 * * * *'] })) }),
  ),
  response: JobSchema,
})

export const getSettingsCacheHandler = defineHandler({
  response: v.partial(
    v.object({
      imageCache: v.partial(
        v.object({
          tmdb: v.partial(
            v.object({
              size: v.pipe(v.number(), v.metadata({ examples: [123456] })),
              imageCount: v.pipe(v.number(), v.metadata({ examples: [123] })),
            }),
          ),
        }),
      ),
      apiCaches: v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['cache-id'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['cache name'] })),
            stats: v.partial(
              v.object({
                hits: v.number(),
                misses: v.number(),
                keys: v.number(),
                ksize: v.number(),
                vsize: v.number(),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postSettingsCacheCacheIdFlushHandler = defineHandler({
  param: v.object({ cacheId: v.string() }),
})

export const getSettingsLogsHandler = defineHandler({
  query: v.object({
    take: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [25] }),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    filter: v.optional(v.nullable(v.picklist(['debug', 'info', 'warn', 'error'])), 'debug'),
    search: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['plex'] }))),
  }),
  response: v.array(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.metadata({ examples: ['server'] })),
        level: v.pipe(v.string(), v.metadata({ examples: ['info'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Server ready on port 5055'] })),
        timestamp: v.pipe(v.string(), v.metadata({ examples: ['2020-12-15T16:20:00.069Z'] })),
      }),
    ),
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
  query: v.object({ token: v.string() }),
  response: v.array(v.partial(v.object({ name: v.string(), description: v.string() }))),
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

export const getSettingsDiscoverHandler = defineHandler({ response: v.array(DiscoverSliderSchema) })

export const postSettingsDiscoverHandler = defineHandler({
  json: v.array(DiscoverSliderSchema),
  response: v.array(DiscoverSliderSchema),
})

export const putSettingsDiscoverSliderIdHandler = defineHandler({
  param: v.object({
    sliderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.partial(
    v.object({
      title: v.pipe(v.string(), v.metadata({ examples: ['Slider Title'] })),
      type: v.pipe(v.number(), v.metadata({ examples: [1] })),
      data: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
  response: DiscoverSliderSchema,
})

export const deleteSettingsDiscoverSliderIdHandler = defineHandler({
  param: v.object({
    sliderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: DiscoverSliderSchema,
})

export const postSettingsDiscoverAddHandler = defineHandler({
  json: v.partial(
    v.object({
      title: v.pipe(v.string(), v.metadata({ examples: ['New Slider'] })),
      type: v.pipe(v.number(), v.metadata({ examples: [1] })),
      data: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
  response: DiscoverSliderSchema,
})

export const getSettingsDiscoverResetHandler = defineHandler({})

export const getSettingsAboutHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
      totalRequests: v.pipe(v.number(), v.metadata({ examples: [100] })),
      totalMediaItems: v.pipe(v.number(), v.metadata({ examples: [100] })),
      tz: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Asia/Tokyo'] })),
      appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
    }),
  ),
})

export const getAuthMeHandler = defineHandler({ response: UserSchema })

export const postAuthPlexHandler = defineHandler({
  json: v.object({ authToken: v.string() }),
  response: UserSchema,
})

export const postAuthLocalHandler = defineHandler({
  json: v.object({ email: v.string(), password: v.string() }),
  response: UserSchema,
})

export const postAuthLogoutHandler = defineHandler({
  response: v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: v.object({ email: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
})

export const postAuthResetPasswordGuidHandler = defineHandler({
  param: v.object({
    guid: v.pipe(v.string(), v.metadata({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] })),
  }),
  json: v.object({ password: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
})

export const getUserHandler = defineHandler({
  query: v.object({
    take: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    sort: v.optional(v.picklist(['created', 'updated', 'requests', 'displayname']), 'created'),
  }),
  response: v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(UserSchema) })),
})

export const putUserHandler = defineHandler({
  json: v.partial(
    v.object({
      ids: v.array(v.pipe(v.number(), v.integer())),
      permissions: v.pipe(v.number(), v.integer()),
    }),
  ),
  response: v.array(UserSchema),
})

export const postUserHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'] })),
      username: v.string(),
      permissions: v.number(),
    }),
  ),
  response: UserSchema,
})

export const postUserImportFromPlexHandler = defineHandler({
  json: v.partial(v.object({ plexIds: v.array(v.string()) })),
  response: v.array(UserSchema),
})

export const postUserRegisterPushSubscriptionHandler = defineHandler({
  json: v.object({
    endpoint: v.string(),
    auth: v.string(),
    p256dh: v.string(),
    userAgent: v.optional(v.string()),
  }),
})

export const getUserUserIdPushSubscriptionsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(
    v.object({ endpoint: v.string(), p256dh: v.string(), auth: v.string(), userAgent: v.string() }),
  ),
})

export const getUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    endpoint: v.string(),
  }),
  response: v.partial(
    v.object({ endpoint: v.string(), p256dh: v.string(), auth: v.string(), userAgent: v.string() }),
  ),
})

export const deleteUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    endpoint: v.string(),
  }),
})

export const getUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: UserSchema,
})

export const putUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: UserSchema,
})

export const getUserUserIdRequestsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.partial(
    v.object({
      take: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [20] }),
      ),
      skip: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  response: v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })),
})

export const getUserUserIdQuotaHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(
    v.object({
      movie: v.partial(
        v.object({
          days: v.pipe(v.number(), v.metadata({ examples: [7] })),
          limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
          used: v.pipe(v.number(), v.metadata({ examples: [6] })),
          remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
          restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
      tv: v.partial(
        v.object({
          days: v.pipe(v.number(), v.metadata({ examples: [7] })),
          limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
          used: v.pipe(v.number(), v.metadata({ examples: [6] })),
          remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
          restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    }),
  ),
})

export const getUserUserIdWatchlistHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      totalPages: v.number(),
      totalResults: v.number(),
      results: v.array(
        v.partial(
          v.object({
            tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
            ratingKey: v.string(),
            type: v.string(),
            title: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const getUserUserIdSettingsMainHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(
    v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) }),
  ),
})

export const postUserUserIdSettingsMainHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.partial(v.object({ username: v.nullable(v.string()) })),
  response: v.partial(
    v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) }),
  ),
})

export const getUserUserIdSettingsPasswordHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(
    v.object({ hasPassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
  ),
})

export const postUserUserIdSettingsPasswordHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({ currentPassword: v.optional(v.nullable(v.string())), newPassword: v.string() }),
})

export const getUserUserIdSettingsNotificationsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: UserSettingsNotificationsSchema,
})

export const postUserUserIdSettingsNotificationsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: UserSettingsNotificationsSchema,
  response: UserSettingsNotificationsSchema,
})

export const getUserUserIdSettingsPermissionsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })),
})

export const postUserUserIdSettingsPermissionsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({ permissions: v.number() }),
  response: v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })),
})

export const getUserUserIdWatchDataHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.partial(
    v.object({ recentlyWatched: v.array(MediaInfoSchema), playCount: v.number() }),
  ),
})

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(v.union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
    }),
  ),
})

export const getSearchKeywordHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['christmas'] })),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(KeywordSchema),
    }),
  ),
})

export const getSearchCompanyHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['Disney'] })),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(CompanySchema),
    }),
  ),
})

export const getDiscoverMoviesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
    genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
    studio: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
    sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
    primaryReleaseDateGte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] }))),
    primaryReleaseDateLte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] }))),
    withRuntimeGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [60] }),
      ),
    ),
    withRuntimeLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [120] }),
      ),
    ),
    voteAverageGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [7] }),
      ),
    ),
    voteAverageLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    voteCountGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [7] }),
      ),
    ),
    voteCountLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverMoviesGenreGenreIdHandler = defineHandler({
  param: v.object({ genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      genre: GenreSchema,
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverMoviesLanguageLanguageHandler = defineHandler({
  param: v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      language: SpokenLanguageSchema,
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverMoviesStudioStudioIdHandler = defineHandler({
  param: v.object({ studioId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      studio: ProductionCompanySchema,
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverMoviesUpcomingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverTvHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
    genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
    network: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
    sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
    firstAirDateGte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] }))),
    firstAirDateLte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] }))),
    withRuntimeGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [60] }),
      ),
    ),
    withRuntimeLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [120] }),
      ),
    ),
    voteAverageGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [7] }),
      ),
    ),
    voteAverageLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    voteCountGte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [7] }),
      ),
    ),
    voteCountLte: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getDiscoverTvLanguageLanguageHandler = defineHandler({
  param: v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      language: SpokenLanguageSchema,
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getDiscoverTvGenreGenreIdHandler = defineHandler({
  param: v.object({ genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      genre: GenreSchema,
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getDiscoverTvNetworkNetworkIdHandler = defineHandler({
  param: v.object({ networkId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      network: NetworkSchema,
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getDiscoverTvUpcomingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getDiscoverTrendingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(v.union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
    }),
  ),
})

export const getDiscoverKeywordKeywordIdMoviesHandler = defineHandler({
  param: v.object({
    keywordId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [207317] }),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getDiscoverGenresliderMovieHandler = defineHandler({
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        backdrops: v.array(v.string()),
        name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
      }),
    ),
  ),
})

export const getDiscoverGenresliderTvHandler = defineHandler({
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        backdrops: v.array(v.string()),
        name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
      }),
    ),
  ),
})

export const getDiscoverWatchlistHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      totalPages: v.number(),
      totalResults: v.number(),
      results: v.array(
        v.partial(
          v.object({
            tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
            ratingKey: v.string(),
            type: v.string(),
            title: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const getRequestHandler = defineHandler({
  query: v.object({
    take: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    filter: v.optional(
      v.nullable(
        v.picklist([
          'all',
          'approved',
          'available',
          'pending',
          'processing',
          'unavailable',
          'failed',
          'deleted',
          'completed',
        ]),
      ),
    ),
    sort: v.optional(v.picklist(['added', 'modified']), 'added'),
    requestedBy: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  response: v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })),
})

export const postRequestHandler = defineHandler({
  json: v.object({
    mediaType: v.pipe(v.picklist(['movie', 'tv']), v.metadata({ examples: ['movie'] })),
    mediaId: v.pipe(v.number(), v.metadata({ examples: [123] })),
    tvdbId: v.optional(v.pipe(v.number(), v.metadata({ examples: [123] }))),
    seasons: v.optional(v.union([v.array(v.pipe(v.number(), v.minValue(0))), v.literal('all')])),
    is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    serverId: v.optional(v.number()),
    profileId: v.optional(v.number()),
    rootFolder: v.optional(v.string()),
    languageProfileId: v.optional(v.number()),
    userId: v.optional(v.nullable(v.number())),
  }),
  response: MediaRequestSchema,
})

export const getRequestCountHandler = defineHandler({
  response: v.partial(
    v.object({
      total: v.number(),
      movie: v.number(),
      tv: v.number(),
      pending: v.number(),
      approved: v.number(),
      declined: v.number(),
      processing: v.number(),
      available: v.number(),
    }),
  ),
})

export const getRequestRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
  response: MediaRequestSchema,
})

export const putRequestRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
  json: v.object({
    mediaType: v.picklist(['movie', 'tv']),
    seasons: v.optional(v.array(v.pipe(v.number(), v.minValue(0)))),
    is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    serverId: v.optional(v.number()),
    profileId: v.optional(v.number()),
    rootFolder: v.optional(v.string()),
    languageProfileId: v.optional(v.number()),
    userId: v.optional(v.nullable(v.number())),
  }),
  response: MediaRequestSchema,
})

export const deleteRequestRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
})

export const postRequestRequestIdRetryHandler = defineHandler({
  param: v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
  response: MediaRequestSchema,
})

export const postRequestRequestIdStatusHandler = defineHandler({
  param: v.object({
    requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    status: v.picklist(['approve', 'decline']),
  }),
  response: MediaRequestSchema,
})

export const getMovieMovieIdHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [337401] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: MovieDetailsSchema,
})

export const getMovieMovieIdRecommendationsHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [337401] }),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getMovieMovieIdSimilarHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [337401] }),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(MovieResultSchema),
    }),
  ),
})

export const getMovieMovieIdRatingsHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [337401] }),
    ),
  }),
  response: v.partial(
    v.object({
      title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
      year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
      ),
      criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
      criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
      audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
      audienceRating: v.picklist(['Spilled', 'Upright']),
    }),
  ),
})

export const getMovieMovieIdRatingscombinedHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [337401] }),
    ),
  }),
  response: v.partial(
    v.object({
      rt: v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
          year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
          ),
          criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
          criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
          audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
          audienceRating: v.picklist(['Spilled', 'Upright']),
        }),
      ),
      imdb: v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['I am Legend'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.imdb.com/title/tt0480249'] }),
          ),
          criticsScore: v.pipe(v.number(), v.metadata({ examples: [6.5] })),
        }),
      ),
    }),
  ),
})

export const getTvTvIdHandler = defineHandler({
  param: v.object({
    tvId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [76479] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: TvDetailsSchema,
})

export const getTvTvIdSeasonSeasonIdHandler = defineHandler({
  param: v.object({
    tvId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [76479] }),
    ),
    seasonId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: SeasonSchema,
})

export const getTvTvIdRecommendationsHandler = defineHandler({
  param: v.object({
    tvId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [76479] }),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getTvTvIdSimilarHandler = defineHandler({
  param: v.object({
    tvId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [76479] }),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  }),
  response: v.partial(
    v.object({
      page: v.pipe(v.number(), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
      totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
      results: v.array(TvResultSchema),
    }),
  ),
})

export const getTvTvIdRatingsHandler = defineHandler({
  param: v.object({
    tvId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [76479] }),
    ),
  }),
  response: v.partial(
    v.object({
      title: v.pipe(v.string(), v.metadata({ examples: ['The Boys'] })),
      year: v.pipe(v.number(), v.metadata({ examples: [2019] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
      ),
      criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
      criticsRating: v.picklist(['Rotten', 'Fresh']),
    }),
  ),
})

export const getPersonPersonIdHandler = defineHandler({
  param: v.object({
    personId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [287] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: PersonDetailsSchema,
})

export const getPersonPersonIdCombinedCreditsHandler = defineHandler({
  param: v.object({
    personId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [287] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: v.partial(
    v.object({ cast: v.array(CreditCastSchema), crew: v.array(CreditCrewSchema), id: v.number() }),
  ),
})

export const getMediaHandler = defineHandler({
  query: v.object({
    take: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    filter: v.optional(
      v.nullable(
        v.picklist([
          'all',
          'available',
          'partial',
          'allavailable',
          'processing',
          'pending',
          'deleted',
        ]),
      ),
    ),
    sort: v.optional(v.picklist(['added', 'modified', 'mediaAdded']), 'added'),
  }),
  response: v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaInfoSchema) })),
})

export const deleteMediaMediaIdHandler = defineHandler({ param: v.object({ mediaId: v.string() }) })

export const postMediaMediaIdStatusHandler = defineHandler({
  param: v.object({
    mediaId: v.string(),
    status: v.picklist(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
  }),
  json: v.partial(v.object({ is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })) })),
  response: MediaInfoSchema,
})

export const getMediaMediaIdWatchDataHandler = defineHandler({
  param: v.object({ mediaId: v.string() }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          playCount7Days: v.number(),
          playCount30Days: v.number(),
          playCount: v.number(),
          users: v.array(UserSchema),
        }),
      ),
      data4k: v.partial(
        v.object({
          playCount7Days: v.number(),
          playCount30Days: v.number(),
          playCount: v.number(),
          users: v.array(UserSchema),
        }),
      ),
    }),
  ),
})

export const getCollectionCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [537982] }),
    ),
  }),
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: CollectionSchema,
})

export const getServiceRadarrHandler = defineHandler({ response: v.array(RadarrSettingsSchema) })

export const getServiceRadarrRadarrIdHandler = defineHandler({
  param: v.object({
    radarrId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
  response: v.partial(v.object({ server: RadarrSettingsSchema, profiles: ServiceProfileSchema })),
})

export const getServiceSonarrHandler = defineHandler({ response: v.array(SonarrSettingsSchema) })

export const getServiceSonarrSonarrIdHandler = defineHandler({
  param: v.object({
    sonarrId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
  response: v.partial(v.object({ server: SonarrSettingsSchema, profiles: ServiceProfileSchema })),
})

export const getServiceSonarrLookupTmdbIdHandler = defineHandler({
  param: v.object({
    tmdbId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [0] }),
    ),
  }),
  response: v.array(SonarrSeriesSchema),
})

export const getRegionsHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        english_name: v.pipe(v.string(), v.metadata({ examples: ['United States of America'] })),
      }),
    ),
  ),
})

export const getLanguagesHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
        english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
      }),
    ),
  ),
})

export const getStudioStudioIdHandler = defineHandler({
  param: v.object({
    studioId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2] }),
    ),
  }),
  response: ProductionCompanySchema,
})

export const getNetworkNetworkIdHandler = defineHandler({
  param: v.object({
    networkId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: ProductionCompanySchema,
})

export const getGenresMovieHandler = defineHandler({
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [10751] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Family'] })),
      }),
    ),
  ),
})

export const getGenresTvHandler = defineHandler({
  query: v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [18] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Drama'] })),
      }),
    ),
  ),
})

export const getBackdropsHandler = defineHandler({ response: v.array(v.string()) })

export const getIssueHandler = defineHandler({
  query: v.object({
    take: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    sort: v.optional(v.picklist(['added', 'modified']), 'added'),
    filter: v.optional(v.picklist(['all', 'open', 'resolved']), 'open'),
    requestedBy: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  response: v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(IssueSchema) })),
})

export const postIssueHandler = defineHandler({
  json: v.partial(v.object({ issueType: v.number(), message: v.string(), mediaId: v.number() })),
  response: IssueSchema,
})

export const getIssueCountHandler = defineHandler({
  response: v.partial(
    v.object({
      total: v.number(),
      video: v.number(),
      audio: v.number(),
      subtitles: v.number(),
      others: v.number(),
      open: v.number(),
      closed: v.number(),
    }),
  ),
})

export const getIssueIssueIdHandler = defineHandler({
  param: v.object({
    issueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: IssueSchema,
})

export const deleteIssueIssueIdHandler = defineHandler({ param: v.object({ issueId: v.string() }) })

export const postIssueIssueIdCommentHandler = defineHandler({
  param: v.object({
    issueId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: v.object({ message: v.string() }),
  response: IssueSchema,
})

export const postIssueIssueIdStatusHandler = defineHandler({
  param: v.object({
    issueId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    status: v.picklist(['open', 'resolved']),
  }),
  response: IssueSchema,
})

export const getIssueCommentCommentIdHandler = defineHandler({
  param: v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) }),
  response: IssueCommentSchema,
})

export const putIssueCommentCommentIdHandler = defineHandler({
  param: v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) }),
  json: v.partial(v.object({ message: v.string() })),
  response: IssueCommentSchema,
})

export const deleteIssueCommentCommentIdHandler = defineHandler({
  param: v.object({ commentId: v.string() }),
})

export const getKeywordKeywordIdHandler = defineHandler({
  param: v.object({
    keywordId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  response: KeywordSchema,
})

export const getWatchprovidersRegionsHandler = defineHandler({
  response: v.array(WatchProviderRegionSchema),
})

export const getWatchprovidersMoviesHandler = defineHandler({
  query: v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }),
  response: v.array(WatchProviderDetailsSchema),
})

export const getWatchprovidersTvHandler = defineHandler({
  query: v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }),
  response: v.array(WatchProviderDetailsSchema),
})
