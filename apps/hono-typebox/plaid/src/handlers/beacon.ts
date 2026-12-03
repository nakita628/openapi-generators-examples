import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', BeaconAccountRiskEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/user/create', tbValidator('json', BeaconUserCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/user/get', tbValidator('json', BeaconUserGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/user/review', tbValidator('json', BeaconUserReviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/report/create', tbValidator('json', BeaconReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/report/list', tbValidator('json', BeaconReportListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/report_syndication/list',
    tbValidator('json', BeaconReportSyndicationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/report/get', tbValidator('json', BeaconReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/report_syndication/get',
    tbValidator('json', BeaconReportSyndicationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beacon/user/update', tbValidator('json', BeaconUserUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beacon/duplicate/get', tbValidator('json', BeaconDuplicateGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beacon/user/history/list',
    tbValidator('json', BeaconUserHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/account_insights/get',
    tbValidator('json', BeaconUserAccountInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
