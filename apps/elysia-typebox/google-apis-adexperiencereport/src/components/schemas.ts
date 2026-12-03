import { t } from 'elysia'

export const PlatformSummarySchema = t.Object(
  {
    betterAdsStatus: t.Optional(
      t.UnionEnum(['UNKNOWN', 'PASSING', 'WARNING', 'FAILING'], {
        description: "The site's Ad Experience Report status on this platform.",
        default: undefined,
      }),
    ),
    enforcementTime: t.Optional(
      t.String({
        description:
          'The time at which [enforcement](https://support.google.com/webtools/answer/7308033) against the site began or will begin on this platform. Not set when the filter_status is OFF.',
      }),
    ),
    filterStatus: t.Optional(
      t.UnionEnum(['UNKNOWN', 'ON', 'OFF', 'PAUSED', 'PENDING'], {
        description:
          "The site's [enforcement status](https://support.google.com/webtools/answer/7308033) on this platform.",
        default: undefined,
      }),
    ),
    lastChangeTime: t.Optional(
      t.String({
        description: "The time at which the site's status last changed on this platform.",
      }),
    ),
    region: t.Optional(
      t.Array(
        t.UnionEnum(['REGION_UNKNOWN', 'REGION_A', 'REGION_B', 'REGION_C'], { default: undefined }),
        {
          description:
            "The site's regions on this platform. No longer populated, because there is no longer any semantic difference between sites in different regions.",
        },
      ),
    ),
    reportUrl: t.Optional(
      t.String({
        description:
          'A link to the full Ad Experience Report for the site on this platform.. Not set in ViolatingSitesResponse. Note that you must complete the [Search Console verification process](https://support.google.com/webmasters/answer/9008080) for the site before you can access the full report.',
      }),
    ),
    underReview: t.Optional(
      t.Boolean({ description: 'Whether the site is currently under review on this platform.' }),
    ),
  },
  { description: "A site's Ad Experience Report summary on a single platform." },
)

export const SiteSummaryResponseSchema = t.Object(
  {
    desktopSummary: t.Optional(PlatformSummarySchema),
    mobileSummary: t.Optional(PlatformSummarySchema),
    reviewedSite: t.Optional(
      t.String({ description: 'The name of the reviewed site, e.g. `google.com`.' }),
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
