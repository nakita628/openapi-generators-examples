import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/asset_report/create',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/get',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/refresh',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/filter',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportFilterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/remove',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/create',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportAuditCopyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/get',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportAuditCopyGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportAuditCopyPdfGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asset_report/audit_copy/remove',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportAuditCopyRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
