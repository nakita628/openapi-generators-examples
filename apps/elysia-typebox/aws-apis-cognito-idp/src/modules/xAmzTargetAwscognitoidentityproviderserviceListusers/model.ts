import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceListusersModel = {
  ListUsersQuery: t.Object({
    Limit: t.Optional(t.String()),
    PaginationToken: t.Optional(t.String()),
  }),
  ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.ListUsers'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceListusersModel = {
  [k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceListusersModel]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityproviderserviceListusersModel)[k]
  >
}
