import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessKeyTypeSchema = type('string')

export type AccessKeyType = typeof AccessKeyTypeSchema.infer

export const SecretAccessKeyTypeSchema = type('string')

export type SecretAccessKeyType = typeof SecretAccessKeyTypeSchema.infer

export const SessionTokenTypeSchema = type('string')

export type SessionTokenType = typeof SessionTokenTypeSchema.infer

export const ExpirationTimestampTypeSchema = type('number.integer')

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
}).describe('Provides information about the role credentials that are assigned to the user.')

export type RoleCredentials = typeof RoleCredentialsSchema.infer

export const GetRoleCredentialsResponseSchema = type({
  'roleCredentials?': type(RoleCredentialsSchema).and(
    type('unknown').describe('The credentials for the role that is assigned to the user.'),
  ),
})

export type GetRoleCredentialsResponse = typeof GetRoleCredentialsResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const NextTokenTypeSchema = type('string')

export type NextTokenType = typeof NextTokenTypeSchema.infer

export const RoleNameTypeSchema = type('string')

export type RoleNameType = typeof RoleNameTypeSchema.infer

export const AccountIdTypeSchema = type('string')

export type AccountIdType = typeof AccountIdTypeSchema.infer

export const RoleInfoSchema = type({
  'roleName?': type(RoleNameTypeSchema).and(
    type('unknown').describe('The friendly name of the role that is assigned to the user.'),
  ),
  'accountId?': type(AccountIdTypeSchema).and(
    type('unknown').describe('The identifier of the AWS account assigned to the user.'),
  ),
}).describe('Provides information about the role that is assigned to the user.')

export type RoleInfo = typeof RoleInfoSchema.infer

export const RoleListTypeSchema = type(RoleInfoSchema).array()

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
})

export type ListAccountRolesResponse = typeof ListAccountRolesResponseSchema.infer

export const AccountNameTypeSchema = type('string')

export type AccountNameType = typeof AccountNameTypeSchema.infer

export const EmailAddressTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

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
}).describe('Provides information about your AWS account.')

export type AccountInfo = typeof AccountInfoSchema.infer

export const AccountListTypeSchema = type(AccountInfoSchema).array()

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
})

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const AccessTokenTypeSchema = type('string')

export type AccessTokenType = typeof AccessTokenTypeSchema.infer

export const GetRoleCredentialsRequestSchema = type({})

export type GetRoleCredentialsRequest = typeof GetRoleCredentialsRequestSchema.infer

export const MaxResultTypeSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultType = typeof MaxResultTypeSchema.infer

export const ListAccountRolesRequestSchema = type({})

export type ListAccountRolesRequest = typeof ListAccountRolesRequestSchema.infer

export const ListAccountsRequestSchema = type({})

export type ListAccountsRequest = typeof ListAccountsRequestSchema.infer

export const LogoutRequestSchema = type({})

export type LogoutRequest = typeof LogoutRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenHandler = defineHandler({
  query: { '~standard': type({ role_name: 'string', account_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-sso_bearer_token': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRoleCredentialsResponseSchema['~standard'] },
})

export const getAssignmentRolesXAmzSsoBearerTokenAccountIdHandler = defineHandler({
  query: {
    '~standard': type({
      'next_token?': 'string',
      'max_result?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      account_id: 'string',
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-sso_bearer_token': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountRolesResponseSchema['~standard'] },
})

export const getAssignmentAccountsXAmzSsoBearerTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'next_token?': 'string',
      'max_result?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'maxResults?': 'string',
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-sso_bearer_token': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountsResponseSchema['~standard'] },
})

export const postLogoutXAmzSsoBearerTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-sso_bearer_token': 'string',
    })['~standard'],
  },
})
