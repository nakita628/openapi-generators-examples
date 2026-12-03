import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmDescribepatchpropertiesModel = {
  DescribePatchPropertiesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribePatchPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.DescribePatchProperties'),
  }),
} as const

export type XAmzTargetAmazonssmDescribepatchpropertiesModel = {
  [k in keyof typeof XAmzTargetAmazonssmDescribepatchpropertiesModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmDescribepatchpropertiesModel)[k]
  >
}
