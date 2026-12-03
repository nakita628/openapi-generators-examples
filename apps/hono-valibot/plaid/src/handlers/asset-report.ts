import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  AssetReportCreateRequestSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRemoveRequestSchema,
  AssetReportFilterRequestSchema,
  AssetReportGetRequestSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyPdfGetRequestSchema,
} from '../components'

export const assetReportHandler = new Hono()
  .post('/asset_report/create', sValidator('json', AssetReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/get', sValidator('json', AssetReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/pdf/get', sValidator('json', AssetReportPDFGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/refresh', sValidator('json', AssetReportRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/filter', sValidator('json', AssetReportFilterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/remove', sValidator('json', AssetReportRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/asset_report/audit_copy/create',
    sValidator('json', AssetReportAuditCopyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/get',
    sValidator('json', AssetReportAuditCopyGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/pdf/get',
    sValidator('json', AssetReportAuditCopyPdfGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/remove',
    sValidator('json', AssetReportAuditCopyRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
