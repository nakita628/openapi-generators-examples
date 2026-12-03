import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComprehend20171127ListendpointsModel = {
  ListEndpointsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Comprehend_20171127.ListEndpoints'),
  }),
} as const

export type XAmzTargetComprehend20171127ListendpointsModel = {
  [k in keyof typeof XAmzTargetComprehend20171127ListendpointsModel]: UnwrapSchema<
    (typeof XAmzTargetComprehend20171127ListendpointsModel)[k]
  >
}
