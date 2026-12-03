import * as z from 'zod'

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserSettingsSchema = z
  .object({
    locale: z.string().exactOptional(),
    region: z.string().exactOptional(),
    originalLanguage: z.string().exactOptional(),
  })
  .meta({ ref: 'UserSettings' })

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const MainSettingsSchema = z
  .object({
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
  .meta({ ref: 'MainSettings' })

export type MainSettings = z.infer<typeof MainSettingsSchema>

export const PlexLibrarySchema = z
  .object({
    id: z.string(),
    name: z.string().meta({ examples: ['Movies'] }),
    enabled: z.boolean().meta({ examples: [false] }),
  })
  .meta({ ref: 'PlexLibrary' })

export type PlexLibrary = z.infer<typeof PlexLibrarySchema>

export const PlexSettingsSchema = z
  .object({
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
  .meta({ ref: 'PlexSettings' })

export type PlexSettings = z.infer<typeof PlexSettingsSchema>

export const PlexConnectionSchema = z
  .object({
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
  .meta({ ref: 'PlexConnection' })

export type PlexConnection = z.infer<typeof PlexConnectionSchema>

export const PlexDeviceSchema = z
  .object({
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
  .meta({ ref: 'PlexDevice' })

export type PlexDevice = z.infer<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = z
  .object({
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
  .meta({ ref: 'TautulliSettings' })

export type TautulliSettings = z.infer<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = z
  .object({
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
  .meta({ ref: 'RadarrSettings' })

export type RadarrSettings = z.infer<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = z
  .object({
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
  .meta({ ref: 'SonarrSettings' })

export type SonarrSettings = z.infer<typeof SonarrSettingsSchema>

export const ServarrTagSchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    label: z
      .string()
      .meta({ examples: ['A Label'] })
      .exactOptional(),
  })
  .meta({ ref: 'ServarrTag' })

export type ServarrTag = z.infer<typeof ServarrTagSchema>

export const PublicSettingsSchema = z
  .object({
    initialized: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'PublicSettings' })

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

export const MediaInfoSchema: z.ZodType<MediaInfoType> = z
  .object({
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
  .meta({ ref: 'MediaInfo' })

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

export const MediaRequestSchema: z.ZodType<MediaRequestType> = z
  .object({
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
  .meta({ ref: 'MediaRequest' })

export type MediaRequest = z.infer<typeof MediaRequestSchema>

export const MovieResultSchema = z
  .object({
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
  .meta({ ref: 'MovieResult' })

export type MovieResult = z.infer<typeof MovieResultSchema>

export const TvResultSchema = z
  .object({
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
  .meta({ ref: 'TvResult' })

export type TvResult = z.infer<typeof TvResultSchema>

export const PersonResultSchema = z
  .object({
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
  .meta({ ref: 'PersonResult' })

export type PersonResult = z.infer<typeof PersonResultSchema>

export const GenreSchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Adventure'] })
      .exactOptional(),
  })
  .meta({ ref: 'Genre' })

export type Genre = z.infer<typeof GenreSchema>

export const CompanySchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    logo_path: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const ProductionCompanySchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    logoPath: z.string().nullable().exactOptional(),
    originCountry: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'ProductionCompany' })

export type ProductionCompany = z.infer<typeof ProductionCompanySchema>

export const NetworkSchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    logoPath: z.string().nullable().exactOptional(),
    originCountry: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Network' })

export type Network = z.infer<typeof NetworkSchema>

export const RelatedVideoSchema = z
  .object({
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
  .meta({ ref: 'RelatedVideo' })

export type RelatedVideo = z.infer<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = z
  .object({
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
  .meta({ ref: 'SpokenLanguage' })

export type SpokenLanguage = z.infer<typeof SpokenLanguageSchema>

export const CastSchema = z
  .object({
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
  .meta({ ref: 'Cast' })

export type Cast = z.infer<typeof CastSchema>

export const CrewSchema = z
  .object({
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
  .meta({ ref: 'Crew' })

export type Crew = z.infer<typeof CrewSchema>

export const ExternalIdsSchema = z
  .object({
    facebookId: z.string().nullable().exactOptional(),
    freebaseId: z.string().nullable().exactOptional(),
    freebaseMid: z.string().nullable().exactOptional(),
    imdbId: z.string().nullable().exactOptional(),
    instagramId: z.string().nullable().exactOptional(),
    tvdbId: z.number().nullable().exactOptional(),
    tvrageId: z.number().nullable().exactOptional(),
    twitterId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ExternalIds' })

export type ExternalIds = z.infer<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = z
  .object({
    displayPriority: z.number().exactOptional(),
    logoPath: z.string().exactOptional(),
    id: z.number().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'WatchProviderDetails' })

export type WatchProviderDetails = z.infer<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = z
  .array(
    z.object({
      iso_3166_1: z.string().exactOptional(),
      link: z.string().exactOptional(),
      buy: z.array(WatchProviderDetailsSchema).exactOptional(),
      flatrate: z.any().exactOptional(),
    }),
  )
  .meta({ ref: 'WatchProviders' })

export type WatchProviders = z.infer<typeof WatchProvidersSchema>

export const MovieDetailsSchema = z
  .object({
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
  .meta({ ref: 'MovieDetails' })

export type MovieDetails = z.infer<typeof MovieDetailsSchema>

export const EpisodeSchema = z
  .object({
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
  .meta({ ref: 'Episode' })

export type Episode = z.infer<typeof EpisodeSchema>

export const SeasonSchema = z
  .object({
    id: z.number().exactOptional(),
    airDate: z.string().nullable().exactOptional(),
    episodeCount: z.number().exactOptional(),
    name: z.string().exactOptional(),
    overview: z.string().exactOptional(),
    posterPath: z.string().exactOptional(),
    seasonNumber: z.number().exactOptional(),
    episodes: z.array(EpisodeSchema).exactOptional(),
  })
  .meta({ ref: 'Season' })

export type Season = z.infer<typeof SeasonSchema>

export const KeywordSchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['anime'] })
      .exactOptional(),
  })
  .meta({ ref: 'Keyword' })

export type Keyword = z.infer<typeof KeywordSchema>

export const TvDetailsSchema = z
  .object({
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
  .meta({ ref: 'TvDetails' })

export type TvDetails = z.infer<typeof TvDetailsSchema>

export const ServiceProfileSchema = z
  .object({
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['720p/1080p'] })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceProfile' })

export type ServiceProfile = z.infer<typeof ServiceProfileSchema>

export const PageInfoSchema = z
  .object({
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
  .meta({ ref: 'PageInfo' })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const DiscordSettingsSchema = z
  .object({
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
  .meta({ ref: 'DiscordSettings' })

export type DiscordSettings = z.infer<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = z
  .object({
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
  .meta({ ref: 'SlackSettings' })

export type SlackSettings = z.infer<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    types: z
      .number()
      .meta({ examples: [2] })
      .exactOptional(),
  })
  .meta({ ref: 'WebPushSettings' })

export type WebPushSettings = z.infer<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = z
  .object({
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
  .meta({ ref: 'WebhookSettings' })

export type WebhookSettings = z.infer<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = z
  .object({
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
  .meta({ ref: 'TelegramSettings' })

export type TelegramSettings = z.infer<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = z
  .object({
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
  .meta({ ref: 'PushbulletSettings' })

export type PushbulletSettings = z.infer<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = z
  .object({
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
  .meta({ ref: 'PushoverSettings' })

export type PushoverSettings = z.infer<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = z
  .object({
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
  .meta({ ref: 'GotifySettings' })

export type GotifySettings = z.infer<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = z
  .object({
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
  .meta({ ref: 'LunaSeaSettings' })

export type LunaSeaSettings = z.infer<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = z
  .object({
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
  .meta({ ref: 'NotificationEmailSettings' })

export type NotificationEmailSettings = z.infer<typeof NotificationEmailSettingsSchema>

export const JobSchema = z
  .object({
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
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const PersonDetailsSchema = z
  .object({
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
  .meta({ ref: 'PersonDetails' })

export type PersonDetails = z.infer<typeof PersonDetailsSchema>

export const CreditCastSchema = z
  .object({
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
  .meta({ ref: 'CreditCast' })

export type CreditCast = z.infer<typeof CreditCastSchema>

export const CreditCrewSchema = z
  .object({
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
  .meta({ ref: 'CreditCrew' })

export type CreditCrew = z.infer<typeof CreditCrewSchema>

export const CollectionSchema = z
  .object({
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
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const SonarrSeriesSchema = z
  .object({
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
  .meta({ ref: 'SonarrSeries' })

export type SonarrSeries = z.infer<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = z
  .object({
    discord: z.number().exactOptional(),
    email: z.number().exactOptional(),
    pushbullet: z.number().exactOptional(),
    pushover: z.number().exactOptional(),
    slack: z.number().exactOptional(),
    telegram: z.number().exactOptional(),
    webhook: z.number().exactOptional(),
    webpush: z.number().exactOptional(),
  })
  .meta({ ref: 'NotificationAgentTypes' })

export type NotificationAgentTypes = z.infer<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = z
  .object({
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
  .meta({ ref: 'UserSettingsNotifications' })

export type UserSettingsNotifications = z.infer<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = z
  .object({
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
  .meta({ ref: 'IssueComment' })

export type IssueComment = z.infer<typeof IssueCommentSchema>

export const IssueSchema = z
  .object({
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
  .meta({ ref: 'Issue' })

export type Issue = z.infer<typeof IssueSchema>

export const DiscoverSliderSchema = z
  .object({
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
  .meta({ ref: 'DiscoverSlider' })

export type DiscoverSlider = z.infer<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = z
  .object({
    iso_3166_1: z.string().exactOptional(),
    english_name: z.string().exactOptional(),
    native_name: z.string().exactOptional(),
  })
  .meta({ ref: 'WatchProviderRegion' })

export type WatchProviderRegion = z.infer<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }
