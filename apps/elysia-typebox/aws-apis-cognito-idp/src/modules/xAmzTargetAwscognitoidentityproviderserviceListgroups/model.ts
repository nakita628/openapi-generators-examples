import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceListgroupsModel = {
  ListGroupsQuery: t.Object({ Limit: t.Optional(t.String()), NextToken: t.Optional(t.String()) }),
  ListGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.ListGroups'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceListgroupsModel = {
  [k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceListgroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityproviderserviceListgroupsModel)[k]
  >
}
