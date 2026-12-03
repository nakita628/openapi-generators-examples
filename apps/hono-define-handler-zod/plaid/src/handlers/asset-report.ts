import { Hono } from 'hono'
import {
  postAssetReportCreateHandler,
  postAssetReportGetHandler,
  postAssetReportPdfGetHandler,
  postAssetReportRefreshHandler,
  postAssetReportFilterHandler,
  postAssetReportRemoveHandler,
  postAssetReportAuditCopyCreateHandler,
  postAssetReportAuditCopyGetHandler,
  postAssetReportAuditCopyPdfGetHandler,
  postAssetReportAuditCopyRemoveHandler,
} from '../routes'

export const assetReportHandler = new Hono()
  .post(
    '/asset_report/create',
    postAssetReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/asset_report/filter',
    postAssetReportFilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/remove',
    postAssetReportRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/create',
    postAssetReportAuditCopyCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/get',
    postAssetReportAuditCopyGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/pdf/get',
    postAssetReportAuditCopyPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset_report/audit_copy/remove',
    postAssetReportAuditCopyRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
