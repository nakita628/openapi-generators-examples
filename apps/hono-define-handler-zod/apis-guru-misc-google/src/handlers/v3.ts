import { Hono } from 'hono'
import {
  postV3AccountHotelsSetLiveOnGoogleHandler,
  getV3NameHandler,
  deleteV3NameHandler,
  patchV3NameHandler,
  getV3NameFreeBookingLinksReportViewsQueryHandler,
  getV3NameParticipationReportViewsQueryHandler,
  getV3NamePropertyPerformanceReportViewsQueryHandler,
  getV3ParentAccountLinksHandler,
  postV3ParentAccountLinksHandler,
  getV3ParentBrandsHandler,
  postV3ParentBrandsHandler,
  getV3ParentHotelViewsHandler,
  getV3ParentHotelViewsSummarizeHandler,
  getV3ParentIconsHandler,
  postV3ParentIconsHandler,
  postV3ParentListingsVerifyHandler,
  getV3ParentPriceAccuracyViewsHandler,
  getV3ParentPriceAccuracyViewsSummarizeHandler,
  getV3ParentPriceCoverageViewsHandler,
  getV3ParentPriceCoverageViewsLatestHandler,
  getV3ParentReconciliationReportsHandler,
  postV3ParentReconciliationReportsHandler,
  postV3ParentReconciliationReportsValidateHandler,
} from '../routes'

export const v3Handler = new Hono()
  .post(
    '/v3/:account/hotels:setLiveOnGoogle',
    postV3AccountHotelsSetLiveOnGoogleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name',
    getV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/:name',
    deleteV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/:name',
    patchV3NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name/freeBookingLinksReportViews:query',
    getV3NameFreeBookingLinksReportViewsQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name/participationReportViews:query',
    getV3NameParticipationReportViewsQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name/propertyPerformanceReportViews:query',
    getV3NamePropertyPerformanceReportViewsQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/accountLinks',
    getV3ParentAccountLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/accountLinks',
    postV3ParentAccountLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/brands',
    getV3ParentBrandsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/brands',
    postV3ParentBrandsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/hotelViews',
    getV3ParentHotelViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/hotelViews:summarize',
    getV3ParentHotelViewsSummarizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/icons',
    getV3ParentIconsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/icons',
    postV3ParentIconsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/listings:verify',
    postV3ParentListingsVerifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/priceAccuracyViews',
    getV3ParentPriceAccuracyViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/priceAccuracyViews:summarize',
    getV3ParentPriceAccuracyViewsSummarizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/priceCoverageViews',
    getV3ParentPriceCoverageViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/priceCoverageViews:latest',
    getV3ParentPriceCoverageViewsLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/reconciliationReports',
    getV3ParentReconciliationReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/reconciliationReports',
    postV3ParentReconciliationReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/reconciliationReports:validate',
    postV3ParentReconciliationReportsValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
