import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object(
  {
    id: Type.Integer({ examples: [1], readOnly: true }),
    email: Type.String({ examples: ['hey@itsme.com'], readOnly: true }),
    username: Type.Optional(Type.String()),
    plexToken: Type.Optional(Type.String({ readOnly: true })),
    plexUsername: Type.Optional(Type.String({ readOnly: true })),
    userType: Type.Optional(Type.Integer({ examples: [1], readOnly: true })),
    permissions: Type.Optional(Type.Number({ examples: [0] })),
    avatar: Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.String({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
    updatedAt: Type.String({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
    requestCount: Type.Optional(Type.Number({ examples: [5], readOnly: true })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserSettingsSchema = Type.Object(
  {
    locale: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    originalLanguage: Type.Optional(Type.String()),
  },
  { ref: 'UserSettings' },
)

export type UserSettings = Static<typeof UserSettingsSchema>

export const MainSettingsSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String({ readOnly: true })),
    appLanguage: Type.Optional(Type.String({ examples: ['en'] })),
    applicationTitle: Type.Optional(Type.String({ examples: ['Overseerr'] })),
    applicationUrl: Type.Optional(Type.String({ examples: ['https://os.example.com'] })),
    trustProxy: Type.Optional(Type.Boolean({ examples: [true] })),
    csrfProtection: Type.Optional(Type.Boolean({ examples: [false] })),
    hideAvailable: Type.Optional(Type.Boolean({ examples: [false] })),
    partialRequestsEnabled: Type.Optional(Type.Boolean({ examples: [false] })),
    localLogin: Type.Optional(Type.Boolean({ examples: [true] })),
    newPlexLogin: Type.Optional(Type.Boolean({ examples: [true] })),
    defaultPermissions: Type.Optional(Type.Number({ examples: [32] })),
  },
  { ref: 'MainSettings' },
)

export type MainSettings = Static<typeof MainSettingsSchema>

export const PlexLibrarySchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String({ examples: ['Movies'] }),
    enabled: Type.Boolean({ examples: [false] }),
  },
  { ref: 'PlexLibrary' },
)

export type PlexLibrary = Static<typeof PlexLibrarySchema>

export const PlexSettingsSchema = Type.Object(
  {
    name: Type.String({ examples: ['Main Server'], readOnly: true }),
    machineId: Type.String({ examples: ['1234123412341234'], readOnly: true }),
    ip: Type.String({ examples: ['127.0.0.1'] }),
    port: Type.Number({ examples: [32400] }),
    useSsl: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    libraries: Type.Optional(Type.Array(PlexLibrarySchema, { readOnly: true })),
    webAppUrl: Type.Optional(
      Type.Union([Type.String({ examples: ['https://app.plex.tv/desktop'] }), Type.Null()]),
    ),
  },
  { ref: 'PlexSettings' },
)

export type PlexSettings = Static<typeof PlexSettingsSchema>

export const PlexConnectionSchema = Type.Object(
  {
    protocol: Type.String({ examples: ['https'] }),
    address: Type.String({ examples: ['127.0.0.1'] }),
    port: Type.Number({ examples: [32400] }),
    uri: Type.String({
      examples: ['https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400'],
    }),
    local: Type.Boolean({ examples: [true] }),
    status: Type.Optional(Type.Number({ examples: [200] })),
    message: Type.Optional(Type.String({ examples: ['OK'] })),
  },
  { ref: 'PlexConnection' },
)

export type PlexConnection = Static<typeof PlexConnectionSchema>

export const PlexDeviceSchema = Type.Object(
  {
    name: Type.String({ examples: ['My Plex Server'] }),
    product: Type.String({ examples: ['Plex Media Server'] }),
    productVersion: Type.String({ examples: ['1.21'] }),
    platform: Type.String({ examples: ['Linux'] }),
    platformVersion: Type.Optional(Type.String({ examples: ['default/linux/amd64/17.1/systemd'] })),
    device: Type.String({ examples: ['PC'] }),
    clientIdentifier: Type.String({ examples: ['85a943ce-a0cc-4d2a-a4ec-f74f06e40feb'] }),
    createdAt: Type.String({ examples: ['2021-01-01T00:00:00.000Z'] }),
    lastSeenAt: Type.String({ examples: ['2021-01-01T00:00:00.000Z'] }),
    provides: Type.Array(Type.String({ examples: ['server'] })),
    owned: Type.Boolean({ examples: [true] }),
    ownerID: Type.Optional(Type.String({ examples: ['12345'] })),
    home: Type.Optional(Type.Boolean({ examples: [true] })),
    sourceTitle: Type.Optional(Type.String({ examples: ['xyzabc'] })),
    accessToken: Type.Optional(Type.String({ examples: ['supersecretaccesstoken'] })),
    publicAddress: Type.Optional(Type.String({ examples: ['127.0.0.1'] })),
    httpsRequired: Type.Optional(Type.Boolean({ examples: [true] })),
    synced: Type.Optional(Type.Boolean({ examples: [true] })),
    relay: Type.Optional(Type.Boolean({ examples: [true] })),
    dnsRebindingProtection: Type.Optional(Type.Boolean({ examples: [false] })),
    natLoopbackSupported: Type.Optional(Type.Boolean({ examples: [false] })),
    publicAddressMatches: Type.Optional(Type.Boolean({ examples: [false] })),
    presence: Type.Optional(Type.Boolean({ examples: [true] })),
    connection: Type.Array(PlexConnectionSchema),
  },
  { ref: 'PlexDevice' },
)

export type PlexDevice = Static<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.Union([Type.String({ examples: ['tautulli.example.com'] }), Type.Null()]),
    ),
    port: Type.Optional(Type.Union([Type.Number({ examples: [8181] }), Type.Null()])),
    useSsl: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    externalUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TautulliSettings' },
)

export type TautulliSettings = Static<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [0], readOnly: true })),
    name: Type.String({ examples: ['Radarr Main'] }),
    hostname: Type.String({ examples: ['127.0.0.1'] }),
    port: Type.Number({ examples: [7878] }),
    apiKey: Type.String({ examples: ['exampleapikey'] }),
    useSsl: Type.Boolean({ examples: [false] }),
    baseUrl: Type.Optional(Type.String()),
    activeProfileId: Type.Number({ examples: [1] }),
    activeProfileName: Type.String({ examples: ['720p/1080p'] }),
    activeDirectory: Type.String({ examples: ['/movies'] }),
    is4k: Type.Boolean({ examples: [false] }),
    minimumAvailability: Type.String({ examples: ['In Cinema'] }),
    isDefault: Type.Boolean({ examples: [false] }),
    externalUrl: Type.Optional(Type.String({ examples: ['http://radarr.example.com'] })),
    syncEnabled: Type.Optional(Type.Boolean({ examples: [false] })),
    preventSearch: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'RadarrSettings' },
)

export type RadarrSettings = Static<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [0], readOnly: true })),
    name: Type.String({ examples: ['Sonarr Main'] }),
    hostname: Type.String({ examples: ['127.0.0.1'] }),
    port: Type.Number({ examples: [8989] }),
    apiKey: Type.String({ examples: ['exampleapikey'] }),
    useSsl: Type.Boolean({ examples: [false] }),
    baseUrl: Type.Optional(Type.String()),
    activeProfileId: Type.Number({ examples: [1] }),
    activeProfileName: Type.String({ examples: ['720p/1080p'] }),
    activeDirectory: Type.String({ examples: ['/tv/'] }),
    activeLanguageProfileId: Type.Optional(Type.Number({ examples: [1] })),
    activeAnimeProfileId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    activeAnimeLanguageProfileId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    activeAnimeProfileName: Type.Optional(
      Type.Union([Type.String({ examples: ['720p/1080p'] }), Type.Null()]),
    ),
    activeAnimeDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is4k: Type.Boolean({ examples: [false] }),
    enableSeasonFolders: Type.Boolean({ examples: [false] }),
    isDefault: Type.Boolean({ examples: [false] }),
    externalUrl: Type.Optional(Type.String({ examples: ['http://radarr.example.com'] })),
    syncEnabled: Type.Optional(Type.Boolean({ examples: [false] })),
    preventSearch: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'SonarrSettings' },
)

export type SonarrSettings = Static<typeof SonarrSettingsSchema>

export const ServarrTagSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    label: Type.Optional(Type.String({ examples: ['A Label'] })),
  },
  { ref: 'ServarrTag' },
)

export type ServarrTag = Static<typeof ServarrTagSchema>

export const PublicSettingsSchema = Type.Object(
  { initialized: Type.Optional(Type.Boolean({ examples: [false] })) },
  { ref: 'PublicSettings' },
)

export type PublicSettings = Static<typeof PublicSettingsSchema>

export const MediaInfoSchema = Type.Cyclic(
  {
    MediaRequestSchema: Type.Object({
      id: Type.Number({ examples: [123], readOnly: true }),
      status: Type.Number({
        description: 'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
        examples: [0],
        readOnly: true,
      }),
      media: Type.Optional(Type.Ref('MediaInfoSchema')),
      createdAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      updatedAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      requestedBy: Type.Optional(UserSchema),
      modifiedBy: Type.Optional(Type.Union([UserSchema, Type.Union([Type.String(), Type.Null()])])),
      is4k: Type.Optional(Type.Boolean({ examples: [false] })),
      serverId: Type.Optional(Type.Number()),
      profileId: Type.Optional(Type.Number()),
      rootFolder: Type.Optional(Type.String()),
    }),
    MediaInfoSchema: Type.Object({
      id: Type.Optional(Type.Number({ readOnly: true })),
      tmdbId: Type.Optional(Type.Number({ readOnly: true })),
      tvdbId: Type.Optional(Type.Union([Type.Number({ readOnly: true }), Type.Null()])),
      status: Type.Optional(
        Type.Number({
          description:
            'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
          examples: [0],
        }),
      ),
      requests: Type.Optional(Type.Array(Type.Ref('MediaRequestSchema'), { readOnly: true })),
      createdAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      updatedAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
    }),
  },
  'MediaInfoSchema',
  { ref: 'MediaInfo' },
)

export type MediaInfo = Static<typeof MediaInfoSchema>

export const MediaRequestSchema = Type.Cyclic(
  {
    MediaInfoSchema: Type.Object({
      id: Type.Optional(Type.Number({ readOnly: true })),
      tmdbId: Type.Optional(Type.Number({ readOnly: true })),
      tvdbId: Type.Optional(Type.Union([Type.Number({ readOnly: true }), Type.Null()])),
      status: Type.Optional(
        Type.Number({
          description:
            'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
          examples: [0],
        }),
      ),
      requests: Type.Optional(Type.Array(Type.Ref('MediaRequestSchema'), { readOnly: true })),
      createdAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      updatedAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
    }),
    MediaRequestSchema: Type.Object({
      id: Type.Number({ examples: [123], readOnly: true }),
      status: Type.Number({
        description: 'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
        examples: [0],
        readOnly: true,
      }),
      media: Type.Optional(Type.Ref('MediaInfoSchema')),
      createdAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      updatedAt: Type.Optional(
        Type.String({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
      ),
      requestedBy: Type.Optional(UserSchema),
      modifiedBy: Type.Optional(Type.Union([UserSchema, Type.Union([Type.String(), Type.Null()])])),
      is4k: Type.Optional(Type.Boolean({ examples: [false] })),
      serverId: Type.Optional(Type.Number()),
      profileId: Type.Optional(Type.Number()),
      rootFolder: Type.Optional(Type.String()),
    }),
  },
  'MediaRequestSchema',
  { ref: 'MediaRequest' },
)

export type MediaRequest = Static<typeof MediaRequestSchema>

export const MovieResultSchema = Type.Object(
  {
    id: Type.Number({ examples: [1234] }),
    mediaType: Type.String(),
    popularity: Type.Optional(Type.Number({ examples: [10] })),
    posterPath: Type.Optional(Type.String()),
    backdropPath: Type.Optional(Type.String()),
    voteCount: Type.Optional(Type.Number()),
    voteAverage: Type.Optional(Type.Number()),
    genreIds: Type.Optional(Type.Array(Type.Number())),
    overview: Type.Optional(Type.String({ examples: ['Overview of the movie'] })),
    originalLanguage: Type.Optional(Type.String({ examples: ['en'] })),
    title: Type.String({ examples: ['Movie Title'] }),
    originalTitle: Type.Optional(Type.String({ examples: ['Original Movie Title'] })),
    releaseDate: Type.Optional(Type.String()),
    adult: Type.Optional(Type.Boolean({ examples: [false] })),
    video: Type.Optional(Type.Boolean({ examples: [false] })),
    mediaInfo: Type.Optional(MediaInfoSchema),
  },
  { ref: 'MovieResult' },
)

export type MovieResult = Static<typeof MovieResultSchema>

export const TvResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1234] })),
    mediaType: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.Number({ examples: [10] })),
    posterPath: Type.Optional(Type.String()),
    backdropPath: Type.Optional(Type.String()),
    voteCount: Type.Optional(Type.Number()),
    voteAverage: Type.Optional(Type.Number()),
    genreIds: Type.Optional(Type.Array(Type.Number())),
    overview: Type.Optional(Type.String({ examples: ['Overview of the movie'] })),
    originalLanguage: Type.Optional(Type.String({ examples: ['en'] })),
    name: Type.Optional(Type.String({ examples: ['TV Show Name'] })),
    originalName: Type.Optional(Type.String({ examples: ['Original TV Show Name'] })),
    originCountry: Type.Optional(Type.Array(Type.String())),
    firstAirDate: Type.Optional(Type.String()),
    mediaInfo: Type.Optional(MediaInfoSchema),
  },
  { ref: 'TvResult' },
)

export type TvResult = Static<typeof TvResultSchema>

export const PersonResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [12345] })),
    profilePath: Type.Optional(Type.String()),
    adult: Type.Optional(Type.Boolean({ examples: [false] })),
    mediaType: Type.Optional(Type.String({ default: 'person' })),
    knownFor: Type.Optional(Type.Array(Type.Union([MovieResultSchema, TvResultSchema]))),
  },
  { ref: 'PersonResult' },
)

export type PersonResult = Static<typeof PersonResultSchema>

export const GenreSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['Adventure'] })),
  },
  { ref: 'Genre' },
)

export type Genre = Static<typeof GenreSchema>

export const CompanySchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    logo_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Company' },
)

export type Company = Static<typeof CompanySchema>

export const ProductionCompanySchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    logoPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originCountry: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'ProductionCompany' },
)

export type ProductionCompany = Static<typeof ProductionCompanySchema>

export const NetworkSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    logoPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originCountry: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Network' },
)

export type Network = Static<typeof NetworkSchema>

export const RelatedVideoSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ examples: ['https://www.youtube.com/watch?v=9qhL2_UxXM0/'] })),
    key: Type.Optional(Type.String({ examples: ['9qhL2_UxXM0'] })),
    name: Type.Optional(Type.String({ examples: ['Trailer for some movie (1978)'] })),
    size: Type.Optional(Type.Number({ examples: [1080] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Clip'),
          Type.Literal('Teaser'),
          Type.Literal('Trailer'),
          Type.Literal('Featurette'),
          Type.Literal('Opening Credits'),
          Type.Literal('Behind the Scenes'),
          Type.Literal('Bloopers'),
        ],
        { examples: ['Trailer'] },
      ),
    ),
    site: Type.Optional(Type.Literal('YouTube')),
  },
  { ref: 'RelatedVideo' },
)

export type RelatedVideo = Static<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = Type.Object(
  {
    englishName: Type.Optional(Type.Union([Type.String({ examples: ['English'] }), Type.Null()])),
    iso_639_1: Type.Optional(Type.String({ examples: ['en'] })),
    name: Type.Optional(Type.String({ examples: ['English'] })),
  },
  { ref: 'SpokenLanguage' },
)

export type SpokenLanguage = Static<typeof SpokenLanguageSchema>

export const CastSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [123] })),
    castId: Type.Optional(Type.Number({ examples: [1] })),
    character: Type.Optional(Type.String({ examples: ['Some Character Name'] })),
    creditId: Type.Optional(Type.String()),
    gender: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String({ examples: ['Some Persons Name'] })),
    order: Type.Optional(Type.Number()),
    profilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Cast' },
)

export type Cast = Static<typeof CastSchema>

export const CrewSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [123] })),
    creditId: Type.Optional(Type.String()),
    gender: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String({ examples: ['Some Persons Name'] })),
    job: Type.Optional(Type.String()),
    department: Type.Optional(Type.String()),
    profilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Crew' },
)

export type Crew = Static<typeof CrewSchema>

export const ExternalIdsSchema = Type.Object(
  {
    facebookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    freebaseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    freebaseMid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instagramId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tvdbId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    tvrageId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    twitterId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ExternalIds' },
)

export type ExternalIds = Static<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = Type.Object(
  {
    displayPriority: Type.Optional(Type.Number()),
    logoPath: Type.Optional(Type.String()),
    id: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'WatchProviderDetails' },
)

export type WatchProviderDetails = Static<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = Type.Array(
  Type.Object({
    iso_3166_1: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    buy: Type.Optional(Type.Array(WatchProviderDetailsSchema)),
    flatrate: Type.Optional(Type.Any()),
  }),
  { ref: 'WatchProviders' },
)

export type WatchProviders = Static<typeof WatchProvidersSchema>

export const MovieDetailsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [123], readOnly: true })),
    imdbId: Type.Optional(Type.String({ examples: ['tt123'] })),
    adult: Type.Optional(Type.Boolean()),
    backdropPath: Type.Optional(Type.String()),
    posterPath: Type.Optional(Type.String()),
    budget: Type.Optional(Type.Number({ examples: [1000000] })),
    genres: Type.Optional(Type.Array(GenreSchema)),
    homepage: Type.Optional(Type.String()),
    relatedVideos: Type.Optional(Type.Array(RelatedVideoSchema)),
    originalLanguage: Type.Optional(Type.String()),
    originalTitle: Type.Optional(Type.String()),
    overview: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.Number()),
    productionCompanies: Type.Optional(Type.Array(ProductionCompanySchema)),
    productionCountries: Type.Optional(
      Type.Array(
        Type.Object({
          iso_3166_1: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    releaseDate: Type.Optional(Type.String()),
    releases: Type.Optional(
      Type.Object({
        results: Type.Optional(
          Type.Array(
            Type.Object({
              iso_3166_1: Type.Optional(Type.String({ examples: ['US'] })),
              rating: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              release_dates: Type.Optional(
                Type.Array(
                  Type.Object({
                    certification: Type.Optional(Type.String({ examples: ['PG-13'] })),
                    iso_639_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    note: Type.Optional(
                      Type.Union([Type.String({ examples: ['Blu ray'] }), Type.Null()]),
                    ),
                    release_date: Type.Optional(
                      Type.String({ examples: ['2017-07-12T00:00:00.000Z'] }),
                    ),
                    type: Type.Optional(Type.Number({ examples: [1] })),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    revenue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    runtime: Type.Optional(Type.Number()),
    spokenLanguages: Type.Optional(Type.Array(SpokenLanguageSchema)),
    status: Type.Optional(Type.String()),
    tagline: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    video: Type.Optional(Type.Boolean()),
    voteAverage: Type.Optional(Type.Number()),
    voteCount: Type.Optional(Type.Number()),
    credits: Type.Optional(
      Type.Object({
        cast: Type.Optional(Type.Array(CastSchema)),
        crew: Type.Optional(Type.Array(CrewSchema)),
      }),
    ),
    collection: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Number({ examples: [1] })),
        name: Type.Optional(Type.String({ examples: ['A collection'] })),
        posterPath: Type.Optional(Type.String()),
        backdropPath: Type.Optional(Type.String()),
      }),
    ),
    externalIds: Type.Optional(ExternalIdsSchema),
    mediaInfo: Type.Optional(MediaInfoSchema),
    watchProviders: Type.Optional(Type.Array(WatchProvidersSchema)),
  },
  { ref: 'MovieDetails' },
)

export type MovieDetails = Static<typeof MovieDetailsSchema>

export const EpisodeSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeNumber: Type.Optional(Type.Number()),
    overview: Type.Optional(Type.String()),
    productionCode: Type.Optional(Type.String()),
    seasonNumber: Type.Optional(Type.Number()),
    showId: Type.Optional(Type.Number()),
    stillPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    voteAverage: Type.Optional(Type.Number()),
    voteCount: Type.Optional(Type.Number()),
  },
  { ref: 'Episode' },
)

export type Episode = Static<typeof EpisodeSchema>

export const SeasonSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeCount: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    overview: Type.Optional(Type.String()),
    posterPath: Type.Optional(Type.String()),
    seasonNumber: Type.Optional(Type.Number()),
    episodes: Type.Optional(Type.Array(EpisodeSchema)),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const KeywordSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['anime'] })),
  },
  { ref: 'Keyword' },
)

export type Keyword = Static<typeof KeywordSchema>

export const TvDetailsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [123] })),
    backdropPath: Type.Optional(Type.String()),
    posterPath: Type.Optional(Type.String()),
    contentRatings: Type.Optional(
      Type.Object({
        results: Type.Optional(
          Type.Array(
            Type.Object({
              iso_3166_1: Type.Optional(Type.String({ examples: ['US'] })),
              rating: Type.Optional(Type.String({ examples: ['TV-14'] })),
            }),
          ),
        ),
      }),
    ),
    createdBy: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Number()),
          name: Type.Optional(Type.String()),
          gender: Type.Optional(Type.Number()),
          profilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    episodeRunTime: Type.Optional(Type.Array(Type.Number())),
    firstAirDate: Type.Optional(Type.String()),
    genres: Type.Optional(Type.Array(GenreSchema)),
    homepage: Type.Optional(Type.String()),
    inProduction: Type.Optional(Type.Boolean()),
    languages: Type.Optional(Type.Array(Type.String())),
    lastAirDate: Type.Optional(Type.String()),
    lastEpisodeToAir: Type.Optional(EpisodeSchema),
    name: Type.Optional(Type.String()),
    nextEpisodeToAir: Type.Optional(EpisodeSchema),
    networks: Type.Optional(Type.Array(ProductionCompanySchema)),
    numberOfEpisodes: Type.Optional(Type.Number()),
    numberOfSeason: Type.Optional(Type.Number()),
    originCountry: Type.Optional(Type.Array(Type.String())),
    originalLanguage: Type.Optional(Type.String()),
    originalName: Type.Optional(Type.String()),
    overview: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.Number()),
    productionCompanies: Type.Optional(Type.Array(ProductionCompanySchema)),
    productionCountries: Type.Optional(
      Type.Array(
        Type.Object({
          iso_3166_1: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    spokenLanguages: Type.Optional(Type.Array(SpokenLanguageSchema)),
    seasons: Type.Optional(Type.Array(SeasonSchema)),
    status: Type.Optional(Type.String()),
    tagline: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    voteAverage: Type.Optional(Type.Number()),
    voteCount: Type.Optional(Type.Number()),
    credits: Type.Optional(
      Type.Object({
        cast: Type.Optional(Type.Array(CastSchema)),
        crew: Type.Optional(Type.Array(CrewSchema)),
      }),
    ),
    externalIds: Type.Optional(ExternalIdsSchema),
    keywords: Type.Optional(Type.Array(KeywordSchema)),
    mediaInfo: Type.Optional(MediaInfoSchema),
    watchProviders: Type.Optional(Type.Array(WatchProvidersSchema)),
  },
  { ref: 'TvDetails' },
)

export type TvDetails = Static<typeof TvDetailsSchema>

export const ServiceProfileSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['720p/1080p'] })),
  },
  { ref: 'ServiceProfile' },
)

export type ServiceProfile = Static<typeof ServiceProfileSchema>

export const PageInfoSchema = Type.Object(
  {
    page: Type.Optional(Type.Number({ examples: [1] })),
    pages: Type.Optional(Type.Number({ examples: [10] })),
    results: Type.Optional(Type.Number({ examples: [100] })),
  },
  { ref: 'PageInfo' },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const DiscordSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        botUsername: Type.Optional(Type.String()),
        botAvatarUrl: Type.Optional(Type.String()),
        webhookUrl: Type.Optional(Type.String()),
        enableMentions: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'DiscordSettings' },
)

export type DiscordSettings = Static<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(Type.Object({ webhookUrl: Type.Optional(Type.String()) })),
  },
  { ref: 'SlackSettings' },
)

export type SlackSettings = Static<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
  },
  { ref: 'WebPushSettings' },
)

export type WebPushSettings = Static<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        webhookUrl: Type.Optional(Type.String()),
        authHeader: Type.Optional(Type.String()),
        jsonPayload: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'WebhookSettings' },
)

export type WebhookSettings = Static<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        botUsername: Type.Optional(Type.String()),
        botAPI: Type.Optional(Type.String()),
        chatId: Type.Optional(Type.String()),
        sendSilently: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'TelegramSettings' },
)

export type TelegramSettings = Static<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        accessToken: Type.Optional(Type.String()),
        channelTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
  },
  { ref: 'PushbulletSettings' },
)

export type PushbulletSettings = Static<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        accessToken: Type.Optional(Type.String()),
        userToken: Type.Optional(Type.String()),
        sound: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'PushoverSettings' },
)

export type PushoverSettings = Static<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({ url: Type.Optional(Type.String()), token: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'GotifySettings' },
)

export type GotifySettings = Static<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        webhookUrl: Type.Optional(Type.String()),
        profileName: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'LunaSeaSettings' },
)

export type LunaSeaSettings = Static<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ examples: [false] })),
    types: Type.Optional(Type.Number({ examples: [2] })),
    options: Type.Optional(
      Type.Object({
        emailFrom: Type.Optional(Type.String({ examples: ['no-reply@example.com'] })),
        senderName: Type.Optional(Type.String({ examples: ['Overseerr'] })),
        smtpHost: Type.Optional(Type.String({ examples: ['127.0.0.1'] })),
        smtpPort: Type.Optional(Type.Number({ examples: [465] })),
        secure: Type.Optional(Type.Boolean({ examples: [false] })),
        ignoreTls: Type.Optional(Type.Boolean({ examples: [false] })),
        requireTls: Type.Optional(Type.Boolean({ examples: [false] })),
        authUser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        authPass: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        allowSelfSigned: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
  },
  { ref: 'NotificationEmailSettings' },
)

export type NotificationEmailSettings = Static<typeof NotificationEmailSettingsSchema>

export const JobSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['job-name'] })),
    type: Type.Optional(Type.Union([Type.Literal('process'), Type.Literal('command')])),
    interval: Type.Optional(
      Type.Union([Type.Literal('short'), Type.Literal('long'), Type.Literal('fixed')]),
    ),
    name: Type.Optional(Type.String({ examples: ['A Job Name'] })),
    nextExecutionTime: Type.Optional(Type.String({ examples: ['2020-09-02T05:02:23.000Z'] })),
    running: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const PersonDetailsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    name: Type.Optional(Type.String()),
    deathday: Type.Optional(Type.String()),
    knownForDepartment: Type.Optional(Type.String()),
    alsoKnownAs: Type.Optional(Type.Array(Type.String())),
    gender: Type.Optional(Type.String()),
    biography: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.String()),
    placeOfBirth: Type.Optional(Type.String()),
    profilePath: Type.Optional(Type.String()),
    adult: Type.Optional(Type.Boolean()),
    imdbId: Type.Optional(Type.String()),
    homepage: Type.Optional(Type.String()),
  },
  { ref: 'PersonDetails' },
)

export type PersonDetails = Static<typeof PersonDetailsSchema>

export const CreditCastSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    originalLanguage: Type.Optional(Type.String()),
    episodeCount: Type.Optional(Type.Number()),
    overview: Type.Optional(Type.String()),
    originCountry: Type.Optional(Type.Array(Type.String())),
    originalName: Type.Optional(Type.String()),
    voteCount: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    mediaType: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.Number()),
    creditId: Type.Optional(Type.String()),
    backdropPath: Type.Optional(Type.String()),
    firstAirDate: Type.Optional(Type.String()),
    voteAverage: Type.Optional(Type.Number()),
    genreIds: Type.Optional(Type.Array(Type.Number())),
    posterPath: Type.Optional(Type.String()),
    originalTitle: Type.Optional(Type.String()),
    video: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
    adult: Type.Optional(Type.Boolean()),
    releaseDate: Type.Optional(Type.String()),
    character: Type.Optional(Type.String()),
    mediaInfo: Type.Optional(MediaInfoSchema),
  },
  { ref: 'CreditCast' },
)

export type CreditCast = Static<typeof CreditCastSchema>

export const CreditCrewSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    originalLanguage: Type.Optional(Type.String()),
    episodeCount: Type.Optional(Type.Number()),
    overview: Type.Optional(Type.String()),
    originCountry: Type.Optional(Type.Array(Type.String())),
    originalName: Type.Optional(Type.String()),
    voteCount: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    mediaType: Type.Optional(Type.String()),
    popularity: Type.Optional(Type.Number()),
    creditId: Type.Optional(Type.String()),
    backdropPath: Type.Optional(Type.String()),
    firstAirDate: Type.Optional(Type.String()),
    voteAverage: Type.Optional(Type.Number()),
    genreIds: Type.Optional(Type.Array(Type.Number())),
    posterPath: Type.Optional(Type.String()),
    originalTitle: Type.Optional(Type.String()),
    video: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
    adult: Type.Optional(Type.Boolean()),
    releaseDate: Type.Optional(Type.String()),
    department: Type.Optional(Type.String()),
    job: Type.Optional(Type.String()),
    mediaInfo: Type.Optional(MediaInfoSchema),
  },
  { ref: 'CreditCrew' },
)

export type CreditCrew = Static<typeof CreditCrewSchema>

export const CollectionSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [123] })),
    name: Type.Optional(Type.String({ examples: ['A Movie Collection'] })),
    overview: Type.Optional(Type.String({ examples: ['Overview of collection'] })),
    posterPath: Type.Optional(Type.String()),
    backdropPath: Type.Optional(Type.String()),
    parts: Type.Optional(Type.Array(MovieResultSchema)),
  },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const SonarrSeriesSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ examples: ['COVID-25'] })),
    sortTitle: Type.Optional(Type.String({ examples: ['covid 25'] })),
    seasonCount: Type.Optional(Type.Number({ examples: [1] })),
    status: Type.Optional(Type.String({ examples: ['upcoming'] })),
    overview: Type.Optional(
      Type.String({ examples: ['The thread is picked up again by Marianne Schmidt which ...'] }),
    ),
    network: Type.Optional(Type.String({ examples: ['CBS'] })),
    airTime: Type.Optional(Type.String({ examples: ['02:15'] })),
    images: Type.Optional(
      Type.Array(
        Type.Object({
          coverType: Type.Optional(Type.String({ examples: ['banner'] })),
          url: Type.Optional(
            Type.String({
              examples: [
                '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
              ],
            }),
          ),
        }),
      ),
    ),
    remotePoster: Type.Optional(
      Type.String({ examples: ['https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg'] }),
    ),
    seasons: Type.Optional(
      Type.Array(
        Type.Object({
          seasonNumber: Type.Optional(Type.Number({ examples: [1] })),
          monitored: Type.Optional(Type.Boolean({ examples: [true] })),
        }),
      ),
    ),
    year: Type.Optional(Type.Number({ examples: [2015] })),
    path: Type.Optional(Type.String()),
    profileId: Type.Optional(Type.Number()),
    languageProfileId: Type.Optional(Type.Number()),
    seasonFolder: Type.Optional(Type.Boolean()),
    monitored: Type.Optional(Type.Boolean()),
    useSceneNumbering: Type.Optional(Type.Boolean()),
    runtime: Type.Optional(Type.Number()),
    tvdbId: Type.Optional(Type.Number({ examples: [12345] })),
    tvRageId: Type.Optional(Type.Number()),
    tvMazeId: Type.Optional(Type.Number()),
    firstAired: Type.Optional(Type.String()),
    lastInfoSync: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesType: Type.Optional(Type.String()),
    cleanTitle: Type.Optional(Type.String()),
    imdbId: Type.Optional(Type.String()),
    titleSlug: Type.Optional(Type.String()),
    certification: Type.Optional(Type.String()),
    genres: Type.Optional(Type.Array(Type.String())),
    tags: Type.Optional(Type.Array(Type.String())),
    added: Type.Optional(Type.String()),
    ratings: Type.Optional(
      Type.Array(
        Type.Object({ votes: Type.Optional(Type.Number()), value: Type.Optional(Type.Number()) }),
      ),
    ),
    qualityProfileId: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    addOptions: Type.Optional(
      Type.Array(
        Type.Object({
          ignoreEpisodesWithFiles: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          ignoreEpisodesWithoutFiles: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          searchForMissingEpisodes: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        }),
      ),
    ),
  },
  { ref: 'SonarrSeries' },
)

export type SonarrSeries = Static<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = Type.Object(
  {
    discord: Type.Optional(Type.Number()),
    email: Type.Optional(Type.Number()),
    pushbullet: Type.Optional(Type.Number()),
    pushover: Type.Optional(Type.Number()),
    slack: Type.Optional(Type.Number()),
    telegram: Type.Optional(Type.Number()),
    webhook: Type.Optional(Type.Number()),
    webpush: Type.Optional(Type.Number()),
  },
  { ref: 'NotificationAgentTypes' },
)

export type NotificationAgentTypes = Static<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = Type.Object(
  {
    notificationTypes: Type.Optional(NotificationAgentTypesSchema),
    emailEnabled: Type.Optional(Type.Boolean()),
    pgpKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discordEnabled: Type.Optional(Type.Boolean()),
    discordEnabledTypes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    discordId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pushbulletAccessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pushoverApplicationToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pushoverUserKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pushoverSound: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    telegramEnabled: Type.Optional(Type.Boolean()),
    telegramBotUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    telegramChatId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    telegramSendSilently: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'UserSettingsNotifications' },
)

export type UserSettingsNotifications = Static<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    user: Type.Optional(UserSchema),
    message: Type.Optional(Type.String({ examples: ['A comment'] })),
  },
  { ref: 'IssueComment' },
)

export type IssueComment = Static<typeof IssueCommentSchema>

export const IssueSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    issueType: Type.Optional(Type.Number({ examples: [1] })),
    media: Type.Optional(MediaInfoSchema),
    createdBy: Type.Optional(UserSchema),
    modifiedBy: Type.Optional(UserSchema),
    comments: Type.Optional(Type.Array(IssueCommentSchema)),
  },
  { ref: 'Issue' },
)

export type Issue = Static<typeof IssueSchema>

export const DiscoverSliderSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ examples: [1] })),
    type: Type.Number({ examples: [1] }),
    title: Type.Union([Type.String(), Type.Null()]),
    isBuiltIn: Type.Optional(Type.Boolean()),
    enabled: Type.Boolean(),
    data: Type.Union([Type.String({ examples: ['1234'] }), Type.Null()]),
  },
  { ref: 'DiscoverSlider' },
)

export type DiscoverSlider = Static<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = Type.Object(
  {
    iso_3166_1: Type.Optional(Type.String()),
    english_name: Type.Optional(Type.String()),
    native_name: Type.Optional(Type.String()),
  },
  { ref: 'WatchProviderRegion' },
)

export type WatchProviderRegion = Static<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }
