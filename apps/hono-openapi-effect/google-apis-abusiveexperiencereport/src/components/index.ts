import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const SiteSummaryResponseSchema = Schema.Struct({
  abusiveStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PASSING', 'FAILING']).annotate({
      description: "The site's Abusive Experience Report status.",
    }),
  ),
  enforcementTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
    }),
  ),
  filterStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING']).annotate({
      description:
        "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
    }),
  ),
  lastChangeTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The time at which the site's status last changed." }),
  ),
  reportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
    }),
  ),
  reviewedSite: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
  ),
  underReview: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the site is currently under review.' }),
  ),
})
  .annotate({ description: 'Response message for GetSiteSummary.' })
  .annotate({ identifier: 'SiteSummaryResponse' })

export type SiteSummaryResponse = Schema.Schema.Type<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = Schema.Struct({
  violatingSites: Schema.optionalKey(
    Schema.Array(SiteSummaryResponseSchema).annotate({
      description: 'The list of violating sites.',
    }),
  ),
})
  .annotate({ description: 'Response message for ListViolatingSites.' })
  .annotate({ identifier: 'ViolatingSitesResponse' })

export type ViolatingSitesResponse = Schema.Schema.Type<typeof ViolatingSitesResponseSchema>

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
