import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlatformSummarySchema = v.pipe(
  v.partial(
    v.object({
      betterAdsStatus: v.pipe(
        v.picklist(['UNKNOWN', 'PASSING', 'WARNING', 'FAILING']),
        v.description("The site's Ad Experience Report status on this platform."),
      ),
      enforcementTime: v.pipe(
        v.string(),
        v.description(
          'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
        ),
      ),
      filterStatus: v.pipe(
        v.picklist(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING']),
        v.description(
          "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
        ),
      ),
      lastChangeTime: v.pipe(
        v.string(),
        v.description("The time at which the site's status last changed on this platform."),
      ),
      region: v.pipe(
        v.array(v.picklist(['REGION_UNKNOWN', 'REGION_A', 'REGION_B', 'REGION_C'])),
        v.description(
          "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
        ),
      ),
      reportUrl: v.pipe(
        v.string(),
        v.description(
          'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
        ),
      ),
      underReview: v.pipe(
        v.boolean(),
        v.description('Whether the site is currently under review on this platform.'),
      ),
    }),
  ),
  v.description("A site's Ad Experience Report summary on a single platform."),
)

export type PlatformSummary = v.InferOutput<typeof PlatformSummarySchema>

export const SiteSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      desktopSummary: v.pipe(
        PlatformSummarySchema,
        v.description("The site's Ad Experience Report summary on desktop."),
      ),
      mobileSummary: v.pipe(
        PlatformSummarySchema,
        v.description("The site's Ad Experience Report summary on mobile."),
      ),
      reviewedSite: v.pipe(
        v.string(),
        v.description('The name of the reviewed site, e.g. `google.com`.'),
      ),
    }),
  ),
  v.description('Response message for GetSiteSummary.'),
)

export type SiteSummaryResponse = v.InferOutput<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      violatingSites: v.pipe(
        v.array(SiteSummaryResponseSchema),
        v.description('The list of violating sites.'),
      ),
    }),
  ),
  v.description('Response message for ListViolatingSites.'),
)

export type ViolatingSitesResponse = v.InferOutput<typeof ViolatingSitesResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1ViolatingSitesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ViolatingSitesResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SiteSummaryResponseSchema,
})
