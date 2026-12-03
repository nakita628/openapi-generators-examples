import { type } from 'arktype'

export const AccessKeyTypeSchema = type('string')

export type AccessKeyTypeSchema = typeof AccessKeyTypeSchema.infer

export const SecretAccessKeyTypeSchema = type('string')

export type SecretAccessKeyTypeSchema = typeof SecretAccessKeyTypeSchema.infer

export const SessionTokenTypeSchema = type('string')

export type SessionTokenTypeSchema = typeof SessionTokenTypeSchema.infer

export const ExpirationTimestampTypeSchema = type('number.integer')

export type ExpirationTimestampTypeSchema = typeof ExpirationTimestampTypeSchema.infer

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
}).describe('Provides information about the role credentials that are assigned to the user.')

export type RoleCredentialsSchema = typeof RoleCredentialsSchema.infer

export const GetRoleCredentialsResponseSchema = type({
  'roleCredentials?': type(RoleCredentialsSchema).and(
    type('unknown').describe('The credentials for the role that is assigned to the user.'),
  ),
})

export type GetRoleCredentialsResponseSchema = typeof GetRoleCredentialsResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const NextTokenTypeSchema = type('string')

export type NextTokenTypeSchema = typeof NextTokenTypeSchema.infer

export const RoleNameTypeSchema = type('string')

export type RoleNameTypeSchema = typeof RoleNameTypeSchema.infer

export const AccountIdTypeSchema = type('string')

export type AccountIdTypeSchema = typeof AccountIdTypeSchema.infer

export const RoleInfoSchema = type({
  'roleName?': type(RoleNameTypeSchema).and(
    type('unknown').describe('The friendly name of the role that is assigned to the user.'),
  ),
  'accountId?': type(AccountIdTypeSchema).and(
    type('unknown').describe('The identifier of the AWS account assigned to the user.'),
  ),
}).describe('Provides information about the role that is assigned to the user.')

export type RoleInfoSchema = typeof RoleInfoSchema.infer

export const RoleListTypeSchema = type(RoleInfoSchema).array()

export type RoleListTypeSchema = typeof RoleListTypeSchema.infer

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
})

export type ListAccountRolesResponseSchema = typeof ListAccountRolesResponseSchema.infer

export const AccountNameTypeSchema = type('string')

export type AccountNameTypeSchema = typeof AccountNameTypeSchema.infer

export const EmailAddressTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type EmailAddressTypeSchema = typeof EmailAddressTypeSchema.infer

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
}).describe('Provides information about your AWS account.')

export type AccountInfoSchema = typeof AccountInfoSchema.infer

export const AccountListTypeSchema = type(AccountInfoSchema).array()

export type AccountListTypeSchema = typeof AccountListTypeSchema.infer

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
})

export type ListAccountsResponseSchema = typeof ListAccountsResponseSchema.infer

export const AccessTokenTypeSchema = type('string')

export type AccessTokenTypeSchema = typeof AccessTokenTypeSchema.infer

export const GetRoleCredentialsRequestSchema = type({})

export type GetRoleCredentialsRequestSchema = typeof GetRoleCredentialsRequestSchema.infer

export const MaxResultTypeSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultTypeSchema = typeof MaxResultTypeSchema.infer

export const ListAccountRolesRequestSchema = type({})

export type ListAccountRolesRequestSchema = typeof ListAccountRolesRequestSchema.infer

export const ListAccountsRequestSchema = type({})

export type ListAccountsRequestSchema = typeof ListAccountsRequestSchema.infer

export const LogoutRequestSchema = type({})

export type LogoutRequestSchema = typeof LogoutRequestSchema.infer
