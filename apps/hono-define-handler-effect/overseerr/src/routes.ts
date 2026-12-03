import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserSettingsSchema = Schema.Struct({
  locale: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  originalLanguage: Schema.optionalKey(Schema.String),
})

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
})

export type MainSettings = Schema.Schema.Type<typeof MainSettingsSchema>

export const PlexLibrarySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String.annotate({ jsonSchemaExamples: ['Movies'] }),
  enabled: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
})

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
})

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
})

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
})

export type PlexDevice = Schema.Schema.Type<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['tautulli.example.com'] }),
  ),
  port: Schema.optionalKey(Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [8181] })),
  useSsl: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  externalUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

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
})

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
})

export type SonarrSettings = Schema.Schema.Type<typeof SonarrSettingsSchema>

export const ServarrTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A Label'] })),
})

export type ServarrTag = Schema.Schema.Type<typeof ServarrTagSchema>

export const PublicSettingsSchema = Schema.Struct({
  initialized: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
})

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
})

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
})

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
})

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
})

export type TvResult = Schema.Schema.Type<typeof TvResultSchema>

export const PersonResultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12345] })),
  profilePath: Schema.optionalKey(Schema.String),
  adult: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  mediaType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('person'))),
  knownFor: Schema.optionalKey(Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema]))),
})

export type PersonResult = Schema.Schema.Type<typeof PersonResultSchema>

export const GenreSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Adventure'] })),
})

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const CompanySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logo_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const ProductionCompanySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  originCountry: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ProductionCompany = Schema.Schema.Type<typeof ProductionCompanySchema>

export const NetworkSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  logoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  originCountry: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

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
})

export type RelatedVideo = Schema.Schema.Type<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = Schema.Struct({
  englishName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['English'] }),
  ),
  iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
})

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
})

export type Cast = Schema.Schema.Type<typeof CastSchema>

export const CrewSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
  creditId: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Some Persons Name'] })),
  job: Schema.optionalKey(Schema.String),
  department: Schema.optionalKey(Schema.String),
  profilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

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
})

export type ExternalIds = Schema.Schema.Type<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = Schema.Struct({
  displayPriority: Schema.optionalKey(Schema.Number),
  logoPath: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
})

export type WatchProviderDetails = Schema.Schema.Type<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = Schema.Array(
  Schema.Struct({
    iso_3166_1: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    buy: Schema.optionalKey(Schema.Array(WatchProviderDetailsSchema)),
    flatrate: Schema.optionalKey(Schema.Unknown),
  }),
)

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
})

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
})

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
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const KeywordSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['anime'] })),
})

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
})

export type TvDetails = Schema.Schema.Type<typeof TvDetailsSchema>

export const ServiceProfileSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['720p/1080p'] })),
})

export type ServiceProfile = Schema.Schema.Type<typeof ServiceProfileSchema>

export const PageInfoSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  pages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  results: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
})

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
})

export type DiscordSettings = Schema.Schema.Type<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  options: Schema.optionalKey(Schema.Struct({ webhookUrl: Schema.optionalKey(Schema.String) })),
})

export type SlackSettings = Schema.Schema.Type<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  types: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type UserSettingsNotifications = Schema.Schema.Type<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  user: Schema.optionalKey(UserSchema),
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A comment'] })),
})

export type IssueComment = Schema.Schema.Type<typeof IssueCommentSchema>

export const IssueSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  issueType: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  media: Schema.optionalKey(MediaInfoSchema),
  createdBy: Schema.optionalKey(UserSchema),
  modifiedBy: Schema.optionalKey(UserSchema),
  comments: Schema.optionalKey(Schema.Array(IssueCommentSchema)),
})

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const DiscoverSliderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  type: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
  title: Schema.NullOr(Schema.String),
  isBuiltIn: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.Boolean,
  data: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1234'] }),
})

export type DiscoverSlider = Schema.Schema.Type<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = Schema.Struct({
  iso_3166_1: Schema.optionalKey(Schema.String),
  english_name: Schema.optionalKey(Schema.String),
  native_name: Schema.optionalKey(Schema.String),
})

export type WatchProviderRegion = Schema.Schema.Type<typeof WatchProviderRegionSchema>

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] })),
      commitTag: Schema.optionalKey(Schema.String),
      updateAvailable: Schema.optionalKey(Schema.Boolean),
      commitsBehind: Schema.optionalKey(Schema.Number),
      restartRequired: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getStatusAppdataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      appData: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      appDataPath: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
      ),
    }),
  ),
})

export const getSettingsMainHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MainSettingsSchema),
})

export const postSettingsMainHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MainSettingsSchema),
  response: Schema.toStandardSchemaV1(MainSettingsSchema),
})

export const postSettingsMainRegenerateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MainSettingsSchema),
})

export const getSettingsPlexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PlexSettingsSchema),
})

export const postSettingsPlexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlexSettingsSchema),
  response: Schema.toStandardSchemaV1(PlexSettingsSchema),
})

export const getSettingsPlexLibraryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sync: Schema.optionalKey(Schema.NullOr(Schema.String)),
      enable: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlexLibrarySchema)),
})

export const getSettingsPlexSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      running: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      progress: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
      total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
      currentLibrary: Schema.optionalKey(PlexLibrarySchema),
      libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
    }),
  ),
})

export const postSettingsPlexSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancel: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      start: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      running: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      progress: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
      total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
      currentLibrary: Schema.optionalKey(PlexLibrarySchema),
      libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
    }),
  ),
})

export const getSettingsPlexDevicesServersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PlexDeviceSchema)),
})

export const getSettingsPlexUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        email: Schema.optionalKey(Schema.String),
        thumb: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getSettingsTautulliHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TautulliSettingsSchema),
})

export const postSettingsTautulliHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TautulliSettingsSchema),
  response: Schema.toStandardSchemaV1(TautulliSettingsSchema),
})

export const getSettingsRadarrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema)),
})

export const postSettingsRadarrHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RadarrSettingsSchema),
  response: Schema.toStandardSchemaV1(RadarrSettingsSchema),
})

export const postSettingsRadarrTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
      port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
      apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
      useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      baseUrl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)) }),
  ),
})

export const putSettingsRadarrRadarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(RadarrSettingsSchema),
  response: Schema.toStandardSchemaV1(RadarrSettingsSchema),
})

export const deleteSettingsRadarrRadarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RadarrSettingsSchema),
})

export const getSettingsRadarrRadarrIdProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceProfileSchema)),
})

export const getSettingsSonarrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema)),
})

export const postSettingsSonarrHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SonarrSettingsSchema),
  response: Schema.toStandardSchemaV1(SonarrSettingsSchema),
})

export const postSettingsSonarrTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
      port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
      apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
      useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      baseUrl: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)) }),
  ),
})

export const putSettingsSonarrSonarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SonarrSettingsSchema),
  response: Schema.toStandardSchemaV1(SonarrSettingsSchema),
})

export const deleteSettingsSonarrSonarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SonarrSettingsSchema),
})

export const getSettingsPublicHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicSettingsSchema),
})

export const postSettingsInitializeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicSettingsSchema),
})

export const getSettingsJobsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JobSchema)),
})

export const postSettingsJobsJobIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postSettingsJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postSettingsJobsJobIdScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      schedule: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['0 */5 * * * *'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getSettingsCacheHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageCache: Schema.optionalKey(
        Schema.Struct({
          tmdb: Schema.optionalKey(
            Schema.Struct({
              size: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123456] })),
              imageCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
            }),
          ),
        }),
      ),
      apiCaches: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cache-id'] })),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['cache name'] }),
            ),
            stats: Schema.optionalKey(
              Schema.Struct({
                hits: Schema.optionalKey(Schema.Number),
                misses: Schema.optionalKey(Schema.Number),
                keys: Schema.optionalKey(Schema.Number),
                ksize: Schema.optionalKey(Schema.Number),
                vsize: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postSettingsCacheCacheIdFlushHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cacheId: Schema.String })),
})

export const getSettingsLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [25] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
      filter: Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error'])).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('debug')),
      ),
      search: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['plex'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['server'] })),
        level: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['info'] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Server ready on port 5055'] }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2020-12-15T16:20:00.069Z'] }),
        ),
      }),
    ),
  ),
})

export const getSettingsNotificationsEmailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationEmailSettingsSchema),
})

export const postSettingsNotificationsEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationEmailSettingsSchema),
  response: Schema.toStandardSchemaV1(NotificationEmailSettingsSchema),
})

export const postSettingsNotificationsEmailTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationEmailSettingsSchema),
})

export const getSettingsNotificationsDiscordHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DiscordSettingsSchema),
})

export const postSettingsNotificationsDiscordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiscordSettingsSchema),
  response: Schema.toStandardSchemaV1(DiscordSettingsSchema),
})

export const postSettingsNotificationsDiscordTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiscordSettingsSchema),
})

export const getSettingsNotificationsLunaseaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LunaSeaSettingsSchema),
})

export const postSettingsNotificationsLunaseaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LunaSeaSettingsSchema),
  response: Schema.toStandardSchemaV1(LunaSeaSettingsSchema),
})

export const postSettingsNotificationsLunaseaTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LunaSeaSettingsSchema),
})

export const getSettingsNotificationsPushbulletHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PushbulletSettingsSchema),
})

export const postSettingsNotificationsPushbulletHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PushbulletSettingsSchema),
  response: Schema.toStandardSchemaV1(PushbulletSettingsSchema),
})

export const postSettingsNotificationsPushbulletTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PushbulletSettingsSchema),
})

export const getSettingsNotificationsPushoverHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PushoverSettingsSchema),
})

export const postSettingsNotificationsPushoverHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PushoverSettingsSchema),
  response: Schema.toStandardSchemaV1(PushoverSettingsSchema),
})

export const postSettingsNotificationsPushoverTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PushoverSettingsSchema),
})

export const getSettingsNotificationsPushoverSoundsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getSettingsNotificationsGotifyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GotifySettingsSchema),
})

export const postSettingsNotificationsGotifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GotifySettingsSchema),
  response: Schema.toStandardSchemaV1(GotifySettingsSchema),
})

export const postSettingsNotificationsGotifyTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GotifySettingsSchema),
})

export const getSettingsNotificationsSlackHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SlackSettingsSchema),
})

export const postSettingsNotificationsSlackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SlackSettingsSchema),
  response: Schema.toStandardSchemaV1(SlackSettingsSchema),
})

export const postSettingsNotificationsSlackTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SlackSettingsSchema),
})

export const getSettingsNotificationsTelegramHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TelegramSettingsSchema),
})

export const postSettingsNotificationsTelegramHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TelegramSettingsSchema),
  response: Schema.toStandardSchemaV1(TelegramSettingsSchema),
})

export const postSettingsNotificationsTelegramTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TelegramSettingsSchema),
})

export const getSettingsNotificationsWebpushHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebPushSettingsSchema),
})

export const postSettingsNotificationsWebpushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebPushSettingsSchema),
  response: Schema.toStandardSchemaV1(WebPushSettingsSchema),
})

export const postSettingsNotificationsWebpushTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebPushSettingsSchema),
})

export const getSettingsNotificationsWebhookHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebhookSettingsSchema),
})

export const postSettingsNotificationsWebhookHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookSettingsSchema),
  response: Schema.toStandardSchemaV1(WebhookSettingsSchema),
})

export const postSettingsNotificationsWebhookTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhookSettingsSchema),
})

export const getSettingsDiscoverHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)),
})

export const postSettingsDiscoverHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema)),
})

export const putSettingsDiscoverSliderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sliderId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Slider Title'] })),
      type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiscoverSliderSchema),
})

export const deleteSettingsDiscoverSliderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sliderId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiscoverSliderSchema),
})

export const postSettingsDiscoverAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Slider'] })),
      type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiscoverSliderSchema),
})

export const getSettingsDiscoverResetHandler = defineHandler({})

export const getSettingsAboutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] })),
      totalRequests: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
      totalMediaItems: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
      tz: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Asia/Tokyo'] }),
      ),
      appDataPath: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
      ),
    }),
  ),
})

export const getAuthMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const postAuthPlexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAuthLocalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAuthLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postAuthResetPasswordGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      guid: Schema.String.annotate({
        jsonSchemaExamples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [20] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
      sort: Schema.Literals(['created', 'updated', 'requests', 'displayname']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('created')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageInfo: Schema.optionalKey(PageInfoSchema),
      results: Schema.optionalKey(Schema.Array(UserSchema)),
    }),
  ),
})

export const putUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      permissions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hey@itsme.com'] })),
      username: Schema.optionalKey(Schema.String),
      permissions: Schema.optionalKey(Schema.Number),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUserImportFromPlexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ plexIds: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUserRegisterPushSubscriptionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.String,
      auth: Schema.String,
      p256dh: Schema.String,
      userAgent: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserUserIdPushSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.optionalKey(Schema.String),
      p256dh: Schema.optionalKey(Schema.String),
      auth: Schema.optionalKey(Schema.String),
      userAgent: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      endpoint: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.optionalKey(Schema.String),
      p256dh: Schema.optionalKey(Schema.String),
      auth: Schema.optionalKey(Schema.String),
      userAgent: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      endpoint: Schema.String,
    }),
  ),
})

export const getUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUserUserIdRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [20] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageInfo: Schema.optionalKey(PageInfoSchema),
      results: Schema.optionalKey(Schema.Array(MediaRequestSchema)),
    }),
  ),
})

export const getUserUserIdQuotaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      movie: Schema.optionalKey(
        Schema.Struct({
          days: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          used: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6] })),
          remaining: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
          restricted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
      tv: Schema.optionalKey(
        Schema.Struct({
          days: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          used: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6] })),
          remaining: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
          restricted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    }),
  ),
})

export const getUserUserIdWatchlistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      totalPages: Schema.optionalKey(Schema.Number),
      totalResults: Schema.optionalKey(Schema.Number),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tmdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
            ratingKey: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getUserUserIdSettingsMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mr User'] })),
    }),
  ),
})

export const postUserUserIdSettingsMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mr User'] })),
    }),
  ),
})

export const getUserUserIdSettingsPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      hasPassword: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postUserUserIdSettingsPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
      newPassword: Schema.String,
    }),
  ),
})

export const getUserUserIdSettingsNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSettingsNotificationsSchema),
})

export const postUserUserIdSettingsNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSettingsNotificationsSchema),
  response: Schema.toStandardSchemaV1(UserSettingsNotificationsSchema),
})

export const getUserUserIdSettingsPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
    }),
  ),
})

export const postUserUserIdSettingsPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ permissions: Schema.Number })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
    }),
  ),
})

export const getUserUserIdWatchDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      recentlyWatched: Schema.optionalKey(Schema.Array(MediaInfoSchema)),
      playCount: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(
        Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
      ),
    }),
  ),
})

export const getSearchKeywordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ jsonSchemaExamples: ['christmas'] }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(KeywordSchema)),
    }),
  ),
})

export const getSearchCompanyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ jsonSchemaExamples: ['Disney'] }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(CompanySchema)),
    }),
  ),
})

export const getDiscoverMoviesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
      studio: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
      sortBy: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
      ),
      primaryReleaseDateGte: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
      primaryReleaseDateLte: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
      ),
      withRuntimeGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [60] }),
      ),
      withRuntimeLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [120] }),
      ),
      voteAverageGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [7] }),
      ),
      voteAverageLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      voteCountGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [7] }),
      ),
      voteCountLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      watchProviders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8|9'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverMoviesGenreGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      genre: Schema.optionalKey(GenreSchema),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverMoviesLanguageLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      language: Schema.optionalKey(SpokenLanguageSchema),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverMoviesStudioStudioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ studioId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      studio: Schema.optionalKey(ProductionCompanySchema),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverMoviesUpcomingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverTvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
      network: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
      sortBy: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
      ),
      firstAirDateGte: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
      ),
      firstAirDateLte: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
      ),
      withRuntimeGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [60] }),
      ),
      withRuntimeLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [120] }),
      ),
      voteAverageGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [7] }),
      ),
      voteAverageLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      voteCountGte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [7] }),
      ),
      voteCountLte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      watchProviders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8|9'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getDiscoverTvLanguageLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      language: Schema.optionalKey(SpokenLanguageSchema),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getDiscoverTvGenreGenreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      genre: Schema.optionalKey(GenreSchema),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getDiscoverTvNetworkNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ networkId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      network: Schema.optionalKey(NetworkSchema),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getDiscoverTvUpcomingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getDiscoverTrendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(
        Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
      ),
    }),
  ),
})

export const getDiscoverKeywordKeywordIdMoviesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      keywordId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [207317] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getDiscoverGenresliderMovieHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
        backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] })),
      }),
    ),
  ),
})

export const getDiscoverGenresliderTvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
        backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] })),
      }),
    ),
  ),
})

export const getDiscoverWatchlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      totalPages: Schema.optionalKey(Schema.Number),
      totalResults: Schema.optionalKey(Schema.Number),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tmdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
            ratingKey: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getRequestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [20] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
      filter: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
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
      sort: Schema.Literals(['added', 'modified']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('added')),
      ),
      requestedBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageInfo: Schema.optionalKey(PageInfoSchema),
      results: Schema.optionalKey(Schema.Array(MediaRequestSchema)),
    }),
  ),
})

export const postRequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mediaType: Schema.Literals(['movie', 'tv']).annotate({ jsonSchemaExamples: ['movie'] }),
      mediaId: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
      tvdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
      seasons: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          Schema.Literal('all'),
        ]),
      ),
      is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      serverId: Schema.optionalKey(Schema.Number),
      profileId: Schema.optionalKey(Schema.Number),
      rootFolder: Schema.optionalKey(Schema.String),
      languageProfileId: Schema.optionalKey(Schema.Number),
      userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    }),
  ),
  response: Schema.toStandardSchemaV1(MediaRequestSchema),
})

export const getRequestCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number),
      movie: Schema.optionalKey(Schema.Number),
      tv: Schema.optionalKey(Schema.Number),
      pending: Schema.optionalKey(Schema.Number),
      approved: Schema.optionalKey(Schema.Number),
      declined: Schema.optionalKey(Schema.Number),
      processing: Schema.optionalKey(Schema.Number),
      available: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRequestRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })),
  response: Schema.toStandardSchemaV1(MediaRequestSchema),
})

export const putRequestRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mediaType: Schema.Literals(['movie', 'tv']),
      seasons: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
      ),
      is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      serverId: Schema.optionalKey(Schema.Number),
      profileId: Schema.optionalKey(Schema.Number),
      rootFolder: Schema.optionalKey(Schema.String),
      languageProfileId: Schema.optionalKey(Schema.Number),
      userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    }),
  ),
  response: Schema.toStandardSchemaV1(MediaRequestSchema),
})

export const deleteRequestRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })),
})

export const postRequestRequestIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  response: Schema.toStandardSchemaV1(MediaRequestSchema),
})

export const postRequestRequestIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      status: Schema.Literals(['approve', 'decline']),
    }),
  ),
  response: Schema.toStandardSchemaV1(MediaRequestSchema),
})

export const getMovieMovieIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      movieId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [337401] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(MovieDetailsSchema),
})

export const getMovieMovieIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      movieId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [337401] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getMovieMovieIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      movieId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [337401] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
    }),
  ),
})

export const getMovieMovieIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      movieId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [337401] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] })),
      year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2020] })),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
        }),
      ),
      criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [85] })),
      criticsRating: Schema.optionalKey(Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh'])),
      audienceScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [65] })),
      audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
    }),
  ),
})

export const getMovieMovieIdRatingscombinedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      movieId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [337401] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rt: Schema.optionalKey(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] })),
          year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2020] })),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
            }),
          ),
          criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [85] })),
          criticsRating: Schema.optionalKey(
            Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh']),
          ),
          audienceScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [65] })),
          audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
        }),
      ),
      imdb: Schema.optionalKey(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['I am Legend'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://www.imdb.com/title/tt0480249'],
            }),
          ),
          criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6.5] })),
        }),
      ),
    }),
  ),
})

export const getTvTvIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [76479] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TvDetailsSchema),
})

export const getTvTvIdSeasonSeasonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [76479] }),
      seasonId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonSchema),
})

export const getTvTvIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [76479] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getTvTvIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [76479] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
      results: Schema.optionalKey(Schema.Array(TvResultSchema)),
    }),
  ),
})

export const getTvTvIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [76479] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['The Boys'] })),
      year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2019] })),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
        }),
      ),
      criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [85] })),
      criticsRating: Schema.optionalKey(Schema.Literals(['Rotten', 'Fresh'])),
    }),
  ),
})

export const getPersonPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [287] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonDetailsSchema),
})

export const getPersonPersonIdCombinedCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [287] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cast: Schema.optionalKey(Schema.Array(CreditCastSchema)),
      crew: Schema.optionalKey(Schema.Array(CreditCrewSchema)),
      id: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getMediaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [20] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
      filter: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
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
      sort: Schema.Literals(['added', 'modified', 'mediaAdded']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('added')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageInfo: Schema.optionalKey(PageInfoSchema),
      results: Schema.optionalKey(Schema.Array(MediaInfoSchema)),
    }),
  ),
})

export const deleteMediaMediaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String })),
})

export const postMediaMediaIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mediaId: Schema.String,
      status: Schema.Literals([
        'available',
        'partial',
        'processing',
        'pending',
        'unknown',
        'deleted',
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(MediaInfoSchema),
})

export const getMediaMediaIdWatchDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          playCount7Days: Schema.optionalKey(Schema.Number),
          playCount30Days: Schema.optionalKey(Schema.Number),
          playCount: Schema.optionalKey(Schema.Number),
          users: Schema.optionalKey(Schema.Array(UserSchema)),
        }),
      ),
      data4k: Schema.optionalKey(
        Schema.Struct({
          playCount7Days: Schema.optionalKey(Schema.Number),
          playCount30Days: Schema.optionalKey(Schema.Number),
          playCount: Schema.optionalKey(Schema.Number),
          users: Schema.optionalKey(Schema.Array(UserSchema)),
        }),
      ),
    }),
  ),
})

export const getCollectionCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [537982] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getServiceRadarrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema)),
})

export const getServiceRadarrRadarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      radarrId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      server: Schema.optionalKey(RadarrSettingsSchema),
      profiles: Schema.optionalKey(ServiceProfileSchema),
    }),
  ),
})

export const getServiceSonarrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema)),
})

export const getServiceSonarrSonarrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sonarrId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      server: Schema.optionalKey(SonarrSettingsSchema),
      profiles: Schema.optionalKey(ServiceProfileSchema),
    }),
  ),
})

export const getServiceSonarrLookupTmdbIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tmdbId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SonarrSeriesSchema)),
})

export const getRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
        english_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['United States of America'] }),
        ),
      }),
    ),
  ),
})

export const getLanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        english_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
      }),
    ),
  ),
})

export const getStudioStudioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studioId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [2] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductionCompanySchema),
})

export const getNetworkNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      networkId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductionCompanySchema),
})

export const getGenresMovieHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10751] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Family'] })),
      }),
    ),
  ),
})

export const getGenresTvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [18] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Drama'] })),
      }),
    ),
  ),
})

export const getBackdropsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getIssueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [20] }),
      ),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [0] }),
      ),
      sort: Schema.Literals(['added', 'modified']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('added')),
      ),
      filter: Schema.Literals(['all', 'open', 'resolved']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      requestedBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageInfo: Schema.optionalKey(PageInfoSchema),
      results: Schema.optionalKey(Schema.Array(IssueSchema)),
    }),
  ),
})

export const postIssueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueType: Schema.optionalKey(Schema.Number),
      message: Schema.optionalKey(Schema.String),
      mediaId: Schema.optionalKey(Schema.Number),
    }),
  ),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getIssueCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number),
      video: Schema.optionalKey(Schema.Number),
      audio: Schema.optionalKey(Schema.Number),
      subtitles: Schema.optionalKey(Schema.Number),
      others: Schema.optionalKey(Schema.Number),
      open: Schema.optionalKey(Schema.Number),
      closed: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getIssueIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const deleteIssueIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueId: Schema.String })),
})

export const postIssueIssueIdCommentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String })),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const postIssueIssueIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      status: Schema.Literals(['open', 'resolved']),
    }),
  ),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getIssueCommentCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
  ),
  response: Schema.toStandardSchemaV1(IssueCommentSchema),
})

export const putIssueCommentCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IssueCommentSchema),
})

export const deleteIssueCommentCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String })),
})

export const getKeywordKeywordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      keywordId: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeywordSchema),
})

export const getWatchprovidersRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WatchProviderRegionSchema)),
})

export const getWatchprovidersMoviesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema)),
})

export const getWatchprovidersTvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema)),
})
