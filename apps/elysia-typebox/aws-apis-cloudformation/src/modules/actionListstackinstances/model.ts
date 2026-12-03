import { t, type UnwrapSchema } from 'elysia'
import { StackInstanceFilterSchema } from '../../components/schemas'

export const ActionListstackinstancesModel = {
  GET_ListStackInstancesQuery: t.Object({
    StackSetName: t.String(),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Filters: t.Optional(t.Array(StackInstanceFilterSchema, { maxItems: 3 })),
    StackInstanceAccount: t.Optional(t.String({ pattern: '^[0-9]{12}$' })),
    StackInstanceRegion: t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' })),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('ListStackInstances'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStackInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStackInstancesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListStackInstances'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStackInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstackinstancesModel = {
  [k in keyof typeof ActionListstackinstancesModel]: UnwrapSchema<
    (typeof ActionListstackinstancesModel)[k]
  >
}
