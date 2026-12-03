import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTimestream20181101QueryModel = {
  QueryQuery: t.Object({ MaxRows: t.Optional(t.String()), NextToken: t.Optional(t.String()) }),
  QueryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Timestream_20181101.Query'),
  }),
} as const

export type XAmzTargetTimestream20181101QueryModel = {
  [k in keyof typeof XAmzTargetTimestream20181101QueryModel]: UnwrapSchema<
    (typeof XAmzTargetTimestream20181101QueryModel)[k]
  >
}
