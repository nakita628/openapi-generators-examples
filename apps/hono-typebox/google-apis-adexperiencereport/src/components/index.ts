import { Type, Codec, type Static } from 'typebox'

export const PlatformSummarySchema = Type.Object(
  {
    betterAdsStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PASSING'),
          Type.Literal('WARNING'),
          Type.Literal('FAILING'),
        ],
        { description: "The site's Ad Experience Report status on this platform." },
      ),
    ),
    enforcementTime: Type.Optional(
      Type.String({
        description:
          'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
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
            "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
        },
      ),
    ),
    lastChangeTime: Type.Optional(
      Type.String({
        description: "The time at which the site's status last changed on this platform.",
      }),
    ),
    region: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('REGION_UNKNOWN'),
          Type.Literal('REGION_A'),
          Type.Literal('REGION_B'),
          Type.Literal('REGION_C'),
        ]),
        {
          description:
            "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
        },
      ),
    ),
    reportUrl: Type.Optional(
      Type.String({
        description:
          'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
      }),
    ),
    underReview: Type.Optional(
      Type.Boolean({ description: 'Whether the site is currently under review on this platform.' }),
    ),
  },
  { description: "A site's Ad Experience Report summary on a single platform." },
)

export type PlatformSummary = Static<typeof PlatformSummarySchema>

export const SiteSummaryResponseSchema = Type.Object(
  {
    desktopSummary: Type.Optional(PlatformSummarySchema),
    mobileSummary: Type.Optional(PlatformSummarySchema),
    reviewedSite: Type.Optional(
      Type.String({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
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
