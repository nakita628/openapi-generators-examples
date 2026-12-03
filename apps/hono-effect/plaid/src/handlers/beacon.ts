import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(BeaconAccountRiskEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/create',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/get',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/review',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/create',
    sValidator('json', Schema.toStandardSchemaV1(BeaconReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/list',
    sValidator('json', Schema.toStandardSchemaV1(BeaconReportListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report_syndication/list',
    sValidator('json', Schema.toStandardSchemaV1(BeaconReportSyndicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/get',
    sValidator('json', Schema.toStandardSchemaV1(BeaconReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report_syndication/get',
    sValidator('json', Schema.toStandardSchemaV1(BeaconReportSyndicationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/update',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/duplicate/get',
    sValidator('json', Schema.toStandardSchemaV1(BeaconDuplicateGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/history/list',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/account_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(BeaconUserAccountInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
