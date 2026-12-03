import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateManagedShortLinkResponseSchema,
  CreateShortDynamicLinkResponseSchema,
  DeviceInfoSchema,
  DynamicLinkInfoSchema,
  DynamicLinkStatsSchema,
  GetIosPostInstallAttributionResponseSchema,
  GetIosReopenAttributionResponseSchema,
  SuffixSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1InstallAttribution: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'appInstallationTime?': type('string').describe(
          'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
        ),
        'bundleId?': type('string').describe('APP bundle ID.'),
        'device?': DeviceInfoSchema.describe('Device information.'),
        'iosVersion?': type('string').describe('iOS version, ie: 9.3.5. Consider adding "build".'),
        'retrievalMethod?': type(
          "'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD' | 'IMPLICIT_WEAK_MATCH' | 'EXPLICIT_WEAK_MATCH' | 'EXPLICIT_STRONG_AFTER_WEAK_MATCH'",
        ).describe(
          'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
        ),
        'sdkVersion?': type('string').describe(
          'Google SDK version. Version takes the form "$major.$minor.$patch"',
        ),
        'uniqueMatchLinkToCheck?': type('string').describe(
          'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
        ),
        'visualStyle?': type("'UNKNOWN_VISUAL_STYLE' | 'DEFAULT_STYLE' | 'CUSTOM_STYLE'").describe(
          'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
        ),
      }),
    )
    .output(GetIosPostInstallAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ManagedShortLinksCreate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'dynamicLinkInfo?': DynamicLinkInfoSchema.describe(
          'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
        'longDynamicLink?': type('string').describe(
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
        'name?': type('string').describe(
          "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
        ),
        'sdkVersion?': type('string').describe(
          'Google SDK version. Version takes the form "$major.$minor.$patch"',
        ),
        'suffix?': SuffixSchema.describe('Short Dynamic Link suffix. Optional.'),
      }),
    )
    .output(CreateManagedShortLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReopenAttribution: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'bundleId?': type('string').describe('APP bundle ID.'),
        'requestedLink?': type('string').describe(
          'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
        ),
        'sdkVersion?': type('string').describe(
          'Google SDK version. Version takes the form "$major.$minor.$patch"',
        ),
      }),
    )
    .output(GetIosReopenAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShortLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'dynamicLinkInfo?': DynamicLinkInfoSchema.describe(
          'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
        'longDynamicLink?': type('string').describe(
          'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        ),
        'sdkVersion?': type('string').describe(
          'Google SDK version. Version takes the form "$major.$minor.$patch"',
        ),
        'suffix?': SuffixSchema.describe('Short Dynamic Link suffix. Optional.'),
      }),
    )
    .output(CreateShortDynamicLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DynamicLinkLinkStats: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        dynamicLink: 'string',
        'durationDays?': 'string',
        'sdkVersion?': 'string',
      }),
    )
    .output(DynamicLinkStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
