import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PlatformSummarySchema = type({
  'betterAdsStatus?': type("'UNKNOWN' | 'PASSING' | 'WARNING' | 'FAILING'").describe(
    "The site's Ad Experience Report status on this platform.",
  ),
  'enforcementTime?': type('string').describe(
    'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
  ),
  'filterStatus?': type("'UNKNOWN' | 'ON' | 'OFF' | 'PAUSED' | 'PENDING'").describe(
    "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
  ),
  'lastChangeTime?': type('string').describe(
    "The time at which the site's status last changed on this platform.",
  ),
  'region?': type("'REGION_UNKNOWN' | 'REGION_A' | 'REGION_B' | 'REGION_C'")
    .array()
    .describe(
      "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
    ),
  'reportUrl?': type('string').describe(
    'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
  ),
  'underReview?': type('boolean').describe(
    'Whether the site is currently under review on this platform.',
  ),
}).describe("A site's Ad Experience Report summary on a single platform.")

export type PlatformSummary = typeof PlatformSummarySchema.infer

export const SiteSummaryResponseSchema = type({
  'desktopSummary?': PlatformSummarySchema.describe(
    "The site's Ad Experience Report summary on desktop.",
  ),
  'mobileSummary?': PlatformSummarySchema.describe(
    "The site's Ad Experience Report summary on mobile.",
  ),
  'reviewedSite?': type('string').describe('The name of the reviewed site, e.g. `google.com`.'),
}).describe('Response message for GetSiteSummary.')

export type SiteSummaryResponse = typeof SiteSummaryResponseSchema.infer

export const ViolatingSitesResponseSchema = type({
  'violatingSites?': type(SiteSummaryResponseSchema)
    .array()
    .describe('The list of violating sites.'),
}).describe('Response message for ListViolatingSites.')

export type ViolatingSitesResponse = typeof ViolatingSitesResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1ViolatingSitesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ViolatingSitesResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SiteSummaryResponseSchema['~standard'] },
})
