import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeusersModel = {
  GET_DescribeUsersQuery: t.Object({
    Engine: t.Optional(t.String({ pattern: '[a-zA-Z]*' })),
    UserId: t.Optional(t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })),
    Filters: t.Optional(t.Array(FilterSchema)),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeUsers'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeUsersQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeUsers'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeusersModel = {
  [k in keyof typeof ActionDescribeusersModel]: UnwrapSchema<(typeof ActionDescribeusersModel)[k]>
}
