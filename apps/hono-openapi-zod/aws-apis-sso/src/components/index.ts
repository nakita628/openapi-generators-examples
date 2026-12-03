import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccessKeyTypeSchema = z.string().meta({ ref: 'AccessKeyType' })

export type AccessKeyType = z.infer<typeof AccessKeyTypeSchema>

export const SecretAccessKeyTypeSchema = z.string().meta({ ref: 'SecretAccessKeyType' })

export type SecretAccessKeyType = z.infer<typeof SecretAccessKeyTypeSchema>

export const SessionTokenTypeSchema = z.string().meta({ ref: 'SessionTokenType' })

export type SessionTokenType = z.infer<typeof SessionTokenTypeSchema>

export const ExpirationTimestampTypeSchema = z.int().meta({ ref: 'ExpirationTimestampType' })

export type ExpirationTimestampType = z.infer<typeof ExpirationTimestampTypeSchema>

export const RoleCredentialsSchema = z
  .object({
    accessKeyId: z
      .intersection(
        AccessKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The identifier used for the temporary security credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    secretAccessKey: z
      .intersection(
        SecretAccessKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The key that is used to sign the request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    sessionToken: z
      .intersection(
        SessionTokenTypeSchema,
        z
          .any()
          .meta({
            description:
              'The token used for temporary credentials. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html">Using Temporary Security Credentials to Request Access to AWS Resources</a> in the <i>AWS IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
    expiration: z
      .intersection(
        ExpirationTimestampTypeSchema,
        z.any().meta({ description: 'The date on which temporary security credentials expire.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the role credentials that are assigned to the user.',
  })
  .meta({ ref: 'RoleCredentials' })

export type RoleCredentials = z.infer<typeof RoleCredentialsSchema>

export const GetRoleCredentialsResponseSchema = z
  .object({
    roleCredentials: z
      .intersection(
        RoleCredentialsSchema,
        z.any().meta({ description: 'The credentials for the role that is assigned to the user.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRoleCredentialsResponse' })

export type GetRoleCredentialsResponse = z.infer<typeof GetRoleCredentialsResponseSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const NextTokenTypeSchema = z.string().meta({ ref: 'NextTokenType' })

export type NextTokenType = z.infer<typeof NextTokenTypeSchema>

export const RoleNameTypeSchema = z.string().meta({ ref: 'RoleNameType' })

export type RoleNameType = z.infer<typeof RoleNameTypeSchema>

export const AccountIdTypeSchema = z.string().meta({ ref: 'AccountIdType' })

export type AccountIdType = z.infer<typeof AccountIdTypeSchema>

export const RoleInfoSchema = z
  .object({
    roleName: z
      .intersection(
        RoleNameTypeSchema,
        z
          .any()
          .meta({ description: 'The friendly name of the role that is assigned to the user.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdTypeSchema,
        z.any().meta({ description: 'The identifier of the AWS account assigned to the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the role that is assigned to the user.' })
  .meta({ ref: 'RoleInfo' })

export type RoleInfo = z.infer<typeof RoleInfoSchema>

export const RoleListTypeSchema = z.array(RoleInfoSchema).meta({ ref: 'RoleListType' })

export type RoleListType = z.infer<typeof RoleListTypeSchema>

export const ListAccountRolesResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenTypeSchema,
        z
          .any()
          .meta({
            description: 'The page token client that is used to retrieve the list of accounts.',
          }),
      )
      .exactOptional(),
    roleList: z
      .intersection(
        RoleListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A paginated response with the list of roles and the next token if more results are available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAccountRolesResponse' })

export type ListAccountRolesResponse = z.infer<typeof ListAccountRolesResponseSchema>

export const AccountNameTypeSchema = z.string().meta({ ref: 'AccountNameType' })

export type AccountNameType = z.infer<typeof AccountNameTypeSchema>

export const EmailAddressTypeSchema = z.string().min(1).max(254).meta({ ref: 'EmailAddressType' })

export type EmailAddressType = z.infer<typeof EmailAddressTypeSchema>

export const AccountInfoSchema = z
  .object({
    accountId: z
      .intersection(
        AccountIdTypeSchema,
        z
          .any()
          .meta({ description: 'The identifier of the AWS account that is assigned to the user.' }),
      )
      .exactOptional(),
    accountName: z
      .intersection(
        AccountNameTypeSchema,
        z
          .any()
          .meta({
            description: 'The display name of the AWS account that is assigned to the user.',
          }),
      )
      .exactOptional(),
    emailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z
          .any()
          .meta({
            description: 'The email address of the AWS account that is assigned to the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about your AWS account.' })
  .meta({ ref: 'AccountInfo' })

export type AccountInfo = z.infer<typeof AccountInfoSchema>

export const AccountListTypeSchema = z.array(AccountInfoSchema).meta({ ref: 'AccountListType' })

export type AccountListType = z.infer<typeof AccountListTypeSchema>

export const ListAccountsResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenTypeSchema,
        z
          .any()
          .meta({
            description: 'The page token client that is used to retrieve the list of accounts.',
          }),
      )
      .exactOptional(),
    accountList: z
      .intersection(
        AccountListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A paginated response with the list of account information and the next token if more results are available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAccountsResponse' })

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const AccessTokenTypeSchema = z.string().meta({ ref: 'AccessTokenType' })

export type AccessTokenType = z.infer<typeof AccessTokenTypeSchema>

export const GetRoleCredentialsRequestSchema = z
  .object({})
  .meta({ ref: 'GetRoleCredentialsRequest' })

export type GetRoleCredentialsRequest = z.infer<typeof GetRoleCredentialsRequestSchema>

export const MaxResultTypeSchema = z.int().min(1).max(100).meta({ ref: 'MaxResultType' })

export type MaxResultType = z.infer<typeof MaxResultTypeSchema>

export const ListAccountRolesRequestSchema = z.object({}).meta({ ref: 'ListAccountRolesRequest' })

export type ListAccountRolesRequest = z.infer<typeof ListAccountRolesRequestSchema>

export const ListAccountsRequestSchema = z.object({}).meta({ ref: 'ListAccountsRequest' })

export type ListAccountsRequest = z.infer<typeof ListAccountsRequestSchema>

export const LogoutRequestSchema = z.object({}).meta({ ref: 'LogoutRequest' })

export type LogoutRequest = z.infer<typeof LogoutRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
