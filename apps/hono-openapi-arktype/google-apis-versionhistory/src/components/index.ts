import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ChannelSchema = type({
  'channelType?': type(
    "'CHANNEL_TYPE_UNSPECIFIED' | 'STABLE' | 'BETA' | 'DEV' | 'CANARY' | 'CANARY_ASAN' | 'ALL' | 'EXTENDED'",
  ).describe('Type of channel.'),
  'name?': type('string').describe(
    'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
  ),
})
  .describe(
    'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  )
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const IntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
})
  .describe(
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  )
  .configure({ ref: 'Interval' })

export type Interval = typeof IntervalSchema.infer

export const ListChannelsResponseSchema = type({
  'channels?': type(ChannelSchema).array().describe('The list of channels.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('Response message for ListChannels.')
  .configure({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const PlatformSchema = type({
  'name?': type('string').describe('Platform name. Format is "{product}/platforms/{platform}"'),
  'platformType?': type(
    "'PLATFORM_TYPE_UNSPECIFIED' | 'WIN' | 'WIN64' | 'MAC' | 'LINUX' | 'ANDROID' | 'WEBVIEW' | 'IOS' | 'ALL' | 'MAC_ARM64' | 'LACROS' | 'LACROS_ARM32' | 'CHROMEOS' | 'LACROS_ARM64' | 'FUCHSIA'",
  ).describe('Type of platform.'),
})
  .describe(
    'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  )
  .configure({ ref: 'Platform' })

export type Platform = typeof PlatformSchema.infer

export const ListPlatformsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'platforms?': type(PlatformSchema).array().describe('The list of platforms.'),
})
  .describe('Response message for ListPlatforms.')
  .configure({ ref: 'ListPlatformsResponse' })

export type ListPlatformsResponse = typeof ListPlatformsResponseSchema.infer

export const ReleaseSchema = type({
  'fraction?': type('number').describe(
    'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
  ),
  'fractionGroup?': type('string').describe(
    'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
  ),
  'name?': type('string').describe(
    'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
  ),
  'serving?': IntervalSchema.describe(
    'Timestamp interval of when the release was live. If end_time is unspecified, the release is currently live.',
  ),
  'version?': type('string').describe(
    'String containing just the version number. e.g. "84.0.4147.38"',
  ),
})
  .describe(
    'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
  )
  .configure({ ref: 'Release' })

export type Release = typeof ReleaseSchema.infer

export const ListReleasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'releases?': type(ReleaseSchema).array().describe('The list of releases.'),
})
  .describe('Response message for ListReleases.')
  .configure({ ref: 'ListReleasesResponse' })

export type ListReleasesResponse = typeof ListReleasesResponseSchema.infer

export const VersionSchema = type({
  'name?': type('string').describe(
    'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
  ),
  'version?': type('string').describe(
    'String containing just the version number. e.g. "84.0.4147.38"',
  ),
})
  .describe(
    'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
  )
  .configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const ListVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'versions?': type(VersionSchema).array().describe('The list of versions.'),
})
  .describe('Response message for ListVersions.')
  .configure({ ref: 'ListVersionsResponse' })

export type ListVersionsResponse = typeof ListVersionsResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
