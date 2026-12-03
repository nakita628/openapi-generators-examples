import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel = {
  ListUserPoolClientsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUserPoolClientsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.ListUserPoolClients'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel = {
  [
    k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel)[k]>
}
