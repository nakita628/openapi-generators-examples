import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const UserSchema = type({
  id: 'number.integer',
  email: 'string',
  'username?': 'string',
  'plexToken?': 'string',
  'plexUsername?': 'string',
  'userType?': 'number.integer',
  'permissions?': 'number',
  'avatar?': 'string',
  createdAt: 'string',
  updatedAt: 'string',
  'requestCount?': 'number',
})

export type User = typeof UserSchema.infer

export const UserSettingsSchema = type({
  'locale?': 'string',
  'region?': 'string',
  'originalLanguage?': 'string',
})

export type UserSettings = typeof UserSettingsSchema.infer

export const MainSettingsSchema = type({
  'apiKey?': 'string',
  'appLanguage?': 'string',
  'applicationTitle?': 'string',
  'applicationUrl?': 'string',
  'trustProxy?': 'boolean',
  'csrfProtection?': 'boolean',
  'hideAvailable?': 'boolean',
  'partialRequestsEnabled?': 'boolean',
  'localLogin?': 'boolean',
  'newPlexLogin?': 'boolean',
  'defaultPermissions?': 'number',
})

export type MainSettings = typeof MainSettingsSchema.infer

export const PlexLibrarySchema = type({ id: 'string', name: 'string', enabled: 'boolean' })

export type PlexLibrary = typeof PlexLibrarySchema.infer

export const PlexSettingsSchema = type({
  name: 'string',
  machineId: 'string',
  ip: 'string',
  port: 'number',
  'useSsl?': 'boolean | null',
  'libraries?': type(PlexLibrarySchema).array(),
  'webAppUrl?': 'string | null',
})

export type PlexSettings = typeof PlexSettingsSchema.infer

export const PlexConnectionSchema = type({
  protocol: 'string',
  address: 'string',
  port: 'number',
  uri: 'string',
  local: 'boolean',
  'status?': 'number',
  'message?': 'string',
})

export type PlexConnection = typeof PlexConnectionSchema.infer

export const PlexDeviceSchema = type({
  name: 'string',
  product: 'string',
  productVersion: 'string',
  platform: 'string',
  'platformVersion?': 'string',
  device: 'string',
  clientIdentifier: 'string',
  createdAt: 'string',
  lastSeenAt: 'string',
  provides: 'string[]',
  owned: 'boolean',
  'ownerID?': 'string',
  'home?': 'boolean',
  'sourceTitle?': 'string',
  'accessToken?': 'string',
  'publicAddress?': 'string',
  'httpsRequired?': 'boolean',
  'synced?': 'boolean',
  'relay?': 'boolean',
  'dnsRebindingProtection?': 'boolean',
  'natLoopbackSupported?': 'boolean',
  'publicAddressMatches?': 'boolean',
  'presence?': 'boolean',
  connection: type(PlexConnectionSchema).array(),
})

export type PlexDevice = typeof PlexDeviceSchema.infer

export const TautulliSettingsSchema = type({
  'hostname?': 'string | null',
  'port?': 'number | null',
  'useSsl?': 'boolean | null',
  'apiKey?': 'string | null',
  'externalUrl?': 'string | null',
})

export type TautulliSettings = typeof TautulliSettingsSchema.infer

export const RadarrSettingsSchema = type({
  'id?': 'number',
  name: 'string',
  hostname: 'string',
  port: 'number',
  apiKey: 'string',
  useSsl: 'boolean',
  'baseUrl?': 'string',
  activeProfileId: 'number',
  activeProfileName: 'string',
  activeDirectory: 'string',
  is4k: 'boolean',
  minimumAvailability: 'string',
  isDefault: 'boolean',
  'externalUrl?': 'string',
  'syncEnabled?': 'boolean',
  'preventSearch?': 'boolean',
})

export type RadarrSettings = typeof RadarrSettingsSchema.infer

export const SonarrSettingsSchema = type({
  'id?': 'number',
  name: 'string',
  hostname: 'string',
  port: 'number',
  apiKey: 'string',
  useSsl: 'boolean',
  'baseUrl?': 'string',
  activeProfileId: 'number',
  activeProfileName: 'string',
  activeDirectory: 'string',
  'activeLanguageProfileId?': 'number',
  'activeAnimeProfileId?': 'number | null',
  'activeAnimeLanguageProfileId?': 'number | null',
  'activeAnimeProfileName?': 'string | null',
  'activeAnimeDirectory?': 'string | null',
  is4k: 'boolean',
  enableSeasonFolders: 'boolean',
  isDefault: 'boolean',
  'externalUrl?': 'string',
  'syncEnabled?': 'boolean',
  'preventSearch?': 'boolean',
})

export type SonarrSettings = typeof SonarrSettingsSchema.infer

export const ServarrTagSchema = type({ 'id?': 'number', 'label?': 'string' })

export type ServarrTag = typeof ServarrTagSchema.infer

export const PublicSettingsSchema = type({ 'initialized?': 'boolean' })

export type PublicSettings = typeof PublicSettingsSchema.infer

export const MediaInfoSchema = scope({
  UserSchema: UserSchema,
  MediaRequestSchema: {
    id: 'number',
    status: [
      'number',
      '@',
      'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
    ],
    'media?': 'MediaInfoSchema',
    'createdAt?': 'string',
    'updatedAt?': 'string',
    'requestedBy?': 'UserSchema',
    'modifiedBy?': 'UserSchema | string | null',
    'is4k?': 'boolean',
    'serverId?': 'number',
    'profileId?': 'number',
    'rootFolder?': 'string',
  },
  MediaInfoSchema: {
    'id?': 'number',
    'tmdbId?': 'number',
    'tvdbId?': 'number | null',
    'status?': [
      'number',
      '@',
      'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
    ],
    'requests?': 'MediaRequestSchema[]',
    'createdAt?': 'string',
    'updatedAt?': 'string',
  },
}).export().MediaInfoSchema

export type MediaInfo = typeof MediaInfoSchema.infer

export const MediaRequestSchema = scope({
  UserSchema: UserSchema,
  MediaRequestSchema: {
    id: 'number',
    status: [
      'number',
      '@',
      'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
    ],
    'media?': 'MediaInfoSchema',
    'createdAt?': 'string',
    'updatedAt?': 'string',
    'requestedBy?': 'UserSchema',
    'modifiedBy?': 'UserSchema | string | null',
    'is4k?': 'boolean',
    'serverId?': 'number',
    'profileId?': 'number',
    'rootFolder?': 'string',
  },
  MediaInfoSchema: {
    'id?': 'number',
    'tmdbId?': 'number',
    'tvdbId?': 'number | null',
    'status?': [
      'number',
      '@',
      'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
    ],
    'requests?': 'MediaRequestSchema[]',
    'createdAt?': 'string',
    'updatedAt?': 'string',
  },
}).export().MediaRequestSchema

export type MediaRequest = typeof MediaRequestSchema.infer

export const MovieResultSchema = type({
  id: 'number',
  mediaType: 'string',
  'popularity?': 'number',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'voteCount?': 'number',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'overview?': 'string',
  'originalLanguage?': 'string',
  title: 'string',
  'originalTitle?': 'string',
  'releaseDate?': 'string',
  'adult?': 'boolean',
  'video?': 'boolean',
  'mediaInfo?': MediaInfoSchema,
})

export type MovieResult = typeof MovieResultSchema.infer

export const TvResultSchema = type({
  'id?': 'number',
  'mediaType?': 'string',
  'popularity?': 'number',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'voteCount?': 'number',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'overview?': 'string',
  'originalLanguage?': 'string',
  'name?': 'string',
  'originalName?': 'string',
  'originCountry?': 'string[]',
  'firstAirDate?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type TvResult = typeof TvResultSchema.infer

export const PersonResultSchema = type({
  'id?': 'number',
  'profilePath?': 'string',
  'adult?': 'boolean',
  'mediaType?': 'string',
  'knownFor?': type(type(MovieResultSchema).or(TvResultSchema)).array(),
})

export type PersonResult = typeof PersonResultSchema.infer

export const GenreSchema = type({ 'id?': 'number', 'name?': 'string' })

export type Genre = typeof GenreSchema.infer

export const CompanySchema = type({
  'id?': 'number',
  'logo_path?': 'string | null',
  'name?': 'string',
})

export type Company = typeof CompanySchema.infer

export const ProductionCompanySchema = type({
  'id?': 'number',
  'logoPath?': 'string | null',
  'originCountry?': 'string',
  'name?': 'string',
})

export type ProductionCompany = typeof ProductionCompanySchema.infer

export const NetworkSchema = type({
  'id?': 'number',
  'logoPath?': 'string | null',
  'originCountry?': 'string',
  'name?': 'string',
})

export type Network = typeof NetworkSchema.infer

export const RelatedVideoSchema = type({
  'url?': 'string',
  'key?': 'string',
  'name?': 'string',
  'size?': 'number',
  'type?':
    "'Clip' | 'Teaser' | 'Trailer' | 'Featurette' | 'Opening Credits' | 'Behind the Scenes' | 'Bloopers'",
  'site?': "'YouTube'",
})

export type RelatedVideo = typeof RelatedVideoSchema.infer

export const SpokenLanguageSchema = type({
  'englishName?': 'string | null',
  'iso_639_1?': 'string',
  'name?': 'string',
})

export type SpokenLanguage = typeof SpokenLanguageSchema.infer

export const CastSchema = type({
  'id?': 'number',
  'castId?': 'number',
  'character?': 'string',
  'creditId?': 'string',
  'gender?': 'number',
  'name?': 'string',
  'order?': 'number',
  'profilePath?': 'string | null',
})

export type Cast = typeof CastSchema.infer

export const CrewSchema = type({
  'id?': 'number',
  'creditId?': 'string',
  'gender?': 'number',
  'name?': 'string',
  'job?': 'string',
  'department?': 'string',
  'profilePath?': 'string | null',
})

export type Crew = typeof CrewSchema.infer

export const ExternalIdsSchema = type({
  'facebookId?': 'string | null',
  'freebaseId?': 'string | null',
  'freebaseMid?': 'string | null',
  'imdbId?': 'string | null',
  'instagramId?': 'string | null',
  'tvdbId?': 'number | null',
  'tvrageId?': 'number | null',
  'twitterId?': 'string | null',
})

export type ExternalIds = typeof ExternalIdsSchema.infer

export const WatchProviderDetailsSchema = type({
  'displayPriority?': 'number',
  'logoPath?': 'string',
  'id?': 'number',
  'name?': 'string',
})

export type WatchProviderDetails = typeof WatchProviderDetailsSchema.infer

export const WatchProvidersSchema = type(
  type({
    'iso_3166_1?': 'string',
    'link?': 'string',
    'buy?': type(WatchProviderDetailsSchema).array(),
    'flatrate?': 'unknown',
  }),
).array()

export type WatchProviders = typeof WatchProvidersSchema.infer

export const MovieDetailsSchema = type({
  'id?': 'number',
  'imdbId?': 'string',
  'adult?': 'boolean',
  'backdropPath?': 'string',
  'posterPath?': 'string',
  'budget?': 'number',
  'genres?': type(GenreSchema).array(),
  'homepage?': 'string',
  'relatedVideos?': type(RelatedVideoSchema).array(),
  'originalLanguage?': 'string',
  'originalTitle?': 'string',
  'overview?': 'string',
  'popularity?': 'number',
  'productionCompanies?': type(ProductionCompanySchema).array(),
  'productionCountries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
  'releaseDate?': 'string',
  'releases?': type({
    'results?': type(
      type({
        'iso_3166_1?': 'string',
        'rating?': 'string | null',
        'release_dates?': type(
          type({
            'certification?': 'string',
            'iso_639_1?': 'string | null',
            'note?': 'string | null',
            'release_date?': 'string',
            'type?': 'number',
          }),
        ).array(),
      }),
    ).array(),
  }),
  'revenue?': 'number | null',
  'runtime?': 'number',
  'spokenLanguages?': type(SpokenLanguageSchema).array(),
  'status?': 'string',
  'tagline?': 'string',
  'title?': 'string',
  'video?': 'boolean',
  'voteAverage?': 'number',
  'voteCount?': 'number',
  'credits?': type({ 'cast?': type(CastSchema).array(), 'crew?': type(CrewSchema).array() }),
  'collection?': type({
    'id?': 'number',
    'name?': 'string',
    'posterPath?': 'string',
    'backdropPath?': 'string',
  }),
  'externalIds?': ExternalIdsSchema,
  'mediaInfo?': MediaInfoSchema,
  'watchProviders?': type(WatchProvidersSchema).array(),
})

export type MovieDetails = typeof MovieDetailsSchema.infer

export const EpisodeSchema = type({
  'id?': 'number',
  'name?': 'string',
  'airDate?': 'string | null',
  'episodeNumber?': 'number',
  'overview?': 'string',
  'productionCode?': 'string',
  'seasonNumber?': 'number',
  'showId?': 'number',
  'stillPath?': 'string | null',
  'voteAverage?': 'number',
  'voteCount?': 'number',
})

export type Episode = typeof EpisodeSchema.infer

export const SeasonSchema = type({
  'id?': 'number',
  'airDate?': 'string | null',
  'episodeCount?': 'number',
  'name?': 'string',
  'overview?': 'string',
  'posterPath?': 'string',
  'seasonNumber?': 'number',
  'episodes?': type(EpisodeSchema).array(),
})

export type Season = typeof SeasonSchema.infer

export const KeywordSchema = type({ 'id?': 'number', 'name?': 'string' })

export type Keyword = typeof KeywordSchema.infer

export const TvDetailsSchema = type({
  'id?': 'number',
  'backdropPath?': 'string',
  'posterPath?': 'string',
  'contentRatings?': type({
    'results?': type(type({ 'iso_3166_1?': 'string', 'rating?': 'string' })).array(),
  }),
  'createdBy?': type(
    type({
      'id?': 'number',
      'name?': 'string',
      'gender?': 'number',
      'profilePath?': 'string | null',
    }),
  ).array(),
  'episodeRunTime?': 'number[]',
  'firstAirDate?': 'string',
  'genres?': type(GenreSchema).array(),
  'homepage?': 'string',
  'inProduction?': 'boolean',
  'languages?': 'string[]',
  'lastAirDate?': 'string',
  'lastEpisodeToAir?': EpisodeSchema,
  'name?': 'string',
  'nextEpisodeToAir?': EpisodeSchema,
  'networks?': type(ProductionCompanySchema).array(),
  'numberOfEpisodes?': 'number',
  'numberOfSeason?': 'number',
  'originCountry?': 'string[]',
  'originalLanguage?': 'string',
  'originalName?': 'string',
  'overview?': 'string',
  'popularity?': 'number',
  'productionCompanies?': type(ProductionCompanySchema).array(),
  'productionCountries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
  'spokenLanguages?': type(SpokenLanguageSchema).array(),
  'seasons?': type(SeasonSchema).array(),
  'status?': 'string',
  'tagline?': 'string',
  'type?': 'string',
  'voteAverage?': 'number',
  'voteCount?': 'number',
  'credits?': type({ 'cast?': type(CastSchema).array(), 'crew?': type(CrewSchema).array() }),
  'externalIds?': ExternalIdsSchema,
  'keywords?': type(KeywordSchema).array(),
  'mediaInfo?': MediaInfoSchema,
  'watchProviders?': type(WatchProvidersSchema).array(),
})

export type TvDetails = typeof TvDetailsSchema.infer

export const ServiceProfileSchema = type({ 'id?': 'number', 'name?': 'string' })

export type ServiceProfile = typeof ServiceProfileSchema.infer

export const PageInfoSchema = type({ 'page?': 'number', 'pages?': 'number', 'results?': 'number' })

export type PageInfo = typeof PageInfoSchema.infer

export const DiscordSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'botUsername?': 'string',
    'botAvatarUrl?': 'string',
    'webhookUrl?': 'string',
    'enableMentions?': 'boolean',
  }),
})

export type DiscordSettings = typeof DiscordSettingsSchema.infer

export const SlackSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string' }),
})

export type SlackSettings = typeof SlackSettingsSchema.infer

export const WebPushSettingsSchema = type({ 'enabled?': 'boolean', 'types?': 'number' })

export type WebPushSettings = typeof WebPushSettingsSchema.infer

export const WebhookSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string', 'authHeader?': 'string', 'jsonPayload?': 'string' }),
})

export type WebhookSettings = typeof WebhookSettingsSchema.infer

export const TelegramSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'botUsername?': 'string',
    'botAPI?': 'string',
    'chatId?': 'string',
    'sendSilently?': 'boolean',
  }),
})

export type TelegramSettings = typeof TelegramSettingsSchema.infer

export const PushbulletSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'accessToken?': 'string', 'channelTag?': 'string | null' }),
})

export type PushbulletSettings = typeof PushbulletSettingsSchema.infer

export const PushoverSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'accessToken?': 'string', 'userToken?': 'string', 'sound?': 'string' }),
})

export type PushoverSettings = typeof PushoverSettingsSchema.infer

export const GotifySettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'url?': 'string', 'token?': 'string' }),
})

export type GotifySettings = typeof GotifySettingsSchema.infer

export const LunaSeaSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string', 'profileName?': 'string' }),
})

export type LunaSeaSettings = typeof LunaSeaSettingsSchema.infer

export const NotificationEmailSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'emailFrom?': 'string',
    'senderName?': 'string',
    'smtpHost?': 'string',
    'smtpPort?': 'number',
    'secure?': 'boolean',
    'ignoreTls?': 'boolean',
    'requireTls?': 'boolean',
    'authUser?': 'string | null',
    'authPass?': 'string | null',
    'allowSelfSigned?': 'boolean',
  }),
})

export type NotificationEmailSettings = typeof NotificationEmailSettingsSchema.infer

export const JobSchema = type({
  'id?': 'string',
  'type?': "'process' | 'command'",
  'interval?': "'short' | 'long' | 'fixed'",
  'name?': 'string',
  'nextExecutionTime?': 'string',
  'running?': 'boolean',
})

export type Job = typeof JobSchema.infer

export const PersonDetailsSchema = type({
  'id?': 'number',
  'name?': 'string',
  'deathday?': 'string',
  'knownForDepartment?': 'string',
  'alsoKnownAs?': 'string[]',
  'gender?': 'string',
  'biography?': 'string',
  'popularity?': 'string',
  'placeOfBirth?': 'string',
  'profilePath?': 'string',
  'adult?': 'boolean',
  'imdbId?': 'string',
  'homepage?': 'string',
})

export type PersonDetails = typeof PersonDetailsSchema.infer

export const CreditCastSchema = type({
  'id?': 'number',
  'originalLanguage?': 'string',
  'episodeCount?': 'number',
  'overview?': 'string',
  'originCountry?': 'string[]',
  'originalName?': 'string',
  'voteCount?': 'number',
  'name?': 'string',
  'mediaType?': 'string',
  'popularity?': 'number',
  'creditId?': 'string',
  'backdropPath?': 'string',
  'firstAirDate?': 'string',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'posterPath?': 'string',
  'originalTitle?': 'string',
  'video?': 'boolean',
  'title?': 'string',
  'adult?': 'boolean',
  'releaseDate?': 'string',
  'character?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type CreditCast = typeof CreditCastSchema.infer

export const CreditCrewSchema = type({
  'id?': 'number',
  'originalLanguage?': 'string',
  'episodeCount?': 'number',
  'overview?': 'string',
  'originCountry?': 'string[]',
  'originalName?': 'string',
  'voteCount?': 'number',
  'name?': 'string',
  'mediaType?': 'string',
  'popularity?': 'number',
  'creditId?': 'string',
  'backdropPath?': 'string',
  'firstAirDate?': 'string',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'posterPath?': 'string',
  'originalTitle?': 'string',
  'video?': 'boolean',
  'title?': 'string',
  'adult?': 'boolean',
  'releaseDate?': 'string',
  'department?': 'string',
  'job?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type CreditCrew = typeof CreditCrewSchema.infer

export const CollectionSchema = type({
  'id?': 'number',
  'name?': 'string',
  'overview?': 'string',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'parts?': type(MovieResultSchema).array(),
})

export type Collection = typeof CollectionSchema.infer

export const SonarrSeriesSchema = type({
  'title?': 'string',
  'sortTitle?': 'string',
  'seasonCount?': 'number',
  'status?': 'string',
  'overview?': 'string',
  'network?': 'string',
  'airTime?': 'string',
  'images?': type(type({ 'coverType?': 'string', 'url?': 'string' })).array(),
  'remotePoster?': 'string',
  'seasons?': type(type({ 'seasonNumber?': 'number', 'monitored?': 'boolean' })).array(),
  'year?': 'number',
  'path?': 'string',
  'profileId?': 'number',
  'languageProfileId?': 'number',
  'seasonFolder?': 'boolean',
  'monitored?': 'boolean',
  'useSceneNumbering?': 'boolean',
  'runtime?': 'number',
  'tvdbId?': 'number',
  'tvRageId?': 'number',
  'tvMazeId?': 'number',
  'firstAired?': 'string',
  'lastInfoSync?': 'string | null',
  'seriesType?': 'string',
  'cleanTitle?': 'string',
  'imdbId?': 'string',
  'titleSlug?': 'string',
  'certification?': 'string',
  'genres?': 'string[]',
  'tags?': 'string[]',
  'added?': 'string',
  'ratings?': type(type({ 'votes?': 'number', 'value?': 'number' })).array(),
  'qualityProfileId?': 'number',
  'id?': 'number | null',
  'rootFolderPath?': 'string | null',
  'addOptions?': type(
    type({
      'ignoreEpisodesWithFiles?': 'boolean | null',
      'ignoreEpisodesWithoutFiles?': 'boolean | null',
      'searchForMissingEpisodes?': 'boolean | null',
    }),
  ).array(),
})

export type SonarrSeries = typeof SonarrSeriesSchema.infer

export const NotificationAgentTypesSchema = type({
  'discord?': 'number',
  'email?': 'number',
  'pushbullet?': 'number',
  'pushover?': 'number',
  'slack?': 'number',
  'telegram?': 'number',
  'webhook?': 'number',
  'webpush?': 'number',
})

export type NotificationAgentTypes = typeof NotificationAgentTypesSchema.infer

export const UserSettingsNotificationsSchema = type({
  'notificationTypes?': NotificationAgentTypesSchema,
  'emailEnabled?': 'boolean',
  'pgpKey?': 'string | null',
  'discordEnabled?': 'boolean',
  'discordEnabledTypes?': 'number | null',
  'discordId?': 'string | null',
  'pushbulletAccessToken?': 'string | null',
  'pushoverApplicationToken?': 'string | null',
  'pushoverUserKey?': 'string | null',
  'pushoverSound?': 'string | null',
  'telegramEnabled?': 'boolean',
  'telegramBotUsername?': 'string | null',
  'telegramChatId?': 'string | null',
  'telegramSendSilently?': 'boolean | null',
})

export type UserSettingsNotifications = typeof UserSettingsNotificationsSchema.infer

export const IssueCommentSchema = type({
  'id?': 'number',
  'user?': UserSchema,
  'message?': 'string',
})

export type IssueComment = typeof IssueCommentSchema.infer

export const IssueSchema = type({
  'id?': 'number',
  'issueType?': 'number',
  'media?': MediaInfoSchema,
  'createdBy?': UserSchema,
  'modifiedBy?': UserSchema,
  'comments?': type(IssueCommentSchema).array(),
})

export type Issue = typeof IssueSchema.infer

export const DiscoverSliderSchema = type({
  'id?': 'number',
  type: 'number',
  title: 'string | null',
  'isBuiltIn?': 'boolean',
  enabled: 'boolean',
  data: 'string | null',
})

export type DiscoverSlider = typeof DiscoverSliderSchema.infer

export const WatchProviderRegionSchema = type({
  'iso_3166_1?': 'string',
  'english_name?': 'string',
  'native_name?': 'string',
})

export type WatchProviderRegion = typeof WatchProviderRegionSchema.infer

export const CookieAuthSecurityScheme = { type: 'apiKey', name: 'connect.sid', in: 'cookie' }
export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' }

export const getStatusHandler = defineHandler({
  response: {
    '~standard': type({
      'version?': 'string',
      'commitTag?': 'string',
      'updateAvailable?': 'boolean',
      'commitsBehind?': 'number',
      'restartRequired?': 'boolean',
    })['~standard'],
  },
})

export const getStatusAppdataHandler = defineHandler({
  response: { '~standard': type({ 'appData?': 'boolean', 'appDataPath?': 'string' })['~standard'] },
})

export const getSettingsMainHandler = defineHandler({
  response: { '~standard': MainSettingsSchema['~standard'] },
})

export const postSettingsMainHandler = defineHandler({
  json: { '~standard': MainSettingsSchema['~standard'] },
  response: { '~standard': MainSettingsSchema['~standard'] },
})

export const postSettingsMainRegenerateHandler = defineHandler({
  response: { '~standard': MainSettingsSchema['~standard'] },
})

export const getSettingsPlexHandler = defineHandler({
  response: { '~standard': PlexSettingsSchema['~standard'] },
})

export const postSettingsPlexHandler = defineHandler({
  json: { '~standard': PlexSettingsSchema['~standard'] },
  response: { '~standard': PlexSettingsSchema['~standard'] },
})

export const getSettingsPlexLibraryHandler = defineHandler({
  query: {
    '~standard': type({ 'sync?': 'string | null', 'enable?': 'string | null' })['~standard'],
  },
  response: { '~standard': type(PlexLibrarySchema).array()['~standard'] },
})

export const getSettingsPlexSyncHandler = defineHandler({
  response: {
    '~standard': type({
      'running?': 'boolean',
      'progress?': 'number',
      'total?': 'number',
      'currentLibrary?': PlexLibrarySchema,
      'libraries?': type(PlexLibrarySchema).array(),
    })['~standard'],
  },
})

export const postSettingsPlexSyncHandler = defineHandler({
  json: { '~standard': type({ 'cancel?': 'boolean', 'start?': 'boolean' })['~standard'] },
  response: {
    '~standard': type({
      'running?': 'boolean',
      'progress?': 'number',
      'total?': 'number',
      'currentLibrary?': PlexLibrarySchema,
      'libraries?': type(PlexLibrarySchema).array(),
    })['~standard'],
  },
})

export const getSettingsPlexDevicesServersHandler = defineHandler({
  response: { '~standard': type(PlexDeviceSchema).array()['~standard'] },
})

export const getSettingsPlexUsersHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'id?': 'string',
        'title?': 'string',
        'username?': 'string',
        'email?': 'string',
        'thumb?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getSettingsTautulliHandler = defineHandler({
  response: { '~standard': TautulliSettingsSchema['~standard'] },
})

export const postSettingsTautulliHandler = defineHandler({
  json: { '~standard': TautulliSettingsSchema['~standard'] },
  response: { '~standard': TautulliSettingsSchema['~standard'] },
})

export const getSettingsRadarrHandler = defineHandler({
  response: { '~standard': type(RadarrSettingsSchema).array()['~standard'] },
})

export const postSettingsRadarrHandler = defineHandler({
  json: { '~standard': RadarrSettingsSchema['~standard'] },
  response: { '~standard': RadarrSettingsSchema['~standard'] },
})

export const postSettingsRadarrTestHandler = defineHandler({
  json: {
    '~standard': type({
      hostname: 'string',
      port: 'number',
      apiKey: 'string',
      useSsl: 'boolean',
      'baseUrl?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'profiles?': type(ServiceProfileSchema).array() })['~standard'] },
})

export const putSettingsRadarrRadarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      radarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RadarrSettingsSchema['~standard'] },
  response: { '~standard': RadarrSettingsSchema['~standard'] },
})

export const deleteSettingsRadarrRadarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      radarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RadarrSettingsSchema['~standard'] },
})

export const getSettingsRadarrRadarrIdProfilesHandler = defineHandler({
  param: {
    '~standard': type({
      radarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(ServiceProfileSchema).array()['~standard'] },
})

export const getSettingsSonarrHandler = defineHandler({
  response: { '~standard': type(SonarrSettingsSchema).array()['~standard'] },
})

export const postSettingsSonarrHandler = defineHandler({
  json: { '~standard': SonarrSettingsSchema['~standard'] },
  response: { '~standard': SonarrSettingsSchema['~standard'] },
})

export const postSettingsSonarrTestHandler = defineHandler({
  json: {
    '~standard': type({
      hostname: 'string',
      port: 'number',
      apiKey: 'string',
      useSsl: 'boolean',
      'baseUrl?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'profiles?': type(ServiceProfileSchema).array() })['~standard'] },
})

export const putSettingsSonarrSonarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      sonarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SonarrSettingsSchema['~standard'] },
  response: { '~standard': SonarrSettingsSchema['~standard'] },
})

export const deleteSettingsSonarrSonarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      sonarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SonarrSettingsSchema['~standard'] },
})

export const getSettingsPublicHandler = defineHandler({
  response: { '~standard': PublicSettingsSchema['~standard'] },
})

export const postSettingsInitializeHandler = defineHandler({
  response: { '~standard': PublicSettingsSchema['~standard'] },
})

export const getSettingsJobsHandler = defineHandler({
  response: { '~standard': type(JobSchema).array()['~standard'] },
})

export const postSettingsJobsJobIdRunHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postSettingsJobsJobIdCancelHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postSettingsJobsJobIdScheduleHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  json: { '~standard': type({ 'schedule?': 'string' })['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getSettingsCacheHandler = defineHandler({
  response: {
    '~standard': type({
      'imageCache?': type({ 'tmdb?': type({ 'size?': 'number', 'imageCount?': 'number' }) }),
      'apiCaches?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'stats?': type({
            'hits?': 'number',
            'misses?': 'number',
            'keys?': 'number',
            'ksize?': 'number',
            'vsize?': 'number',
          }),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postSettingsCacheCacheIdFlushHandler = defineHandler({
  param: { '~standard': type({ cacheId: 'string' })['~standard'] },
})

export const getSettingsLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'filter?': "'debug' | 'info' | 'warn' | 'error' | null",
      'search?': 'string | null',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'label?': 'string',
        'level?': 'string',
        'message?': 'string',
        'timestamp?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getSettingsNotificationsEmailHandler = defineHandler({
  response: { '~standard': NotificationEmailSettingsSchema['~standard'] },
})

export const postSettingsNotificationsEmailHandler = defineHandler({
  json: { '~standard': NotificationEmailSettingsSchema['~standard'] },
  response: { '~standard': NotificationEmailSettingsSchema['~standard'] },
})

export const postSettingsNotificationsEmailTestHandler = defineHandler({
  json: { '~standard': NotificationEmailSettingsSchema['~standard'] },
})

export const getSettingsNotificationsDiscordHandler = defineHandler({
  response: { '~standard': DiscordSettingsSchema['~standard'] },
})

export const postSettingsNotificationsDiscordHandler = defineHandler({
  json: { '~standard': DiscordSettingsSchema['~standard'] },
  response: { '~standard': DiscordSettingsSchema['~standard'] },
})

export const postSettingsNotificationsDiscordTestHandler = defineHandler({
  json: { '~standard': DiscordSettingsSchema['~standard'] },
})

export const getSettingsNotificationsLunaseaHandler = defineHandler({
  response: { '~standard': LunaSeaSettingsSchema['~standard'] },
})

export const postSettingsNotificationsLunaseaHandler = defineHandler({
  json: { '~standard': LunaSeaSettingsSchema['~standard'] },
  response: { '~standard': LunaSeaSettingsSchema['~standard'] },
})

export const postSettingsNotificationsLunaseaTestHandler = defineHandler({
  json: { '~standard': LunaSeaSettingsSchema['~standard'] },
})

export const getSettingsNotificationsPushbulletHandler = defineHandler({
  response: { '~standard': PushbulletSettingsSchema['~standard'] },
})

export const postSettingsNotificationsPushbulletHandler = defineHandler({
  json: { '~standard': PushbulletSettingsSchema['~standard'] },
  response: { '~standard': PushbulletSettingsSchema['~standard'] },
})

export const postSettingsNotificationsPushbulletTestHandler = defineHandler({
  json: { '~standard': PushbulletSettingsSchema['~standard'] },
})

export const getSettingsNotificationsPushoverHandler = defineHandler({
  response: { '~standard': PushoverSettingsSchema['~standard'] },
})

export const postSettingsNotificationsPushoverHandler = defineHandler({
  json: { '~standard': PushoverSettingsSchema['~standard'] },
  response: { '~standard': PushoverSettingsSchema['~standard'] },
})

export const postSettingsNotificationsPushoverTestHandler = defineHandler({
  json: { '~standard': PushoverSettingsSchema['~standard'] },
})

export const getSettingsNotificationsPushoverSoundsHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'name?': 'string', 'description?': 'string' })).array()['~standard'],
  },
})

export const getSettingsNotificationsGotifyHandler = defineHandler({
  response: { '~standard': GotifySettingsSchema['~standard'] },
})

export const postSettingsNotificationsGotifyHandler = defineHandler({
  json: { '~standard': GotifySettingsSchema['~standard'] },
  response: { '~standard': GotifySettingsSchema['~standard'] },
})

export const postSettingsNotificationsGotifyTestHandler = defineHandler({
  json: { '~standard': GotifySettingsSchema['~standard'] },
})

export const getSettingsNotificationsSlackHandler = defineHandler({
  response: { '~standard': SlackSettingsSchema['~standard'] },
})

export const postSettingsNotificationsSlackHandler = defineHandler({
  json: { '~standard': SlackSettingsSchema['~standard'] },
  response: { '~standard': SlackSettingsSchema['~standard'] },
})

export const postSettingsNotificationsSlackTestHandler = defineHandler({
  json: { '~standard': SlackSettingsSchema['~standard'] },
})

export const getSettingsNotificationsTelegramHandler = defineHandler({
  response: { '~standard': TelegramSettingsSchema['~standard'] },
})

export const postSettingsNotificationsTelegramHandler = defineHandler({
  json: { '~standard': TelegramSettingsSchema['~standard'] },
  response: { '~standard': TelegramSettingsSchema['~standard'] },
})

export const postSettingsNotificationsTelegramTestHandler = defineHandler({
  json: { '~standard': TelegramSettingsSchema['~standard'] },
})

export const getSettingsNotificationsWebpushHandler = defineHandler({
  response: { '~standard': WebPushSettingsSchema['~standard'] },
})

export const postSettingsNotificationsWebpushHandler = defineHandler({
  json: { '~standard': WebPushSettingsSchema['~standard'] },
  response: { '~standard': WebPushSettingsSchema['~standard'] },
})

export const postSettingsNotificationsWebpushTestHandler = defineHandler({
  json: { '~standard': WebPushSettingsSchema['~standard'] },
})

export const getSettingsNotificationsWebhookHandler = defineHandler({
  response: { '~standard': WebhookSettingsSchema['~standard'] },
})

export const postSettingsNotificationsWebhookHandler = defineHandler({
  json: { '~standard': WebhookSettingsSchema['~standard'] },
  response: { '~standard': WebhookSettingsSchema['~standard'] },
})

export const postSettingsNotificationsWebhookTestHandler = defineHandler({
  json: { '~standard': WebhookSettingsSchema['~standard'] },
})

export const getSettingsDiscoverHandler = defineHandler({
  response: { '~standard': type(DiscoverSliderSchema).array()['~standard'] },
})

export const postSettingsDiscoverHandler = defineHandler({
  json: { '~standard': type(DiscoverSliderSchema).array()['~standard'] },
  response: { '~standard': type(DiscoverSliderSchema).array()['~standard'] },
})

export const putSettingsDiscoverSliderIdHandler = defineHandler({
  param: {
    '~standard': type({
      sliderId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })['~standard'],
  },
  response: { '~standard': DiscoverSliderSchema['~standard'] },
})

export const deleteSettingsDiscoverSliderIdHandler = defineHandler({
  param: {
    '~standard': type({
      sliderId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': DiscoverSliderSchema['~standard'] },
})

export const postSettingsDiscoverAddHandler = defineHandler({
  json: {
    '~standard': type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })['~standard'],
  },
  response: { '~standard': DiscoverSliderSchema['~standard'] },
})

export const getSettingsDiscoverResetHandler = defineHandler({})

export const getSettingsAboutHandler = defineHandler({
  response: {
    '~standard': type({
      'version?': 'string',
      'totalRequests?': 'number',
      'totalMediaItems?': 'number',
      'tz?': 'string | null',
      'appDataPath?': 'string',
    })['~standard'],
  },
})

export const getAuthMeHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const postAuthPlexHandler = defineHandler({
  json: { '~standard': type({ authToken: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postAuthLocalHandler = defineHandler({
  json: { '~standard': type({ email: 'string', password: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postAuthLogoutHandler = defineHandler({
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const postAuthResetPasswordHandler = defineHandler({
  json: { '~standard': type({ email: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const postAuthResetPasswordGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  json: { '~standard': type({ password: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const getUserHandler = defineHandler({
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?': "'created' | 'updated' | 'requests' | 'displayname'",
    })['~standard'],
  },
  response: {
    '~standard': type({ 'pageInfo?': PageInfoSchema, 'results?': type(UserSchema).array() })[
      '~standard'
    ],
  },
})

export const putUserHandler = defineHandler({
  json: {
    '~standard': type({ 'ids?': 'number.integer[]', 'permissions?': 'number.integer' })[
      '~standard'
    ],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const postUserHandler = defineHandler({
  json: {
    '~standard': type({ 'email?': 'string', 'username?': 'string', 'permissions?': 'number' })[
      '~standard'
    ],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUserImportFromPlexHandler = defineHandler({
  json: { '~standard': type({ 'plexIds?': 'string[]' })['~standard'] },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const postUserRegisterPushSubscriptionHandler = defineHandler({
  json: {
    '~standard': type({
      endpoint: 'string',
      auth: 'string',
      p256dh: 'string',
      'userAgent?': 'string',
    })['~standard'],
  },
})

export const getUserUserIdPushSubscriptionsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'endpoint?': 'string',
      'p256dh?': 'string',
      'auth?': 'string',
      'userAgent?': 'string',
    })['~standard'],
  },
})

export const getUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      endpoint: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'endpoint?': 'string',
      'p256dh?': 'string',
      'auth?': 'string',
      'userAgent?': 'string',
    })['~standard'],
  },
})

export const deleteUserUserIdPushSubscriptionEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      endpoint: 'string',
    })['~standard'],
  },
})

export const getUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUserUserIdRequestsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'pageInfo?': PageInfoSchema,
      'results?': type(MediaRequestSchema).array(),
    })['~standard'],
  },
})

export const getUserUserIdQuotaHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'movie?': type({
        'days?': 'number',
        'limit?': 'number',
        'used?': 'number',
        'remaining?': 'number',
        'restricted?': 'boolean',
      }),
      'tv?': type({
        'days?': 'number',
        'limit?': 'number',
        'used?': 'number',
        'remaining?': 'number',
        'restricted?': 'boolean',
      }),
    })['~standard'],
  },
})

export const getUserUserIdWatchlistHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type({
          'tmdbId?': 'number',
          'ratingKey?': 'string',
          'type?': 'string',
          'title?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getUserUserIdSettingsMainHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'username?': 'string' })['~standard'] },
})

export const postUserUserIdSettingsMainHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ 'username?': 'string | null' })['~standard'] },
  response: { '~standard': type({ 'username?': 'string' })['~standard'] },
})

export const getUserUserIdSettingsPasswordHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'hasPassword?': 'boolean' })['~standard'] },
})

export const postUserUserIdSettingsPasswordHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'currentPassword?': 'string | null', newPassword: 'string' })['~standard'],
  },
})

export const getUserUserIdSettingsNotificationsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSettingsNotificationsSchema['~standard'] },
})

export const postUserUserIdSettingsNotificationsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': UserSettingsNotificationsSchema['~standard'] },
  response: { '~standard': UserSettingsNotificationsSchema['~standard'] },
})

export const getUserUserIdSettingsPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'permissions?': 'number' })['~standard'] },
})

export const postUserUserIdSettingsPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ permissions: 'number' })['~standard'] },
  response: { '~standard': type({ 'permissions?': 'number' })['~standard'] },
})

export const getUserUserIdWatchDataHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'recentlyWatched?': type(MediaInfoSchema).array(),
      'playCount?': 'number',
    })['~standard'],
  },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
      ).array(),
    })['~standard'],
  },
})

export const getSearchKeywordHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(KeywordSchema).array(),
    })['~standard'],
  },
})

export const getSearchCompanyHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(CompanySchema).array(),
    })['~standard'],
  },
})

export const getDiscoverMoviesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
      'genre?': 'string',
      'studio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keywords?': 'string',
      'sortBy?': 'string',
      'primaryReleaseDateGte?': 'string',
      'primaryReleaseDateLte?': 'string',
      'withRuntimeGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'withRuntimeLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'watchRegion?': 'string',
      'watchProviders?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverMoviesGenreGenreIdHandler = defineHandler({
  param: { '~standard': type({ genreId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'genre?': GenreSchema,
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverMoviesLanguageLanguageHandler = defineHandler({
  param: { '~standard': type({ language: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'language?': SpokenLanguageSchema,
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverMoviesStudioStudioIdHandler = defineHandler({
  param: { '~standard': type({ studioId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'studio?': ProductionCompanySchema,
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverMoviesUpcomingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTvHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
      'genre?': 'string',
      'network?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keywords?': 'string',
      'sortBy?': 'string',
      'firstAirDateGte?': 'string',
      'firstAirDateLte?': 'string',
      'withRuntimeGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'withRuntimeLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'watchRegion?': 'string',
      'watchProviders?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTvLanguageLanguageHandler = defineHandler({
  param: { '~standard': type({ language: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'language?': SpokenLanguageSchema,
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTvGenreGenreIdHandler = defineHandler({
  param: { '~standard': type({ genreId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'genre?': GenreSchema,
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTvNetworkNetworkIdHandler = defineHandler({
  param: { '~standard': type({ networkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'network?': NetworkSchema,
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTvUpcomingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverTrendingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
      ).array(),
    })['~standard'],
  },
})

export const getDiscoverKeywordKeywordIdMoviesHandler = defineHandler({
  param: {
    '~standard': type({
      keywordId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getDiscoverGenresliderMovieHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' }),
    ).array()['~standard'],
  },
})

export const getDiscoverGenresliderTvHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' }),
    ).array()['~standard'],
  },
})

export const getDiscoverWatchlistHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type({
          'tmdbId?': 'number',
          'ratingKey?': 'string',
          'type?': 'string',
          'title?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getRequestHandler = defineHandler({
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'filter?':
        "'all' | 'approved' | 'available' | 'pending' | 'processing' | 'unavailable' | 'failed' | 'deleted' | 'completed' | null",
      'sort?': "'added' | 'modified'",
      'requestedBy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'pageInfo?': PageInfoSchema,
      'results?': type(MediaRequestSchema).array(),
    })['~standard'],
  },
})

export const postRequestHandler = defineHandler({
  json: {
    '~standard': type({
      mediaType: "'movie' | 'tv'",
      mediaId: 'number',
      'tvdbId?': 'number',
      'seasons?': "number >= 0[] | 'all'",
      'is4k?': 'boolean',
      'serverId?': 'number',
      'profileId?': 'number',
      'rootFolder?': 'string',
      'languageProfileId?': 'number',
      'userId?': 'number | null',
    })['~standard'],
  },
  response: { '~standard': MediaRequestSchema['~standard'] },
})

export const getRequestCountHandler = defineHandler({
  response: {
    '~standard': type({
      'total?': 'number',
      'movie?': 'number',
      'tv?': 'number',
      'pending?': 'number',
      'approved?': 'number',
      'declined?': 'number',
      'processing?': 'number',
      'available?': 'number',
    })['~standard'],
  },
})

export const getRequestRequestIdHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
  response: { '~standard': MediaRequestSchema['~standard'] },
})

export const putRequestRequestIdHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      mediaType: "'movie' | 'tv'",
      'seasons?': 'number >= 0[]',
      'is4k?': 'boolean',
      'serverId?': 'number',
      'profileId?': 'number',
      'rootFolder?': 'string',
      'languageProfileId?': 'number',
      'userId?': 'number | null',
    })['~standard'],
  },
  response: { '~standard': MediaRequestSchema['~standard'] },
})

export const deleteRequestRequestIdHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
})

export const postRequestRequestIdRetryHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
  response: { '~standard': MediaRequestSchema['~standard'] },
})

export const postRequestRequestIdStatusHandler = defineHandler({
  param: {
    '~standard': type({ requestId: 'string', status: "'approve' | 'decline'" })['~standard'],
  },
  response: { '~standard': MediaRequestSchema['~standard'] },
})

export const getMovieMovieIdHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': MovieDetailsSchema['~standard'] },
})

export const getMovieMovieIdRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getMovieMovieIdSimilarHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
    })['~standard'],
  },
})

export const getMovieMovieIdRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'title?': 'string',
      'year?': 'number',
      'url?': 'string',
      'criticsScore?': 'number',
      'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
      'audienceScore?': 'number',
      'audienceRating?': "'Spilled' | 'Upright'",
    })['~standard'],
  },
})

export const getMovieMovieIdRatingscombinedHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rt?': type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
        'audienceScore?': 'number',
        'audienceRating?': "'Spilled' | 'Upright'",
      }),
      'imdb?': type({ 'title?': 'string', 'url?': 'string', 'criticsScore?': 'number' }),
    })['~standard'],
  },
})

export const getTvTvIdHandler = defineHandler({
  param: {
    '~standard': type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': TvDetailsSchema['~standard'] },
})

export const getTvTvIdSeasonSeasonIdHandler = defineHandler({
  param: {
    '~standard': type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      seasonId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': SeasonSchema['~standard'] },
})

export const getTvTvIdRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getTvTvIdSimilarHandler = defineHandler({
  param: {
    '~standard': type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
    })['~standard'],
  },
})

export const getTvTvIdRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'title?': 'string',
      'year?': 'number',
      'url?': 'string',
      'criticsScore?': 'number',
      'criticsRating?': "'Rotten' | 'Fresh'",
    })['~standard'],
  },
})

export const getPersonPersonIdHandler = defineHandler({
  param: {
    '~standard': type({
      personId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': PersonDetailsSchema['~standard'] },
})

export const getPersonPersonIdCombinedCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      personId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'cast?': type(CreditCastSchema).array(),
      'crew?': type(CreditCrewSchema).array(),
      'id?': 'number',
    })['~standard'],
  },
})

export const getMediaHandler = defineHandler({
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'filter?':
        "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
      'sort?': "'added' | 'modified' | 'mediaAdded'",
    })['~standard'],
  },
  response: {
    '~standard': type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaInfoSchema).array() })[
      '~standard'
    ],
  },
})

export const deleteMediaMediaIdHandler = defineHandler({
  param: { '~standard': type({ mediaId: 'string' })['~standard'] },
})

export const postMediaMediaIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      mediaId: 'string',
      status: "'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'",
    })['~standard'],
  },
  json: { '~standard': type({ 'is4k?': 'boolean' })['~standard'] },
  response: { '~standard': MediaInfoSchema['~standard'] },
})

export const getMediaMediaIdWatchDataHandler = defineHandler({
  param: { '~standard': type({ mediaId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'playCount7Days?': 'number',
        'playCount30Days?': 'number',
        'playCount?': 'number',
        'users?': type(UserSchema).array(),
      }),
      'data4k?': type({
        'playCount7Days?': 'number',
        'playCount30Days?': 'number',
        'playCount?': 'number',
        'users?': type(UserSchema).array(),
      }),
    })['~standard'],
  },
})

export const getCollectionCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getServiceRadarrHandler = defineHandler({
  response: { '~standard': type(RadarrSettingsSchema).array()['~standard'] },
})

export const getServiceRadarrRadarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      radarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'server?': RadarrSettingsSchema, 'profiles?': ServiceProfileSchema })[
      '~standard'
    ],
  },
})

export const getServiceSonarrHandler = defineHandler({
  response: { '~standard': type(SonarrSettingsSchema).array()['~standard'] },
})

export const getServiceSonarrSonarrIdHandler = defineHandler({
  param: {
    '~standard': type({
      sonarrId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'server?': SonarrSettingsSchema, 'profiles?': ServiceProfileSchema })[
      '~standard'
    ],
  },
})

export const getServiceSonarrLookupTmdbIdHandler = defineHandler({
  param: {
    '~standard': type({
      tmdbId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SonarrSeriesSchema).array()['~standard'] },
})

export const getRegionsHandler = defineHandler({
  response: {
    '~standard': type(type({ 'iso_3166_1?': 'string', 'english_name?': 'string' })).array()[
      '~standard'
    ],
  },
})

export const getLanguagesHandler = defineHandler({
  response: {
    '~standard': type(
      type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' }),
    ).array()['~standard'],
  },
})

export const getStudioStudioIdHandler = defineHandler({
  param: {
    '~standard': type({
      studioId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ProductionCompanySchema['~standard'] },
})

export const getNetworkNetworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      networkId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ProductionCompanySchema['~standard'] },
})

export const getGenresMovieHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'id?': 'number', 'name?': 'string' })).array()['~standard'],
  },
})

export const getGenresTvHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'id?': 'number', 'name?': 'string' })).array()['~standard'],
  },
})

export const getBackdropsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getIssueHandler = defineHandler({
  query: {
    '~standard': type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?': "'added' | 'modified'",
      'filter?': "'all' | 'open' | 'resolved'",
      'requestedBy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'pageInfo?': PageInfoSchema, 'results?': type(IssueSchema).array() })[
      '~standard'
    ],
  },
})

export const postIssueHandler = defineHandler({
  json: {
    '~standard': type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' })[
      '~standard'
    ],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const getIssueCountHandler = defineHandler({
  response: {
    '~standard': type({
      'total?': 'number',
      'video?': 'number',
      'audio?': 'number',
      'subtitles?': 'number',
      'others?': 'number',
      'open?': 'number',
      'closed?': 'number',
    })['~standard'],
  },
})

export const getIssueIssueIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const deleteIssueIssueIdHandler = defineHandler({
  param: { '~standard': type({ issueId: 'string' })['~standard'] },
})

export const postIssueIssueIdCommentHandler = defineHandler({
  param: {
    '~standard': type({
      issueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ message: 'string' })['~standard'] },
  response: { '~standard': IssueSchema['~standard'] },
})

export const postIssueIssueIdStatusHandler = defineHandler({
  param: { '~standard': type({ issueId: 'string', status: "'open' | 'resolved'" })['~standard'] },
  response: { '~standard': IssueSchema['~standard'] },
})

export const getIssueCommentCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string' })['~standard'] },
  response: { '~standard': IssueCommentSchema['~standard'] },
})

export const putIssueCommentCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string' })['~standard'] },
  json: { '~standard': type({ 'message?': 'string' })['~standard'] },
  response: { '~standard': IssueCommentSchema['~standard'] },
})

export const deleteIssueCommentCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string' })['~standard'] },
})

export const getKeywordKeywordIdHandler = defineHandler({
  param: {
    '~standard': type({
      keywordId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': KeywordSchema['~standard'] },
})

export const getWatchprovidersRegionsHandler = defineHandler({
  response: { '~standard': type(WatchProviderRegionSchema).array()['~standard'] },
})

export const getWatchprovidersMoviesHandler = defineHandler({
  query: { '~standard': type({ watchRegion: 'string' })['~standard'] },
  response: { '~standard': type(WatchProviderDetailsSchema).array()['~standard'] },
})

export const getWatchprovidersTvHandler = defineHandler({
  query: { '~standard': type({ watchRegion: 'string' })['~standard'] },
  response: { '~standard': type(WatchProviderDetailsSchema).array()['~standard'] },
})
