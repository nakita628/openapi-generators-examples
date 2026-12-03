import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PlatformSummarySchema = z
  .object({
    betterAdsStatus: z
      .enum(['UNKNOWN', 'PASSING', 'WARNING', 'FAILING'])
      .meta({ description: "The site's Ad Experience Report status on this platform." })
      .exactOptional(),
    enforcementTime: z
      .string()
      .meta({
        description:
          'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
      })
      .exactOptional(),
    filterStatus: z
      .enum(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING'])
      .meta({
        description:
          "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
      })
      .exactOptional(),
    lastChangeTime: z
      .string()
      .meta({ description: "The time at which the site's status last changed on this platform." })
      .exactOptional(),
    region: z
      .array(z.enum(['REGION_UNKNOWN', 'REGION_A', 'REGION_B', 'REGION_C']))
      .meta({
        description:
          "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
      })
      .exactOptional(),
    reportUrl: z
      .string()
      .meta({
        description:
          'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
      })
      .exactOptional(),
    underReview: z
      .boolean()
      .meta({ description: 'Whether the site is currently under review on this platform.' })
      .exactOptional(),
  })
  .meta({ description: "A site's Ad Experience Report summary on a single platform." })

export type PlatformSummary = z.infer<typeof PlatformSummarySchema>

export const SiteSummaryResponseSchema = z
  .object({
    desktopSummary: PlatformSummarySchema.meta({
      description: "The site's Ad Experience Report summary on desktop.",
    }).exactOptional(),
    mobileSummary: PlatformSummarySchema.meta({
      description: "The site's Ad Experience Report summary on mobile.",
    }).exactOptional(),
    reviewedSite: z
      .string()
      .meta({ description: 'The name of the reviewed site, e.g. `google.com`.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for GetSiteSummary.' })

export type SiteSummaryResponse = z.infer<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = z
  .object({
    violatingSites: z
      .array(SiteSummaryResponseSchema)
      .meta({ description: 'The list of violating sites.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListViolatingSites.' })

export type ViolatingSitesResponse = z.infer<typeof ViolatingSitesResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1ViolatingSitesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ViolatingSitesResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SiteSummaryResponseSchema,
})
