import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessKeyTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AccessKeyType' }))

export type AccessKeyType = v.InferOutput<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SecretAccessKeyType' }),
)

export type SecretAccessKeyType = v.InferOutput<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'SessionTokenType' }))

export type SessionTokenType = v.InferOutput<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ExpirationTimestampType' }),
)

export type ExpirationTimestampType = v.InferOutput<typeof ExpirationTimestampTypeSchema>

export const RoleCredentialsSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The date on which temporary security credentials expire.'),
          ),
        ]),
      }),
    ),
    v.description('Provides information about the role credentials that are assigned to the user.'),
  ),
  v.metadata({ ref: 'RoleCredentials' }),
)

export type RoleCredentials = v.InferOutput<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      roleCredentials: v.intersect([
        RoleCredentialsSchema,
        v.pipe(
          v.any(),
          v.description('The credentials for the role that is assigned to the user.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRoleCredentialsResponse' }),
)

export type GetRoleCredentialsResponse = v.InferOutput<typeof GetRoleCredentialsResponseSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'NextTokenType' }))

export type NextTokenType = v.InferOutput<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'RoleNameType' }))

export type RoleNameType = v.InferOutput<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AccountIdType' }))

export type AccountIdType = v.InferOutput<typeof AccountIdTypeSchema>

export const RoleInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RoleInfo' }),
)

export type RoleInfo = v.InferOutput<typeof RoleInfoSchema>

export const RoleListTypeSchema = v.pipe(
  v.array(RoleInfoSchema),
  v.metadata({ ref: 'RoleListType' }),
)

export type RoleListType = v.InferOutput<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListAccountRolesResponse' }),
)

export type ListAccountRolesResponse = v.InferOutput<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AccountNameType' }))

export type AccountNameType = v.InferOutput<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(254)),
  v.metadata({ ref: 'EmailAddressType' }),
)

export type EmailAddressType = v.InferOutput<typeof EmailAddressTypeSchema>

export const AccountInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AccountInfo' }),
)

export type AccountInfo = v.InferOutput<typeof AccountInfoSchema>

export const AccountListTypeSchema = v.pipe(
  v.array(AccountInfoSchema),
  v.metadata({ ref: 'AccountListType' }),
)

export type AccountListType = v.InferOutput<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListAccountsResponse' }),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AccessTokenType' }))

export type AccessTokenType = v.InferOutput<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRoleCredentialsRequest' }),
)

export type GetRoleCredentialsRequest = v.InferOutput<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultType' }),
)

export type MaxResultType = v.InferOutput<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAccountRolesRequest' }),
)

export type ListAccountRolesRequest = v.InferOutput<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAccountsRequest' }),
)

export type ListAccountsRequest = v.InferOutput<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'LogoutRequest' }),
)

export type LogoutRequest = v.InferOutput<typeof LogoutRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
