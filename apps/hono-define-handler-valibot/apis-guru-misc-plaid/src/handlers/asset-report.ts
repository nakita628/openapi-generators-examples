import { Hono } from 'hono'
import {
  postAssetReportAuditCopyCreateHandler,
  postAssetReportAuditCopyGetHandler,
  postAssetReportAuditCopyRemoveHandler,
  postAssetReportCreateHandler,
  postAssetReportFilterHandler,
  postAssetReportGetHandler,
  postAssetReportPdfGetHandler,
  postAssetReportRefreshHandler,
  postAssetReportRemoveHandler,
} from '../routes'

export const assetReportHandler = new Hono()
  .post(
    '/asset_report/audit_copy/create',
    postAssetReportAuditCopyCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/get',
    postAssetReportAuditCopyGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/remove',
    postAssetReportAuditCopyRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/create',
    postAssetReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/filter',
    postAssetReportFilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/get',
    postAssetReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/pdf/get',
    postAssetReportPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/refresh',
    postAssetReportRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/remove',
    postAssetReportRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
