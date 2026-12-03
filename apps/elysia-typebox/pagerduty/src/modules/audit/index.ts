import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  CursorPaginationSchema,
  ReferenceSchema,
} from '../../components/schemas'
import { AuditModel } from './model'

export const audit = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    CursorPagination: CursorPaginationSchema,
    Reference: ReferenceSchema,
  })
  .get('/audit/records', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuditModel.listAuditRecordsQuery,
    headers: AuditModel.listAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: AuditModel.listAuditRecordsResponse400,
      401: AuditModel.listAuditRecordsResponse401,
      402: AuditModel.listAuditRecordsResponse402,
      403: AuditModel.listAuditRecordsResponse403,
      404: AuditModel.listAuditRecordsResponse404,
      429: AuditModel.listAuditRecordsResponse429,
      500: AuditModel.listAuditRecordsResponse500,
    },
    detail: {
      tags: ['Audit'],
      summary: 'List audit records',
      description:
        'List audit trail records matching provided query params or default criteria.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nOnly admins, account owners, or global API tokens on PagerDuty account [pricing plans](https://www.pagerduty.com/pricing) with the "Audit Trail" feature can access this endpoint.\n\nFor other role based access to audit records by resource ID, see the resource\'s API documentation.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listAuditRecords',
    },
  })
