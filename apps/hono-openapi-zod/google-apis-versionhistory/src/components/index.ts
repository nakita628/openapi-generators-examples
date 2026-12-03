import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ChannelSchema = z
  .object({
    channelType: z
      .enum([
        'CHANNEL_TYPE_UNSPECIFIED',
        'STABLE',
        'BETA',
        'DEV',
        'CANARY',
        'CANARY_ASAN',
        'ALL',
        'EXTENDED',
      ])
      .meta({ description: 'Type of channel.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Channel name. Format is "{product}/platforms/{platform}/channels/{channel}"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Each Channel is owned by a Platform and owns a collection of versions. Possible Channels are listed in the Channel enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const IntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })
  .meta({ ref: 'Interval' })

export type Interval = z.infer<typeof IntervalSchema>

export const ListChannelsResponseSchema = z
  .object({
    channels: z.array(ChannelSchema).meta({ description: 'The list of channels.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListChannels.' })
  .meta({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const PlatformSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Platform name. Format is "{product}/platforms/{platform}"' })
      .exactOptional(),
    platformType: z
      .enum([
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
      ])
      .meta({ description: 'Type of platform.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Each Platform is owned by a Product and owns a collection of channels. Available platforms are listed in Platform enum below. Not all Channels are available for every Platform (e.g. CANARY does not exist for LINUX).',
  })
  .meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const ListPlatformsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    platforms: z
      .array(PlatformSchema)
      .meta({ description: 'The list of platforms.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListPlatforms.' })
  .meta({ ref: 'ListPlatformsResponse' })

export type ListPlatformsResponse = z.infer<typeof ListPlatformsResponseSchema>

export const ReleaseSchema = z
  .object({
    fraction: z
      .number()
      .meta({
        description:
          'Rollout fraction. This fraction indicates the fraction of people that should receive this version in this release. If the fraction is not specified in ReleaseManager, the API will assume fraction is 1.',
      })
      .exactOptional(),
    fractionGroup: z
      .string()
      .meta({
        description:
          'Rollout fraction group. Only fractions with the same fraction_group are statistically comparable: there may be non-fractional differences between different fraction groups.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Release name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}/releases/{release}"',
      })
      .exactOptional(),
    serving: IntervalSchema.meta({
      description:
        'Timestamp interval of when the release was live. If end_time is unspecified, the release is currently live.',
    }).exactOptional(),
    version: z
      .string()
      .meta({ description: 'String containing just the version number. e.g. "84.0.4147.38"' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Release is owned by a Version. A Release contains information about the release(s) of its parent version. This includes when the release began and ended, as well as what percentage it was released at. If the version is released again, or if the serving percentage changes, it will create another release under the version.',
  })
  .meta({ ref: 'Release' })

export type Release = z.infer<typeof ReleaseSchema>

export const ListReleasesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    releases: z.array(ReleaseSchema).meta({ description: 'The list of releases.' }).exactOptional(),
  })
  .meta({ description: 'Response message for ListReleases.' })
  .meta({ ref: 'ListReleasesResponse' })

export type ListReleasesResponse = z.infer<typeof ListReleasesResponseSchema>

export const VersionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Version name. Format is "{product}/platforms/{platform}/channels/{channel}/versions/{version}" e.g. "chrome/platforms/win/channels/beta/versions/84.0.4147.38"',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'String containing just the version number. e.g. "84.0.4147.38"' })
      .exactOptional(),
  })
  .meta({
    description:
      'Each Version is owned by a Channel. A Version only displays the Version number (e.g. 84.0.4147.38). A Version owns a collection of releases.',
  })
  .meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>

export const ListVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    versions: z.array(VersionSchema).meta({ description: 'The list of versions.' }).exactOptional(),
  })
  .meta({ description: 'Response message for ListVersions.' })
  .meta({ ref: 'ListVersionsResponse' })

export type ListVersionsResponse = z.infer<typeof ListVersionsResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
