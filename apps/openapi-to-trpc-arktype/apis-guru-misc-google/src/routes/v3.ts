import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountLinkSchema,
  AccountLinkTargetSchema,
  BrandSchema,
  CreateReconciliationReportResponseSchema,
  DisplayNameDisapprovalReasonSchema,
  EmptySchema,
  IconSchema,
  ListAccountLinksResponseSchema,
  ListBrandsResponseSchema,
  ListHotelViewsResponseSchema,
  ListIconsResponseSchema,
  ListPriceAccuracyViewsResponseSchema,
  ListPriceCoverageViewsResponseSchema,
  ListReconciliationReportsResponseSchema,
  LocalizedTextSchema,
  PriceCoverageViewSchema,
  QueryFreeBookingLinksReportResponseSchema,
  QueryParticipationReportResponseSchema,
  QueryPropertyPerformanceReportResponseSchema,
  ReconciliationReportSchema,
  SetLiveOnGoogleResponseSchema,
  SummarizeHotelViewsResponseSchema,
  SummarizePriceAccuracyResponseSchema,
  ValidateReconciliationReportResponseSchema,
  VerifyListingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3AccountHotelsSetLiveOnGoogle: t.procedure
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
        account: 'string',
        'liveOnGoogle?': type('boolean').describe(
          'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
        ),
        'partnerHotelIds?': type('string[]').describe(
          'Required. Identifies the properties to update with the liveOnGoogle setting.',
        ),
      }),
    )
    .output(SetLiveOnGoogleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Name: t.procedure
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
        name: 'string',
        'includeMatchedPrices?': 'boolean',
        'includeNonScoring?': 'boolean',
        'includePixels?': 'boolean',
      }),
    )
    .output(ReconciliationReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3Name: t.procedure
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
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3Name: t.procedure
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
        name: 'string',
        'allowMissing?': 'boolean',
        'updateMask?': 'string',
        'activeDisplayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
          ),
        'activeIcon?': type('string').describe(
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        ),
        'activeIconUri?': type('string').describe(
          'Output only. URL of the active icon, only present when the icon has been approved.',
        ),
        'displayNameDisapprovalReason?': type(DisplayNameDisapprovalReasonSchema)
          .array()
          .describe(
            "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
          ),
        'displayNameState?': type(
          "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
        ).describe(
          "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
        ),
        'displayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
          ),
        'icon?': type('string').describe(
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
        ),
        'iconDisapprovalReasons?': type(
          "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
        )
          .array()
          .describe(
            "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
          ),
        'iconState?': type(
          "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
        ).describe(
          "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
        ),
        'propertyCount?': type('string').describe(
          'Output only. The number of properties with the corresponding brand ID.',
        ),
        'submittedDisplayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
          ),
        'submittedIcon?': type('string').describe(
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        ),
      }),
    )
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameFreeBookingLinksReportViewsQuery: t.procedure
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
        name: 'string',
        'aggregateBy?': 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(QueryFreeBookingLinksReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameParticipationReportViewsQuery: t.procedure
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
        name: 'string',
        'aggregateBy?': 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(QueryParticipationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NamePropertyPerformanceReportViewsQuery: t.procedure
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
        name: 'string',
        'aggregateBy?': 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(QueryPropertyPerformanceReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentAccountLinks: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ListAccountLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentAccountLinks: t.procedure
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
        parent: 'string',
        'accountLinkTarget?': AccountLinkTargetSchema.describe(
          'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
        ),
        'googleAdsCustomerName?': type('string').describe(
          'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
        ),
        'name?': type('string').describe(
          'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
        ),
        'status?': type(
          "'ACCOUNT_LINK_STATUS_UNSPECIFIED' | 'ACCOUNT_LINK_STATUS_UNKNOWN' | 'REQUESTED_FROM_HOTEL_CENTER' | 'REQUESTED_FROM_GOOGLE_ADS' | 'APPROVED'",
        ).describe('The current status of the account link.'),
      }),
    )
    .output(AccountLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentBrands: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ListBrandsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentBrands: t.procedure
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
        parent: 'string',
        'brandId?': 'string',
        'activeDisplayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
          ),
        'activeIcon?': type('string').describe(
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        ),
        'activeIconUri?': type('string').describe(
          'Output only. URL of the active icon, only present when the icon has been approved.',
        ),
        'displayNameDisapprovalReason?': type(DisplayNameDisapprovalReasonSchema)
          .array()
          .describe(
            "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
          ),
        'displayNameState?': type(
          "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
        ).describe(
          "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
        ),
        'displayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
          ),
        'icon?': type('string').describe(
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
        ),
        'iconDisapprovalReasons?': type(
          "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
        )
          .array()
          .describe(
            "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
          ),
        'iconState?': type(
          "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
        ).describe(
          "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
        ),
        'name?': type('string').describe(
          "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
        ),
        'propertyCount?': type('string').describe(
          'Output only. The number of properties with the corresponding brand ID.',
        ),
        'submittedDisplayNames?': type(LocalizedTextSchema)
          .array()
          .describe(
            "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
          ),
        'submittedIcon?': type('string').describe(
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        ),
      }),
    )
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentHotelViews: t.procedure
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
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListHotelViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentHotelViewsSummarize: t.procedure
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
        parent: 'string',
      }),
    )
    .output(SummarizeHotelViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentIcons: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ListIconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentIcons: t.procedure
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
        parent: 'string',
        'disapprovalReasons?': type(
          "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
        )
          .array()
          .describe(
            "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
          ),
        'iconUri?': type('string').describe(
          "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
        ),
        'imageData?': type('string').describe(
          'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
        ),
        'name?': type('string').describe(
          'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
        ),
        'reference?': type('string').describe(
          "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'NEW' | 'APPROVED' | 'REJECTED'").describe(
          "Output only. The icon's current state.",
        ),
      }),
    )
    .output(IconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentListingsVerify: t.procedure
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
        parent: 'string',
        'xmlListing?': type('string').describe(
          'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
        ),
      }),
    )
    .output(VerifyListingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceAccuracyViews: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ListPriceAccuracyViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceAccuracyViewsSummarize: t.procedure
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
        parent: 'string',
      }),
    )
    .output(SummarizePriceAccuracyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceCoverageViews: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ListPriceCoverageViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceCoverageViewsLatest: t.procedure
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
        parent: 'string',
      }),
    )
    .output(PriceCoverageViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentReconciliationReports: t.procedure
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
        parent: 'string',
        'endDate?': 'string',
        'startDate?': 'string',
      }),
    )
    .output(ListReconciliationReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentReconciliationReports: t.procedure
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
        parent: 'string',
        'contents?': type('string').describe(
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
        ),
        'fileName?': type('string').describe(
          'Required. Desired filename of the reconciliation report.',
        ),
        'name?': type('string').describe(
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
        ),
      }),
    )
    .output(CreateReconciliationReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentReconciliationReportsValidate: t.procedure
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
        parent: 'string',
        'contents?': type('string').describe(
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
        ),
        'fileName?': type('string').describe(
          'Required. Desired filename of the reconciliation report.',
        ),
        'name?': type('string').describe(
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
        ),
      }),
    )
    .output(ValidateReconciliationReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
