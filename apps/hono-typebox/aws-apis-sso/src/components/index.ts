import { Type, type Static } from 'typebox'

export const AccessKeyTypeSchema = Type.String()

export type AccessKeyType = Static<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = Type.String()

export type SecretAccessKeyType = Static<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = Type.String()

export type SessionTokenType = Static<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = Type.Integer()

export type ExpirationTimestampType = Static<typeof ExpirationTimestampTypeSchema>

export const RoleCredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyTypeSchema,
        Type.Any({
          description:
            'The identifier used for the temporary security credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
        }),
      ]),
    ),
    secretAccessKey: Type.Optional(
      Type.Intersect([
        SecretAccessKeyTypeSchema,
        Type.Any({
          description:
            'The key that is used to sign the request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
        }),
      ]),
    ),
    sessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenTypeSchema,
        Type.Any({
          description:
            'The token used for temporary credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
        }),
      ]),
    ),
    expiration: Type.Optional(
      Type.Intersect([
        ExpirationTimestampTypeSchema,
        Type.Any({ description: 'The date on which temporary security credentials expire.' }),
      ]),
    ),
  },
  { description: 'Provides information about the role credentials that are assigned to the user.' },
)

export type RoleCredentials = Static<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = Type.Object({
  roleCredentials: Type.Optional(
    Type.Intersect([
      RoleCredentialsSchema,
      Type.Any({ description: 'The credentials for the role that is assigned to the user.' }),
    ]),
  ),
})

export type GetRoleCredentialsResponse = Static<typeof GetRoleCredentialsResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any()

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = Type.String()

export type NextTokenType = Static<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = Type.String()

export type RoleNameType = Static<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = Type.String()

export type AccountIdType = Static<typeof AccountIdTypeSchema>

export const RoleInfoSchema = Type.Object(
  {
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameTypeSchema,
        Type.Any({ description: 'The friendly name of the role that is assigned to the user.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdTypeSchema,
        Type.Any({ description: 'The identifier of the AWS account assigned to the user.' }),
      ]),
    ),
  },
  { description: 'Provides information about the role that is assigned to the user.' },
)

export type RoleInfo = Static<typeof RoleInfoSchema>

export const RoleListTypeSchema = Type.Array(RoleInfoSchema)

export type RoleListType = Static<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = Type.Object({
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenTypeSchema,
      Type.Any({
        description: 'The page token client that is used to retrieve the list of accounts.',
      }),
    ]),
  ),
  roleList: Type.Optional(
    Type.Intersect([
      RoleListTypeSchema,
      Type.Any({
        description:
          'A paginated response with the list of roles and the next token if more results are available.',
      }),
    ]),
  ),
})

export type ListAccountRolesResponse = Static<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = Type.String()

export type AccountNameType = Static<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = Type.String({ minLength: 1, maxLength: 254 })

export type EmailAddressType = Static<typeof EmailAddressTypeSchema>

export const AccountInfoSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdTypeSchema,
        Type.Any({
          description: 'The identifier of the AWS account that is assigned to the user.',
        }),
      ]),
    ),
    accountName: Type.Optional(
      Type.Intersect([
        AccountNameTypeSchema,
        Type.Any({
          description: 'The display name of the AWS account that is assigned to the user.',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressTypeSchema,
        Type.Any({
          description: 'The email address of the AWS account that is assigned to the user.',
        }),
      ]),
    ),
  },
  { description: 'Provides information about your AWS account.' },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const AccountListTypeSchema = Type.Array(AccountInfoSchema)

export type AccountListType = Static<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = Type.Object({
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenTypeSchema,
      Type.Any({
        description: 'The page token client that is used to retrieve the list of accounts.',
      }),
    ]),
  ),
  accountList: Type.Optional(
    Type.Intersect([
      AccountListTypeSchema,
      Type.Any({
        description:
          'A paginated response with the list of account information and the next token if more results are available.',
      }),
    ]),
  ),
})

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = Type.String()

export type AccessTokenType = Static<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = Type.Object({})

export type GetRoleCredentialsRequest = Static<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxResultType = Static<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = Type.Object({})

export type ListAccountRolesRequest = Static<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = Type.Object({})

export type ListAccountsRequest = Static<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = Type.Object({})

export type LogoutRequest = Static<typeof LogoutRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
