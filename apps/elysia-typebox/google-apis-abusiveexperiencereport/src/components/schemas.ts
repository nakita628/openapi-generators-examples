import { t } from 'elysia'

export const SiteSummaryResponseSchema = t.Object(
  {
    abusiveStatus: t.Optional(
      t.UnionEnum(['UNKNOWN', 'PASSING', 'FAILING'], {
        description: "The site's Abusive Experience Report status.",
        default: undefined,
      }),
    ),
    enforcementTime: t.Optional(
      t.String({
        description:
          'The time at which [enforcement](https://support.google.com/webtools/answer/7538608) against the site began or will begin. Not set when the filter_status is OFF.',
      }),
    ),
    filterStatus: t.Optional(
      t.UnionEnum(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING'], {
        description:
          "The site's [enforcement status](https://support.google.com/webtools/answer/7538608).",
        default: undefined,
      }),
    ),
    lastChangeTime: t.Optional(
      t.String({ description: "The time at which the site's status last changed." }),
    ),
    reportUrl: t.Optional(
      t.String({
        description:
          'A link to the full Abusive Experience Report for the site. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
      }),
    ),
    reviewedSite: t.Optional(
      t.String({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
    ),
    underReview: t.Optional(
      t.Boolean({ description: 'Whether the site is currently under review.' }),
    ),
  },
  { description: 'Response message for GetSiteSummary.' },
)

export const ViolatingSitesResponseSchema = t.Object(
  {
    violatingSites: t.Optional(
      t.Array(SiteSummaryResponseSchema, { description: 'The list of violating sites.' }),
    ),
  },
  { description: 'Response message for ListViolatingSites.' },
)
