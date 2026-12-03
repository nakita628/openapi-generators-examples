import { t, type UnwrapSchema } from 'elysia'

export const ActionListexportsModel = {
  GET_ListExportsQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ListExports'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListExportsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListExports'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListexportsModel = {
  [k in keyof typeof ActionListexportsModel]: UnwrapSchema<(typeof ActionListexportsModel)[k]>
}
