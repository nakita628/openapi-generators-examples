import { t, type UnwrapSchema } from 'elysia'

export const ActionListstacksetsModel = {
  GET_ListStackSetsQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Status: t.Optional(t.UnionEnum(['ACTIVE', 'DELETED'], { default: undefined })),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('ListStackSets'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStackSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStackSetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListStackSets'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStackSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstacksetsModel = {
  [k in keyof typeof ActionListstacksetsModel]: UnwrapSchema<(typeof ActionListstacksetsModel)[k]>
}
