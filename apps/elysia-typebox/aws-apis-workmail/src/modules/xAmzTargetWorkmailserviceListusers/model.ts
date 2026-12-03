import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkmailserviceListusersModel = {
  ListUsersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkMailService.ListUsers'),
  }),
} as const

export type XAmzTargetWorkmailserviceListusersModel = {
  [k in keyof typeof XAmzTargetWorkmailserviceListusersModel]: UnwrapSchema<
    (typeof XAmzTargetWorkmailserviceListusersModel)[k]
  >
}
