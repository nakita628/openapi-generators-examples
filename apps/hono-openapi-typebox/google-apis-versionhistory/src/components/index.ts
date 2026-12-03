import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    ref: 'Channel',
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
    ref: 'Interval',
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
  { ref: 'ListChannelsResponse', description: 'Response message for ListChannels.' },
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
    ref: 'Platform',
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
  { ref: 'ListPlatformsResponse', description: 'Response message for ListPlatforms.' },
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
    ref: 'Release',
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
  { ref: 'ListReleasesResponse', description: 'Response message for ListReleases.' },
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
    ref: 'Version',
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
  { ref: 'ListVersionsResponse', description: 'Response message for ListVersions.' },
)

export type ListVersionsResponse = Static<typeof ListVersionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
