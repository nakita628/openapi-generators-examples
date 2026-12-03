import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720ListcomponentoutputsModel = {
  ListComponentOutputsQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListComponentOutputsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.ListComponentOutputs'),
  }),
} as const

export type XAmzTargetAwsproton20200720ListcomponentoutputsModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720ListcomponentoutputsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720ListcomponentoutputsModel)[k]
  >
}
