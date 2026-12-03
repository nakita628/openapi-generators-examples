import { t, type UnwrapSchema } from 'elysia'

export const ActionGetorganizationsaccessreportModel = {
  GET_GetOrganizationsAccessReportQuery: t.Object({
    JobId: t.String({ minLength: 36, maxLength: 36 }),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    SortKey: t.Optional(
      t.UnionEnum(
        [
          'SERVICE_NAMESPACE_ASCENDING',
          'SERVICE_NAMESPACE_DESCENDING',
          'LAST_AUTHENTICATED_TIME_ASCENDING',
          'LAST_AUTHENTICATED_TIME_DESCENDING',
        ],
        { default: undefined },
      ),
    ),
    Action: t.Literal('GetOrganizationsAccessReport'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetOrganizationsAccessReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetOrganizationsAccessReportQuery: t.Object({
    Action: t.Literal('GetOrganizationsAccessReport'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetOrganizationsAccessReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetorganizationsaccessreportModel = {
  [k in keyof typeof ActionGetorganizationsaccessreportModel]: UnwrapSchema<
    (typeof ActionGetorganizationsaccessreportModel)[k]
  >
}
