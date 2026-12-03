import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel = {
  AdminListGroupsForUserQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  AdminListGroupsForUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.AdminListGroupsForUser'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel = {
  [
    k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityproviderserviceAdminlistgroupsforuserModel)[k]
  >
}
