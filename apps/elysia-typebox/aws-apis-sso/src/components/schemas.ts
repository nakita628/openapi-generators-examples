import { t } from 'elysia'

export const AccessKeyTypeSchema = t.String()

export const SecretAccessKeyTypeSchema = t.String()

export const SessionTokenTypeSchema = t.String()

export const ExpirationTimestampTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const RoleCredentialsSchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([AccessKeyTypeSchema, t.Unknown()])),
    secretAccessKey: t.Optional(t.Intersect([SecretAccessKeyTypeSchema, t.Unknown()])),
    sessionToken: t.Optional(t.Intersect([SessionTokenTypeSchema, t.Unknown()])),
    expiration: t.Optional(t.Intersect([ExpirationTimestampTypeSchema, t.Unknown()])),
  },
  { description: 'Provides information about the role credentials that are assigned to the user.' },
)

export const GetRoleCredentialsResponseSchema = t.Object({
  roleCredentials: t.Optional(t.Intersect([RoleCredentialsSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const NextTokenTypeSchema = t.String()

export const RoleNameTypeSchema = t.String()

export const AccountIdTypeSchema = t.String()

export const RoleInfoSchema = t.Object(
  {
    roleName: t.Optional(t.Intersect([RoleNameTypeSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdTypeSchema, t.Unknown()])),
  },
  { description: 'Provides information about the role that is assigned to the user.' },
)

export const RoleListTypeSchema = t.Array(RoleInfoSchema)

export const ListAccountRolesResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
  roleList: t.Optional(t.Intersect([RoleListTypeSchema, t.Unknown()])),
})

export const AccountNameTypeSchema = t.String()

export const EmailAddressTypeSchema = t.String({ minLength: 1, maxLength: 254 })

export const AccountInfoSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([AccountIdTypeSchema, t.Unknown()])),
    accountName: t.Optional(t.Intersect([AccountNameTypeSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailAddressTypeSchema, t.Unknown()])),
  },
  { description: 'Provides information about your AWS account.' },
)

export const AccountListTypeSchema = t.Array(AccountInfoSchema)

export const ListAccountsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenTypeSchema, t.Unknown()])),
  accountList: t.Optional(t.Intersect([AccountListTypeSchema, t.Unknown()])),
})

export const AccessTokenTypeSchema = t.String()

export const GetRoleCredentialsRequestSchema = t.Object({}, { title: 'GetRoleCredentialsRequest' })

export const MaxResultTypeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAccountRolesRequestSchema = t.Object({}, { title: 'ListAccountRolesRequest' })

export const ListAccountsRequestSchema = t.Object({}, { title: 'ListAccountsRequest' })

export const LogoutRequestSchema = t.Object({}, { title: 'LogoutRequest' })
