import { Elysia } from 'elysia'
import {
  AccountLinkSchema,
  AccountLinkTargetSchema,
  BrandSchema,
  CreateReconciliationReportResponseSchema,
  DataIssueDetailSchema,
  DateSchema,
  DisplayNameDisapprovalReasonSchema,
  EmptySchema,
  FreeBookingLinksResultSchema,
  HotelListSchema,
  HotelViewSchema,
  IconSchema,
  ImageSchema,
  KeySchema,
  LatLngSchema,
  ListAccountLinksResponseSchema,
  ListBrandsResponseSchema,
  ListHotelViewsResponseSchema,
  ListIconsResponseSchema,
  ListPriceAccuracyViewsResponseSchema,
  ListPriceCoverageViewsResponseSchema,
  ListReconciliationReportsResponseSchema,
  LocalizedTextSchema,
  MissedParticipationCountDetailsSchema,
  NoPriceCountDetailsSchema,
  ParsedListingSchema,
  ParticipationResultSchema,
  PriceAccuracyRowSchema,
  PriceAccuracyViewSchema,
  PriceCoverageBucketSchema,
  PriceCoverageViewSchema,
  PriceMissingCountDetailsSchema,
  PriceProblemCountDetailsSchema,
  PriceRecordSchema,
  PriceUnavailableCountDetailsSchema,
  PropertyPerformanceResultSchema,
  QueryFreeBookingLinksReportResponseSchema,
  QueryParticipationReportResponseSchema,
  QueryPropertyPerformanceReportResponseSchema,
  RatingSchema,
  ReconciliationReportSchema,
  ReconciliationReportValidationIssueSchema,
  ReviewSchema,
  SetLiveOnGoogleRequestSchema,
  SetLiveOnGoogleResponseSchema,
  SummarizeHotelViewsResponseSchema,
  SummarizePriceAccuracyResponseSchema,
  ValidateReconciliationReportResponseSchema,
  VerifyListingsRequestSchema,
  VerifyListingsResponseSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    AccountLink: AccountLinkSchema,
    AccountLinkTarget: AccountLinkTargetSchema,
    Brand: BrandSchema,
    CreateReconciliationReportResponse: CreateReconciliationReportResponseSchema,
    DataIssueDetail: DataIssueDetailSchema,
    Date: DateSchema,
    DisplayNameDisapprovalReason: DisplayNameDisapprovalReasonSchema,
    Empty: EmptySchema,
    FreeBookingLinksResult: FreeBookingLinksResultSchema,
    HotelList: HotelListSchema,
    HotelView: HotelViewSchema,
    Icon: IconSchema,
    Image: ImageSchema,
    Key: KeySchema,
    LatLng: LatLngSchema,
    ListAccountLinksResponse: ListAccountLinksResponseSchema,
    ListBrandsResponse: ListBrandsResponseSchema,
    ListHotelViewsResponse: ListHotelViewsResponseSchema,
    ListIconsResponse: ListIconsResponseSchema,
    ListPriceAccuracyViewsResponse: ListPriceAccuracyViewsResponseSchema,
    ListPriceCoverageViewsResponse: ListPriceCoverageViewsResponseSchema,
    ListReconciliationReportsResponse: ListReconciliationReportsResponseSchema,
    LocalizedText: LocalizedTextSchema,
    MissedParticipationCountDetails: MissedParticipationCountDetailsSchema,
    NoPriceCountDetails: NoPriceCountDetailsSchema,
    ParsedListing: ParsedListingSchema,
    ParticipationResult: ParticipationResultSchema,
    PriceAccuracyRow: PriceAccuracyRowSchema,
    PriceAccuracyView: PriceAccuracyViewSchema,
    PriceCoverageBucket: PriceCoverageBucketSchema,
    PriceCoverageView: PriceCoverageViewSchema,
    PriceMissingCountDetails: PriceMissingCountDetailsSchema,
    PriceProblemCountDetails: PriceProblemCountDetailsSchema,
    PriceRecord: PriceRecordSchema,
    PriceUnavailableCountDetails: PriceUnavailableCountDetailsSchema,
    PropertyPerformanceResult: PropertyPerformanceResultSchema,
    QueryFreeBookingLinksReportResponse: QueryFreeBookingLinksReportResponseSchema,
    QueryParticipationReportResponse: QueryParticipationReportResponseSchema,
    QueryPropertyPerformanceReportResponse: QueryPropertyPerformanceReportResponseSchema,
    Rating: RatingSchema,
    ReconciliationReport: ReconciliationReportSchema,
    ReconciliationReportValidationIssue: ReconciliationReportValidationIssueSchema,
    Review: ReviewSchema,
    SetLiveOnGoogleRequest: SetLiveOnGoogleRequestSchema,
    SetLiveOnGoogleResponse: SetLiveOnGoogleResponseSchema,
    SummarizeHotelViewsResponse: SummarizeHotelViewsResponseSchema,
    SummarizePriceAccuracyResponse: SummarizePriceAccuracyResponseSchema,
    ValidateReconciliationReportResponse: ValidateReconciliationReportResponseSchema,
    VerifyListingsRequest: VerifyListingsRequestSchema,
    VerifyListingsResponse: VerifyListingsResponseSchema,
  })
  .post('/v3/:account/hotels:setLiveOnGoogle', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsHotelsSetLiveOnGoogleParams,
    query: V3Model.travelpartnerAccountsHotelsSetLiveOnGoogleQuery,
    body: 'SetLiveOnGoogleRequest',
    response: { 200: 'SetLiveOnGoogleResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Collection-level custom method to update the Live on Google status for multiple properties. Each call can turn on or off multiple hotels. To turn some hotels on and turn some hotels off, you will have to make multiple calls.',
      operationId: 'travelpartner.accounts.hotels.setLiveOnGoogle',
    },
  })
  .get('/v3/:account', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsReconciliationReportsGetParams,
    query: V3Model.travelpartnerAccountsReconciliationReportsGetQuery,
    response: { 200: 'ReconciliationReport' },
    detail: {
      tags: ['accounts'],
      description: 'Returns a reconciliation report.',
      operationId: 'travelpartner.accounts.reconciliationReports.get',
    },
  })
  .delete('/v3/:account', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsAccountLinksDeleteParams,
    query: V3Model.travelpartnerAccountsAccountLinksDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description: 'Deletes an account link.',
      operationId: 'travelpartner.accounts.accountLinks.delete',
    },
  })
  .patch('/v3/:account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsBrandsPatchParams,
    query: V3Model.travelpartnerAccountsBrandsPatchQuery,
    body: 'Brand',
    response: { 200: 'Brand' },
    detail: {
      tags: ['accounts'],
      description: 'Updates a brand.',
      operationId: 'travelpartner.accounts.brands.patch',
    },
  })
  .get('/v3/:account/freeBookingLinksReportViews:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsFreeBookingLinksReportViewsQueryParams,
    query: V3Model.travelpartnerAccountsFreeBookingLinksReportViewsQueryQuery,
    response: { 200: 'QueryFreeBookingLinksReportResponse' },
    detail: {
      tags: ['accounts'],
      description:
        '**DEPRECATED:** Use PropertyPerformanceReportService.QueryPropertyPerformanceReport, which also has impression reporting, instead. Provides the ability to query (get, filter, and segment) a free booking links report for a specific account.',
      operationId: 'travelpartner.accounts.freeBookingLinksReportViews.query',
    },
  })
  .get('/v3/:account/participationReportViews:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsParticipationReportViewsQueryParams,
    query: V3Model.travelpartnerAccountsParticipationReportViewsQueryQuery,
    response: { 200: 'QueryParticipationReportResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Provides the ability to query (get, filter, and segment) a participation report for a particular account.',
      operationId: 'travelpartner.accounts.participationReportViews.query',
    },
  })
  .get('/v3/:account/propertyPerformanceReportViews:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsPropertyPerformanceReportViewsQueryParams,
    query: V3Model.travelpartnerAccountsPropertyPerformanceReportViewsQueryQuery,
    response: { 200: 'QueryPropertyPerformanceReportResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Provides the ability to query (get, filter, and segment) a property performance links report for a specific account.',
      operationId: 'travelpartner.accounts.propertyPerformanceReportViews.query',
    },
  })
  .get('/v3/:account/accountLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsAccountLinksListParams,
    query: V3Model.travelpartnerAccountsAccountLinksListQuery,
    response: { 200: 'ListAccountLinksResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the account links for a Hotel Center account.',
      operationId: 'travelpartner.accounts.accountLinks.list',
    },
  })
  .post('/v3/:account/accountLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsAccountLinksCreateParams,
    query: V3Model.travelpartnerAccountsAccountLinksCreateQuery,
    body: 'AccountLink',
    response: { 200: 'AccountLink' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates a new account link between a Hotel Center account and a Google Ads account.',
      operationId: 'travelpartner.accounts.accountLinks.create',
    },
  })
  .get('/v3/:account/brands', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsBrandsListParams,
    query: V3Model.travelpartnerAccountsBrandsListQuery,
    response: { 200: 'ListBrandsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the brands for a partner account.',
      operationId: 'travelpartner.accounts.brands.list',
    },
  })
  .post('/v3/:account/brands', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsBrandsCreateParams,
    query: V3Model.travelpartnerAccountsBrandsCreateQuery,
    body: 'Brand',
    response: { 200: 'Brand' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates a new brand. Because Google detects brands from your existing properties, you only need this operation when you want to configure a brand before you send its properties to Google. Note that it might take a couple of days after your listing feed first provides a brand for the brand to appear.',
      operationId: 'travelpartner.accounts.brands.create',
    },
  })
  .get('/v3/:account/hotelViews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsHotelViewsListParams,
    query: V3Model.travelpartnerAccountsHotelViewsListQuery,
    response: { 200: 'ListHotelViewsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the list of hotel views.',
      operationId: 'travelpartner.accounts.hotelViews.list',
    },
  })
  .get('/v3/:account/hotelViews:summarize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsHotelViewsSummarizeParams,
    query: V3Model.travelpartnerAccountsHotelViewsSummarizeQuery,
    response: { 200: 'SummarizeHotelViewsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns summarized information about hotels.',
      operationId: 'travelpartner.accounts.hotelViews.summarize',
    },
  })
  .get('/v3/:account/icons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsIconsListParams,
    query: V3Model.travelpartnerAccountsIconsListQuery,
    response: { 200: 'ListIconsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the `Icon`s for a partner account.',
      operationId: 'travelpartner.accounts.icons.list',
    },
  })
  .post('/v3/:account/icons', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsIconsCreateParams,
    query: V3Model.travelpartnerAccountsIconsCreateQuery,
    body: 'Icon',
    response: { 200: 'Icon' },
    detail: {
      tags: ['accounts'],
      description:
        "Uploads a new icon and starts its review process. Generates an `icon_id` and includes it in the icon's resource name, which is the format `accounts/{account_id}/icons/{icon_id}` Returns HTTP status 400 and doesn't trigger the review process if the icon has any of these conditions: * Image is not in PNG format, or not convertible to PNG format. * Size less than 72 pixels * Size greater than 1200 pixels * Aspect ratio other than 1:1",
      operationId: 'travelpartner.accounts.icons.create',
    },
  })
  .post('/v3/:account/listings:verify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsListingsVerifyParams,
    query: V3Model.travelpartnerAccountsListingsVerifyQuery,
    body: 'VerifyListingsRequest',
    response: { 200: 'VerifyListingsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'returns verified listings with data issues and serving eligibilities',
      operationId: 'travelpartner.accounts.listings.verify',
    },
  })
  .get('/v3/:account/priceAccuracyViews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsPriceAccuracyViewsListParams,
    query: V3Model.travelpartnerAccountsPriceAccuracyViewsListQuery,
    response: { 200: 'ListPriceAccuracyViewsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists the available price accuracy views.',
      operationId: 'travelpartner.accounts.priceAccuracyViews.list',
    },
  })
  .get('/v3/:account/priceAccuracyViews:summarize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsPriceAccuracyViewsSummarizeParams,
    query: V3Model.travelpartnerAccountsPriceAccuracyViewsSummarizeQuery,
    response: { 200: 'SummarizePriceAccuracyResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the price accuracy summary.',
      operationId: 'travelpartner.accounts.priceAccuracyViews.summarize',
    },
  })
  .get('/v3/:account/priceCoverageViews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsPriceCoverageViewsListParams,
    query: V3Model.travelpartnerAccountsPriceCoverageViewsListQuery,
    response: { 200: 'ListPriceCoverageViewsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the entire price coverage history.',
      operationId: 'travelpartner.accounts.priceCoverageViews.list',
    },
  })
  .get('/v3/:account/priceCoverageViews:latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsPriceCoverageViewsGetLatestParams,
    query: V3Model.travelpartnerAccountsPriceCoverageViewsGetLatestQuery,
    response: { 200: 'PriceCoverageView' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the latest price coverage view in full detail.',
      operationId: 'travelpartner.accounts.priceCoverageViews.getLatest',
    },
  })
  .get('/v3/:account/reconciliationReports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsReconciliationReportsListParams,
    query: V3Model.travelpartnerAccountsReconciliationReportsListQuery,
    response: { 200: 'ListReconciliationReportsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns a list of the names of created reconciliation reports.',
      operationId: 'travelpartner.accounts.reconciliationReports.list',
    },
  })
  .post('/v3/:account/reconciliationReports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsReconciliationReportsCreateParams,
    query: V3Model.travelpartnerAccountsReconciliationReportsCreateQuery,
    body: 'ReconciliationReport',
    response: { 200: 'CreateReconciliationReportResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a reconciliation report and uploads it to Google.',
      operationId: 'travelpartner.accounts.reconciliationReports.create',
    },
  })
  .post('/v3/:account/reconciliationReports:validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.travelpartnerAccountsReconciliationReportsValidateParams,
    query: V3Model.travelpartnerAccountsReconciliationReportsValidateQuery,
    body: 'ReconciliationReport',
    response: { 200: 'ValidateReconciliationReportResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Validates a reconciliation report.',
      operationId: 'travelpartner.accounts.reconciliationReports.validate',
    },
  })
