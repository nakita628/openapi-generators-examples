import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PlatformSummarySchema = Schema.Struct({
  betterAdsStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PASSING', 'WARNING', 'FAILING']).annotate({
      description: "The site's Ad Experience Report status on this platform.",
    }),
  ),
  enforcementTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
    }),
  ),
  filterStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING']).annotate({
      description:
        "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
    }),
  ),
  lastChangeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the site's status last changed on this platform.",
    }),
  ),
  region: Schema.optionalKey(
    Schema.Array(Schema.Literals(['REGION_UNKNOWN', 'REGION_A', 'REGION_B', 'REGION_C'])).annotate({
      description:
        "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
    }),
  ),
  reportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
    }),
  ),
  underReview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the site is currently under review on this platform.',
    }),
  ),
}).annotate({ description: "A site's Ad Experience Report summary on a single platform." })

export type PlatformSummary = Schema.Schema.Type<typeof PlatformSummarySchema>

export const SiteSummaryResponseSchema = Schema.Struct({
  desktopSummary: Schema.optionalKey(
    PlatformSummarySchema.annotate({
      description: "The site's Ad Experience Report summary on desktop.",
    }),
  ),
  mobileSummary: Schema.optionalKey(
    PlatformSummarySchema.annotate({
      description: "The site's Ad Experience Report summary on mobile.",
    }),
  ),
  reviewedSite: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
  ),
}).annotate({ description: 'Response message for GetSiteSummary.' })

export type SiteSummaryResponse = Schema.Schema.Type<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = Schema.Struct({
  violatingSites: Schema.optionalKey(
    Schema.Array(SiteSummaryResponseSchema).annotate({
      description: 'The list of violating sites.',
    }),
  ),
}).annotate({ description: 'Response message for ListViolatingSites.' })

export type ViolatingSitesResponse = Schema.Schema.Type<typeof ViolatingSitesResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1ViolatingSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ViolatingSitesResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSummaryResponseSchema),
})
