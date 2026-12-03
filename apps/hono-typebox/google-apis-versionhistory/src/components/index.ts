import { Type, Codec, type Static } from 'typebox'

export const ChannelSchema = Type.Object(
  {
    channelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANNEL_TYPE_UNSPECIFIED'),
          Type.Literal('STABLE'),
          Type.Literal('BETA'),
          Type.Literal('DEV'),
          Type.Literal('CANARY'),
          Type.Literal('CANARY_ASAN'),
          Type.Literal('ALL'),
          Type.Literal('EXTENDED'),
        ],
        { description: 'Type of channel.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
      }),
    ),
  },
  {
    description:
      'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const IntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type Interval = Static<typeof IntervalSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    channels: Type.Optional(Type.Array(ChannelSchema, { description: 'The list of channels.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListChannels.' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const PlatformSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Platform name. Format is "{product}/platforms/{platform}"' }),
    ),
    platformType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('WIN'),
          Type.Literal('WIN64'),
          Type.Literal('MAC'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('WEBVIEW'),
          Type.Literal('IOS'),
          Type.Literal('ALL'),
          Type.Literal('MAC_ARM64'),
          Type.Literal('LACROS'),
          Type.Literal('LACROS_ARM32'),
          Type.Literal('CHROMEOS'),
          Type.Literal('LACROS_ARM64'),
          Type.Literal('FUCHSIA'),
        ],
        { description: 'Type of platform.' },
      ),
    ),
  },
  {
    description:
      'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  },
)

export type Platform = Static<typeof PlatformSchema>

export const ListPlatformsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    platforms: Type.Optional(Type.Array(PlatformSchema, { description: 'The list of platforms.' })),
  },
  { description: 'Response message for ListPlatforms.' },
)

export type ListPlatformsResponse = Static<typeof ListPlatformsResponseSchema>

export const ReleaseSchema = Type.Object(
  {
    fraction: Type.Optional(
      Type.Number({
        description:
          'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
      }),
    ),
    fractionGroup: Type.Optional(
      Type.String({
        description:
          'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
      }),
    ),
    serving: Type.Optional(IntervalSchema),
    version: Type.Optional(
      Type.String({
        description: 'String containing just the version number. e.g. "84.0.4147.38"',
      }),
    ),
  },
  {
    description:
      'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
  },
)

export type Release = Static<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: Type.Optional(Type.Array(ReleaseSchema, { description: 'The list of releases.' })),
  },
  { description: 'Response message for ListReleases.' },
)

export type ListReleasesResponse = Static<typeof ListReleasesResponseSchema>

export const VersionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'String containing just the version number. e.g. "84.0.4147.38"',
      }),
    ),
  },
  {
    description:
      'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
  },
)

export type Version = Static<typeof VersionSchema>

export const ListVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    versions: Type.Optional(Type.Array(VersionSchema, { description: 'The list of versions.' })),
  },
  { description: 'Response message for ListVersions.' },
)

export type ListVersionsResponse = Static<typeof ListVersionsResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
