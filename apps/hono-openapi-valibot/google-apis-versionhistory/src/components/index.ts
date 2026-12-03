import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channelType: v.pipe(
          v.picklist([
            'CHANNEL_TYPE_UNSPECIFIED',
            'STABLE',
            'BETA',
            'DEV',
            'CANARY',
            'CANARY_ASAN',
            'ALL',
            'EXTENDED',
          ]),
          v.description('Type of channel.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
          ),
        ),
      }),
    ),
    v.description(
      'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
    ),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const IntervalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description(
            'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
    ),
  ),
  v.metadata({ ref: 'Interval' }),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const ListChannelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channels: v.pipe(v.array(ChannelSchema), v.description('The list of channels.')),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description('Response message for ListChannels.'),
  ),
  v.metadata({ ref: 'ListChannelsResponse' }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const PlatformSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Platform name. Format is "{product}/platforms/{platform}"'),
        ),
        platformType: v.pipe(
          v.picklist([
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
          ]),
          v.description('Type of platform.'),
        ),
      }),
    ),
    v.description(
      'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
    ),
  ),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const ListPlatformsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        platforms: v.pipe(v.array(PlatformSchema), v.description('The list of platforms.')),
      }),
    ),
    v.description('Response message for ListPlatforms.'),
  ),
  v.metadata({ ref: 'ListPlatformsResponse' }),
)

export type ListPlatformsResponse = v.InferOutput<typeof ListPlatformsResponseSchema>

export const ReleaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fraction: v.pipe(
          v.number(),
          v.description(
            'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
          ),
        ),
        fractionGroup: v.pipe(
          v.string(),
          v.description(
            'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
          ),
        ),
        serving: v.pipe(
          IntervalSchema,
          v.description(
            'Timestamp interval of when the release was live. If end_time is unspecified, the release is currently live.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('String containing just the version number. e.g. "84.0.4147.38"'),
        ),
      }),
    ),
    v.description(
      'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
    ),
  ),
  v.metadata({ ref: 'Release' }),
)

export type Release = v.InferOutput<typeof ReleaseSchema>

export const ListReleasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        releases: v.pipe(v.array(ReleaseSchema), v.description('The list of releases.')),
      }),
    ),
    v.description('Response message for ListReleases.'),
  ),
  v.metadata({ ref: 'ListReleasesResponse' }),
)

export type ListReleasesResponse = v.InferOutput<typeof ListReleasesResponseSchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('String containing just the version number. e.g. "84.0.4147.38"'),
        ),
      }),
    ),
    v.description(
      'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
    ),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ListVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        versions: v.pipe(v.array(VersionSchema), v.description('The list of versions.')),
      }),
    ),
    v.description('Response message for ListVersions.'),
  ),
  v.metadata({ ref: 'ListVersionsResponse' }),
)

export type ListVersionsResponse = v.InferOutput<typeof ListVersionsResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
