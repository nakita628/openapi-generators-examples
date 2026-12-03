import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerDescribemodelcardModel = {
  DescribeModelCardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.DescribeModelCard'),
  }),
} as const

export type XAmzTargetSagemakerDescribemodelcardModel = {
  [k in keyof typeof XAmzTargetSagemakerDescribemodelcardModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerDescribemodelcardModel)[k]
  >
}
