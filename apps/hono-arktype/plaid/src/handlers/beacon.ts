import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  BeaconAccountRiskEvaluateRequestSchema,
  BeaconDuplicateGetRequestSchema,
  BeaconReportCreateRequestSchema,
  BeaconReportGetRequestSchema,
  BeaconReportListRequestSchema,
  BeaconReportSyndicationGetRequestSchema,
  BeaconReportSyndicationListRequestSchema,
  BeaconUserAccountInsightsGetRequestSchema,
  BeaconUserCreateRequestSchema,
  BeaconUserGetRequestSchema,
  BeaconUserHistoryListRequestSchema,
  BeaconUserReviewRequestSchema,
  BeaconUserUpdateRequestSchema,
} from '../components'

export const beaconHandler = new Hono()
  .post(
    '/beacon/account_risk/v1/evaluate',
    sValidator('json', BeaconAccountRiskEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/user/create', sValidator('json', BeaconUserCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/user/get', sValidator('json', BeaconUserGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/user/review', sValidator('json', BeaconUserReviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/report/create', sValidator('json', BeaconReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/report/list', sValidator('json', BeaconReportListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/report_syndication/list',
    sValidator('json', BeaconReportSyndicationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/report/get', sValidator('json', BeaconReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/report_syndication/get',
    sValidator('json', BeaconReportSyndicationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/user/update', sValidator('json', BeaconUserUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/duplicate/get', sValidator('json', BeaconDuplicateGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/user/history/list',
    sValidator('json', BeaconUserHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/account_insights/get',
    sValidator('json', BeaconUserAccountInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
