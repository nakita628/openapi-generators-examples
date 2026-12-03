import { t } from 'elysia'

export const ChannelSchema = t.Object(
  {
    channelType: t.Optional(
      t.UnionEnum(
        [
          'CHANNEL_TYPE_UNSPECIFIED',
          'STABLE',
          'BETA',
          'DEV',
          'CANARY',
          'CANARY_ASAN',
          'ALL',
          'EXTENDED',
        ],
        { description: 'Type of channel.', default: undefined },
      ),
    ),
    name: t.Optional(
      t.String({
        description: 'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
      }),
    ),
  },
  {
    description:
      'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  },
)

export const IntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: t.Optional(
      t.String({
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

export const ListChannelsResponseSchema = t.Object(
  {
    channels: t.Optional(t.Array(ChannelSchema, { description: 'The list of channels.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListChannels.' },
)

export const PlatformSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Platform name. Format is "{product}/platforms/{platform}"' }),
    ),
    platformType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of platform.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  },
)

export const ListPlatformsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    platforms: t.Optional(t.Array(PlatformSchema, { description: 'The list of platforms.' })),
  },
  { description: 'Response message for ListPlatforms.' },
)

export const ReleaseSchema = t.Object(
  {
    fraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
      }),
    ),
    fractionGroup: t.Optional(
      t.String({
        description:
          'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
      }),
    ),
    serving: t.Optional(IntervalSchema),
    version: t.Optional(
      t.String({ description: 'String containing just the version number. e.g. "84.0.4147.38"' }),
    ),
  },
  {
    description:
      'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
  },
)

export const ListReleasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: t.Optional(t.Array(ReleaseSchema, { description: 'The list of releases.' })),
  },
  { description: 'Response message for ListReleases.' },
)

export const VersionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
      }),
    ),
    version: t.Optional(
      t.String({ description: 'String containing just the version number. e.g. "84.0.4147.38"' }),
    ),
  },
  {
    description:
      'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
  },
)

export const ListVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    versions: t.Optional(t.Array(VersionSchema, { description: 'The list of versions.' })),
  },
  { description: 'Response message for ListVersions.' },
)
