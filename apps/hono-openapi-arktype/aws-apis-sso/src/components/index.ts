import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessKeyTypeSchema = type('string').configure({ ref: 'AccessKeyType' })

export type AccessKeyType = typeof AccessKeyTypeSchema.infer

export const SecretAccessKeyTypeSchema = type('string').configure({ ref: 'SecretAccessKeyType' })

export type SecretAccessKeyType = typeof SecretAccessKeyTypeSchema.infer

export const SessionTokenTypeSchema = type('string').configure({ ref: 'SessionTokenType' })

export type SessionTokenType = typeof SessionTokenTypeSchema.infer

export const ExpirationTimestampTypeSchema = type('number.integer').configure({
  ref: 'ExpirationTimestampType',
})

export type ExpirationTimestampType = typeof ExpirationTimestampTypeSchema.infer

export const RoleCredentialsSchema = type({
  'accessKeyId?': type(AccessKeyTypeSchema).and(
    type('unknown').describe(
      'The identifier used for the temporary security credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
    ),
  ),
  'secretAccessKey?': type(SecretAccessKeyTypeSchema).and(
    type('unknown').describe(
      'The key that is used to sign the request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
    ),
  ),
  'sessionToken?': type(SessionTokenTypeSchema).and(
    type('unknown').describe(
      'The token used for temporary credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
    ),
  ),
  'expiration?': type(ExpirationTimestampTypeSchema).and(
    type('unknown').describe('The date on which temporary security credentials expire.'),
  ),
})
  .describe('Provides information about the role credentials that are assigned to the user.')
  .configure({ ref: 'RoleCredentials' })

export type RoleCredentials = typeof RoleCredentialsSchema.infer

export const GetRoleCredentialsResponseSchema = type({
  'roleCredentials?': type(RoleCredentialsSchema).and(
    type('unknown').describe('The credentials for the role that is assigned to the user.'),
  ),
}).configure({ ref: 'GetRoleCredentialsResponse' })

export type GetRoleCredentialsResponse = typeof GetRoleCredentialsResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedException',
})

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const NextTokenTypeSchema = type('string').configure({ ref: 'NextTokenType' })

export type NextTokenType = typeof NextTokenTypeSchema.infer

export const RoleNameTypeSchema = type('string').configure({ ref: 'RoleNameType' })

export type RoleNameType = typeof RoleNameTypeSchema.infer

export const AccountIdTypeSchema = type('string').configure({ ref: 'AccountIdType' })

export type AccountIdType = typeof AccountIdTypeSchema.infer

export const RoleInfoSchema = type({
  'roleName?': type(RoleNameTypeSchema).and(
    type('unknown').describe('The friendly name of the role that is assigned to the user.'),
  ),
  'accountId?': type(AccountIdTypeSchema).and(
    type('unknown').describe('The identifier of the AWS account assigned to the user.'),
  ),
})
  .describe('Provides information about the role that is assigned to the user.')
  .configure({ ref: 'RoleInfo' })

export type RoleInfo = typeof RoleInfoSchema.infer

export const RoleListTypeSchema = type(RoleInfoSchema).array().configure({ ref: 'RoleListType' })

export type RoleListType = typeof RoleListTypeSchema.infer

export const ListAccountRolesResponseSchema = type({
  'nextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      'The page token client that is used to retrieve the list of accounts.',
    ),
  ),
  'roleList?': type(RoleListTypeSchema).and(
    type('unknown').describe(
      'A paginated response with the list of roles and the next token if more results are available.',
    ),
  ),
}).configure({ ref: 'ListAccountRolesResponse' })

export type ListAccountRolesResponse = typeof ListAccountRolesResponseSchema.infer

export const AccountNameTypeSchema = type('string').configure({ ref: 'AccountNameType' })

export type AccountNameType = typeof AccountNameTypeSchema.infer

export const EmailAddressTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .configure({ ref: 'EmailAddressType' })

export type EmailAddressType = typeof EmailAddressTypeSchema.infer

export const AccountInfoSchema = type({
  'accountId?': type(AccountIdTypeSchema).and(
    type('unknown').describe('The identifier of the AWS account that is assigned to the user.'),
  ),
  'accountName?': type(AccountNameTypeSchema).and(
    type('unknown').describe('The display name of the AWS account that is assigned to the user.'),
  ),
  'emailAddress?': type(EmailAddressTypeSchema).and(
    type('unknown').describe('The email address of the AWS account that is assigned to the user.'),
  ),
})
  .describe('Provides information about your AWS account.')
  .configure({ ref: 'AccountInfo' })

export type AccountInfo = typeof AccountInfoSchema.infer

export const AccountListTypeSchema = type(AccountInfoSchema)
  .array()
  .configure({ ref: 'AccountListType' })

export type AccountListType = typeof AccountListTypeSchema.infer

export const ListAccountsResponseSchema = type({
  'nextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      'The page token client that is used to retrieve the list of accounts.',
    ),
  ),
  'accountList?': type(AccountListTypeSchema).and(
    type('unknown').describe(
      'A paginated response with the list of account information and the next token if more results are available.',
    ),
  ),
}).configure({ ref: 'ListAccountsResponse' })

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const AccessTokenTypeSchema = type('string').configure({ ref: 'AccessTokenType' })

export type AccessTokenType = typeof AccessTokenTypeSchema.infer

export const GetRoleCredentialsRequestSchema = type({}).configure({
  ref: 'GetRoleCredentialsRequest',
})

export type GetRoleCredentialsRequest = typeof GetRoleCredentialsRequestSchema.infer

export const MaxResultTypeSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MaxResultType',
})

export type MaxResultType = typeof MaxResultTypeSchema.infer

export const ListAccountRolesRequestSchema = type({}).configure({ ref: 'ListAccountRolesRequest' })

export type ListAccountRolesRequest = typeof ListAccountRolesRequestSchema.infer

export const ListAccountsRequestSchema = type({}).configure({ ref: 'ListAccountsRequest' })

export type ListAccountsRequest = typeof ListAccountsRequestSchema.infer

export const LogoutRequestSchema = type({}).configure({ ref: 'LogoutRequest' })

export type LogoutRequest = typeof LogoutRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
