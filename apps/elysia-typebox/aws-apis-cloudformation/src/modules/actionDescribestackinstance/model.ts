import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackinstanceModel = {
  GET_DescribeStackInstanceQuery: t.Object({
    StackSetName: t.String(),
    StackInstanceAccount: t.String({ pattern: '^[0-9]{12}$' }),
    StackInstanceRegion: t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' }),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DescribeStackInstance'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackInstanceQuery: t.Object({
    Action: t.Literal('DescribeStackInstance'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackinstanceModel = {
  [k in keyof typeof ActionDescribestackinstanceModel]: UnwrapSchema<
    (typeof ActionDescribestackinstanceModel)[k]
  >
}
