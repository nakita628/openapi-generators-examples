import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSpencerfrontendserviceDescriberegistriesModel = {
  DescribeRegistriesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeRegistriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SpencerFrontendService.DescribeRegistries'),
  }),
} as const

export type XAmzTargetSpencerfrontendserviceDescriberegistriesModel = {
  [k in keyof typeof XAmzTargetSpencerfrontendserviceDescriberegistriesModel]: UnwrapSchema<
    (typeof XAmzTargetSpencerfrontendserviceDescriberegistriesModel)[k]
  >
}
