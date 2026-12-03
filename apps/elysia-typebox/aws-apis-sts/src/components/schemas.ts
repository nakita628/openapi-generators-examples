import { t } from 'elysia'

export const AccessKeyIdTypeSchema = t.String({ pattern: '[\\w]*', minLength: 16, maxLength: 128 })

export const AccessKeySecretTypeSchema = t.String()

export const TokenTypeSchema = t.String()

export const DateTypeSchema = t.Date()

export const CredentialsSchema = t.Object(
  {
    AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]),
    SecretAccessKey: t.Intersect([AccessKeySecretTypeSchema, t.Unknown()]),
    SessionToken: t.Intersect([TokenTypeSchema, t.Unknown()]),
    Expiration: t.Intersect([DateTypeSchema, t.Unknown()]),
  },
  { description: 'Amazon Web Services credentials for API authentication.' },
)

export const AssumedRoleIdTypeSchema = t.String({
  pattern: '[\\w+=,.@:-]*',
  minLength: 2,
  maxLength: 193,
})

export const ArnTypeSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+',
  minLength: 20,
  maxLength: 2048,
})

export const AssumedRoleUserSchema = t.Object(
  {
    AssumedRoleId: t.Intersect([AssumedRoleIdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The identifiers for the temporary security credentials that the operation returns.',
  },
)

export const NonNegativeIntegerTypeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SourceIdentityTypeSchema = t.String({
  pattern: '[\\w+=,.@-]*',
  minLength: 2,
  maxLength: 64,
})

export const AssumeRoleResponseSchema = t.Object(
  {
    Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
    AssumedRoleUser: t.Optional(t.Intersect([AssumedRoleUserSchema, t.Unknown()])),
    PackedPolicySize: t.Optional(t.Intersect([NonNegativeIntegerTypeSchema, t.Unknown()])),
    SourceIdentity: t.Optional(t.Intersect([SourceIdentityTypeSchema, t.Unknown()])),
  },
  {
    example: {
      AssumedRoleUser: {
        Arn: 'arn:aws:sts::123456789012:assumed-role/demo/Bob',
        AssumedRoleId: 'ARO123EXAMPLE123:Bob',
      },
      Credentials: {
        AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        Expiration: '2011-07-15T23:28:33.359Z',
        SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
        SessionToken:
          'AQoDYXdzEPT//////////wEXAMPLEtc764bNrC9SAPBSM22wDOk4x4HIZ8j4FZTwdQWLWsKWHGBuFqwAeMicRXmxfpSPfIeoIYRqTflfKD8YUuwthAx7mSEI/qkPpKPi/kMcGdQrmGdeehM4IC1NtBmUpp2wUE8phUZampKsburEDy0KPkyQDYwT7WZ0wq5VSXDvp75YU9HFvlRd8Tx6q6fE8YQcHNVXAkiY9q6d+xo0rKwT38xVqr7ZD0u0iPPkUL64lIZbqBAz+scqKmlzm8FDrypNC9Yjc8fPOLn9FX9KSYvKTr4rvx3iSIlTJabIQwj2ICCR/oLxBA==',
      },
      PackedPolicySize: 8,
    },
    description:
      'Contains the response to a successful <a>AssumeRole</a> request, including temporary Amazon Web Services credentials that can be used to make Amazon Web Services requests. ',
  },
)

export const PolicyDescriptorTypeSchema = t.Object(
  { arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])) },
  {
    description:
      'A reference to the IAM managed policy that is passed as a session policy for a role session or a federated user session.',
  },
)

export const TagKeyTypeSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+',
  minLength: 1,
  maxLength: 128,
})

export const TagValueTypeSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeyTypeSchema, t.Unknown()]),
    Value: t.Intersect([TagValueTypeSchema, t.Unknown()]),
  },
  {
    description:
      'You can pass custom key-value pair attributes when you assume a role or federate a user. These are called session tags. You can then use the session tags to control access to resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html">Tagging Amazon Web Services STS Sessions</a> in the <i>IAM User Guide</i>.',
  },
)

export const ContextAssertionTypeSchema = t.String({ minLength: 4, maxLength: 2048 })

export const ProvidedContextSchema = t.Object(
  {
    ProviderArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    ContextAssertion: t.Optional(t.Intersect([ContextAssertionTypeSchema, t.Unknown()])),
  },
  { description: 'Reserved for future use.' },
)

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const PackedPolicyTooLargeExceptionSchema = t.Unknown()

export const RegionDisabledExceptionSchema = t.Unknown()

export const ExpiredTokenExceptionSchema = t.Unknown()

export const SubjectSchema = t.String()

export const SubjectTypeSchema = t.String()

export const IssuerSchema = t.String()

export const AudienceSchema = t.String()

export const NameQualifierSchema = t.String()

export const AssumeRoleWithSAMLResponseSchema = t.Object(
  {
    Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
    AssumedRoleUser: t.Optional(t.Intersect([AssumedRoleUserSchema, t.Unknown()])),
    PackedPolicySize: t.Optional(t.Intersect([NonNegativeIntegerTypeSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    SubjectType: t.Optional(t.Intersect([SubjectTypeSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([IssuerSchema, t.Unknown()])),
    Audience: t.Optional(t.Intersect([AudienceSchema, t.Unknown()])),
    NameQualifier: t.Optional(t.Intersect([NameQualifierSchema, t.Unknown()])),
    SourceIdentity: t.Optional(t.Intersect([SourceIdentityTypeSchema, t.Unknown()])),
  },
  {
    example: {
      AssumedRoleUser: {
        Arn: 'arn:aws:sts::123456789012:assumed-role/TestSaml',
        AssumedRoleId: 'ARO456EXAMPLE789:TestSaml',
      },
      Audience: 'https://signin.aws.amazon.com/saml',
      Credentials: {
        AccessKeyId: 'ASIAV3ZUEFP6EXAMPLE',
        Expiration: '2019-11-01T20:26:47Z',
        SecretAccessKey: '8P+SQvWIuLnKhh8d++jpw0nNmQRBZvNEXAMPLEKEY',
        SessionToken:
          'IQoJb3JpZ2luX2VjEOz////////////////////wEXAMPLEtMSJHMEUCIDoKK3JH9uGQE1z0sINr5M4jk+Na8KHDcCYRVjJCZEvOAiEA3OvJGtw1EcViOleS2vhs8VdCKFJQWPQrmGdeehM4IC1NtBmUpp2wUE8phUZampKsburEDy0KPkyQDYwT7WZ0wq5VSXDvp75YU9HFvlRd8Tx6q6fE8YQcHNVXAkiY9q6d+xo0rKwT38xVqr7ZD0u0iPPkUL64lIZbqBAz+scqKmlzm8FDrypNC9Yjc8fPOLn9FX9KSYvKTr4rvx3iSIlTJabIQwj2ICCR/oLxBA==',
      },
      Issuer: 'https://integ.example.com/idp/shibboleth',
      NameQualifier: 'SbdGOnUkh1i4+EXAMPLExL/jEvs=',
      PackedPolicySize: 6,
      Subject: 'SamlExample',
      SubjectType: 'transient',
    },
    description:
      'Contains the response to a successful <a>AssumeRoleWithSAML</a> request, including temporary Amazon Web Services credentials that can be used to make Amazon Web Services requests. ',
  },
)

export const IDPRejectedClaimExceptionSchema = t.Unknown()

export const InvalidIdentityTokenExceptionSchema = t.Unknown()

export const WebIdentitySubjectTypeSchema = t.String({ minLength: 6, maxLength: 255 })

export const AssumeRoleWithWebIdentityResponseSchema = t.Object(
  {
    Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
    SubjectFromWebIdentityToken: t.Optional(
      t.Intersect([WebIdentitySubjectTypeSchema, t.Unknown()]),
    ),
    AssumedRoleUser: t.Optional(t.Intersect([AssumedRoleUserSchema, t.Unknown()])),
    PackedPolicySize: t.Optional(t.Intersect([NonNegativeIntegerTypeSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([IssuerSchema, t.Unknown()])),
    Audience: t.Optional(t.Intersect([AudienceSchema, t.Unknown()])),
    SourceIdentity: t.Optional(t.Intersect([SourceIdentityTypeSchema, t.Unknown()])),
  },
  {
    example: {
      AssumedRoleUser: {
        Arn: 'arn:aws:sts::123456789012:assumed-role/FederatedWebIdentityRole/app1',
        AssumedRoleId: 'AROACLKWSDQRAOEXAMPLE:app1',
      },
      Audience: 'client.5498841531868486423.1548@apps.example.com',
      Credentials: {
        AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        Expiration: '2014-10-24T23:00:23Z',
        SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
        SessionToken: 'AQoDYXdzEE0a8ANXXXXXXXXNO1ewxE5TijQyp+IEXAMPLE',
      },
      PackedPolicySize: 123,
      Provider: 'www.amazon.com',
      SubjectFromWebIdentityToken: 'amzn1.account.AF6RHO7KZU5XRVQJGXK6HEXAMPLE',
    },
    description:
      'Contains the response to a successful <a>AssumeRoleWithWebIdentity</a> request, including temporary Amazon Web Services credentials that can be used to make Amazon Web Services requests. ',
  },
)

export const IDPCommunicationErrorExceptionSchema = t.Unknown()

export const DecodedMessageTypeSchema = t.String()

export const DecodeAuthorizationMessageResponseSchema = t.Object(
  { DecodedMessage: t.Optional(t.Intersect([DecodedMessageTypeSchema, t.Unknown()])) },
  {
    example: {
      DecodedMessage:
        '{"allowed": "false","explicitDeny": "false","matchedStatements": "","failures": "","context": {"principal": {"id": "AIDACKCEVSQ6C2EXAMPLE","name": "Bob","arn": "arn:aws:iam::123456789012:user/Bob"},"action": "ec2:StopInstances","resource": "arn:aws:ec2:us-east-1:123456789012:instance/i-dd01c9bd","conditions": [{"item": {"key": "ec2:Tenancy","values": ["default"]},{"item": {"key": "ec2:ResourceTag/elasticbeanstalk:environment-name","values": ["Default-Environment"]}},(Additional items ...)]}}',
    },
    description:
      'A document that contains additional information about the authorization status of a request from an encoded message that is returned in response to an Amazon Web Services request.',
  },
)

export const InvalidAuthorizationMessageExceptionSchema = t.Unknown()

export const AccountTypeSchema = t.String()

export const GetAccessKeyInfoResponseSchema = t.Object({
  Account: t.Optional(t.Intersect([AccountTypeSchema, t.Unknown()])),
})

export const UserIdTypeSchema = t.String()

export const GetCallerIdentityResponseSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([UserIdTypeSchema, t.Unknown()])),
    Account: t.Optional(t.Intersect([AccountTypeSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Account: '123456789012',
      Arn: 'arn:aws:sts::123456789012:federated-user/my-federated-user-name',
      UserId: '123456789012:my-federated-user-name',
    },
    description:
      'Contains the response to a successful <a>GetCallerIdentity</a> request, including information about the entity making the request.',
  },
)

export const FederatedIdTypeSchema = t.String({
  pattern: '[\\w+=,.@\\:-]*',
  minLength: 2,
  maxLength: 193,
})

export const FederatedUserSchema = t.Object(
  {
    FederatedUserId: t.Intersect([FederatedIdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { description: 'Identifiers for the federated user that is associated with the credentials.' },
)

export const GetFederationTokenResponseSchema = t.Object(
  {
    Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
    FederatedUser: t.Optional(t.Intersect([FederatedUserSchema, t.Unknown()])),
    PackedPolicySize: t.Optional(t.Intersect([NonNegativeIntegerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Credentials: {
        AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        Expiration: '2011-07-15T23:28:33.359Z',
        SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
        SessionToken:
          'AQoDYXdzEPT//////////wEXAMPLEtc764bNrC9SAPBSM22wDOk4x4HIZ8j4FZTwdQWLWsKWHGBuFqwAeMicRXmxfpSPfIeoIYRqTflfKD8YUuwthAx7mSEI/qkPpKPi/kMcGdQrmGdeehM4IC1NtBmUpp2wUE8phUZampKsburEDy0KPkyQDYwT7WZ0wq5VSXDvp75YU9HFvlRd8Tx6q6fE8YQcHNVXAkiY9q6d+xo0rKwT38xVqr7ZD0u0iPPkUL64lIZbqBAz+scqKmlzm8FDrypNC9Yjc8fPOLn9FX9KSYvKTr4rvx3iSIlTJabIQwj2ICCR/oLxBA==',
      },
      FederatedUser: {
        Arn: 'arn:aws:sts::123456789012:federated-user/Bob',
        FederatedUserId: '123456789012:Bob',
      },
      PackedPolicySize: 8,
    },
    description:
      'Contains the response to a successful <a>GetFederationToken</a> request, including temporary Amazon Web Services credentials that can be used to make Amazon Web Services requests. ',
  },
)

export const GetSessionTokenResponseSchema = t.Object(
  { Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])) },
  {
    example: {
      Credentials: {
        AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        Expiration: '2011-07-11T19:55:29.611Z',
        SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
        SessionToken:
          'AQoEXAMPLEH4aoAH0gNCAPyJxz4BlCFFxWNE1OPTgk5TthT+FvwqnKwRcOIfrRh3c/LTo6UDdyJwOOvEVPvLXCrrrUtdnniCEXAMPLE/IvU1dYUg2RVAJBanLiHb4IgRmpRV3zrkuWJOgQs8IZZaIv2BXIa2R4OlgkBN9bkUDNCJiBeb/AXlzBBko7b15fjrBs2+cTQtpZ3CYWFXG8C5zqx37wnOE49mRl/+OtkIKGO7fAE',
      },
    },
    description:
      'Contains the response to a successful <a>GetSessionToken</a> request, including temporary Amazon Web Services credentials that can be used to make Amazon Web Services requests. ',
  },
)

export const RoleSessionNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]*',
  minLength: 2,
  maxLength: 64,
})

export const PolicyDescriptorListTypeSchema = t.Array(PolicyDescriptorTypeSchema)

export const SessionPolicyDocumentTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2048,
})

export const RoleDurationSecondsTypeSchema = t.Integer({ minimum: 900, maximum: 43200 })

export const TagListTypeSchema = t.Array(TagSchema, { maxItems: 50 })

export const TagKeyListTypeSchema = t.Array(TagKeyTypeSchema, { maxItems: 50 })

export const ExternalIdTypeSchema = t.String({
  pattern: '[\\w+=,.@:\\/-]*',
  minLength: 2,
  maxLength: 1224,
})

export const SerialNumberTypeSchema = t.String({
  pattern: '[\\w+=/:,.@-]*',
  minLength: 9,
  maxLength: 256,
})

export const TokenCodeTypeSchema = t.String({ pattern: '[\\d]*', minLength: 6, maxLength: 6 })

export const ProvidedContextsListTypeSchema = t.Array(ProvidedContextSchema, { maxItems: 5 })

export const AssumeRoleRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    RoleSessionName: t.Intersect([RoleSessionNameTypeSchema, t.Unknown()]),
    PolicyArns: t.Optional(t.Intersect([PolicyDescriptorListTypeSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([SessionPolicyDocumentTypeSchema, t.Unknown()])),
    DurationSeconds: t.Optional(t.Intersect([RoleDurationSecondsTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    TransitiveTagKeys: t.Optional(t.Intersect([TagKeyListTypeSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([ExternalIdTypeSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([SerialNumberTypeSchema, t.Unknown()])),
    TokenCode: t.Optional(t.Intersect([TokenCodeTypeSchema, t.Unknown()])),
    SourceIdentity: t.Optional(t.Intersect([SourceIdentityTypeSchema, t.Unknown()])),
    ProvidedContexts: t.Optional(t.Intersect([ProvidedContextsListTypeSchema, t.Unknown()])),
  },
  { title: 'AssumeRoleRequest' },
)

export const SAMLAssertionTypeSchema = t.String({ minLength: 4, maxLength: 100000 })

export const AssumeRoleWithSAMLRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    PrincipalArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    SAMLAssertion: t.Intersect([SAMLAssertionTypeSchema, t.Unknown()]),
    PolicyArns: t.Optional(t.Intersect([PolicyDescriptorListTypeSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([SessionPolicyDocumentTypeSchema, t.Unknown()])),
    DurationSeconds: t.Optional(t.Intersect([RoleDurationSecondsTypeSchema, t.Unknown()])),
  },
  { title: 'AssumeRoleWithSAMLRequest' },
)

export const ClientTokenTypeSchema = t.String({ minLength: 4, maxLength: 20000 })

export const UrlTypeSchema = t.String({ minLength: 4, maxLength: 2048 })

export const AssumeRoleWithWebIdentityRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    RoleSessionName: t.Intersect([RoleSessionNameTypeSchema, t.Unknown()]),
    WebIdentityToken: t.Intersect([ClientTokenTypeSchema, t.Unknown()]),
    ProviderId: t.Optional(t.Intersect([UrlTypeSchema, t.Unknown()])),
    PolicyArns: t.Optional(t.Intersect([PolicyDescriptorListTypeSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([SessionPolicyDocumentTypeSchema, t.Unknown()])),
    DurationSeconds: t.Optional(t.Intersect([RoleDurationSecondsTypeSchema, t.Unknown()])),
  },
  { title: 'AssumeRoleWithWebIdentityRequest' },
)

export const EncodedMessageTypeSchema = t.String({ minLength: 1, maxLength: 10240 })

export const DecodeAuthorizationMessageRequestSchema = t.Object(
  { EncodedMessage: t.Intersect([EncodedMessageTypeSchema, t.Unknown()]) },
  { title: 'DecodeAuthorizationMessageRequest' },
)

export const GetAccessKeyInfoRequestSchema = t.Object(
  { AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]) },
  { title: 'GetAccessKeyInfoRequest' },
)

export const GetCallerIdentityRequestSchema = t.Object({}, { title: 'GetCallerIdentityRequest' })

export const UserNameTypeSchema = t.String({ pattern: '[\\w+=,.@-]*', minLength: 2, maxLength: 32 })

export const DurationSecondsTypeSchema = t.Integer({ minimum: 900, maximum: 129600 })

export const GetFederationTokenRequestSchema = t.Object(
  {
    Name: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Policy: t.Optional(t.Intersect([SessionPolicyDocumentTypeSchema, t.Unknown()])),
    PolicyArns: t.Optional(t.Intersect([PolicyDescriptorListTypeSchema, t.Unknown()])),
    DurationSeconds: t.Optional(t.Intersect([DurationSecondsTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'GetFederationTokenRequest' },
)

export const GetSessionTokenRequestSchema = t.Object(
  {
    DurationSeconds: t.Optional(t.Intersect([DurationSecondsTypeSchema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([SerialNumberTypeSchema, t.Unknown()])),
    TokenCode: t.Optional(t.Intersect([TokenCodeTypeSchema, t.Unknown()])),
  },
  { title: 'GetSessionTokenRequest' },
)
