import { Hono } from 'hono'
import {
  postBeaconAccountRiskV1EvaluateHandler,
  postBeaconUserCreateHandler,
  postBeaconUserGetHandler,
  postBeaconUserReviewHandler,
  postBeaconReportCreateHandler,
  postBeaconReportListHandler,
  postBeaconReportSyndicationListHandler,
  postBeaconReportGetHandler,
  postBeaconReportSyndicationGetHandler,
  postBeaconUserUpdateHandler,
  postBeaconDuplicateGetHandler,
  postBeaconUserHistoryListHandler,
  postBeaconUserAccountInsightsGetHandler,
} from '../routes'

export const beaconHandler = new Hono()
  .post(
    '/beacon/account_risk/v1/evaluate',
    postBeaconAccountRiskV1EvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/create',
    postBeaconUserCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/get',
    postBeaconUserGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/review',
    postBeaconUserReviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/report/create',
    postBeaconReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/report/list',
    postBeaconReportListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/report_syndication/list',
    postBeaconReportSyndicationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/report/get',
    postBeaconReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/report_syndication/get',
    postBeaconReportSyndicationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/update',
    postBeaconUserUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/duplicate/get',
    postBeaconDuplicateGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/history/list',
    postBeaconUserHistoryListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beacon/user/account_insights/get',
    postBeaconUserAccountInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
