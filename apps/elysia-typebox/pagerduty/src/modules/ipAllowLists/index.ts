import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  CidrEntrySchema,
  CursorPaginationSchema,
  IpAllowListSchema,
  IpAllowListTargetSchema,
  IpAllowListUpdateSchema,
  ReferenceSchema,
} from '../../components/schemas'
import { IpAllowListsModel } from './model'

export const ipAllowLists = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    CidrEntry: CidrEntrySchema,
    CursorPagination: CursorPaginationSchema,
    IpAllowList: IpAllowListSchema,
    IpAllowListTarget: IpAllowListTargetSchema,
    IpAllowListUpdate: IpAllowListUpdateSchema,
    Reference: ReferenceSchema,
  })
  .get('/ip_allow_lists', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IpAllowListsModel.listIpAllowListsHeaders,
    response: {
      200: IpAllowListsModel.listIpAllowListsResponse200,
      401: IpAllowListsModel.listIpAllowListsResponse401,
      403: IpAllowListsModel.listIpAllowListsResponse403,
      404: IpAllowListsModel.listIpAllowListsResponse404,
      429: IpAllowListsModel.listIpAllowListsResponse429,
      500: IpAllowListsModel.listIpAllowListsResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'List IP allow lists',
      description:
        'Return all IP allow lists for the account.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      operationId: 'listIpAllowLists',
    },
  })
  .post('/ip_allow_lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IpAllowListsModel.createIpAllowListHeaders,
    body: IpAllowListsModel.createIpAllowListBody,
    response: {
      201: IpAllowListsModel.createIpAllowListResponse201,
      400: IpAllowListsModel.createIpAllowListResponse400,
      401: IpAllowListsModel.createIpAllowListResponse401,
      403: IpAllowListsModel.createIpAllowListResponse403,
      404: IpAllowListsModel.createIpAllowListResponse404,
      429: IpAllowListsModel.createIpAllowListResponse429,
      500: IpAllowListsModel.createIpAllowListResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'Create an IP allow list',
      description:
        "Create the account's IP allow list.\n\n`targets` is required. A `400` is returned when `targets` is missing or empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n",
      operationId: 'createIpAllowList',
    },
  })
  .get('/ip_allow_lists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IpAllowListsModel.getIpAllowListParams,
    headers: IpAllowListsModel.getIpAllowListHeaders,
    response: {
      200: IpAllowListsModel.getIpAllowListResponse200,
      401: IpAllowListsModel.getIpAllowListResponse401,
      403: IpAllowListsModel.getIpAllowListResponse403,
      404: IpAllowListsModel.getIpAllowListResponse404,
      429: IpAllowListsModel.getIpAllowListResponse429,
      500: IpAllowListsModel.getIpAllowListResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'Get an IP allow list',
      description:
        'Return the IP allow list with the given `id`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      operationId: 'getIpAllowList',
    },
  })
  .put('/ip_allow_lists/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IpAllowListsModel.updateIpAllowListParams,
    headers: IpAllowListsModel.updateIpAllowListHeaders,
    body: IpAllowListsModel.updateIpAllowListBody,
    response: {
      200: IpAllowListsModel.updateIpAllowListResponse200,
      400: IpAllowListsModel.updateIpAllowListResponse400,
      401: IpAllowListsModel.updateIpAllowListResponse401,
      403: IpAllowListsModel.updateIpAllowListResponse403,
      404: IpAllowListsModel.updateIpAllowListResponse404,
      429: IpAllowListsModel.updateIpAllowListResponse429,
      500: IpAllowListsModel.updateIpAllowListResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'Update an IP allow list',
      description:
        'Update the IP allow list with the given `id`. Updates are applied per field: any field omitted from the request body is left unchanged, and a provided `cidr_entries` or `targets` array fully replaces the existing one.\n\nA `400` is returned when `targets` is empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      operationId: 'updateIpAllowList',
    },
  })
  .delete('/ip_allow_lists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IpAllowListsModel.deleteIpAllowListParams,
    headers: IpAllowListsModel.deleteIpAllowListHeaders,
    response: {
      204: t.Void(),
      401: IpAllowListsModel.deleteIpAllowListResponse401,
      403: IpAllowListsModel.deleteIpAllowListResponse403,
      404: IpAllowListsModel.deleteIpAllowListResponse404,
      429: IpAllowListsModel.deleteIpAllowListResponse429,
      500: IpAllowListsModel.deleteIpAllowListResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'Delete an IP allow list',
      description:
        'Delete the IP allow list with the given `id`. Subsequent `GET` and `PUT` requests for the same `id` will return `404`. The list is no longer enforced once deleted.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      operationId: 'deleteIpAllowList',
    },
  })
  .get('/ip_allow_lists/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IpAllowListsModel.listIpAllowListAuditRecordsParams,
    query: IpAllowListsModel.listIpAllowListAuditRecordsQuery,
    headers: IpAllowListsModel.listIpAllowListAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: IpAllowListsModel.listIpAllowListAuditRecordsResponse400,
      401: IpAllowListsModel.listIpAllowListAuditRecordsResponse401,
      402: IpAllowListsModel.listIpAllowListAuditRecordsResponse402,
      403: IpAllowListsModel.listIpAllowListAuditRecordsResponse403,
      404: IpAllowListsModel.listIpAllowListAuditRecordsResponse404,
      429: IpAllowListsModel.listIpAllowListAuditRecordsResponse429,
      500: IpAllowListsModel.listIpAllowListAuditRecordsResponse500,
    },
    detail: {
      tags: ['IP Allow Lists'],
      summary: 'List audit records for an IP allow list',
      description:
        'The response will include audit records with changes that are made to the given IP allow list.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listIpAllowListAuditRecords',
    },
  })
