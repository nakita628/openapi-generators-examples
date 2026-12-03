import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ChannelSchema = Schema.Struct({
  channelType: Schema.optionalKey(
    Schema.Literals([
      'CHANNEL_TYPE_UNSPECIFIED',
      'STABLE',
      'BETA',
      'DEV',
      'CANARY',
      'CANARY_ASAN',
      'ALL',
      'EXTENDED',
    ]).annotate({ description: 'Type of channel.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
    }),
  ),
})
  .annotate({
    description:
      'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  })
  .annotate({ identifier: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const IntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })
  .annotate({ identifier: 'Interval' })

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const ListChannelsResponseSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(ChannelSchema).annotate({ description: 'The list of channels.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListChannels.' })
  .annotate({ identifier: 'ListChannelsResponse' })

export type ListChannelsResponse = Schema.Schema.Type<typeof ListChannelsResponseSchema>

export const PlatformSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Platform name. Format is "{product}/platforms/{platform}"',
    }),
  ),
  platformType: Schema.optionalKey(
    Schema.Literals([
      'PLATFORM_TYPE_UNSPECIFIED',
      'WIN',
      'WIN64',
      'MAC',
      'LINUX',
      'ANDROID',
      'WEBVIEW',
      'IOS',
      'ALL',
      'MAC_ARM64',
      'LACROS',
      'LACROS_ARM32',
      'CHROMEOS',
      'LACROS_ARM64',
      'FUCHSIA',
    ]).annotate({ description: 'Type of platform.' }),
  ),
})
  .annotate({
    description:
      'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  })
  .annotate({ identifier: 'Platform' })

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const ListPlatformsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(PlatformSchema).annotate({ description: 'The list of platforms.' }),
  ),
})
  .annotate({ description: 'Response message for ListPlatforms.' })
  .annotate({ identifier: 'ListPlatformsResponse' })

export type ListPlatformsResponse = Schema.Schema.Type<typeof ListPlatformsResponseSchema>

export const ReleaseSchema = Schema.Struct({
  fraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
    }),
  ),
  fractionGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
    }),
  ),
  serving: Schema.optionalKey(
    IntervalSchema.annotate({
      description:
        'Timestamp interval of when the release was live. If end_time is unspecified, the release is currently live.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String containing just the version number. e.g. "84.0.4147.38"',
    }),
  ),
})
  .annotate({
    description:
      'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
  })
  .annotate({ identifier: 'Release' })

export type Release = Schema.Schema.Type<typeof ReleaseSchema>

export const ListReleasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(ReleaseSchema).annotate({ description: 'The list of releases.' }),
  ),
})
  .annotate({ description: 'Response message for ListReleases.' })
  .annotate({ identifier: 'ListReleasesResponse' })

export type ListReleasesResponse = Schema.Schema.Type<typeof ListReleasesResponseSchema>

export const VersionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String containing just the version number. e.g. "84.0.4147.38"',
    }),
  ),
})
  .annotate({
    description:
      'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
  })
  .annotate({ identifier: 'Version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ListVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(VersionSchema).annotate({ description: 'The list of versions.' }),
  ),
})
  .annotate({ description: 'Response message for ListVersions.' })
  .annotate({ identifier: 'ListVersionsResponse' })

export type ListVersionsResponse = Schema.Schema.Type<typeof ListVersionsResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
