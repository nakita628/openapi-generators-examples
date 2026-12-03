import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessKeyTypeSchema = Type.String({ ref: 'AccessKeyType' })

export type AccessKeyType = Static<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = Type.String({ ref: 'SecretAccessKeyType' })

export type SecretAccessKeyType = Static<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = Type.String({ ref: 'SessionTokenType' })

export type SessionTokenType = Static<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = Type.Integer({ ref: 'ExpirationTimestampType' })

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
  {
    ref: 'RoleCredentials',
    description: 'Provides information about the role credentials that are assigned to the user.',
  },
)

export type RoleCredentials = Static<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = Type.Object(
  {
    roleCredentials: Type.Optional(
      Type.Intersect([
        RoleCredentialsSchema,
        Type.Any({ description: 'The credentials for the role that is assigned to the user.' }),
      ]),
    ),
  },
  { ref: 'GetRoleCredentialsResponse' },
)

export type GetRoleCredentialsResponse = Static<typeof GetRoleCredentialsResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = Type.String({ ref: 'NextTokenType' })

export type NextTokenType = Static<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = Type.String({ ref: 'RoleNameType' })

export type RoleNameType = Static<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = Type.String({ ref: 'AccountIdType' })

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
  {
    ref: 'RoleInfo',
    description: 'Provides information about the role that is assigned to the user.',
  },
)

export type RoleInfo = Static<typeof RoleInfoSchema>

export const RoleListTypeSchema = Type.Array(RoleInfoSchema, { ref: 'RoleListType' })

export type RoleListType = Static<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListAccountRolesResponse' },
)

export type ListAccountRolesResponse = Static<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = Type.String({ ref: 'AccountNameType' })

export type AccountNameType = Static<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = Type.String({
  ref: 'EmailAddressType',
  minLength: 1,
  maxLength: 254,
})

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
  { ref: 'AccountInfo', description: 'Provides information about your AWS account.' },
)

export type AccountInfo = Static<typeof AccountInfoSchema>

export const AccountListTypeSchema = Type.Array(AccountInfoSchema, { ref: 'AccountListType' })

export type AccountListType = Static<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListAccountsResponse' },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = Type.String({ ref: 'AccessTokenType' })

export type AccessTokenType = Static<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = Type.Object({}, { ref: 'GetRoleCredentialsRequest' })

export type GetRoleCredentialsRequest = Static<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = Type.Integer({ ref: 'MaxResultType', minimum: 1, maximum: 100 })

export type MaxResultType = Static<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = Type.Object({}, { ref: 'ListAccountRolesRequest' })

export type ListAccountRolesRequest = Static<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = Type.Object({}, { ref: 'ListAccountsRequest' })

export type ListAccountsRequest = Static<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = Type.Object({}, { ref: 'LogoutRequest' })

export type LogoutRequest = Static<typeof LogoutRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
