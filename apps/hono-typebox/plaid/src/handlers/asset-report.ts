import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/asset_report/create', tbValidator('json', AssetReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/get', tbValidator('json', AssetReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/pdf/get', tbValidator('json', AssetReportPDFGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/refresh', tbValidator('json', AssetReportRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/filter', tbValidator('json', AssetReportFilterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/asset_report/remove', tbValidator('json', AssetReportRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/asset_report/audit_copy/create',
    tbValidator('json', AssetReportAuditCopyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/get',
    tbValidator('json', AssetReportAuditCopyGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/pdf/get',
    tbValidator('json', AssetReportAuditCopyPdfGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/remove',
    tbValidator('json', AssetReportAuditCopyRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
