import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessKeyTypeSchema = v.string()

export type AccessKeyType = v.InferOutput<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = v.string()

export type SecretAccessKeyType = v.InferOutput<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = v.string()

export type SessionTokenType = v.InferOutput<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = v.pipe(v.number(), v.integer())

export type ExpirationTimestampType = v.InferOutput<typeof ExpirationTimestampTypeSchema>

export const RoleCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        AccessKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier used for the temporary security credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      secretAccessKey: v.intersect([
        SecretAccessKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key that is used to sign the request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      sessionToken: v.intersect([
        SessionTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used for temporary credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          ),
        ),
      ]),
      expiration: v.intersect([
        ExpirationTimestampTypeSchema,
        v.pipe(v.any(), v.description('The date on which temporary security credentials expire.')),
      ]),
    }),
  ),
  v.description('Provides information about the role credentials that are assigned to the user.'),
)

export type RoleCredentials = v.InferOutput<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = v.partial(
  v.object({
    roleCredentials: v.intersect([
      RoleCredentialsSchema,
      v.pipe(v.any(), v.description('The credentials for the role that is assigned to the user.')),
    ]),
  }),
)

export type GetRoleCredentialsResponse = v.InferOutput<typeof GetRoleCredentialsResponseSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = v.string()

export type NextTokenType = v.InferOutput<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = v.string()

export type RoleNameType = v.InferOutput<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = v.string()

export type AccountIdType = v.InferOutput<typeof AccountIdTypeSchema>

export const RoleInfoSchema = v.pipe(
  v.partial(
    v.object({
      roleName: v.intersect([
        RoleNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The friendly name of the role that is assigned to the user.'),
        ),
      ]),
      accountId: v.intersect([
        AccountIdTypeSchema,
        v.pipe(v.any(), v.description('The identifier of the AWS account assigned to the user.')),
      ]),
    }),
  ),
  v.description('Provides information about the role that is assigned to the user.'),
)

export type RoleInfo = v.InferOutput<typeof RoleInfoSchema>

export const RoleListTypeSchema = v.array(RoleInfoSchema)

export type RoleListType = v.InferOutput<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description('The page token client that is used to retrieve the list of accounts.'),
      ),
    ]),
    roleList: v.intersect([
      RoleListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A paginated response with the list of roles and the next token if more results are available.',
        ),
      ),
    ]),
  }),
)

export type ListAccountRolesResponse = v.InferOutput<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = v.string()

export type AccountNameType = v.InferOutput<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(254))

export type EmailAddressType = v.InferOutput<typeof EmailAddressTypeSchema>

export const AccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        AccountIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the AWS account that is assigned to the user.'),
        ),
      ]),
      accountName: v.intersect([
        AccountNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The display name of the AWS account that is assigned to the user.'),
        ),
      ]),
      emailAddress: v.intersect([
        EmailAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description('The email address of the AWS account that is assigned to the user.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about your AWS account.'),
)

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const AccountListTypeSchema = v.array(AccountInfoSchema)

export type AccountListType = v.InferOutput<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description('The page token client that is used to retrieve the list of accounts.'),
      ),
    ]),
    accountList: v.intersect([
      AccountListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A paginated response with the list of account information and the next token if more results are available.',
        ),
      ),
    ]),
  }),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = v.string()

export type AccessTokenType = v.InferOutput<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = v.partial(v.object({}))

export type GetRoleCredentialsRequest = v.InferOutput<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultType = v.InferOutput<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = v.partial(v.object({}))

export type ListAccountRolesRequest = v.InferOutput<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = v.partial(v.object({}))

export type ListAccountsRequest = v.InferOutput<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = v.partial(v.object({}))

export type LogoutRequest = v.InferOutput<typeof LogoutRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenHandler = defineHandler({
  query: v.object({ role_name: v.string(), account_id: v.string() }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-sso_bearer_token': v.string(),
  }),
  response: GetRoleCredentialsResponseSchema,
})

export const getAssignmentRolesXAmzSsoBearerTokenAccountIdHandler = defineHandler({
  query: v.object({
    next_token: v.optional(v.string()),
    max_result: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    account_id: v.string(),
    maxResults: v.optional(v.string()),
    nextToken: v.optional(v.string()),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-sso_bearer_token': v.string(),
  }),
  response: ListAccountRolesResponseSchema,
})

export const getAssignmentAccountsXAmzSsoBearerTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      next_token: v.string(),
      max_result: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      maxResults: v.string(),
      nextToken: v.string(),
    }),
  ),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-sso_bearer_token': v.string(),
  }),
  response: ListAccountsResponseSchema,
})

export const postLogoutXAmzSsoBearerTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-sso_bearer_token': v.string(),
  }),
})
