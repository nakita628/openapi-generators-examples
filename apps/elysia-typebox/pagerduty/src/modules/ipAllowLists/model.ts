import { t, type UnwrapSchema } from 'elysia'
import { IpAllowListSchema, IpAllowListUpdateSchema } from '../../components/schemas'

export const IpAllowListsModel = {
  listIpAllowListsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listIpAllowListsResponse200: t.Object({
    ip_allow_lists: t.Array(IpAllowListSchema, { maxItems: 1 }),
  }),
  listIpAllowListsResponse401: t.Unknown(),
  listIpAllowListsResponse403: t.Unknown(),
  listIpAllowListsResponse404: t.Unknown(),
  listIpAllowListsResponse429: t.Unknown(),
  listIpAllowListsResponse500: t.Unknown(),
  createIpAllowListHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIpAllowListBody: t.Object({ ip_allow_list: IpAllowListSchema }),
  createIpAllowListResponse201: t.Object({ ip_allow_list: IpAllowListSchema }),
  createIpAllowListResponse400: t.Unknown(),
  createIpAllowListResponse401: t.Unknown(),
  createIpAllowListResponse403: t.Unknown(),
  createIpAllowListResponse404: t.Unknown(),
  createIpAllowListResponse429: t.Unknown(),
  createIpAllowListResponse500: t.Unknown(),
  getIpAllowListParams: t.Object({ id: t.String() }),
  getIpAllowListHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getIpAllowListResponse200: t.Object({ ip_allow_list: IpAllowListSchema }),
  getIpAllowListResponse401: t.Unknown(),
  getIpAllowListResponse403: t.Unknown(),
  getIpAllowListResponse404: t.Unknown(),
  getIpAllowListResponse429: t.Unknown(),
  getIpAllowListResponse500: t.Unknown(),
  updateIpAllowListParams: t.Object({ id: t.String() }),
  updateIpAllowListHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIpAllowListBody: t.Object({ ip_allow_list: IpAllowListUpdateSchema }),
  updateIpAllowListResponse200: t.Object({ ip_allow_list: IpAllowListSchema }),
  updateIpAllowListResponse400: t.Unknown(),
  updateIpAllowListResponse401: t.Unknown(),
  updateIpAllowListResponse403: t.Unknown(),
  updateIpAllowListResponse404: t.Unknown(),
  updateIpAllowListResponse429: t.Unknown(),
  updateIpAllowListResponse500: t.Unknown(),
  deleteIpAllowListParams: t.Object({ id: t.String() }),
  deleteIpAllowListHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteIpAllowListResponse401: t.Unknown(),
  deleteIpAllowListResponse403: t.Unknown(),
  deleteIpAllowListResponse404: t.Unknown(),
  deleteIpAllowListResponse429: t.Unknown(),
  deleteIpAllowListResponse500: t.Unknown(),
  listIpAllowListAuditRecordsParams: t.Object({ id: t.String() }),
  listIpAllowListAuditRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
  }),
  listIpAllowListAuditRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIpAllowListAuditRecordsResponse400: t.Unknown(),
  listIpAllowListAuditRecordsResponse401: t.Unknown(),
  listIpAllowListAuditRecordsResponse402: t.Unknown(),
  listIpAllowListAuditRecordsResponse403: t.Unknown(),
  listIpAllowListAuditRecordsResponse404: t.Unknown(),
  listIpAllowListAuditRecordsResponse429: t.Unknown(),
  listIpAllowListAuditRecordsResponse500: t.Unknown(),
} as const

export type IpAllowListsModel = {
  [k in keyof typeof IpAllowListsModel]: UnwrapSchema<(typeof IpAllowListsModel)[k]>
}
