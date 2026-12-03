import { t } from 'elysia'

export const UserSchema = t.Object({
  id: t.Readonly(t.Integer({ maximum: 9007199254740991, example: 1, readOnly: true })),
  email: t.Readonly(t.String({ example: 'hey@itsme.com', readOnly: true })),
  username: t.Optional(t.String()),
  plexToken: t.ReadonlyOptional(t.String({ readOnly: true })),
  plexUsername: t.ReadonlyOptional(t.String({ readOnly: true })),
  userType: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, example: 1, readOnly: true }),
  ),
  permissions: t.Optional(t.Number({ example: 0 })),
  avatar: t.ReadonlyOptional(t.String({ readOnly: true })),
  createdAt: t.Readonly(t.String({ example: '2020-09-02T05:02:23.000Z', readOnly: true })),
  updatedAt: t.Readonly(t.String({ example: '2020-09-02T05:02:23.000Z', readOnly: true })),
  requestCount: t.ReadonlyOptional(t.Number({ example: 5, readOnly: true })),
})

export const UserSettingsSchema = t.Object({
  locale: t.Optional(t.String()),
  region: t.Optional(t.String()),
  originalLanguage: t.Optional(t.String()),
})

export const MainSettingsSchema = t.Object({
  apiKey: t.ReadonlyOptional(t.String({ readOnly: true })),
  appLanguage: t.Optional(t.String({ example: 'en' })),
  applicationTitle: t.Optional(t.String({ example: 'Overseerr' })),
  applicationUrl: t.Optional(t.String({ example: 'https://os.example.com' })),
  trustProxy: t.Optional(t.Boolean({ example: true })),
  csrfProtection: t.Optional(t.Boolean({ example: false })),
  hideAvailable: t.Optional(t.Boolean({ example: false })),
  partialRequestsEnabled: t.Optional(t.Boolean({ example: false })),
  localLogin: t.Optional(t.Boolean({ example: true })),
  newPlexLogin: t.Optional(t.Boolean({ example: true })),
  defaultPermissions: t.Optional(t.Number({ example: 32 })),
})

export const PlexLibrarySchema = t.Object({
  id: t.String(),
  name: t.String({ example: 'Movies' }),
  enabled: t.Boolean({ example: false }),
})

export const PlexSettingsSchema = t.Object({
  name: t.Readonly(t.String({ example: 'Main Server', readOnly: true })),
  machineId: t.Readonly(t.String({ example: '1234123412341234', readOnly: true })),
  ip: t.String({ example: '127.0.0.1' }),
  port: t.Number({ example: 32400 }),
  useSsl: t.Optional(t.Union([t.Boolean(), t.Null()])),
  libraries: t.ReadonlyOptional(t.Array(PlexLibrarySchema, { readOnly: true })),
  webAppUrl: t.Optional(t.Union([t.String({ example: 'https://app.plex.tv/desktop' }), t.Null()])),
})

export const PlexConnectionSchema = t.Object({
  protocol: t.String({ example: 'https' }),
  address: t.String({ example: '127.0.0.1' }),
  port: t.Number({ example: 32400 }),
  uri: t.String({
    example: 'https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400',
  }),
  local: t.Boolean({ example: true }),
  status: t.Optional(t.Number({ example: 200 })),
  message: t.Optional(t.String({ example: 'OK' })),
})

export const PlexDeviceSchema = t.Object({
  name: t.String({ example: 'My Plex Server' }),
  product: t.String({ example: 'Plex Media Server' }),
  productVersion: t.String({ example: '1.21' }),
  platform: t.String({ example: 'Linux' }),
  platformVersion: t.Optional(t.String({ example: 'default/linux/amd64/17.1/systemd' })),
  device: t.String({ example: 'PC' }),
  clientIdentifier: t.String({ example: '85a943ce-a0cc-4d2a-a4ec-f74f06e40feb' }),
  createdAt: t.String({ example: '2021-01-01T00:00:00.000Z' }),
  lastSeenAt: t.String({ example: '2021-01-01T00:00:00.000Z' }),
  provides: t.Array(t.String({ example: 'server' })),
  owned: t.Boolean({ example: true }),
  ownerID: t.Optional(t.String({ example: '12345' })),
  home: t.Optional(t.Boolean({ example: true })),
  sourceTitle: t.Optional(t.String({ example: 'xyzabc' })),
  accessToken: t.Optional(t.String({ example: 'supersecretaccesstoken' })),
  publicAddress: t.Optional(t.String({ example: '127.0.0.1' })),
  httpsRequired: t.Optional(t.Boolean({ example: true })),
  synced: t.Optional(t.Boolean({ example: true })),
  relay: t.Optional(t.Boolean({ example: true })),
  dnsRebindingProtection: t.Optional(t.Boolean({ example: false })),
  natLoopbackSupported: t.Optional(t.Boolean({ example: false })),
  publicAddressMatches: t.Optional(t.Boolean({ example: false })),
  presence: t.Optional(t.Boolean({ example: true })),
  connection: t.Array(PlexConnectionSchema),
})

export const TautulliSettingsSchema = t.Object({
  hostname: t.Optional(t.Union([t.String({ example: 'tautulli.example.com' }), t.Null()])),
  port: t.Optional(t.Union([t.Number({ example: 8181 }), t.Null()])),
  useSsl: t.Optional(t.Union([t.Boolean(), t.Null()])),
  apiKey: t.Optional(t.Union([t.String(), t.Null()])),
  externalUrl: t.Optional(t.Union([t.String(), t.Null()])),
})

export const RadarrSettingsSchema = t.Object({
  id: t.ReadonlyOptional(t.Number({ example: 0, readOnly: true })),
  name: t.String({ example: 'Radarr Main' }),
  hostname: t.String({ example: '127.0.0.1' }),
  port: t.Number({ example: 7878 }),
  apiKey: t.String({ example: 'exampleapikey' }),
  useSsl: t.Boolean({ example: false }),
  baseUrl: t.Optional(t.String()),
  activeProfileId: t.Number({ example: 1 }),
  activeProfileName: t.String({ example: '720p/1080p' }),
  activeDirectory: t.String({ example: '/movies' }),
  is4k: t.Boolean({ example: false }),
  minimumAvailability: t.String({ example: 'In Cinema' }),
  isDefault: t.Boolean({ example: false }),
  externalUrl: t.Optional(t.String({ example: 'http://radarr.example.com' })),
  syncEnabled: t.Optional(t.Boolean({ example: false })),
  preventSearch: t.Optional(t.Boolean({ example: false })),
})

export const SonarrSettingsSchema = t.Object({
  id: t.ReadonlyOptional(t.Number({ example: 0, readOnly: true })),
  name: t.String({ example: 'Sonarr Main' }),
  hostname: t.String({ example: '127.0.0.1' }),
  port: t.Number({ example: 8989 }),
  apiKey: t.String({ example: 'exampleapikey' }),
  useSsl: t.Boolean({ example: false }),
  baseUrl: t.Optional(t.String()),
  activeProfileId: t.Number({ example: 1 }),
  activeProfileName: t.String({ example: '720p/1080p' }),
  activeDirectory: t.String({ example: '/tv/' }),
  activeLanguageProfileId: t.Optional(t.Number({ example: 1 })),
  activeAnimeProfileId: t.Optional(t.Union([t.Number(), t.Null()])),
  activeAnimeLanguageProfileId: t.Optional(t.Union([t.Number(), t.Null()])),
  activeAnimeProfileName: t.Optional(t.Union([t.String({ example: '720p/1080p' }), t.Null()])),
  activeAnimeDirectory: t.Optional(t.Union([t.String(), t.Null()])),
  is4k: t.Boolean({ example: false }),
  enableSeasonFolders: t.Boolean({ example: false }),
  isDefault: t.Boolean({ example: false }),
  externalUrl: t.Optional(t.String({ example: 'http://radarr.example.com' })),
  syncEnabled: t.Optional(t.Boolean({ example: false })),
  preventSearch: t.Optional(t.Boolean({ example: false })),
})

export const ServarrTagSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  label: t.Optional(t.String({ example: 'A Label' })),
})

export const PublicSettingsSchema = t.Object({
  initialized: t.Optional(t.Boolean({ example: false })),
})

export const MediaInfoSchema = t.Recursive((Self) =>
  t.Object({
    id: t.ReadonlyOptional(t.Number({ readOnly: true })),
    tmdbId: t.ReadonlyOptional(t.Number({ readOnly: true })),
    tvdbId: t.ReadonlyOptional(t.Union([t.Number({ readOnly: true }), t.Null()])),
    status: t.Optional(
      t.Number({
        example: 0,
        description:
          'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
      }),
    ),
    requests: t.ReadonlyOptional(
      t.Array(
        t.Object({
          id: t.Readonly(t.Number({ example: 123, readOnly: true })),
          status: t.Readonly(
            t.Number({
              example: 0,
              description:
                'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
              readOnly: true,
            }),
          ),
          media: t.Optional(Self),
          createdAt: t.ReadonlyOptional(
            t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true }),
          ),
          updatedAt: t.ReadonlyOptional(
            t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true }),
          ),
          requestedBy: t.Optional(UserSchema),
          modifiedBy: t.Optional(t.Union([UserSchema, t.Union([t.String(), t.Null()])])),
          is4k: t.Optional(t.Boolean({ example: false })),
          serverId: t.Optional(t.Number()),
          profileId: t.Optional(t.Number()),
          rootFolder: t.Optional(t.String()),
        }),
        { readOnly: true },
      ),
    ),
    createdAt: t.ReadonlyOptional(
      t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true }),
    ),
    updatedAt: t.ReadonlyOptional(
      t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true }),
    ),
  }),
)

export const MediaRequestSchema = t.Object({
  id: t.Readonly(t.Number({ example: 123, readOnly: true })),
  status: t.Readonly(
    t.Number({
      example: 0,
      description: 'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
      readOnly: true,
    }),
  ),
  media: t.Optional(MediaInfoSchema),
  createdAt: t.ReadonlyOptional(t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.String({ example: '2020-09-12T10:00:27.000Z', readOnly: true })),
  requestedBy: t.Optional(UserSchema),
  modifiedBy: t.Optional(t.Union([UserSchema, t.Union([t.String(), t.Null()])])),
  is4k: t.Optional(t.Boolean({ example: false })),
  serverId: t.Optional(t.Number()),
  profileId: t.Optional(t.Number()),
  rootFolder: t.Optional(t.String()),
})

export const MovieResultSchema = t.Object({
  id: t.Number({ example: 1234 }),
  mediaType: t.String(),
  popularity: t.Optional(t.Number({ example: 10 })),
  posterPath: t.Optional(t.String()),
  backdropPath: t.Optional(t.String()),
  voteCount: t.Optional(t.Number()),
  voteAverage: t.Optional(t.Number()),
  genreIds: t.Optional(t.Array(t.Number())),
  overview: t.Optional(t.String({ example: 'Overview of the movie' })),
  originalLanguage: t.Optional(t.String({ example: 'en' })),
  title: t.String({ example: 'Movie Title' }),
  originalTitle: t.Optional(t.String({ example: 'Original Movie Title' })),
  releaseDate: t.Optional(t.String()),
  adult: t.Optional(t.Boolean({ example: false })),
  video: t.Optional(t.Boolean({ example: false })),
  mediaInfo: t.Optional(MediaInfoSchema),
})

export const TvResultSchema = t.Object({
  id: t.Optional(t.Number({ example: 1234 })),
  mediaType: t.Optional(t.String()),
  popularity: t.Optional(t.Number({ example: 10 })),
  posterPath: t.Optional(t.String()),
  backdropPath: t.Optional(t.String()),
  voteCount: t.Optional(t.Number()),
  voteAverage: t.Optional(t.Number()),
  genreIds: t.Optional(t.Array(t.Number())),
  overview: t.Optional(t.String({ example: 'Overview of the movie' })),
  originalLanguage: t.Optional(t.String({ example: 'en' })),
  name: t.Optional(t.String({ example: 'TV Show Name' })),
  originalName: t.Optional(t.String({ example: 'Original TV Show Name' })),
  originCountry: t.Optional(t.Array(t.String())),
  firstAirDate: t.Optional(t.String()),
  mediaInfo: t.Optional(MediaInfoSchema),
})

export const PersonResultSchema = t.Object({
  id: t.Optional(t.Number({ example: 12345 })),
  profilePath: t.Optional(t.String()),
  adult: t.Optional(t.Boolean({ example: false })),
  mediaType: t.Optional(t.String({ default: 'person' })),
  knownFor: t.Optional(t.Array(t.Union([MovieResultSchema, TvResultSchema]))),
})

export const GenreSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  name: t.Optional(t.String({ example: 'Adventure' })),
})

export const CompanySchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  logo_path: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String()),
})

export const ProductionCompanySchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  logoPath: t.Optional(t.Union([t.String(), t.Null()])),
  originCountry: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const NetworkSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  logoPath: t.Optional(t.Union([t.String(), t.Null()])),
  originCountry: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const RelatedVideoSchema = t.Object({
  url: t.Optional(t.String({ example: 'https://www.youtube.com/watch?v=9qhL2_UxXM0/' })),
  key: t.Optional(t.String({ example: '9qhL2_UxXM0' })),
  name: t.Optional(t.String({ example: 'Trailer for some movie (1978)' })),
  size: t.Optional(t.Number({ example: 1080 })),
  type: t.Optional(
    t.UnionEnum(
      [
        'Clip',
        'Teaser',
        'Trailer',
        'Featurette',
        'Opening Credits',
        'Behind the Scenes',
        'Bloopers',
      ],
      { example: 'Trailer', default: undefined },
    ),
  ),
  site: t.Optional(t.Literal('YouTube')),
})

export const SpokenLanguageSchema = t.Object({
  englishName: t.Optional(t.Union([t.String({ example: 'English' }), t.Null()])),
  iso_639_1: t.Optional(t.String({ example: 'en' })),
  name: t.Optional(t.String({ example: 'English' })),
})

export const CastSchema = t.Object({
  id: t.Optional(t.Number({ example: 123 })),
  castId: t.Optional(t.Number({ example: 1 })),
  character: t.Optional(t.String({ example: 'Some Character Name' })),
  creditId: t.Optional(t.String()),
  gender: t.Optional(t.Number()),
  name: t.Optional(t.String({ example: 'Some Persons Name' })),
  order: t.Optional(t.Number()),
  profilePath: t.Optional(t.Union([t.String(), t.Null()])),
})

export const CrewSchema = t.Object({
  id: t.Optional(t.Number({ example: 123 })),
  creditId: t.Optional(t.String()),
  gender: t.Optional(t.Number()),
  name: t.Optional(t.String({ example: 'Some Persons Name' })),
  job: t.Optional(t.String()),
  department: t.Optional(t.String()),
  profilePath: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ExternalIdsSchema = t.Object({
  facebookId: t.Optional(t.Union([t.String(), t.Null()])),
  freebaseId: t.Optional(t.Union([t.String(), t.Null()])),
  freebaseMid: t.Optional(t.Union([t.String(), t.Null()])),
  imdbId: t.Optional(t.Union([t.String(), t.Null()])),
  instagramId: t.Optional(t.Union([t.String(), t.Null()])),
  tvdbId: t.Optional(t.Union([t.Number(), t.Null()])),
  tvrageId: t.Optional(t.Union([t.Number(), t.Null()])),
  twitterId: t.Optional(t.Union([t.String(), t.Null()])),
})

export const WatchProviderDetailsSchema = t.Object({
  displayPriority: t.Optional(t.Number()),
  logoPath: t.Optional(t.String()),
  id: t.Optional(t.Number()),
  name: t.Optional(t.String()),
})

export const WatchProvidersSchema = t.Array(
  t.Object({
    iso_3166_1: t.Optional(t.String()),
    link: t.Optional(t.String()),
    buy: t.Optional(t.Array(WatchProviderDetailsSchema)),
    flatrate: t.Optional(t.Array(WatchProviderDetailsSchema)),
  }),
)

export const MovieDetailsSchema = t.Object({
  id: t.ReadonlyOptional(t.Number({ example: 123, readOnly: true })),
  imdbId: t.Optional(t.String({ example: 'tt123' })),
  adult: t.Optional(t.Boolean()),
  backdropPath: t.Optional(t.String()),
  posterPath: t.Optional(t.String()),
  budget: t.Optional(t.Number({ example: 1000000 })),
  genres: t.Optional(t.Array(GenreSchema)),
  homepage: t.Optional(t.String()),
  relatedVideos: t.Optional(t.Array(RelatedVideoSchema)),
  originalLanguage: t.Optional(t.String()),
  originalTitle: t.Optional(t.String()),
  overview: t.Optional(t.String()),
  popularity: t.Optional(t.Number()),
  productionCompanies: t.Optional(t.Array(ProductionCompanySchema)),
  productionCountries: t.Optional(
    t.Array(t.Object({ iso_3166_1: t.Optional(t.String()), name: t.Optional(t.String()) })),
  ),
  releaseDate: t.Optional(t.String()),
  releases: t.Optional(
    t.Object({
      results: t.Optional(
        t.Array(
          t.Object({
            iso_3166_1: t.Optional(t.String({ example: 'US' })),
            rating: t.Optional(t.Union([t.String(), t.Null()])),
            release_dates: t.Optional(
              t.Array(
                t.Object({
                  certification: t.Optional(t.String({ example: 'PG-13' })),
                  iso_639_1: t.Optional(t.Union([t.String(), t.Null()])),
                  note: t.Optional(t.Union([t.String({ example: 'Blu ray' }), t.Null()])),
                  release_date: t.Optional(t.String({ example: '2017-07-12T00:00:00.000Z' })),
                  type: t.Optional(t.Number({ example: 1 })),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  revenue: t.Optional(t.Union([t.Number(), t.Null()])),
  runtime: t.Optional(t.Number()),
  spokenLanguages: t.Optional(t.Array(SpokenLanguageSchema)),
  status: t.Optional(t.String()),
  tagline: t.Optional(t.String()),
  title: t.Optional(t.String()),
  video: t.Optional(t.Boolean()),
  voteAverage: t.Optional(t.Number()),
  voteCount: t.Optional(t.Number()),
  credits: t.Optional(
    t.Object({ cast: t.Optional(t.Array(CastSchema)), crew: t.Optional(t.Array(CrewSchema)) }),
  ),
  collection: t.Optional(
    t.Object({
      id: t.Optional(t.Number({ example: 1 })),
      name: t.Optional(t.String({ example: 'A collection' })),
      posterPath: t.Optional(t.String()),
      backdropPath: t.Optional(t.String()),
    }),
  ),
  externalIds: t.Optional(ExternalIdsSchema),
  mediaInfo: t.Optional(MediaInfoSchema),
  watchProviders: t.Optional(t.Array(WatchProvidersSchema)),
})

export const EpisodeSchema = t.Object({
  id: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  airDate: t.Optional(t.Union([t.String(), t.Null()])),
  episodeNumber: t.Optional(t.Number()),
  overview: t.Optional(t.String()),
  productionCode: t.Optional(t.String()),
  seasonNumber: t.Optional(t.Number()),
  showId: t.Optional(t.Number()),
  stillPath: t.Optional(t.Union([t.String(), t.Null()])),
  voteAverage: t.Optional(t.Number()),
  voteCount: t.Optional(t.Number()),
})

export const SeasonSchema = t.Object({
  id: t.Optional(t.Number()),
  airDate: t.Optional(t.Union([t.String(), t.Null()])),
  episodeCount: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  overview: t.Optional(t.String()),
  posterPath: t.Optional(t.String()),
  seasonNumber: t.Optional(t.Number()),
  episodes: t.Optional(t.Array(EpisodeSchema)),
})

export const KeywordSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  name: t.Optional(t.String({ example: 'anime' })),
})

export const TvDetailsSchema = t.Object({
  id: t.Optional(t.Number({ example: 123 })),
  backdropPath: t.Optional(t.String()),
  posterPath: t.Optional(t.String()),
  contentRatings: t.Optional(
    t.Object({
      results: t.Optional(
        t.Array(
          t.Object({
            iso_3166_1: t.Optional(t.String({ example: 'US' })),
            rating: t.Optional(t.String({ example: 'TV-14' })),
          }),
        ),
      ),
    }),
  ),
  createdBy: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Number()),
        name: t.Optional(t.String()),
        gender: t.Optional(t.Number()),
        profilePath: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  ),
  episodeRunTime: t.Optional(t.Array(t.Number())),
  firstAirDate: t.Optional(t.String()),
  genres: t.Optional(t.Array(GenreSchema)),
  homepage: t.Optional(t.String()),
  inProduction: t.Optional(t.Boolean()),
  languages: t.Optional(t.Array(t.String())),
  lastAirDate: t.Optional(t.String()),
  lastEpisodeToAir: t.Optional(EpisodeSchema),
  name: t.Optional(t.String()),
  nextEpisodeToAir: t.Optional(EpisodeSchema),
  networks: t.Optional(t.Array(ProductionCompanySchema)),
  numberOfEpisodes: t.Optional(t.Number()),
  numberOfSeason: t.Optional(t.Number()),
  originCountry: t.Optional(t.Array(t.String())),
  originalLanguage: t.Optional(t.String()),
  originalName: t.Optional(t.String()),
  overview: t.Optional(t.String()),
  popularity: t.Optional(t.Number()),
  productionCompanies: t.Optional(t.Array(ProductionCompanySchema)),
  productionCountries: t.Optional(
    t.Array(t.Object({ iso_3166_1: t.Optional(t.String()), name: t.Optional(t.String()) })),
  ),
  spokenLanguages: t.Optional(t.Array(SpokenLanguageSchema)),
  seasons: t.Optional(t.Array(SeasonSchema)),
  status: t.Optional(t.String()),
  tagline: t.Optional(t.String()),
  type: t.Optional(t.String()),
  voteAverage: t.Optional(t.Number()),
  voteCount: t.Optional(t.Number()),
  credits: t.Optional(
    t.Object({ cast: t.Optional(t.Array(CastSchema)), crew: t.Optional(t.Array(CrewSchema)) }),
  ),
  externalIds: t.Optional(ExternalIdsSchema),
  keywords: t.Optional(t.Array(KeywordSchema)),
  mediaInfo: t.Optional(MediaInfoSchema),
  watchProviders: t.Optional(t.Array(WatchProvidersSchema)),
})

export const ServiceProfileSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  name: t.Optional(t.String({ example: '720p/1080p' })),
})

export const PageInfoSchema = t.Object({
  page: t.Optional(t.Number({ example: 1 })),
  pages: t.Optional(t.Number({ example: 10 })),
  results: t.Optional(t.Number({ example: 100 })),
})

export const DiscordSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      botUsername: t.Optional(t.String()),
      botAvatarUrl: t.Optional(t.String()),
      webhookUrl: t.Optional(t.String()),
      enableMentions: t.Optional(t.Boolean()),
    }),
  ),
})

export const SlackSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(t.Object({ webhookUrl: t.Optional(t.String()) })),
})

export const WebPushSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
})

export const WebhookSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      webhookUrl: t.Optional(t.String()),
      authHeader: t.Optional(t.String()),
      jsonPayload: t.Optional(t.String()),
    }),
  ),
})

export const TelegramSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      botUsername: t.Optional(t.String()),
      botAPI: t.Optional(t.String()),
      chatId: t.Optional(t.String()),
      sendSilently: t.Optional(t.Boolean()),
    }),
  ),
})

export const PushbulletSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      accessToken: t.Optional(t.String()),
      channelTag: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ),
})

export const PushoverSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      accessToken: t.Optional(t.String()),
      userToken: t.Optional(t.String()),
      sound: t.Optional(t.String()),
    }),
  ),
})

export const GotifySettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(t.Object({ url: t.Optional(t.String()), token: t.Optional(t.String()) })),
})

export const LunaSeaSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({ webhookUrl: t.Optional(t.String()), profileName: t.Optional(t.String()) }),
  ),
})

export const NotificationEmailSettingsSchema = t.Object({
  enabled: t.Optional(t.Boolean({ example: false })),
  types: t.Optional(t.Number({ example: 2 })),
  options: t.Optional(
    t.Object({
      emailFrom: t.Optional(t.String({ example: 'no-reply@example.com' })),
      senderName: t.Optional(t.String({ example: 'Overseerr' })),
      smtpHost: t.Optional(t.String({ example: '127.0.0.1' })),
      smtpPort: t.Optional(t.Number({ example: 465 })),
      secure: t.Optional(t.Boolean({ example: false })),
      ignoreTls: t.Optional(t.Boolean({ example: false })),
      requireTls: t.Optional(t.Boolean({ example: false })),
      authUser: t.Optional(t.Union([t.String(), t.Null()])),
      authPass: t.Optional(t.Union([t.String(), t.Null()])),
      allowSelfSigned: t.Optional(t.Boolean({ example: false })),
    }),
  ),
})

export const JobSchema = t.Object({
  id: t.Optional(t.String({ example: 'job-name' })),
  type: t.Optional(t.UnionEnum(['process', 'command'], { default: undefined })),
  interval: t.Optional(t.UnionEnum(['short', 'long', 'fixed'], { default: undefined })),
  name: t.Optional(t.String({ example: 'A Job Name' })),
  nextExecutionTime: t.Optional(t.String({ example: '2020-09-02T05:02:23.000Z' })),
  running: t.Optional(t.Boolean({ example: false })),
})

export const PersonDetailsSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  name: t.Optional(t.String()),
  deathday: t.Optional(t.String()),
  knownForDepartment: t.Optional(t.String()),
  alsoKnownAs: t.Optional(t.Array(t.String())),
  gender: t.Optional(t.String()),
  biography: t.Optional(t.String()),
  popularity: t.Optional(t.String()),
  placeOfBirth: t.Optional(t.String()),
  profilePath: t.Optional(t.String()),
  adult: t.Optional(t.Boolean()),
  imdbId: t.Optional(t.String()),
  homepage: t.Optional(t.String()),
})

export const CreditCastSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  originalLanguage: t.Optional(t.String()),
  episodeCount: t.Optional(t.Number()),
  overview: t.Optional(t.String()),
  originCountry: t.Optional(t.Array(t.String())),
  originalName: t.Optional(t.String()),
  voteCount: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  mediaType: t.Optional(t.String()),
  popularity: t.Optional(t.Number()),
  creditId: t.Optional(t.String()),
  backdropPath: t.Optional(t.String()),
  firstAirDate: t.Optional(t.String()),
  voteAverage: t.Optional(t.Number()),
  genreIds: t.Optional(t.Array(t.Number())),
  posterPath: t.Optional(t.String()),
  originalTitle: t.Optional(t.String()),
  video: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
  adult: t.Optional(t.Boolean()),
  releaseDate: t.Optional(t.String()),
  character: t.Optional(t.String()),
  mediaInfo: t.Optional(MediaInfoSchema),
})

export const CreditCrewSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  originalLanguage: t.Optional(t.String()),
  episodeCount: t.Optional(t.Number()),
  overview: t.Optional(t.String()),
  originCountry: t.Optional(t.Array(t.String())),
  originalName: t.Optional(t.String()),
  voteCount: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  mediaType: t.Optional(t.String()),
  popularity: t.Optional(t.Number()),
  creditId: t.Optional(t.String()),
  backdropPath: t.Optional(t.String()),
  firstAirDate: t.Optional(t.String()),
  voteAverage: t.Optional(t.Number()),
  genreIds: t.Optional(t.Array(t.Number())),
  posterPath: t.Optional(t.String()),
  originalTitle: t.Optional(t.String()),
  video: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
  adult: t.Optional(t.Boolean()),
  releaseDate: t.Optional(t.String()),
  department: t.Optional(t.String()),
  job: t.Optional(t.String()),
  mediaInfo: t.Optional(MediaInfoSchema),
})

export const CollectionSchema = t.Object({
  id: t.Optional(t.Number({ example: 123 })),
  name: t.Optional(t.String({ example: 'A Movie Collection' })),
  overview: t.Optional(t.String({ example: 'Overview of collection' })),
  posterPath: t.Optional(t.String()),
  backdropPath: t.Optional(t.String()),
  parts: t.Optional(t.Array(MovieResultSchema)),
})

export const SonarrSeriesSchema = t.Object({
  title: t.Optional(t.String({ example: 'COVID-25' })),
  sortTitle: t.Optional(t.String({ example: 'covid 25' })),
  seasonCount: t.Optional(t.Number({ example: 1 })),
  status: t.Optional(t.String({ example: 'upcoming' })),
  overview: t.Optional(
    t.String({ example: 'The thread is picked up again by Marianne Schmidt which ...' }),
  ),
  network: t.Optional(t.String({ example: 'CBS' })),
  airTime: t.Optional(t.String({ example: '02:15' })),
  images: t.Optional(
    t.Array(
      t.Object({
        coverType: t.Optional(t.String({ example: 'banner' })),
        url: t.Optional(
          t.String({
            example:
              '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
          }),
        ),
      }),
    ),
  ),
  remotePoster: t.Optional(
    t.String({ example: 'https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg' }),
  ),
  seasons: t.Optional(
    t.Array(
      t.Object({
        seasonNumber: t.Optional(t.Number({ example: 1 })),
        monitored: t.Optional(t.Boolean({ example: true })),
      }),
    ),
  ),
  year: t.Optional(t.Number({ example: 2015 })),
  path: t.Optional(t.String()),
  profileId: t.Optional(t.Number()),
  languageProfileId: t.Optional(t.Number()),
  seasonFolder: t.Optional(t.Boolean()),
  monitored: t.Optional(t.Boolean()),
  useSceneNumbering: t.Optional(t.Boolean()),
  runtime: t.Optional(t.Number()),
  tvdbId: t.Optional(t.Number({ example: 12345 })),
  tvRageId: t.Optional(t.Number()),
  tvMazeId: t.Optional(t.Number()),
  firstAired: t.Optional(t.String()),
  lastInfoSync: t.Optional(t.Union([t.String(), t.Null()])),
  seriesType: t.Optional(t.String()),
  cleanTitle: t.Optional(t.String()),
  imdbId: t.Optional(t.String()),
  titleSlug: t.Optional(t.String()),
  certification: t.Optional(t.String()),
  genres: t.Optional(t.Array(t.String())),
  tags: t.Optional(t.Array(t.String())),
  added: t.Optional(t.String()),
  ratings: t.Optional(
    t.Array(t.Object({ votes: t.Optional(t.Number()), value: t.Optional(t.Number()) })),
  ),
  qualityProfileId: t.Optional(t.Number()),
  id: t.Optional(t.Union([t.Number(), t.Null()])),
  rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
  addOptions: t.Optional(
    t.Array(
      t.Object({
        ignoreEpisodesWithFiles: t.Optional(t.Union([t.Boolean(), t.Null()])),
        ignoreEpisodesWithoutFiles: t.Optional(t.Union([t.Boolean(), t.Null()])),
        searchForMissingEpisodes: t.Optional(t.Union([t.Boolean(), t.Null()])),
      }),
    ),
  ),
})

export const NotificationAgentTypesSchema = t.Object({
  discord: t.Optional(t.Number()),
  email: t.Optional(t.Number()),
  pushbullet: t.Optional(t.Number()),
  pushover: t.Optional(t.Number()),
  slack: t.Optional(t.Number()),
  telegram: t.Optional(t.Number()),
  webhook: t.Optional(t.Number()),
  webpush: t.Optional(t.Number()),
})

export const UserSettingsNotificationsSchema = t.Object({
  notificationTypes: t.Optional(NotificationAgentTypesSchema),
  emailEnabled: t.Optional(t.Boolean()),
  pgpKey: t.Optional(t.Union([t.String(), t.Null()])),
  discordEnabled: t.Optional(t.Boolean()),
  discordEnabledTypes: t.Optional(t.Union([t.Number(), t.Null()])),
  discordId: t.Optional(t.Union([t.String(), t.Null()])),
  pushbulletAccessToken: t.Optional(t.Union([t.String(), t.Null()])),
  pushoverApplicationToken: t.Optional(t.Union([t.String(), t.Null()])),
  pushoverUserKey: t.Optional(t.Union([t.String(), t.Null()])),
  pushoverSound: t.Optional(t.Union([t.String(), t.Null()])),
  telegramEnabled: t.Optional(t.Boolean()),
  telegramBotUsername: t.Optional(t.Union([t.String(), t.Null()])),
  telegramChatId: t.Optional(t.Union([t.String(), t.Null()])),
  telegramSendSilently: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const IssueCommentSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  user: t.Optional(UserSchema),
  message: t.Optional(t.String({ example: 'A comment' })),
})

export const IssueSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  issueType: t.Optional(t.Number({ example: 1 })),
  media: t.Optional(MediaInfoSchema),
  createdBy: t.Optional(UserSchema),
  modifiedBy: t.Optional(UserSchema),
  comments: t.Optional(t.Array(IssueCommentSchema)),
})

export const DiscoverSliderSchema = t.Object({
  id: t.Optional(t.Number({ example: 1 })),
  type: t.Number({ example: 1 }),
  title: t.Union([t.String(), t.Null()]),
  isBuiltIn: t.Optional(t.Boolean()),
  enabled: t.Boolean(),
  data: t.Union([t.String({ example: '1234' }), t.Null()]),
})

export const WatchProviderRegionSchema = t.Object({
  iso_3166_1: t.Optional(t.String()),
  english_name: t.Optional(t.String()),
  native_name: t.Optional(t.String()),
})
