import { Effect, Schema } from 'effect'

export const UserSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1], readOnly: true }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['hey@itsme.com'], readOnly: true }),
  username: Schema.optionalKey(Schema.String),
  plexToken: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  plexUsername: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  userType: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1], readOnly: true }),
  ),
  permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  avatar: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  createdAt: Schema.String.annotate({
    jsonSchemaExamples: ['2020-09-02T05:02:23.000Z'],
    readOnly: true,
  }),
  updatedAt: Schema.String.annotate({
    jsonSchemaExamples: ['2020-09-02T05:02:23.000Z'],
    readOnly: true,
  }),
  requestCount: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [5], readOnly: true }),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserSettingsSchema = Schema.Struct({
  locale: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  originalLanguage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserSettings' })

export type UserSettings = Schema.Schema.Type<typeof UserSettingsSchema>

export const MainSettingsSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  appLanguage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
  applicationTitle: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Overseerr'] }),
  ),
  applicationUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://os.example.com'] }),
  ),
  trustProxy: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  csrfProtection: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  hideAvailable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  partialRequestsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  localLogin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  newPlexLogin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  defaultPermissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [32] })),
}).annotate({ identifier: 'MainSettings' })

export type MainSettings = Schema.Schema.Type<typeof MainSettingsSchema>

export const PlexLibrarySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String.annotate({ jsonSchemaExamples: ['Movies'] }),
  enabled: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
}).annotate({ identifier: 'PlexLibrary' })

export type PlexLibrary = Schema.Schema.Type<typeof PlexLibrarySchema>

export const PlexSettingsSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Main Server'], readOnly: true }),
  machineId: Schema.String.annotate({ jsonSchemaExamples: ['1234123412341234'], readOnly: true }),
  ip: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  port: Schema.Number.annotate({ jsonSchemaExamples: [32400] }),
  useSsl: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema).annotate({ readOnly: true })),
  webAppUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['https://app.plex.tv/desktop'] }),
  ),
}).annotate({ identifier: 'PlexSettings' })

export type PlexSettings = Schema.Schema.Type<typeof PlexSettingsSchema>

export const PlexConnectionSchema = Schema.Struct({
  protocol: Schema.String.annotate({ jsonSchemaExamples: ['https'] }),
  address: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  port: Schema.Number.annotate({ jsonSchemaExamples: [32400] }),
  uri: Schema.String.annotate({
    jsonSchemaExamples: ['https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400'],
  }),
  local: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
}).annotate({ identifier: 'PlexConnection' })

export type PlexConnection = Schema.Schema.Type<typeof PlexConnectionSchema>

export const PlexDeviceSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['My Plex Server'] }),
  product: Schema.String.annotate({ jsonSchemaExamples: ['Plex Media Server'] }),
  productVersion: Schema.String.annotate({ jsonSchemaExamples: ['1.21'] }),
  platform: Schema.String.annotate({ jsonSchemaExamples: ['Linux'] }),
  platformVersion: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['default/linux/amd64/17.1/systemd'] }),
  ),
  device: Schema.String.annotate({ jsonSchemaExamples: ['PC'] }),
  clientIdentifier: Schema.String.annotate({
    jsonSchemaExamples: ['85a943ce-a0cc-4d2a-a4ec-f74f06e40feb'],
  }),
  createdAt: Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'] }),
  lastSeenAt: Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'] }),
  provides: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['server'] })),
  owned: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  ownerID: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
  home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  sourceTitle: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['xyzabc'] })),
  accessToken: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['supersecretaccesstoken'] }),
  ),
  publicAddress: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] })),
  httpsRequired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  synced: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  relay: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  dnsRebindingProtection: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  natLoopbackSupported: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  publicAddressMatches: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  presence: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  connection: Schema.Array(PlexConnectionSchema),
}).annotate({ identifier: 'PlexDevice' })

export type PlexDevice = Schema.Schema.Type<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['tautulli.example.com'] }),
  ),
  port: Schema.optionalKey(Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [8181] })),
  useSsl: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  externalUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'TautulliSettings' })

export type TautulliSettings = Schema.Schema.Type<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0], readOnly: true })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Radarr Main'] }),
  hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
  apiKey: Schema.String.annotate({ jsonSchemaExamples: ['exampleapikey'] }),
  useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  baseUrl: Schema.optionalKey(Schema.String),
  activeProfileId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  activeProfileName: Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] }),
  activeDirectory: Schema.String.annotate({ jsonSchemaExamples: ['/movies'] }),
  is4k: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  minimumAvailability: Schema.String.annotate({ jsonSchemaExamples: ['In Cinema'] }),
  isDefault: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  externalUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['http://radarr.example.com'] }),
  ),
  syncEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  preventSearch: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ identifier: 'RadarrSettings' })

export type RadarrSettings = Schema.Schema.Type<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0], readOnly: true })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Sonarr Main'] }),
  hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
  apiKey: Schema.String.annotate({ jsonSchemaExamples: ['exampleapikey'] }),
  useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  baseUrl: Schema.optionalKey(Schema.String),
  activeProfileId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  activeProfileName: Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] }),
  activeDirectory: Schema.String.annotate({ jsonSchemaExamples: ['/tv/'] }),
  activeLanguageProfileId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  activeAnimeProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  activeAnimeLanguageProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  activeAnimeProfileName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['720p/1080p'] }),
  ),
  activeAnimeDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is4k: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  enableSeasonFolders: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  isDefault: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  externalUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['http://radarr.example.com'] }),
  ),
  syncEnabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  preventSearch: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ identifier: 'SonarrSettings' })

export type SonarrSettings = Schema.Schema.Type<typeof SonarrSettingsSchema>

export const ServarrTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A Label'] })),
}).annotate({ identifier: 'ServarrTag' })

export type ServarrTag = Schema.Schema.Type<typeof ServarrTagSchema>

export const PublicSettingsSchema = Schema.Struct({
  initialized: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ identifier: 'PublicSettings' })

export type PublicSettings = Schema.Schema.Type<typeof PublicSettingsSchema>

type MediaInfoType = {
  id?: number
  tmdbId?: number
  tvdbId?: number | null
  status?: number
  requests?: readonly Schema.Schema.Type<typeof MediaRequestSchema>[]
  createdAt?: string
  updatedAt?: string
}

export const MediaInfoSchema: Schema.Codec<MediaInfoType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  tmdbId: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  tvdbId: Schema.optionalKey(Schema.NullOr(Schema.Number).annotate({ readOnly: true })),
  status: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
      jsonSchemaExamples: [0],
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => MediaRequestSchema)).annotate({ readOnly: true }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
  ),
}).annotate({ identifier: 'MediaInfo' })

export type MediaInfo = Schema.Schema.Type<typeof MediaInfoSchema>

type MediaRequestType = {
  id: number
  status: number
  media?: Schema.Schema.Type<typeof MediaInfoSchema>
  createdAt?: string
  updatedAt?: string
  requestedBy?: Schema.Schema.Type<typeof UserSchema>
  modifiedBy?: Schema.Schema.Type<typeof UserSchema> | (string | null)
  is4k?: boolean
  serverId?: number
  profileId?: number
  rootFolder?: string
}

export const MediaRequestSchema: Schema.Codec<MediaRequestType, unknown> = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [123], readOnly: true }),
  status: Schema.Number.annotate({
    description: 'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
    jsonSchemaExamples: [0],
    readOnly: true,
  }),
  media: Schema.optionalKey(Schema.suspend(() => MediaInfoSchema)),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
  ),
  requestedBy: Schema.optionalKey(UserSchema),
  modifiedBy: Schema.optionalKey(Schema.Union([UserSchema, Schema.NullOr(Schema.String)])),
  is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  serverId: Schema.optionalKey(Schema.Number),
  profileId: Schema.optionalKey(Schema.Number),
  rootFolder: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MediaRequest' })

export type MediaRequest = Schema.Schema.Type<typeof MediaRequestSchema>

export const MovieResultSchema = Schema.Struct({
  id: Schema.Number.annotate({ jsonSchemaExamples: [1234] }),
  mediaType: Schema.String,
  popularity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  posterPath: Schema.optionalKey(Schema.String),
  backdropPath: Schema.optionalKey(Schema.String),
  voteCount: Schema.optionalKey(Schema.Number),
  voteAverage: Schema.optionalKey(Schema.Number),
  genreIds: Schema.optionalKey(Schema.Array(Schema.Number)),
  overview: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Overview of the movie'] }),
  ),
  originalLanguage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Movie Title'] }),
  originalTitle: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Original Movie Title'] }),
  ),
  releaseDate: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  video: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
}).annotate({ identifier: 'MovieResult' })

export type MovieResult = Schema.Schema.Type<typeof MovieResultSchema>

export const TvResultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1234] })),
  mediaType: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  posterPath: Schema.optionalKey(Schema.String),
  backdropPath: Schema.optionalKey(Schema.String),
  voteCount: Schema.optionalKey(Schema.Number),
  voteAverage: Schema.optionalKey(Schema.Number),
  genreIds: Schema.optionalKey(Schema.Array(Schema.Number)),
  overview: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Overview of the movie'] }),
  ),
  originalLanguage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TV Show Name'] })),
  originalName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Original TV Show Name'] }),
  ),
  originCountry: Schema.optionalKey(Schema.Array(Schema.String)),
  firstAirDate: Schema.optionalKey(Schema.String),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
}).annotate({ identifier: 'TvResult' })

export type TvResult = Schema.Schema.Type<typeof TvResultSchema>

export const PersonResultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12345] })),
  profilePath: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  mediaType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('person'))),
  knownFor: Schema.optionalKey(Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema]))),
}).annotate({ identifier: 'PersonResult' })

export type PersonResult = Schema.Schema.Type<typeof PersonResultSchema>

export const GenreSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Adventure'] })),
}).annotate({ identifier: 'Genre' })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const CompanySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logo_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Company' })

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ProductionCompanySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  originCountry: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProductionCompany' })

export type ProductionCompany = Schema.Schema.Type<typeof ProductionCompanySchema>

export const NetworkSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  originCountry: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Network' })

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const RelatedVideoSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://www.youtube.com/watch?v=9qhL2_UxXM0/'],
    }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['9qhL2_UxXM0'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Trailer for some movie (1978)'] }),
  ),
  size: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1080] })),
  type: Schema.optionalKey(
    Schema.Literals([
      'Clip',
      'Teaser',
      'Trailer',
      'Featurette',
      'Opening Credits',
      'Behind the Scenes',
      'Bloopers',
    ]).annotate({ jsonSchemaExamples: ['Trailer'] }),
  ),
  site: Schema.optionalKey(Schema.Literal('YouTube')),
}).annotate({ identifier: 'RelatedVideo' })

export type RelatedVideo = Schema.Schema.Type<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = Schema.Struct({
  englishName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['English'] }),
  ),
  iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
}).annotate({ identifier: 'SpokenLanguage' })

export type SpokenLanguage = Schema.Schema.Type<typeof SpokenLanguageSchema>

export const CastSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
  castId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  character: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Some Character Name'] }),
  ),
  creditId: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Some Persons Name'] })),
  order: Schema.optionalKey(Schema.Number),
  profilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Cast' })

export type Cast = Schema.Schema.Type<typeof CastSchema>

export const CrewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
  creditId: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Some Persons Name'] })),
  job: Schema.optionalKey(Schema.String),
  department: Schema.optionalKey(Schema.String),
  profilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Crew' })

export type Crew = Schema.Schema.Type<typeof CrewSchema>

export const ExternalIdsSchema = Schema.Struct({
  facebookId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  freebaseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  freebaseMid: Schema.optionalKey(Schema.NullOr(Schema.String)),
  imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  instagramId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tvdbId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  tvrageId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  twitterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ExternalIds' })

export type ExternalIds = Schema.Schema.Type<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = Schema.Struct({
  displayPriority: Schema.optionalKey(Schema.Number),
  logoPath: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WatchProviderDetails' })

export type WatchProviderDetails = Schema.Schema.Type<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = Schema.Array(
  Schema.Struct({
    iso_3166_1: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    buy: Schema.optionalKey(Schema.Array(WatchProviderDetailsSchema)),
    flatrate: Schema.optionalKey(Schema.Unknown),
  }),
).annotate({ identifier: 'WatchProviders' })

export type WatchProviders = Schema.Schema.Type<typeof WatchProvidersSchema>

export const MovieDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123], readOnly: true })),
  imdbId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tt123'] })),
  adult: Schema.optionalKey(Schema.Boolean),
  backdropPath: Schema.optionalKey(Schema.String),
  posterPath: Schema.optionalKey(Schema.String),
  budget: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000000] })),
  genres: Schema.optionalKey(Schema.Array(GenreSchema)),
  homepage: Schema.optionalKey(Schema.String),
  relatedVideos: Schema.optionalKey(Schema.Array(RelatedVideoSchema)),
  originalLanguage: Schema.optionalKey(Schema.String),
  originalTitle: Schema.optionalKey(Schema.String),
  overview: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.Number),
  productionCompanies: Schema.optionalKey(Schema.Array(ProductionCompanySchema)),
  productionCountries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        iso_3166_1: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  releaseDate: Schema.optionalKey(Schema.String),
  releases: Schema.optionalKey(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
            rating: Schema.optionalKey(Schema.NullOr(Schema.String)),
            release_dates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  certification: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PG-13'] }),
                  ),
                  iso_639_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  note: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Blu ray'] }),
                  ),
                  release_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2017-07-12T00:00:00.000Z'] }),
                  ),
                  type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  revenue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  runtime: Schema.optionalKey(Schema.Number),
  spokenLanguages: Schema.optionalKey(Schema.Array(SpokenLanguageSchema)),
  status: Schema.optionalKey(Schema.String),
  tagline: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  video: Schema.optionalKey(Schema.Boolean),
  voteAverage: Schema.optionalKey(Schema.Number),
  voteCount: Schema.optionalKey(Schema.Number),
  credits: Schema.optionalKey(
    Schema.Struct({
      cast: Schema.optionalKey(Schema.Array(CastSchema)),
      crew: Schema.optionalKey(Schema.Array(CrewSchema)),
    }),
  ),
  collection: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A collection'] })),
      posterPath: Schema.optionalKey(Schema.String),
      backdropPath: Schema.optionalKey(Schema.String),
    }),
  ),
  externalIds: Schema.optionalKey(ExternalIdsSchema),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
  watchProviders: Schema.optionalKey(Schema.Array(WatchProvidersSchema)),
}).annotate({ identifier: 'MovieDetails' })

export type MovieDetails = Schema.Schema.Type<typeof MovieDetailsSchema>

export const EpisodeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  episodeNumber: Schema.optionalKey(Schema.Number),
  overview: Schema.optionalKey(Schema.String),
  productionCode: Schema.optionalKey(Schema.String),
  seasonNumber: Schema.optionalKey(Schema.Number),
  showId: Schema.optionalKey(Schema.Number),
  stillPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  voteAverage: Schema.optionalKey(Schema.Number),
  voteCount: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Episode' })

export type Episode = Schema.Schema.Type<typeof EpisodeSchema>

export const SeasonSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  episodeCount: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  overview: Schema.optionalKey(Schema.String),
  posterPath: Schema.optionalKey(Schema.String),
  seasonNumber: Schema.optionalKey(Schema.Number),
  episodes: Schema.optionalKey(Schema.Array(EpisodeSchema)),
}).annotate({ identifier: 'Season' })

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const KeywordSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['anime'] })),
}).annotate({ identifier: 'Keyword' })

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const TvDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
  backdropPath: Schema.optionalKey(Schema.String),
  posterPath: Schema.optionalKey(Schema.String),
  contentRatings: Schema.optionalKey(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
            rating: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TV-14'] })),
          }),
        ),
      ),
    }),
  ),
  createdBy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(Schema.String),
        gender: Schema.optionalKey(Schema.Number),
        profilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  episodeRunTime: Schema.optionalKey(Schema.Array(Schema.Number)),
  firstAirDate: Schema.optionalKey(Schema.String),
  genres: Schema.optionalKey(Schema.Array(GenreSchema)),
  homepage: Schema.optionalKey(Schema.String),
  inProduction: Schema.optionalKey(Schema.Boolean),
  languages: Schema.optionalKey(Schema.Array(Schema.String)),
  lastAirDate: Schema.optionalKey(Schema.String),
  lastEpisodeToAir: Schema.optionalKey(EpisodeSchema),
  name: Schema.optionalKey(Schema.String),
  nextEpisodeToAir: Schema.optionalKey(EpisodeSchema),
  networks: Schema.optionalKey(Schema.Array(ProductionCompanySchema)),
  numberOfEpisodes: Schema.optionalKey(Schema.Number),
  numberOfSeason: Schema.optionalKey(Schema.Number),
  originCountry: Schema.optionalKey(Schema.Array(Schema.String)),
  originalLanguage: Schema.optionalKey(Schema.String),
  originalName: Schema.optionalKey(Schema.String),
  overview: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.Number),
  productionCompanies: Schema.optionalKey(Schema.Array(ProductionCompanySchema)),
  productionCountries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        iso_3166_1: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  spokenLanguages: Schema.optionalKey(Schema.Array(SpokenLanguageSchema)),
  seasons: Schema.optionalKey(Schema.Array(SeasonSchema)),
  status: Schema.optionalKey(Schema.String),
  tagline: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  voteAverage: Schema.optionalKey(Schema.Number),
  voteCount: Schema.optionalKey(Schema.Number),
  credits: Schema.optionalKey(
    Schema.Struct({
      cast: Schema.optionalKey(Schema.Array(CastSchema)),
      crew: Schema.optionalKey(Schema.Array(CrewSchema)),
    }),
  ),
  externalIds: Schema.optionalKey(ExternalIdsSchema),
  keywords: Schema.optionalKey(Schema.Array(KeywordSchema)),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
  watchProviders: Schema.optionalKey(Schema.Array(WatchProvidersSchema)),
}).annotate({ identifier: 'TvDetails' })

export type TvDetails = Schema.Schema.Type<typeof TvDetailsSchema>

export const ServiceProfileSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] })),
}).annotate({ identifier: 'ServiceProfile' })

export type ServiceProfile = Schema.Schema.Type<typeof ServiceProfileSchema>

export const PageInfoSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  pages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  results: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
}).annotate({ identifier: 'PageInfo' })

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const DiscordSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      botUsername: Schema.optionalKey(Schema.String),
      botAvatarUrl: Schema.optionalKey(Schema.String),
      webhookUrl: Schema.optionalKey(Schema.String),
      enableMentions: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'DiscordSettings' })

export type DiscordSettings = Schema.Schema.Type<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(Schema.Struct({ webhookUrl: Schema.optionalKey(Schema.String) })),
}).annotate({ identifier: 'SlackSettings' })

export type SlackSettings = Schema.Schema.Type<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
}).annotate({ identifier: 'WebPushSettings' })

export type WebPushSettings = Schema.Schema.Type<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      webhookUrl: Schema.optionalKey(Schema.String),
      authHeader: Schema.optionalKey(Schema.String),
      jsonPayload: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'WebhookSettings' })

export type WebhookSettings = Schema.Schema.Type<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      botUsername: Schema.optionalKey(Schema.String),
      botAPI: Schema.optionalKey(Schema.String),
      chatId: Schema.optionalKey(Schema.String),
      sendSilently: Schema.optionalKey(Schema.Boolean),
    }),
  ),
}).annotate({ identifier: 'TelegramSettings' })

export type TelegramSettings = Schema.Schema.Type<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      accessToken: Schema.optionalKey(Schema.String),
      channelTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
}).annotate({ identifier: 'PushbulletSettings' })

export type PushbulletSettings = Schema.Schema.Type<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      accessToken: Schema.optionalKey(Schema.String),
      userToken: Schema.optionalKey(Schema.String),
      sound: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'PushoverSettings' })

export type PushoverSettings = Schema.Schema.Type<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'GotifySettings' })

export type GotifySettings = Schema.Schema.Type<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      webhookUrl: Schema.optionalKey(Schema.String),
      profileName: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'LunaSeaSettings' })

export type LunaSeaSettings = Schema.Schema.Type<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(
    Schema.Struct({
      emailFrom: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['no-reply@example.com'] }),
      ),
      senderName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Overseerr'] })),
      smtpHost: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] })),
      smtpPort: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [465] })),
      secure: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      ignoreTls: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      requireTls: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      authUser: Schema.optionalKey(Schema.NullOr(Schema.String)),
      authPass: Schema.optionalKey(Schema.NullOr(Schema.String)),
      allowSelfSigned: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
}).annotate({ identifier: 'NotificationEmailSettings' })

export type NotificationEmailSettings = Schema.Schema.Type<typeof NotificationEmailSettingsSchema>

export const JobSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['job-name'] })),
  type: Schema.optionalKey(Schema.Literals(['process', 'command'])),
  interval: Schema.optionalKey(Schema.Literals(['short', 'long', 'fixed'])),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A Job Name'] })),
  nextExecutionTime: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-02T05:02:23.000Z'] }),
  ),
  running: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ identifier: 'Job' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const PersonDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String),
  deathday: Schema.optionalKey(Schema.String),
  knownForDepartment: Schema.optionalKey(Schema.String),
  alsoKnownAs: Schema.optionalKey(Schema.Array(Schema.String)),
  gender: Schema.optionalKey(Schema.String),
  biography: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.String),
  placeOfBirth: Schema.optionalKey(Schema.String),
  profilePath: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean),
  imdbId: Schema.optionalKey(Schema.String),
  homepage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PersonDetails' })

export type PersonDetails = Schema.Schema.Type<typeof PersonDetailsSchema>

export const CreditCastSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  originalLanguage: Schema.optionalKey(Schema.String),
  episodeCount: Schema.optionalKey(Schema.Number),
  overview: Schema.optionalKey(Schema.String),
  originCountry: Schema.optionalKey(Schema.Array(Schema.String)),
  originalName: Schema.optionalKey(Schema.String),
  voteCount: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  mediaType: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.Number),
  creditId: Schema.optionalKey(Schema.String),
  backdropPath: Schema.optionalKey(Schema.String),
  firstAirDate: Schema.optionalKey(Schema.String),
  voteAverage: Schema.optionalKey(Schema.Number),
  genreIds: Schema.optionalKey(Schema.Array(Schema.Number)),
  posterPath: Schema.optionalKey(Schema.String),
  originalTitle: Schema.optionalKey(Schema.String),
  video: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean),
  releaseDate: Schema.optionalKey(Schema.String),
  character: Schema.optionalKey(Schema.String),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
}).annotate({ identifier: 'CreditCast' })

export type CreditCast = Schema.Schema.Type<typeof CreditCastSchema>

export const CreditCrewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  originalLanguage: Schema.optionalKey(Schema.String),
  episodeCount: Schema.optionalKey(Schema.Number),
  overview: Schema.optionalKey(Schema.String),
  originCountry: Schema.optionalKey(Schema.Array(Schema.String)),
  originalName: Schema.optionalKey(Schema.String),
  voteCount: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  mediaType: Schema.optionalKey(Schema.String),
  popularity: Schema.optionalKey(Schema.Number),
  creditId: Schema.optionalKey(Schema.String),
  backdropPath: Schema.optionalKey(Schema.String),
  firstAirDate: Schema.optionalKey(Schema.String),
  voteAverage: Schema.optionalKey(Schema.Number),
  genreIds: Schema.optionalKey(Schema.Array(Schema.Number)),
  posterPath: Schema.optionalKey(Schema.String),
  originalTitle: Schema.optionalKey(Schema.String),
  video: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean),
  releaseDate: Schema.optionalKey(Schema.String),
  department: Schema.optionalKey(Schema.String),
  job: Schema.optionalKey(Schema.String),
  mediaInfo: Schema.optionalKey(MediaInfoSchema),
}).annotate({ identifier: 'CreditCrew' })

export type CreditCrew = Schema.Schema.Type<typeof CreditCrewSchema>

export const CollectionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A Movie Collection'] })),
  overview: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Overview of collection'] }),
  ),
  posterPath: Schema.optionalKey(Schema.String),
  backdropPath: Schema.optionalKey(Schema.String),
  parts: Schema.optionalKey(Schema.Array(MovieResultSchema)),
}).annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const SonarrSeriesSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COVID-25'] })),
  sortTitle: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['covid 25'] })),
  seasonCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['upcoming'] })),
  overview: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['The thread is picked up again by Marianne Schmidt which ...'],
    }),
  ),
  network: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CBS'] })),
  airTime: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['02:15'] })),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        coverType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['banner'] })),
        url: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
            ],
          }),
        ),
      }),
    ),
  ),
  remotePoster: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg'],
    }),
  ),
  seasons: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        seasonNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
        monitored: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ),
  ),
  year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2015] })),
  path: Schema.optionalKey(Schema.String),
  profileId: Schema.optionalKey(Schema.Number),
  languageProfileId: Schema.optionalKey(Schema.Number),
  seasonFolder: Schema.optionalKey(Schema.Boolean),
  monitored: Schema.optionalKey(Schema.Boolean),
  useSceneNumbering: Schema.optionalKey(Schema.Boolean),
  runtime: Schema.optionalKey(Schema.Number),
  tvdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12345] })),
  tvRageId: Schema.optionalKey(Schema.Number),
  tvMazeId: Schema.optionalKey(Schema.Number),
  firstAired: Schema.optionalKey(Schema.String),
  lastInfoSync: Schema.optionalKey(Schema.NullOr(Schema.String)),
  seriesType: Schema.optionalKey(Schema.String),
  cleanTitle: Schema.optionalKey(Schema.String),
  imdbId: Schema.optionalKey(Schema.String),
  titleSlug: Schema.optionalKey(Schema.String),
  certification: Schema.optionalKey(Schema.String),
  genres: Schema.optionalKey(Schema.Array(Schema.String)),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  added: Schema.optionalKey(Schema.String),
  ratings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        votes: Schema.optionalKey(Schema.Number),
        value: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  qualityProfileId: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  addOptions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ignoreEpisodesWithFiles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        ignoreEpisodesWithoutFiles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        searchForMissingEpisodes: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      }),
    ),
  ),
}).annotate({ identifier: 'SonarrSeries' })

export type SonarrSeries = Schema.Schema.Type<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = Schema.Struct({
  discord: Schema.optionalKey(Schema.Number),
  email: Schema.optionalKey(Schema.Number),
  pushbullet: Schema.optionalKey(Schema.Number),
  pushover: Schema.optionalKey(Schema.Number),
  slack: Schema.optionalKey(Schema.Number),
  telegram: Schema.optionalKey(Schema.Number),
  webhook: Schema.optionalKey(Schema.Number),
  webpush: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'NotificationAgentTypes' })

export type NotificationAgentTypes = Schema.Schema.Type<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = Schema.Struct({
  notificationTypes: Schema.optionalKey(NotificationAgentTypesSchema),
  emailEnabled: Schema.optionalKey(Schema.Boolean),
  pgpKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  discordEnabled: Schema.optionalKey(Schema.Boolean),
  discordEnabledTypes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  discordId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pushbulletAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pushoverApplicationToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pushoverUserKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pushoverSound: Schema.optionalKey(Schema.NullOr(Schema.String)),
  telegramEnabled: Schema.optionalKey(Schema.Boolean),
  telegramBotUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
  telegramChatId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  telegramSendSilently: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
}).annotate({ identifier: 'UserSettingsNotifications' })

export type UserSettingsNotifications = Schema.Schema.Type<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  user: Schema.optionalKey(UserSchema),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A comment'] })),
}).annotate({ identifier: 'IssueComment' })

export type IssueComment = Schema.Schema.Type<typeof IssueCommentSchema>

export const IssueSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  issueType: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  media: Schema.optionalKey(MediaInfoSchema),
  createdBy: Schema.optionalKey(UserSchema),
  modifiedBy: Schema.optionalKey(UserSchema),
  comments: Schema.optionalKey(Schema.Array(IssueCommentSchema)),
}).annotate({ identifier: 'Issue' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const DiscoverSliderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  type: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  title: Schema.NullOr(Schema.String),
  isBuiltIn: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.Boolean,
  data: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1234'] }),
}).annotate({ identifier: 'DiscoverSlider' })

export type DiscoverSlider = Schema.Schema.Type<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = Schema.Struct({
  iso_3166_1: Schema.optionalKey(Schema.String),
  english_name: Schema.optionalKey(Schema.String),
  native_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WatchProviderRegion' })

export type WatchProviderRegion = Schema.Schema.Type<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }
