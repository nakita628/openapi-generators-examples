import { Type, Codec, type Static } from 'typebox'

export const SiteSummaryResponseSchema = Type.Object(
  {
    abusiveStatus: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('PASSING'), Type.Literal('FAILING')], {
        description: "The site's Abusive Experience Report status.",
      }),
    ),
    enforcementTime: Type.Optional(
      Type.String({
        description:
          'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
      }),
    ),
    filterStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('ON'),
          Type.Literal('OFF'),
          Type.Literal('PAUSED'),
          Type.Literal('PENDING'),
        ],
        {
          description:
            "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
        },
      ),
    ),
    lastChangeTime: Type.Optional(
      Type.String({ description: "The time at which the site's status last changed." }),
    ),
    reportUrl: Type.Optional(
      Type.String({
        description:
          'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
      }),
    ),
    reviewedSite: Type.Optional(
      Type.String({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
    ),
    underReview: Type.Optional(
      Type.Boolean({ description: 'Whether the site is currently under review.' }),
    ),
  },
  { description: 'Response message for GetSiteSummary.' },
)

export type SiteSummaryResponse = Static<typeof SiteSummaryResponseSchema>

export const ViolatingSitesResponseSchema = Type.Object(
  {
    violatingSites: Type.Optional(
      Type.Array(SiteSummaryResponseSchema, { description: 'The list of violating sites.' }),
    ),
  },
  { description: 'Response message for ListViolatingSites.' },
)

export type ViolatingSitesResponse = Static<typeof ViolatingSitesResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
