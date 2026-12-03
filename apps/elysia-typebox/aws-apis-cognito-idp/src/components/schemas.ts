import { t } from 'elysia'

export const AddCustomAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server for the request to add custom attributes.',
  },
)

export const UserPoolIdTypeSchema = t.String({
  pattern: '[\\w-]+_[0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 55,
})

export const CustomAttributeNameTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 20,
})

export const AttributeDataTypeSchema = t.UnionEnum(['String', 'Number', 'DateTime', 'Boolean'], {
  default: undefined,
})

export const BooleanTypeSchema = t.Boolean()

export const StringTypeSchema = t.String({ minLength: 0, maxLength: 131072 })

export const NumberAttributeConstraintsTypeSchema = t.Object(
  {
    MinValue: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    MaxValue: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description: 'The minimum and maximum values of an attribute that is of the number data type.',
  },
)

export const StringAttributeConstraintsTypeSchema = t.Object(
  {
    MinLength: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    MaxLength: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'The constraints associated with a string attribute.' },
)

export const SchemaAttributeTypeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CustomAttributeNameTypeSchema, t.Unknown()])),
    AttributeDataType: t.Optional(t.Intersect([AttributeDataTypeSchema, t.Unknown()])),
    DeveloperOnlyAttribute: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Mutable: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Required: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    NumberAttributeConstraints: t.Optional(
      t.Intersect([NumberAttributeConstraintsTypeSchema, t.Unknown()]),
    ),
    StringAttributeConstraints: t.Optional(
      t.Intersect([StringAttributeConstraintsTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
  },
)

export const CustomAttributesListTypeSchema = t.Array(SchemaAttributeTypeSchema, {
  minItems: 1,
  maxItems: 25,
})

export const AddCustomAttributesRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    CustomAttributes: t.Intersect([CustomAttributesListTypeSchema, t.Unknown()]),
  },
  {
    title: 'AddCustomAttributesRequest',
    description: 'Represents the request to add custom attributes.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const UserImportInProgressExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const UsernameTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export const GroupNameTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export const AdminAddUserToGroupRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
  },
  { title: 'AdminAddUserToGroupRequest' },
)

export const UserNotFoundExceptionSchema = t.Unknown()

export const AdminConfirmSignUpResponseSchema = t.Object(
  {},
  {
    description: 'Represents the response from the server for the request to confirm registration.',
  },
)

export const ClientMetadataTypeSchema = t.Record(t.String(), StringTypeSchema)

export const AdminConfirmSignUpRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminConfirmSignUpRequest',
    description: "Confirm a user's registration as a user pool administrator.",
  },
)

export const UnexpectedLambdaExceptionSchema = t.Unknown()

export const UserLambdaValidationExceptionSchema = t.Unknown()

export const TooManyFailedAttemptsExceptionSchema = t.Unknown()

export const InvalidLambdaResponseExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AttributeNameTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 32,
})

export const AttributeValueTypeSchema = t.String({ maxLength: 2048 })

export const AttributeTypeSchema = t.Object(
  {
    Name: t.Intersect([AttributeNameTypeSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([AttributeValueTypeSchema, t.Unknown()])),
  },
  { description: 'Specifies whether the attribute is standard or custom.' },
)

export const AttributeListTypeSchema = t.Array(AttributeTypeSchema)

export const DateTypeSchema = t.Date()

export const UserStatusTypeSchema = t.UnionEnum(
  [
    'UNCONFIRMED',
    'CONFIRMED',
    'ARCHIVED',
    'COMPROMISED',
    'UNKNOWN',
    'RESET_REQUIRED',
    'FORCE_CHANGE_PASSWORD',
  ],
  { default: undefined },
)

export const DeliveryMediumTypeSchema = t.UnionEnum(['SMS', 'EMAIL'], { default: undefined })

export const MFAOptionTypeSchema = t.Object(
  {
    DeliveryMedium: t.Optional(t.Intersect([DeliveryMediumTypeSchema, t.Unknown()])),
    AttributeName: t.Optional(t.Intersect([AttributeNameTypeSchema, t.Unknown()])),
  },
  {
    description:
      ' <i>This data type is no longer supported.</i> Applies only to SMS multi-factor authentication (MFA) configurations. Does not apply to time-based one-time password (TOTP) software token MFA configurations.',
  },
)

export const MFAOptionListTypeSchema = t.Array(MFAOptionTypeSchema)

export const UserTypeSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([UsernameTypeSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    UserCreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    UserLastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    UserStatus: t.Optional(t.Intersect([UserStatusTypeSchema, t.Unknown()])),
    MFAOptions: t.Optional(t.Intersect([MFAOptionListTypeSchema, t.Unknown()])),
  },
  { description: 'A user profile in a Amazon Cognito user pool.' },
)

export const AdminCreateUserResponseSchema = t.Object(
  { User: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])) },
  { description: 'Represents the response from the server to the request to create the user.' },
)

export const PasswordTypeSchema = t.String({ pattern: '[\\S]+', maxLength: 256 })

export const ForceAliasCreationSchema = t.Boolean()

export const MessageActionTypeSchema = t.UnionEnum(['RESEND', 'SUPPRESS'], { default: undefined })

export const DeliveryMediumListTypeSchema = t.Array(DeliveryMediumTypeSchema)

export const AdminCreateUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserAttributes: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    ValidationData: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    TemporaryPassword: t.Optional(t.Intersect([PasswordTypeSchema, t.Unknown()])),
    ForceAliasCreation: t.Optional(t.Intersect([ForceAliasCreationSchema, t.Unknown()])),
    MessageAction: t.Optional(t.Intersect([MessageActionTypeSchema, t.Unknown()])),
    DesiredDeliveryMediums: t.Optional(t.Intersect([DeliveryMediumListTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminCreateUserRequest',
    description: 'Represents the request to create a user in the specified user pool.',
  },
)

export const UsernameExistsExceptionSchema = t.Unknown()

export const InvalidPasswordExceptionSchema = t.Unknown()

export const CodeDeliveryFailureExceptionSchema = t.Unknown()

export const PreconditionNotMetExceptionSchema = t.Unknown()

export const InvalidSmsRoleAccessPolicyExceptionSchema = t.Unknown()

export const InvalidSmsRoleTrustRelationshipExceptionSchema = t.Unknown()

export const UnsupportedUserStateExceptionSchema = t.Unknown()

export const AdminDeleteUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminDeleteUserRequest',
    description: 'Represents the request to delete a user as an administrator.',
  },
)

export const AdminDeleteUserAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response received from the server for a request to delete user attributes.',
  },
)

export const AttributeNameListTypeSchema = t.Array(AttributeNameTypeSchema)

export const AdminDeleteUserAttributesRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserAttributeNames: t.Intersect([AttributeNameListTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminDeleteUserAttributesRequest',
    description: 'Represents the request to delete user attributes as an administrator.',
  },
)

export const AdminDisableProviderForUserResponseSchema = t.Object({})

export const ProviderNameTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 32,
})

export const ProviderUserIdentifierTypeSchema = t.Object(
  {
    ProviderName: t.Optional(t.Intersect([ProviderNameTypeSchema, t.Unknown()])),
    ProviderAttributeName: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    ProviderAttributeValue: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'A container for information about an IdP for a user pool.' },
)

export const AdminDisableProviderForUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([StringTypeSchema, t.Unknown()]),
    User: t.Intersect([ProviderUserIdentifierTypeSchema, t.Unknown()]),
  },
  { title: 'AdminDisableProviderForUserRequest' },
)

export const AliasExistsExceptionSchema = t.Unknown()

export const AdminDisableUserResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response received from the server to disable the user as an administrator.',
  },
)

export const AdminDisableUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminDisableUserRequest',
    description: 'Represents the request to disable the user as an administrator.',
  },
)

export const AdminEnableUserResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server for the request to enable a user as an administrator.',
  },
)

export const AdminEnableUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminEnableUserRequest',
    description: 'Represents the request that enables the user as an administrator.',
  },
)

export const DeviceKeyTypeSchema = t.String({
  pattern: '[\\w-]+_[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const AdminForgetDeviceRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminForgetDeviceRequest',
    description: 'Sends the forgot device request, as an administrator.',
  },
)

export const InvalidUserPoolConfigurationExceptionSchema = t.Unknown()

export const DeviceTypeSchema = t.Object(
  {
    DeviceKey: t.Optional(t.Intersect([DeviceKeyTypeSchema, t.Unknown()])),
    DeviceAttributes: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    DeviceCreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    DeviceLastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    DeviceLastAuthenticatedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'The device type.' },
)

export const AdminGetDeviceResponseSchema = t.Object(
  { Device: t.Intersect([DeviceTypeSchema, t.Unknown()]) },
  { description: 'Gets the device response, as an administrator.' },
)

export const AdminGetDeviceRequestSchema = t.Object(
  {
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminGetDeviceRequest',
    description: 'Represents the request to get the device, as an administrator.',
  },
)

export const UserMFASettingListTypeSchema = t.Array(StringTypeSchema)

export const AdminGetUserResponseSchema = t.Object(
  {
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserAttributes: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    UserCreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    UserLastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    UserStatus: t.Optional(t.Intersect([UserStatusTypeSchema, t.Unknown()])),
    MFAOptions: t.Optional(t.Intersect([MFAOptionListTypeSchema, t.Unknown()])),
    PreferredMfaSetting: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    UserMFASettingList: t.Optional(t.Intersect([UserMFASettingListTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the response from the server from the request to get the specified user as an administrator.',
  },
)

export const AdminGetUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminGetUserRequest',
    description: 'Represents the request to get the specified user as an administrator.',
  },
)

export const ChallengeNameTypeSchema = t.UnionEnum(
  [
    'SMS_MFA',
    'SOFTWARE_TOKEN_MFA',
    'SELECT_MFA_TYPE',
    'MFA_SETUP',
    'PASSWORD_VERIFIER',
    'CUSTOM_CHALLENGE',
    'DEVICE_SRP_AUTH',
    'DEVICE_PASSWORD_VERIFIER',
    'ADMIN_NO_SRP_AUTH',
    'NEW_PASSWORD_REQUIRED',
  ],
  { default: undefined },
)

export const SessionTypeSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ChallengeParametersTypeSchema = t.Record(t.String(), StringTypeSchema)

export const TokenModelTypeSchema = t.String({ pattern: '[A-Za-z0-9-_=.]+' })

export const IntegerTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const NewDeviceMetadataTypeSchema = t.Object(
  {
    DeviceKey: t.Optional(t.Intersect([DeviceKeyTypeSchema, t.Unknown()])),
    DeviceGroupKey: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'The new device metadata type.' },
)

export const AuthenticationResultTypeSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    ExpiresIn: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    TokenType: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    RefreshToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    IdToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    NewDeviceMetadata: t.Optional(t.Intersect([NewDeviceMetadataTypeSchema, t.Unknown()])),
  },
  { description: 'The authentication result.' },
)

export const AdminInitiateAuthResponseSchema = t.Object(
  {
    ChallengeName: t.Optional(t.Intersect([ChallengeNameTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    ChallengeParameters: t.Optional(t.Intersect([ChallengeParametersTypeSchema, t.Unknown()])),
    AuthenticationResult: t.Optional(t.Intersect([AuthenticationResultTypeSchema, t.Unknown()])),
  },
  { description: 'Initiates the authentication response, as an administrator.' },
)

export const ClientIdTypeSchema = t.String({ pattern: '[\\w+]+', minLength: 1, maxLength: 128 })

export const AuthFlowTypeSchema = t.UnionEnum(
  [
    'USER_SRP_AUTH',
    'REFRESH_TOKEN_AUTH',
    'REFRESH_TOKEN',
    'CUSTOM_AUTH',
    'ADMIN_NO_SRP_AUTH',
    'USER_PASSWORD_AUTH',
    'ADMIN_USER_PASSWORD_AUTH',
  ],
  { default: undefined },
)

export const AuthParametersTypeSchema = t.Record(t.String(), StringTypeSchema)

export const AnalyticsMetadataTypeSchema = t.Object(
  { AnalyticsEndpointId: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])) },
  {
    description:
      '<p>An Amazon Pinpoint analytics endpoint.</p> <p>An endpoint uniquely identifies a mobile device, email address, or phone number that can receive messages from Amazon Pinpoint analytics. For more information about Amazon Web Services Regions that can contain Amazon Pinpoint resources for use with Amazon Cognito user pools, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-pinpoint-integration.html">Using Amazon Pinpoint analytics with Amazon Cognito user pools</a>.</p>',
  },
)

export const HttpHeaderSchema = t.Object(
  {
    headerName: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    headerValue: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'The HTTP header.' },
)

export const HttpHeaderListSchema = t.Array(HttpHeaderSchema)

export const ContextDataTypeSchema = t.Object(
  {
    IpAddress: t.Intersect([StringTypeSchema, t.Unknown()]),
    ServerName: t.Intersect([StringTypeSchema, t.Unknown()]),
    ServerPath: t.Intersect([StringTypeSchema, t.Unknown()]),
    HttpHeaders: t.Intersect([HttpHeaderListSchema, t.Unknown()]),
    EncodedData: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contextual user data type used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.',
  },
)

export const AdminInitiateAuthRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    AuthFlow: t.Intersect([AuthFlowTypeSchema, t.Unknown()]),
    AuthParameters: t.Optional(t.Intersect([AuthParametersTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    ContextData: t.Optional(t.Intersect([ContextDataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminInitiateAuthRequest',
    description: 'Initiates the authorization request, as an administrator.',
  },
)

export const MFAMethodNotFoundExceptionSchema = t.Unknown()

export const PasswordResetRequiredExceptionSchema = t.Unknown()

export const UserNotConfirmedExceptionSchema = t.Unknown()

export const AdminLinkProviderForUserResponseSchema = t.Object({})

export const AdminLinkProviderForUserRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([StringTypeSchema, t.Unknown()]),
    DestinationUser: t.Intersect([ProviderUserIdentifierTypeSchema, t.Unknown()]),
    SourceUser: t.Intersect([ProviderUserIdentifierTypeSchema, t.Unknown()]),
  },
  { title: 'AdminLinkProviderForUserRequest' },
)

export const DeviceListTypeSchema = t.Array(DeviceTypeSchema)

export const SearchPaginationTokenTypeSchema = t.String({ pattern: '[\\S]+', minLength: 1 })

export const AdminListDevicesResponseSchema = t.Object(
  {
    Devices: t.Optional(t.Intersect([DeviceListTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
  },
  { description: "Lists the device's response, as an administrator." },
)

export const QueryLimitTypeSchema = t.Integer({ minimum: 0, maximum: 60 })

export const AdminListDevicesRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminListDevicesRequest',
    description: 'Represents the request to list devices, as an administrator.',
  },
)

export const DescriptionTypeSchema = t.String({ maxLength: 2048 })

export const ArnTypeSchema = t.String({
  pattern:
    'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?',
  minLength: 20,
  maxLength: 2048,
})

export const PrecedenceTypeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const GroupTypeSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameTypeSchema, t.Unknown()])),
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Precedence: t.Optional(t.Intersect([PrecedenceTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'The group type.' },
)

export const GroupListTypeSchema = t.Array(GroupTypeSchema)

export const PaginationKeySchema = t.String({ pattern: '[\\S]+', minLength: 1 })

export const AdminListGroupsForUserResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupListTypeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
})

export const AdminListGroupsForUserRequestSchema = t.Object(
  {
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { title: 'AdminListGroupsForUserRequest' },
)

export const EventTypeSchema = t.UnionEnum(
  ['SignIn', 'SignUp', 'ForgotPassword', 'PasswordChange', 'ResendCode'],
  { default: undefined },
)

export const EventResponseTypeSchema = t.UnionEnum(['Pass', 'Fail', 'InProgress'], {
  default: undefined,
})

export const RiskDecisionTypeSchema = t.UnionEnum(['NoRisk', 'AccountTakeover', 'Block'], {
  default: undefined,
})

export const RiskLevelTypeSchema = t.UnionEnum(['Low', 'Medium', 'High'], { default: undefined })

export const WrappedBooleanTypeSchema = t.Boolean()

export const EventRiskTypeSchema = t.Object(
  {
    RiskDecision: t.Optional(t.Intersect([RiskDecisionTypeSchema, t.Unknown()])),
    RiskLevel: t.Optional(t.Intersect([RiskLevelTypeSchema, t.Unknown()])),
    CompromisedCredentialsDetected: t.Optional(
      t.Intersect([WrappedBooleanTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'The event risk type.' },
)

export const ChallengeNameSchema = t.UnionEnum(['Password', 'Mfa'], { default: undefined })

export const ChallengeResponseSchema = t.UnionEnum(['Success', 'Failure'], { default: undefined })

export const ChallengeResponseTypeSchema = t.Object(
  {
    ChallengeName: t.Optional(t.Intersect([ChallengeNameSchema, t.Unknown()])),
    ChallengeResponse: t.Optional(t.Intersect([ChallengeResponseSchema, t.Unknown()])),
  },
  { description: 'The challenge response type.' },
)

export const ChallengeResponseListTypeSchema = t.Array(ChallengeResponseTypeSchema)

export const EventContextDataTypeSchema = t.Object(
  {
    IpAddress: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    City: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'Specifies the user context data captured at the time of an event request.' },
)

export const FeedbackValueTypeSchema = t.UnionEnum(['Valid', 'Invalid'], { default: undefined })

export const EventFeedbackTypeSchema = t.Object(
  {
    FeedbackValue: t.Intersect([FeedbackValueTypeSchema, t.Unknown()]),
    Provider: t.Intersect([StringTypeSchema, t.Unknown()]),
    FeedbackDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Specifies the event feedback type.' },
)

export const AuthEventTypeSchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    EventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    EventResponse: t.Optional(t.Intersect([EventResponseTypeSchema, t.Unknown()])),
    EventRisk: t.Optional(t.Intersect([EventRiskTypeSchema, t.Unknown()])),
    ChallengeResponses: t.Optional(t.Intersect([ChallengeResponseListTypeSchema, t.Unknown()])),
    EventContextData: t.Optional(t.Intersect([EventContextDataTypeSchema, t.Unknown()])),
    EventFeedback: t.Optional(t.Intersect([EventFeedbackTypeSchema, t.Unknown()])),
  },
  { description: 'The authentication event type.' },
)

export const AuthEventsTypeSchema = t.Array(AuthEventTypeSchema)

export const AdminListUserAuthEventsResponseSchema = t.Object({
  AuthEvents: t.Optional(t.Intersect([AuthEventsTypeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
})

export const AdminListUserAuthEventsRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { title: 'AdminListUserAuthEventsRequest' },
)

export const UserPoolAddOnNotEnabledExceptionSchema = t.Unknown()

export const AdminRemoveUserFromGroupRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
  },
  { title: 'AdminRemoveUserFromGroupRequest' },
)

export const AdminResetUserPasswordResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server to reset a user password as an administrator.',
  },
)

export const AdminResetUserPasswordRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminResetUserPasswordRequest',
    description: "Represents the request to reset a user's password as an administrator.",
  },
)

export const InvalidEmailRoleAccessPolicyExceptionSchema = t.Unknown()

export const AdminRespondToAuthChallengeResponseSchema = t.Object(
  {
    ChallengeName: t.Optional(t.Intersect([ChallengeNameTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    ChallengeParameters: t.Optional(t.Intersect([ChallengeParametersTypeSchema, t.Unknown()])),
    AuthenticationResult: t.Optional(t.Intersect([AuthenticationResultTypeSchema, t.Unknown()])),
  },
  { description: 'Responds to the authentication challenge, as an administrator.' },
)

export const ChallengeResponsesTypeSchema = t.Record(t.String(), StringTypeSchema)

export const AdminRespondToAuthChallengeRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    ChallengeName: t.Intersect([ChallengeNameTypeSchema, t.Unknown()]),
    ChallengeResponses: t.Optional(t.Intersect([ChallengeResponsesTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    ContextData: t.Optional(t.Intersect([ContextDataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminRespondToAuthChallengeRequest',
    description: 'The request to respond to the authentication challenge, as an administrator.',
  },
)

export const CodeMismatchExceptionSchema = t.Unknown()

export const ExpiredCodeExceptionSchema = t.Unknown()

export const SoftwareTokenMFANotFoundExceptionSchema = t.Unknown()

export const AdminSetUserMFAPreferenceResponseSchema = t.Object({})

export const SMSMfaSettingsTypeSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    PreferredMfa: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    description:
      "The type used for enabling SMS multi-factor authentication (MFA) at the user level. Phone numbers don't need to be verified to be used for SMS MFA. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you would like MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
  },
)

export const SoftwareTokenMfaSettingsTypeSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    PreferredMfa: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The type used for enabling software token MFA at the user level. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.',
  },
)

export const AdminSetUserMFAPreferenceRequestSchema = t.Object(
  {
    SMSMfaSettings: t.Optional(t.Intersect([SMSMfaSettingsTypeSchema, t.Unknown()])),
    SoftwareTokenMfaSettings: t.Optional(
      t.Intersect([SoftwareTokenMfaSettingsTypeSchema, t.Unknown()]),
    ),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
  },
  { title: 'AdminSetUserMFAPreferenceRequest' },
)

export const AdminSetUserPasswordResponseSchema = t.Object({})

export const AdminSetUserPasswordRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    Password: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    Permanent: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'AdminSetUserPasswordRequest' },
)

export const AdminSetUserSettingsResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server to set user settings as an administrator.',
  },
)

export const AdminSetUserSettingsRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    MFAOptions: t.Intersect([MFAOptionListTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminSetUserSettingsRequest',
    description:
      'You can use this parameter to set an MFA configuration that uses the SMS delivery medium.',
  },
)

export const AdminUpdateAuthEventFeedbackResponseSchema = t.Object({})

export const EventIdTypeSchema = t.String({ pattern: '[\\w+-]+', minLength: 1, maxLength: 50 })

export const AdminUpdateAuthEventFeedbackRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    EventId: t.Intersect([EventIdTypeSchema, t.Unknown()]),
    FeedbackValue: t.Intersect([FeedbackValueTypeSchema, t.Unknown()]),
  },
  { title: 'AdminUpdateAuthEventFeedbackRequest' },
)

export const AdminUpdateDeviceStatusResponseSchema = t.Object(
  {},
  { description: 'The status response to the request to update the device, as an administrator.' },
)

export const DeviceRememberedStatusTypeSchema = t.UnionEnum(['remembered', 'not_remembered'], {
  default: undefined,
})

export const AdminUpdateDeviceStatusRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
    DeviceRememberedStatus: t.Optional(
      t.Intersect([DeviceRememberedStatusTypeSchema, t.Unknown()]),
    ),
  },
  {
    title: 'AdminUpdateDeviceStatusRequest',
    description: 'The request to update the device status, as an administrator.',
  },
)

export const AdminUpdateUserAttributesResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server for the request to update user attributes as an administrator.',
  },
)

export const AdminUpdateUserAttributesRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserAttributes: t.Intersect([AttributeListTypeSchema, t.Unknown()]),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'AdminUpdateUserAttributesRequest',
    description: "Represents the request to update the user's attributes as an administrator.",
  },
)

export const AdminUserGlobalSignOutResponseSchema = t.Object(
  {},
  { description: 'The global sign-out response, as an administrator.' },
)

export const AdminUserGlobalSignOutRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
  },
  {
    title: 'AdminUserGlobalSignOutRequest',
    description: 'The request to sign out of all devices, as an administrator.',
  },
)

export const SecretCodeTypeSchema = t.String({ pattern: '[A-Za-z0-9]+', minLength: 16 })

export const AssociateSoftwareTokenResponseSchema = t.Object({
  SecretCode: t.Optional(t.Intersect([SecretCodeTypeSchema, t.Unknown()])),
  Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
})

export const AssociateSoftwareTokenRequestSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
  },
  { title: 'AssociateSoftwareTokenRequest' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const ChangePasswordResponseSchema = t.Object(
  {},
  { description: 'The response from the server to the change password request.' },
)

export const ChangePasswordRequestSchema = t.Object(
  {
    PreviousPassword: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    ProposedPassword: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
  },
  {
    title: 'ChangePasswordRequest',
    description: 'Represents the request to change a user password.',
  },
)

export const ConfirmDeviceResponseSchema = t.Object(
  { UserConfirmationNecessary: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])) },
  { description: 'Confirms the device response.' },
)

export const DeviceSecretVerifierConfigTypeSchema = t.Object(
  {
    PasswordVerifier: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Salt: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { description: 'The device verifier against which it is authenticated.' },
)

export const DeviceNameTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConfirmDeviceRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
    DeviceSecretVerifierConfig: t.Optional(
      t.Intersect([DeviceSecretVerifierConfigTypeSchema, t.Unknown()]),
    ),
    DeviceName: t.Optional(t.Intersect([DeviceNameTypeSchema, t.Unknown()])),
  },
  { title: 'ConfirmDeviceRequest', description: 'Confirms the device request.' },
)

export const ConfirmForgotPasswordResponseSchema = t.Object(
  {},
  {
    description:
      "The response from the server that results from a user's request to retrieve a forgotten password.",
  },
)

export const SecretHashTypeSchema = t.String({ pattern: '[\\w+=/]+', minLength: 1, maxLength: 128 })

export const ConfirmationCodeTypeSchema = t.String({
  pattern: '[\\S]+',
  minLength: 1,
  maxLength: 2048,
})

export const UserContextDataTypeSchema = t.Object(
  {
    IpAddress: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    EncodedData: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      "Contextual data, such as the user's device fingerprint, IP address, or location, used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.",
  },
)

export const ConfirmForgotPasswordRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    SecretHash: t.Optional(t.Intersect([SecretHashTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    ConfirmationCode: t.Intersect([ConfirmationCodeTypeSchema, t.Unknown()]),
    Password: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'ConfirmForgotPasswordRequest',
    description: 'The request representing the confirmation for a password reset.',
  },
)

export const ConfirmSignUpResponseSchema = t.Object(
  {},
  { description: 'Represents the response from the server for the registration confirmation.' },
)

export const ConfirmSignUpRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    SecretHash: t.Optional(t.Intersect([SecretHashTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    ConfirmationCode: t.Intersect([ConfirmationCodeTypeSchema, t.Unknown()]),
    ForceAliasCreation: t.Optional(t.Intersect([ForceAliasCreationSchema, t.Unknown()])),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'ConfirmSignUpRequest',
    description: 'Represents the request to confirm registration of a user.',
  },
)

export const CreateGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupTypeSchema, t.Unknown()])),
})

export const CreateGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Precedence: t.Optional(t.Intersect([PrecedenceTypeSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest' },
)

export const GroupExistsExceptionSchema = t.Unknown()

export const IdentityProviderTypeTypeSchema = t.UnionEnum(
  ['SAML', 'Facebook', 'Google', 'LoginWithAmazon', 'SignInWithApple', 'OIDC'],
  { default: undefined },
)

export const ProviderDetailsTypeSchema = t.Record(t.String(), StringTypeSchema)

export const AttributeMappingTypeSchema = t.Record(t.String(), StringTypeSchema)

export const IdpIdentifierTypeSchema = t.String({
  pattern: '[\\w\\s+=.@-]+',
  minLength: 1,
  maxLength: 40,
})

export const IdpIdentifiersListTypeSchema = t.Array(IdpIdentifierTypeSchema, {
  minItems: 0,
  maxItems: 50,
})

export const IdentityProviderTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    ProviderName: t.Optional(t.Intersect([ProviderNameTypeSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([IdentityProviderTypeTypeSchema, t.Unknown()])),
    ProviderDetails: t.Optional(t.Intersect([ProviderDetailsTypeSchema, t.Unknown()])),
    AttributeMapping: t.Optional(t.Intersect([AttributeMappingTypeSchema, t.Unknown()])),
    IdpIdentifiers: t.Optional(t.Intersect([IdpIdentifiersListTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A container for information about an IdP.' },
)

export const CreateIdentityProviderResponseSchema = t.Object({
  IdentityProvider: t.Intersect([IdentityProviderTypeSchema, t.Unknown()]),
})

export const ProviderNameTypeV1Schema = t.String({
  pattern: '[^_][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_]+',
  minLength: 3,
  maxLength: 32,
})

export const CreateIdentityProviderRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ProviderName: t.Intersect([ProviderNameTypeV1Schema, t.Unknown()]),
    ProviderType: t.Intersect([IdentityProviderTypeTypeSchema, t.Unknown()]),
    ProviderDetails: t.Intersect([ProviderDetailsTypeSchema, t.Unknown()]),
    AttributeMapping: t.Optional(t.Intersect([AttributeMappingTypeSchema, t.Unknown()])),
    IdpIdentifiers: t.Optional(t.Intersect([IdpIdentifiersListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateIdentityProviderRequest' },
)

export const DuplicateProviderExceptionSchema = t.Unknown()

export const ResourceServerIdentifierTypeSchema = t.String({
  pattern: '[\\x21\\x23-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceServerNameTypeSchema = t.String({
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceServerScopeNameTypeSchema = t.String({
  pattern: '[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export const ResourceServerScopeDescriptionTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const ResourceServerScopeTypeSchema = t.Object(
  {
    ScopeName: t.Intersect([ResourceServerScopeNameTypeSchema, t.Unknown()]),
    ScopeDescription: t.Intersect([ResourceServerScopeDescriptionTypeSchema, t.Unknown()]),
  },
  { description: 'A resource server scope.' },
)

export const ResourceServerScopeListTypeSchema = t.Array(ResourceServerScopeTypeSchema, {
  maxItems: 100,
})

export const ResourceServerTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    Identifier: t.Optional(t.Intersect([ResourceServerIdentifierTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceServerNameTypeSchema, t.Unknown()])),
    Scopes: t.Optional(t.Intersect([ResourceServerScopeListTypeSchema, t.Unknown()])),
  },
  { description: 'A container for information about a resource server for a user pool.' },
)

export const CreateResourceServerResponseSchema = t.Object({
  ResourceServer: t.Intersect([ResourceServerTypeSchema, t.Unknown()]),
})

export const CreateResourceServerRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Identifier: t.Intersect([ResourceServerIdentifierTypeSchema, t.Unknown()]),
    Name: t.Intersect([ResourceServerNameTypeSchema, t.Unknown()]),
    Scopes: t.Optional(t.Intersect([ResourceServerScopeListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateResourceServerRequest' },
)

export const UserImportJobNameTypeSchema = t.String({
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const UserImportJobIdTypeSchema = t.String({
  pattern: 'import-[0-9a-zA-Z-]+',
  minLength: 1,
  maxLength: 55,
})

export const PreSignedUrlTypeSchema = t.String({ minLength: 0, maxLength: 2048 })

export const UserImportJobStatusTypeSchema = t.UnionEnum(
  ['Created', 'Pending', 'InProgress', 'Stopping', 'Expired', 'Stopped', 'Failed', 'Succeeded'],
  { default: undefined },
)

export const LongTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const CompletionMessageTypeSchema = t.String({
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export const UserImportJobTypeSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([UserImportJobNameTypeSchema, t.Unknown()])),
    JobId: t.Optional(t.Intersect([UserImportJobIdTypeSchema, t.Unknown()])),
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    PreSignedUrl: t.Optional(t.Intersect([PreSignedUrlTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UserImportJobStatusTypeSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    ImportedUsers: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    SkippedUsers: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    FailedUsers: t.Optional(t.Intersect([LongTypeSchema, t.Unknown()])),
    CompletionMessage: t.Optional(t.Intersect([CompletionMessageTypeSchema, t.Unknown()])),
  },
  { description: 'The user import job type.' },
)

export const CreateUserImportJobResponseSchema = t.Object(
  { UserImportJob: t.Optional(t.Intersect([UserImportJobTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server to the request to create the user import job.',
  },
)

export const CreateUserImportJobRequestSchema = t.Object(
  {
    JobName: t.Intersect([UserImportJobNameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    CloudWatchLogsRoleArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  {
    title: 'CreateUserImportJobRequest',
    description: 'Represents the request to create the user import job.',
  },
)

export const UserPoolNameTypeSchema = t.String({
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const PasswordPolicyMinLengthTypeSchema = t.Integer({ minimum: 6, maximum: 99 })

export const TemporaryPasswordValidityDaysTypeSchema = t.Integer({ minimum: 0, maximum: 365 })

export const PasswordPolicyTypeSchema = t.Object(
  {
    MinimumLength: t.Optional(t.Intersect([PasswordPolicyMinLengthTypeSchema, t.Unknown()])),
    RequireUppercase: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireLowercase: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireNumbers: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireSymbols: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    TemporaryPasswordValidityDays: t.Optional(
      t.Intersect([TemporaryPasswordValidityDaysTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'The password policy type.' },
)

export const UserPoolPolicyTypeSchema = t.Object(
  { PasswordPolicy: t.Optional(t.Intersect([PasswordPolicyTypeSchema, t.Unknown()])) },
  { description: 'The policy associated with a user pool.' },
)

export const DeletionProtectionTypeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const CustomSMSSenderLambdaVersionTypeSchema = t.Literal('V1_0')

export const CustomSMSLambdaVersionConfigTypeSchema = t.Object(
  {
    LambdaVersion: t.Intersect([CustomSMSSenderLambdaVersionTypeSchema, t.Unknown()]),
    LambdaArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { description: 'A custom SMS sender Lambda configuration type.' },
)

export const CustomEmailSenderLambdaVersionTypeSchema = t.Literal('V1_0')

export const CustomEmailLambdaVersionConfigTypeSchema = t.Object(
  {
    LambdaVersion: t.Intersect([CustomEmailSenderLambdaVersionTypeSchema, t.Unknown()]),
    LambdaArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { description: 'A custom email sender Lambda configuration type.' },
)

export const LambdaConfigTypeSchema = t.Object(
  {
    PreSignUp: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    CustomMessage: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    PostConfirmation: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    PreAuthentication: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    PostAuthentication: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    DefineAuthChallenge: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    CreateAuthChallenge: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    VerifyAuthChallengeResponse: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    PreTokenGeneration: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    UserMigration: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    CustomSMSSender: t.Optional(t.Intersect([CustomSMSLambdaVersionConfigTypeSchema, t.Unknown()])),
    CustomEmailSender: t.Optional(
      t.Intersect([CustomEmailLambdaVersionConfigTypeSchema, t.Unknown()]),
    ),
    KMSKeyID: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration for Lambda triggers.' },
)

export const StatusTypeSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const SchemaAttributesListTypeSchema = t.Array(SchemaAttributeTypeSchema, {
  minItems: 1,
  maxItems: 50,
})

export const VerifiedAttributeTypeSchema = t.UnionEnum(['phone_number', 'email'], {
  default: undefined,
})

export const VerifiedAttributesListTypeSchema = t.Array(VerifiedAttributeTypeSchema)

export const AliasAttributeTypeSchema = t.UnionEnum(
  ['phone_number', 'email', 'preferred_username'],
  { default: undefined },
)

export const AliasAttributesListTypeSchema = t.Array(AliasAttributeTypeSchema)

export const UsernameAttributeTypeSchema = t.UnionEnum(['phone_number', 'email'], {
  default: undefined,
})

export const UsernameAttributesListTypeSchema = t.Array(UsernameAttributeTypeSchema)

export const SmsVerificationMessageTypeSchema = t.String({
  pattern: '.*\\{####\\}.*',
  minLength: 6,
  maxLength: 140,
})

export const EmailVerificationMessageTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*',
  minLength: 6,
  maxLength: 20000,
})

export const EmailVerificationSubjectTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export const EmailVerificationMessageByLinkTypeSchema = t.String({
  pattern:
    '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*',
  minLength: 6,
  maxLength: 20000,
})

export const EmailVerificationSubjectByLinkTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export const DefaultEmailOptionTypeSchema = t.UnionEnum(
  ['CONFIRM_WITH_LINK', 'CONFIRM_WITH_CODE'],
  { default: undefined },
)

export const VerificationMessageTemplateTypeSchema = t.Object(
  {
    SmsMessage: t.Optional(t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()])),
    EmailMessage: t.Optional(t.Intersect([EmailVerificationMessageTypeSchema, t.Unknown()])),
    EmailSubject: t.Optional(t.Intersect([EmailVerificationSubjectTypeSchema, t.Unknown()])),
    EmailMessageByLink: t.Optional(
      t.Intersect([EmailVerificationMessageByLinkTypeSchema, t.Unknown()]),
    ),
    EmailSubjectByLink: t.Optional(
      t.Intersect([EmailVerificationSubjectByLinkTypeSchema, t.Unknown()]),
    ),
    DefaultEmailOption: t.Optional(t.Intersect([DefaultEmailOptionTypeSchema, t.Unknown()])),
  },
  { description: 'The template for verification messages.' },
)

export const AttributesRequireVerificationBeforeUpdateTypeSchema = t.Array(
  VerifiedAttributeTypeSchema,
)

export const UserAttributeUpdateSettingsTypeSchema = t.Object(
  {
    AttributesRequireVerificationBeforeUpdate: t.Optional(
      t.Intersect([AttributesRequireVerificationBeforeUpdateTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
  },
)

export const UserPoolMfaTypeSchema = t.UnionEnum(['OFF', 'ON', 'OPTIONAL'], { default: undefined })

export const DeviceConfigurationTypeSchema = t.Object(
  {
    ChallengeRequiredOnNewDevice: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    DeviceOnlyRememberedOnUserPrompt: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The device-remembering configuration for a user pool. A <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html"> DescribeUserPool</a> request returns a null value for this object when the user pool isn\'t configured to remember devices. When device remembering is active, you can remember a user\'s device with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html">ConfirmDevice</a> API request. Additionally. when the property <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>true</code>, you must follow <code>ConfirmDevice</code> with an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html">UpdateDeviceStatus</a> API request that sets the user\'s device to <code>remembered</code> or <code>not_remembered</code>.</p> <p>To sign in with a remembered device, include <code>DEVICE_KEY</code> in the authentication parameters in your user\'s <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html"> InitiateAuth</a> request. If your app doesn\'t include a <code>DEVICE_KEY</code> parameter, the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html#API_InitiateAuth_ResponseSyntax">response</a> from Amazon Cognito includes newly-generated <code>DEVICE_KEY</code> and <code>DEVICE_GROUP_KEY</code> values under <code>NewDeviceMetadata</code>. Store these values to use in future device-authentication requests.</p> <note> <p>When you provide a value for any property of <code>DeviceConfiguration</code>, you activate the device remembering for the user pool.</p> </note>',
  },
)

export const EmailAddressTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
})

export const EmailSendingAccountTypeSchema = t.UnionEnum(['COGNITO_DEFAULT', 'DEVELOPER'], {
  default: undefined,
})

export const SESConfigurationSetSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export const EmailConfigurationTypeSchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    ReplyToEmailAddress: t.Optional(t.Intersect([EmailAddressTypeSchema, t.Unknown()])),
    EmailSendingAccount: t.Optional(t.Intersect([EmailSendingAccountTypeSchema, t.Unknown()])),
    From: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    ConfigurationSet: t.Optional(t.Intersect([SESConfigurationSetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.</p> <note> <p>Amazon Cognito can send email messages with Amazon Simple Email Service resources in the Amazon Web Services Region where you created your user pool, and in alternate Regions in some cases. For more information on the supported Regions, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html">Email settings for Amazon Cognito user pools</a>.</p> </note>',
  },
)

export const RegionCodeTypeSchema = t.String({ minLength: 5, maxLength: 32 })

export const SmsConfigurationTypeSchema = t.Object(
  {
    SnsCallerArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    ExternalId: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    SnsRegion: t.Optional(t.Intersect([RegionCodeTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The SMS configuration type is the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
  },
)

export const TagValueTypeSchema = t.String({ minLength: 0, maxLength: 256 })

export const UserPoolTagsTypeSchema = t.Record(t.String(), TagValueTypeSchema)

export const DomainTypeSchema = t.String({
  pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$',
  minLength: 1,
  maxLength: 63,
})

export const AdminCreateUserUnusedAccountValidityDaysTypeSchema = t.Integer({
  minimum: 0,
  maximum: 365,
})

export const MessageTemplateTypeSchema = t.Object(
  {
    SMSMessage: t.Optional(t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()])),
    EmailMessage: t.Optional(t.Intersect([EmailVerificationMessageTypeSchema, t.Unknown()])),
    EmailSubject: t.Optional(t.Intersect([EmailVerificationSubjectTypeSchema, t.Unknown()])),
  },
  { description: 'The message template structure.' },
)

export const AdminCreateUserConfigTypeSchema = t.Object(
  {
    AllowAdminCreateUserOnly: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    UnusedAccountValidityDays: t.Optional(
      t.Intersect([AdminCreateUserUnusedAccountValidityDaysTypeSchema, t.Unknown()]),
    ),
    InviteMessageTemplate: t.Optional(t.Intersect([MessageTemplateTypeSchema, t.Unknown()])),
  },
  { description: 'The configuration for creating a new user profile.' },
)

export const AdvancedSecurityModeTypeSchema = t.UnionEnum(['OFF', 'AUDIT', 'ENFORCED'], {
  default: undefined,
})

export const UserPoolAddOnsTypeSchema = t.Object(
  { AdvancedSecurityMode: t.Intersect([AdvancedSecurityModeTypeSchema, t.Unknown()]) },
  {
    description:
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
  },
)

export const UsernameConfigurationTypeSchema = t.Object(
  { CaseSensitive: t.Intersect([WrappedBooleanTypeSchema, t.Unknown()]) },
  { description: 'The username configuration type. ' },
)

export const PriorityTypeSchema = t.Integer({ minimum: 1, maximum: 2 })

export const RecoveryOptionNameTypeSchema = t.UnionEnum(
  ['verified_email', 'verified_phone_number', 'admin_only'],
  { default: undefined },
)

export const RecoveryOptionTypeSchema = t.Object(
  {
    Priority: t.Intersect([PriorityTypeSchema, t.Unknown()]),
    Name: t.Intersect([RecoveryOptionNameTypeSchema, t.Unknown()]),
  },
  { description: 'A map containing a priority as a key, and recovery method name as a value.' },
)

export const RecoveryMechanismsTypeSchema = t.Array(RecoveryOptionTypeSchema, {
  minItems: 1,
  maxItems: 2,
})

export const AccountRecoverySettingTypeSchema = t.Object(
  { RecoveryMechanisms: t.Optional(t.Intersect([RecoveryMechanismsTypeSchema, t.Unknown()])) },
  { description: 'The data type for <code>AccountRecoverySetting</code>.' },
)

export const UserPoolTypeSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([UserPoolNameTypeSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([UserPoolPolicyTypeSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([DeletionProtectionTypeSchema, t.Unknown()])),
    LambdaConfig: t.Optional(t.Intersect([LambdaConfigTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    SchemaAttributes: t.Optional(t.Intersect([SchemaAttributesListTypeSchema, t.Unknown()])),
    AutoVerifiedAttributes: t.Optional(
      t.Intersect([VerifiedAttributesListTypeSchema, t.Unknown()]),
    ),
    AliasAttributes: t.Optional(t.Intersect([AliasAttributesListTypeSchema, t.Unknown()])),
    UsernameAttributes: t.Optional(t.Intersect([UsernameAttributesListTypeSchema, t.Unknown()])),
    SmsVerificationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationMessage: t.Optional(
      t.Intersect([EmailVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationSubject: t.Optional(
      t.Intersect([EmailVerificationSubjectTypeSchema, t.Unknown()]),
    ),
    VerificationMessageTemplate: t.Optional(
      t.Intersect([VerificationMessageTemplateTypeSchema, t.Unknown()]),
    ),
    SmsAuthenticationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    UserAttributeUpdateSettings: t.Optional(
      t.Intersect([UserAttributeUpdateSettingsTypeSchema, t.Unknown()]),
    ),
    MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
    DeviceConfiguration: t.Optional(t.Intersect([DeviceConfigurationTypeSchema, t.Unknown()])),
    EstimatedNumberOfUsers: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    EmailConfiguration: t.Optional(t.Intersect([EmailConfigurationTypeSchema, t.Unknown()])),
    SmsConfiguration: t.Optional(t.Intersect([SmsConfigurationTypeSchema, t.Unknown()])),
    UserPoolTags: t.Optional(t.Intersect([UserPoolTagsTypeSchema, t.Unknown()])),
    SmsConfigurationFailure: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    EmailConfigurationFailure: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    CustomDomain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    AdminCreateUserConfig: t.Optional(t.Intersect([AdminCreateUserConfigTypeSchema, t.Unknown()])),
    UserPoolAddOns: t.Optional(t.Intersect([UserPoolAddOnsTypeSchema, t.Unknown()])),
    UsernameConfiguration: t.Optional(t.Intersect([UsernameConfigurationTypeSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    AccountRecoverySetting: t.Optional(
      t.Intersect([AccountRecoverySettingTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'A container for information about the user pool.' },
)

export const CreateUserPoolResponseSchema = t.Object(
  { UserPool: t.Optional(t.Intersect([UserPoolTypeSchema, t.Unknown()])) },
  { description: 'Represents the response from the server for the request to create a user pool.' },
)

export const CreateUserPoolRequestSchema = t.Object(
  {
    PoolName: t.Intersect([UserPoolNameTypeSchema, t.Unknown()]),
    Policies: t.Optional(t.Intersect([UserPoolPolicyTypeSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([DeletionProtectionTypeSchema, t.Unknown()])),
    LambdaConfig: t.Optional(t.Intersect([LambdaConfigTypeSchema, t.Unknown()])),
    AutoVerifiedAttributes: t.Optional(
      t.Intersect([VerifiedAttributesListTypeSchema, t.Unknown()]),
    ),
    AliasAttributes: t.Optional(t.Intersect([AliasAttributesListTypeSchema, t.Unknown()])),
    UsernameAttributes: t.Optional(t.Intersect([UsernameAttributesListTypeSchema, t.Unknown()])),
    SmsVerificationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationMessage: t.Optional(
      t.Intersect([EmailVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationSubject: t.Optional(
      t.Intersect([EmailVerificationSubjectTypeSchema, t.Unknown()]),
    ),
    VerificationMessageTemplate: t.Optional(
      t.Intersect([VerificationMessageTemplateTypeSchema, t.Unknown()]),
    ),
    SmsAuthenticationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
    UserAttributeUpdateSettings: t.Optional(
      t.Intersect([UserAttributeUpdateSettingsTypeSchema, t.Unknown()]),
    ),
    DeviceConfiguration: t.Optional(t.Intersect([DeviceConfigurationTypeSchema, t.Unknown()])),
    EmailConfiguration: t.Optional(t.Intersect([EmailConfigurationTypeSchema, t.Unknown()])),
    SmsConfiguration: t.Optional(t.Intersect([SmsConfigurationTypeSchema, t.Unknown()])),
    UserPoolTags: t.Optional(t.Intersect([UserPoolTagsTypeSchema, t.Unknown()])),
    AdminCreateUserConfig: t.Optional(t.Intersect([AdminCreateUserConfigTypeSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([SchemaAttributesListTypeSchema, t.Unknown()])),
    UserPoolAddOns: t.Optional(t.Intersect([UserPoolAddOnsTypeSchema, t.Unknown()])),
    UsernameConfiguration: t.Optional(t.Intersect([UsernameConfigurationTypeSchema, t.Unknown()])),
    AccountRecoverySetting: t.Optional(
      t.Intersect([AccountRecoverySettingTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateUserPoolRequest', description: 'Represents the request to create a user pool.' },
)

export const UserPoolTaggingExceptionSchema = t.Unknown()

export const ClientNameTypeSchema = t.String({
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const ClientSecretTypeSchema = t.String({ pattern: '[\\w+]+', minLength: 1, maxLength: 64 })

export const RefreshTokenValidityTypeSchema = t.Integer({ minimum: 0, maximum: 315360000 })

export const AccessTokenValidityTypeSchema = t.Integer({ minimum: 1, maximum: 86400 })

export const IdTokenValidityTypeSchema = t.Integer({ minimum: 1, maximum: 86400 })

export const TimeUnitsTypeSchema = t.UnionEnum(['seconds', 'minutes', 'hours', 'days'], {
  default: undefined,
})

export const TokenValidityUnitsTypeSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([TimeUnitsTypeSchema, t.Unknown()])),
    IdToken: t.Optional(t.Intersect([TimeUnitsTypeSchema, t.Unknown()])),
    RefreshToken: t.Optional(t.Intersect([TimeUnitsTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The data type TokenValidityUnits specifies the time units you use when you set the duration of ID, access, and refresh tokens.',
  },
)

export const ClientPermissionTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ClientPermissionListTypeSchema = t.Array(ClientPermissionTypeSchema)

export const ExplicitAuthFlowsTypeSchema = t.UnionEnum(
  [
    'ADMIN_NO_SRP_AUTH',
    'CUSTOM_AUTH_FLOW_ONLY',
    'USER_PASSWORD_AUTH',
    'ALLOW_ADMIN_USER_PASSWORD_AUTH',
    'ALLOW_CUSTOM_AUTH',
    'ALLOW_USER_PASSWORD_AUTH',
    'ALLOW_USER_SRP_AUTH',
    'ALLOW_REFRESH_TOKEN_AUTH',
  ],
  { default: undefined },
)

export const ExplicitAuthFlowsListTypeSchema = t.Array(ExplicitAuthFlowsTypeSchema)

export const SupportedIdentityProvidersListTypeSchema = t.Array(ProviderNameTypeSchema)

export const RedirectUrlTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 1024,
})

export const CallbackURLsListTypeSchema = t.Array(RedirectUrlTypeSchema, {
  minItems: 0,
  maxItems: 100,
})

export const LogoutURLsListTypeSchema = t.Array(RedirectUrlTypeSchema, {
  minItems: 0,
  maxItems: 100,
})

export const OAuthFlowTypeSchema = t.UnionEnum(['code', 'implicit', 'client_credentials'], {
  default: undefined,
})

export const OAuthFlowsTypeSchema = t.Array(OAuthFlowTypeSchema, { minItems: 0, maxItems: 3 })

export const ScopeTypeSchema = t.String({
  pattern: '[\\x21\\x23-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export const ScopeListTypeSchema = t.Array(ScopeTypeSchema, { maxItems: 50 })

export const HexStringTypeSchema = t.String({ pattern: '^[0-9a-fA-F]+$' })

export const AnalyticsConfigurationTypeSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([HexStringTypeSchema, t.Unknown()])),
    ApplicationArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    UserDataShared: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for a user pool.</p> <note> <p>In Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
  },
)

export const PreventUserExistenceErrorTypesSchema = t.UnionEnum(['LEGACY', 'ENABLED'], {
  default: undefined,
})

export const AuthSessionValidityTypeSchema = t.Integer({ minimum: 3, maximum: 15 })

export const UserPoolClientTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    ClientName: t.Optional(t.Intersect([ClientNameTypeSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    ClientSecret: t.Optional(t.Intersect([ClientSecretTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    RefreshTokenValidity: t.Optional(t.Intersect([RefreshTokenValidityTypeSchema, t.Unknown()])),
    AccessTokenValidity: t.Optional(t.Intersect([AccessTokenValidityTypeSchema, t.Unknown()])),
    IdTokenValidity: t.Optional(t.Intersect([IdTokenValidityTypeSchema, t.Unknown()])),
    TokenValidityUnits: t.Optional(t.Intersect([TokenValidityUnitsTypeSchema, t.Unknown()])),
    ReadAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    WriteAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    ExplicitAuthFlows: t.Optional(t.Intersect([ExplicitAuthFlowsListTypeSchema, t.Unknown()])),
    SupportedIdentityProviders: t.Optional(
      t.Intersect([SupportedIdentityProvidersListTypeSchema, t.Unknown()]),
    ),
    CallbackURLs: t.Optional(t.Intersect([CallbackURLsListTypeSchema, t.Unknown()])),
    LogoutURLs: t.Optional(t.Intersect([LogoutURLsListTypeSchema, t.Unknown()])),
    DefaultRedirectURI: t.Optional(t.Intersect([RedirectUrlTypeSchema, t.Unknown()])),
    AllowedOAuthFlows: t.Optional(t.Intersect([OAuthFlowsTypeSchema, t.Unknown()])),
    AllowedOAuthScopes: t.Optional(t.Intersect([ScopeListTypeSchema, t.Unknown()])),
    AllowedOAuthFlowsUserPoolClient: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    AnalyticsConfiguration: t.Optional(
      t.Intersect([AnalyticsConfigurationTypeSchema, t.Unknown()]),
    ),
    PreventUserExistenceErrors: t.Optional(
      t.Intersect([PreventUserExistenceErrorTypesSchema, t.Unknown()]),
    ),
    EnableTokenRevocation: t.Optional(t.Intersect([WrappedBooleanTypeSchema, t.Unknown()])),
    EnablePropagateAdditionalUserContextData: t.Optional(
      t.Intersect([WrappedBooleanTypeSchema, t.Unknown()]),
    ),
    AuthSessionValidity: t.Optional(t.Intersect([AuthSessionValidityTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about a user pool client.' },
)

export const CreateUserPoolClientResponseSchema = t.Object(
  { UserPoolClient: t.Optional(t.Intersect([UserPoolClientTypeSchema, t.Unknown()])) },
  { description: 'Represents the response from the server to create a user pool client.' },
)

export const GenerateSecretSchema = t.Boolean()

export const CreateUserPoolClientRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientName: t.Intersect([ClientNameTypeSchema, t.Unknown()]),
    GenerateSecret: t.Optional(t.Intersect([GenerateSecretSchema, t.Unknown()])),
    RefreshTokenValidity: t.Optional(t.Intersect([RefreshTokenValidityTypeSchema, t.Unknown()])),
    AccessTokenValidity: t.Optional(t.Intersect([AccessTokenValidityTypeSchema, t.Unknown()])),
    IdTokenValidity: t.Optional(t.Intersect([IdTokenValidityTypeSchema, t.Unknown()])),
    TokenValidityUnits: t.Optional(t.Intersect([TokenValidityUnitsTypeSchema, t.Unknown()])),
    ReadAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    WriteAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    ExplicitAuthFlows: t.Optional(t.Intersect([ExplicitAuthFlowsListTypeSchema, t.Unknown()])),
    SupportedIdentityProviders: t.Optional(
      t.Intersect([SupportedIdentityProvidersListTypeSchema, t.Unknown()]),
    ),
    CallbackURLs: t.Optional(t.Intersect([CallbackURLsListTypeSchema, t.Unknown()])),
    LogoutURLs: t.Optional(t.Intersect([LogoutURLsListTypeSchema, t.Unknown()])),
    DefaultRedirectURI: t.Optional(t.Intersect([RedirectUrlTypeSchema, t.Unknown()])),
    AllowedOAuthFlows: t.Optional(t.Intersect([OAuthFlowsTypeSchema, t.Unknown()])),
    AllowedOAuthScopes: t.Optional(t.Intersect([ScopeListTypeSchema, t.Unknown()])),
    AllowedOAuthFlowsUserPoolClient: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    AnalyticsConfiguration: t.Optional(
      t.Intersect([AnalyticsConfigurationTypeSchema, t.Unknown()]),
    ),
    PreventUserExistenceErrors: t.Optional(
      t.Intersect([PreventUserExistenceErrorTypesSchema, t.Unknown()]),
    ),
    EnableTokenRevocation: t.Optional(t.Intersect([WrappedBooleanTypeSchema, t.Unknown()])),
    EnablePropagateAdditionalUserContextData: t.Optional(
      t.Intersect([WrappedBooleanTypeSchema, t.Unknown()]),
    ),
    AuthSessionValidity: t.Optional(t.Intersect([AuthSessionValidityTypeSchema, t.Unknown()])),
  },
  {
    title: 'CreateUserPoolClientRequest',
    description: 'Represents the request to create a user pool client.',
  },
)

export const ScopeDoesNotExistExceptionSchema = t.Unknown()

export const InvalidOAuthFlowExceptionSchema = t.Unknown()

export const CreateUserPoolDomainResponseSchema = t.Object({
  CloudFrontDomain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
})

export const CustomDomainConfigTypeSchema = t.Object(
  { CertificateArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  {
    description:
      'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
  },
)

export const CreateUserPoolDomainRequestSchema = t.Object(
  {
    Domain: t.Intersect([DomainTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    CustomDomainConfig: t.Optional(t.Intersect([CustomDomainConfigTypeSchema, t.Unknown()])),
  },
  { title: 'CreateUserPoolDomainRequest' },
)

export const DeleteGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteGroupRequest' },
)

export const DeleteIdentityProviderRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ProviderName: t.Intersect([ProviderNameTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteIdentityProviderRequest' },
)

export const UnsupportedIdentityProviderExceptionSchema = t.Unknown()

export const DeleteResourceServerRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Identifier: t.Intersect([ResourceServerIdentifierTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteResourceServerRequest' },
)

export const DeleteUserRequestSchema = t.Object(
  { AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]) },
  { title: 'DeleteUserRequest', description: 'Represents the request to delete a user.' },
)

export const DeleteUserAttributesResponseSchema = t.Object(
  {},
  { description: 'Represents the response from the server to delete user attributes.' },
)

export const DeleteUserAttributesRequestSchema = t.Object(
  {
    UserAttributeNames: t.Intersect([AttributeNameListTypeSchema, t.Unknown()]),
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
  },
  {
    title: 'DeleteUserAttributesRequest',
    description: 'Represents the request to delete user attributes.',
  },
)

export const DeleteUserPoolRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  { title: 'DeleteUserPoolRequest', description: 'Represents the request to delete a user pool.' },
)

export const DeleteUserPoolClientRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
  },
  {
    title: 'DeleteUserPoolClientRequest',
    description: 'Represents the request to delete a user pool client.',
  },
)

export const DeleteUserPoolDomainResponseSchema = t.Object({})

export const DeleteUserPoolDomainRequestSchema = t.Object(
  {
    Domain: t.Intersect([DomainTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteUserPoolDomainRequest' },
)

export const DescribeIdentityProviderResponseSchema = t.Object({
  IdentityProvider: t.Intersect([IdentityProviderTypeSchema, t.Unknown()]),
})

export const DescribeIdentityProviderRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ProviderName: t.Intersect([ProviderNameTypeSchema, t.Unknown()]),
  },
  { title: 'DescribeIdentityProviderRequest' },
)

export const DescribeResourceServerResponseSchema = t.Object({
  ResourceServer: t.Intersect([ResourceServerTypeSchema, t.Unknown()]),
})

export const DescribeResourceServerRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Identifier: t.Intersect([ResourceServerIdentifierTypeSchema, t.Unknown()]),
  },
  { title: 'DescribeResourceServerRequest' },
)

export const EventFilterTypeSchema = t.UnionEnum(['SIGN_IN', 'PASSWORD_CHANGE', 'SIGN_UP'], {
  default: undefined,
})

export const EventFiltersTypeSchema = t.Array(EventFilterTypeSchema)

export const CompromisedCredentialsEventActionTypeSchema = t.UnionEnum(['BLOCK', 'NO_ACTION'], {
  default: undefined,
})

export const CompromisedCredentialsActionsTypeSchema = t.Object(
  { EventAction: t.Intersect([CompromisedCredentialsEventActionTypeSchema, t.Unknown()]) },
  { description: 'The compromised credentials actions type.' },
)

export const CompromisedCredentialsRiskConfigurationTypeSchema = t.Object(
  {
    EventFilter: t.Optional(t.Intersect([EventFiltersTypeSchema, t.Unknown()])),
    Actions: t.Intersect([CompromisedCredentialsActionsTypeSchema, t.Unknown()]),
  },
  { description: 'The compromised credentials risk configuration type.' },
)

export const EmailNotificationSubjectTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export const EmailNotificationBodyTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+',
  minLength: 6,
  maxLength: 20000,
})

export const NotifyEmailTypeSchema = t.Object(
  {
    Subject: t.Intersect([EmailNotificationSubjectTypeSchema, t.Unknown()]),
    HtmlBody: t.Optional(t.Intersect([EmailNotificationBodyTypeSchema, t.Unknown()])),
    TextBody: t.Optional(t.Intersect([EmailNotificationBodyTypeSchema, t.Unknown()])),
  },
  { description: 'The notify email type.' },
)

export const NotifyConfigurationTypeSchema = t.Object(
  {
    From: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    ReplyTo: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    SourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    BlockEmail: t.Optional(t.Intersect([NotifyEmailTypeSchema, t.Unknown()])),
    NoActionEmail: t.Optional(t.Intersect([NotifyEmailTypeSchema, t.Unknown()])),
    MfaEmail: t.Optional(t.Intersect([NotifyEmailTypeSchema, t.Unknown()])),
  },
  { description: 'The notify configuration type.' },
)

export const AccountTakeoverActionNotifyTypeSchema = t.Boolean()

export const AccountTakeoverEventActionTypeSchema = t.UnionEnum(
  ['BLOCK', 'MFA_IF_CONFIGURED', 'MFA_REQUIRED', 'NO_ACTION'],
  { default: undefined },
)

export const AccountTakeoverActionTypeSchema = t.Object(
  {
    Notify: t.Intersect([AccountTakeoverActionNotifyTypeSchema, t.Unknown()]),
    EventAction: t.Intersect([AccountTakeoverEventActionTypeSchema, t.Unknown()]),
  },
  { description: 'Account takeover action type.' },
)

export const AccountTakeoverActionsTypeSchema = t.Object(
  {
    LowAction: t.Optional(t.Intersect([AccountTakeoverActionTypeSchema, t.Unknown()])),
    MediumAction: t.Optional(t.Intersect([AccountTakeoverActionTypeSchema, t.Unknown()])),
    HighAction: t.Optional(t.Intersect([AccountTakeoverActionTypeSchema, t.Unknown()])),
  },
  { description: 'Account takeover actions type.' },
)

export const AccountTakeoverRiskConfigurationTypeSchema = t.Object(
  {
    NotifyConfiguration: t.Optional(t.Intersect([NotifyConfigurationTypeSchema, t.Unknown()])),
    Actions: t.Intersect([AccountTakeoverActionsTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration for mitigation actions and notification for different levels of risk detected for a potential account takeover.',
  },
)

export const BlockedIPRangeListTypeSchema = t.Array(StringTypeSchema, { maxItems: 200 })

export const SkippedIPRangeListTypeSchema = t.Array(StringTypeSchema, { maxItems: 200 })

export const RiskExceptionConfigurationTypeSchema = t.Object(
  {
    BlockedIPRangeList: t.Optional(t.Intersect([BlockedIPRangeListTypeSchema, t.Unknown()])),
    SkippedIPRangeList: t.Optional(t.Intersect([SkippedIPRangeListTypeSchema, t.Unknown()])),
  },
  { description: 'The type of the configuration to override the risk decision.' },
)

export const RiskConfigurationTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    CompromisedCredentialsRiskConfiguration: t.Optional(
      t.Intersect([CompromisedCredentialsRiskConfigurationTypeSchema, t.Unknown()]),
    ),
    AccountTakeoverRiskConfiguration: t.Optional(
      t.Intersect([AccountTakeoverRiskConfigurationTypeSchema, t.Unknown()]),
    ),
    RiskExceptionConfiguration: t.Optional(
      t.Intersect([RiskExceptionConfigurationTypeSchema, t.Unknown()]),
    ),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'The risk configuration type.' },
)

export const DescribeRiskConfigurationResponseSchema = t.Object({
  RiskConfiguration: t.Intersect([RiskConfigurationTypeSchema, t.Unknown()]),
})

export const DescribeRiskConfigurationRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeRiskConfigurationRequest' },
)

export const DescribeUserImportJobResponseSchema = t.Object(
  { UserImportJob: t.Optional(t.Intersect([UserImportJobTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server to the request to describe the user import job.',
  },
)

export const DescribeUserImportJobRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    JobId: t.Intersect([UserImportJobIdTypeSchema, t.Unknown()]),
  },
  {
    title: 'DescribeUserImportJobRequest',
    description: 'Represents the request to describe the user import job.',
  },
)

export const DescribeUserPoolResponseSchema = t.Object(
  { UserPool: t.Optional(t.Intersect([UserPoolTypeSchema, t.Unknown()])) },
  { description: 'Represents the response to describe the user pool.' },
)

export const DescribeUserPoolRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  {
    title: 'DescribeUserPoolRequest',
    description: 'Represents the request to describe the user pool.',
  },
)

export const DescribeUserPoolClientResponseSchema = t.Object(
  { UserPoolClient: t.Optional(t.Intersect([UserPoolClientTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server from a request to describe the user pool client.',
  },
)

export const DescribeUserPoolClientRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
  },
  {
    title: 'DescribeUserPoolClientRequest',
    description: 'Represents the request to describe a user pool client.',
  },
)

export const AWSAccountIdTypeSchema = t.String({ pattern: '[0-9]+', maxLength: 12 })

export const S3BucketTypeSchema = t.String({
  pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
  minLength: 3,
  maxLength: 1024,
})

export const DomainVersionTypeSchema = t.String({ minLength: 1, maxLength: 20 })

export const DomainStatusTypeSchema = t.UnionEnum(
  ['CREATING', 'DELETING', 'UPDATING', 'ACTIVE', 'FAILED'],
  { default: undefined },
)

export const DomainDescriptionTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    AWSAccountId: t.Optional(t.Intersect([AWSAccountIdTypeSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([S3BucketTypeSchema, t.Unknown()])),
    CloudFrontDistribution: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([DomainVersionTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DomainStatusTypeSchema, t.Unknown()])),
    CustomDomainConfig: t.Optional(t.Intersect([CustomDomainConfigTypeSchema, t.Unknown()])),
  },
  { description: 'A container for information about a domain.' },
)

export const DescribeUserPoolDomainResponseSchema = t.Object({
  DomainDescription: t.Optional(t.Intersect([DomainDescriptionTypeSchema, t.Unknown()])),
})

export const DescribeUserPoolDomainRequestSchema = t.Object(
  { Domain: t.Intersect([DomainTypeSchema, t.Unknown()]) },
  { title: 'DescribeUserPoolDomainRequest' },
)

export const ForgetDeviceRequestSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
  },
  { title: 'ForgetDeviceRequest', description: 'Represents the request to forget the device.' },
)

export const CodeDeliveryDetailsTypeSchema = t.Object(
  {
    Destination: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    DeliveryMedium: t.Optional(t.Intersect([DeliveryMediumTypeSchema, t.Unknown()])),
    AttributeName: t.Optional(t.Intersect([AttributeNameTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The delivery details for an email or SMS message that Amazon Cognito sent for authentication or verification.',
  },
)

export const ForgotPasswordResponseSchema = t.Object(
  { CodeDeliveryDetails: t.Optional(t.Intersect([CodeDeliveryDetailsTypeSchema, t.Unknown()])) },
  { description: 'The response from Amazon Cognito to a request to reset a password.' },
)

export const ForgotPasswordRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    SecretHash: t.Optional(t.Intersect([SecretHashTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'ForgotPasswordRequest',
    description: "Represents the request to reset a user's password.",
  },
)

export const ListOfStringTypesSchema = t.Array(StringTypeSchema)

export const GetCSVHeaderResponseSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    CSVHeader: t.Optional(t.Intersect([ListOfStringTypesSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the response from the server to the request to get the header information of the CSV file for the user import job.',
  },
)

export const GetCSVHeaderRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  {
    title: 'GetCSVHeaderRequest',
    description:
      'Represents the request to get the header information of the CSV file for the user import job.',
  },
)

export const GetDeviceResponseSchema = t.Object(
  { Device: t.Intersect([DeviceTypeSchema, t.Unknown()]) },
  { description: 'Gets the device response.' },
)

export const GetDeviceRequestSchema = t.Object(
  {
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
    AccessToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
  },
  { title: 'GetDeviceRequest', description: 'Represents the request to get the device.' },
)

export const GetGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupTypeSchema, t.Unknown()])),
})

export const GetGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
  },
  { title: 'GetGroupRequest' },
)

export const GetIdentityProviderByIdentifierResponseSchema = t.Object({
  IdentityProvider: t.Intersect([IdentityProviderTypeSchema, t.Unknown()]),
})

export const GetIdentityProviderByIdentifierRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    IdpIdentifier: t.Intersect([IdpIdentifierTypeSchema, t.Unknown()]),
  },
  { title: 'GetIdentityProviderByIdentifierRequest' },
)

export const LogLevelSchema = t.Literal('ERROR')

export const EventSourceNameSchema = t.Literal('userNotification')

export const CloudWatchLogsConfigurationTypeSchema = t.Object(
  { LogGroupArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])) },
  {
    description:
      'The CloudWatch logging destination of a user pool detailed activity logging configuration.',
  },
)

export const LogConfigurationTypeSchema = t.Object(
  {
    LogLevel: t.Intersect([LogLevelSchema, t.Unknown()]),
    EventSource: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    CloudWatchLogsConfiguration: t.Optional(
      t.Intersect([CloudWatchLogsConfigurationTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'The logging parameters of a user pool.' },
)

export const LogConfigurationListTypeSchema = t.Array(LogConfigurationTypeSchema, {
  minItems: 0,
  maxItems: 1,
})

export const LogDeliveryConfigurationTypeSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    LogConfigurations: t.Intersect([LogConfigurationListTypeSchema, t.Unknown()]),
  },
  { description: 'The logging parameters of a user pool.' },
)

export const GetLogDeliveryConfigurationResponseSchema = t.Object({
  LogDeliveryConfiguration: t.Optional(
    t.Intersect([LogDeliveryConfigurationTypeSchema, t.Unknown()]),
  ),
})

export const GetLogDeliveryConfigurationRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  { title: 'GetLogDeliveryConfigurationRequest' },
)

export const GetSigningCertificateResponseSchema = t.Object(
  { Certificate: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])) },
  { description: 'Response from Amazon Cognito for a signing certificate request.' },
)

export const GetSigningCertificateRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  {
    title: 'GetSigningCertificateRequest',
    description: 'Request to get a signing certificate from Amazon Cognito.',
  },
)

export const ImageUrlTypeSchema = t.String()

export const CSSTypeSchema = t.String({ minLength: 0, maxLength: 131072 })

export const CSSVersionTypeSchema = t.String()

export const UICustomizationTypeSchema = t.Object(
  {
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    ImageUrl: t.Optional(t.Intersect([ImageUrlTypeSchema, t.Unknown()])),
    CSS: t.Optional(t.Intersect([CSSTypeSchema, t.Unknown()])),
    CSSVersion: t.Optional(t.Intersect([CSSVersionTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      "A container for the UI customization information for a user pool's built-in app UI.",
  },
)

export const GetUICustomizationResponseSchema = t.Object({
  UICustomization: t.Intersect([UICustomizationTypeSchema, t.Unknown()]),
})

export const GetUICustomizationRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
  },
  { title: 'GetUICustomizationRequest' },
)

export const GetUserResponseSchema = t.Object(
  {
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    UserAttributes: t.Intersect([AttributeListTypeSchema, t.Unknown()]),
    MFAOptions: t.Optional(t.Intersect([MFAOptionListTypeSchema, t.Unknown()])),
    PreferredMfaSetting: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    UserMFASettingList: t.Optional(t.Intersect([UserMFASettingListTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the response from the server from the request to get information about the user.',
  },
)

export const GetUserRequestSchema = t.Object(
  { AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]) },
  {
    title: 'GetUserRequest',
    description: 'Represents the request to get information about the user.',
  },
)

export const GetUserAttributeVerificationCodeResponseSchema = t.Object(
  { CodeDeliveryDetails: t.Optional(t.Intersect([CodeDeliveryDetailsTypeSchema, t.Unknown()])) },
  {
    description:
      'The verification code response returned by the server response to get the user attribute verification code.',
  },
)

export const GetUserAttributeVerificationCodeRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    AttributeName: t.Intersect([AttributeNameTypeSchema, t.Unknown()]),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'GetUserAttributeVerificationCodeRequest',
    description: 'Represents the request to get user attribute verification.',
  },
)

export const SmsMfaConfigTypeSchema = t.Object(
  {
    SmsAuthenticationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    SmsConfiguration: t.Optional(t.Intersect([SmsConfigurationTypeSchema, t.Unknown()])),
  },
  { description: 'The SMS text message multi-factor authentication (MFA) configuration type.' },
)

export const SoftwareTokenMfaConfigTypeSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])) },
  { description: 'The type used for enabling software token MFA at the user pool level.' },
)

export const GetUserPoolMfaConfigResponseSchema = t.Object({
  SmsMfaConfiguration: t.Optional(t.Intersect([SmsMfaConfigTypeSchema, t.Unknown()])),
  SoftwareTokenMfaConfiguration: t.Optional(
    t.Intersect([SoftwareTokenMfaConfigTypeSchema, t.Unknown()]),
  ),
  MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
})

export const GetUserPoolMfaConfigRequestSchema = t.Object(
  { UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]) },
  { title: 'GetUserPoolMfaConfigRequest' },
)

export const GlobalSignOutResponseSchema = t.Object(
  {},
  { description: 'The response to the request to sign out all devices.' },
)

export const GlobalSignOutRequestSchema = t.Object(
  { AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]) },
  { title: 'GlobalSignOutRequest', description: 'Represents the request to sign out all devices.' },
)

export const InitiateAuthResponseSchema = t.Object(
  {
    ChallengeName: t.Optional(t.Intersect([ChallengeNameTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    ChallengeParameters: t.Optional(t.Intersect([ChallengeParametersTypeSchema, t.Unknown()])),
    AuthenticationResult: t.Optional(t.Intersect([AuthenticationResultTypeSchema, t.Unknown()])),
  },
  { description: 'Initiates the authentication response.' },
)

export const InitiateAuthRequestSchema = t.Object(
  {
    AuthFlow: t.Intersect([AuthFlowTypeSchema, t.Unknown()]),
    AuthParameters: t.Optional(t.Intersect([AuthParametersTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
  },
  { title: 'InitiateAuthRequest', description: 'Initiates the authentication request.' },
)

export const ListDevicesResponseSchema = t.Object(
  {
    Devices: t.Optional(t.Intersect([DeviceListTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
  },
  { description: 'Represents the response to list devices.' },
)

export const ListDevicesRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
  },
  { title: 'ListDevicesRequest', description: 'Represents the request to list the devices.' },
)

export const ListGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupListTypeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
})

export const ListGroupsRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { title: 'ListGroupsRequest' },
)

export const ProviderDescriptionSchema = t.Object(
  {
    ProviderName: t.Optional(t.Intersect([ProviderNameTypeSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([IdentityProviderTypeTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A container for IdP details.' },
)

export const ProvidersListTypeSchema = t.Array(ProviderDescriptionSchema, {
  minItems: 0,
  maxItems: 50,
})

export const PaginationKeyTypeSchema = t.String({ pattern: '[\\S]+', minLength: 1 })

export const ListIdentityProvidersResponseSchema = t.Object({
  Providers: t.Intersect([ProvidersListTypeSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
})

export const ListProvidersLimitTypeSchema = t.Integer({ minimum: 0, maximum: 60 })

export const ListIdentityProvidersRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListProvidersLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
  },
  { title: 'ListIdentityProvidersRequest' },
)

export const ResourceServersListTypeSchema = t.Array(ResourceServerTypeSchema)

export const ListResourceServersResponseSchema = t.Object({
  ResourceServers: t.Intersect([ResourceServersListTypeSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
})

export const ListResourceServersLimitTypeSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListResourceServersRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([ListResourceServersLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
  },
  { title: 'ListResourceServersRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([UserPoolTagsTypeSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const UserImportJobsListTypeSchema = t.Array(UserImportJobTypeSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ListUserImportJobsResponseSchema = t.Object(
  {
    UserImportJobs: t.Optional(t.Intersect([UserImportJobsListTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the response from the server to the request to list the user import jobs.',
  },
)

export const PoolQueryLimitTypeSchema = t.Integer({ minimum: 1, maximum: 60 })

export const ListUserImportJobsRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    MaxResults: t.Intersect([PoolQueryLimitTypeSchema, t.Unknown()]),
    PaginationToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
  },
  {
    title: 'ListUserImportJobsRequest',
    description: 'Represents the request to list the user import jobs.',
  },
)

export const UserPoolClientDescriptionSchema = t.Object(
  {
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    UserPoolId: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    ClientName: t.Optional(t.Intersect([ClientNameTypeSchema, t.Unknown()])),
  },
  { description: 'The description of the user pool client.' },
)

export const UserPoolClientListTypeSchema = t.Array(UserPoolClientDescriptionSchema)

export const ListUserPoolClientsResponseSchema = t.Object(
  {
    UserPoolClients: t.Optional(t.Intersect([UserPoolClientListTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { description: 'Represents the response from the server that lists user pool clients.' },
)

export const QueryLimitSchema = t.Integer({ minimum: 1, maximum: 60 })

export const ListUserPoolClientsRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([QueryLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  {
    title: 'ListUserPoolClientsRequest',
    description: 'Represents the request to list the user pool clients.',
  },
)

export const UserPoolDescriptionTypeSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UserPoolIdTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([UserPoolNameTypeSchema, t.Unknown()])),
    LambdaConfig: t.Optional(t.Intersect([LambdaConfigTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A user pool description.' },
)

export const UserPoolListTypeSchema = t.Array(UserPoolDescriptionTypeSchema)

export const ListUserPoolsResponseSchema = t.Object(
  {
    UserPools: t.Optional(t.Intersect([UserPoolListTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
  },
  { description: 'Represents the response to list user pools.' },
)

export const ListUserPoolsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationKeyTypeSchema, t.Unknown()])),
    MaxResults: t.Intersect([PoolQueryLimitTypeSchema, t.Unknown()]),
  },
  { title: 'ListUserPoolsRequest', description: 'Represents the request to list user pools.' },
)

export const UsersListTypeSchema = t.Array(UserTypeSchema)

export const ListUsersResponseSchema = t.Object(
  {
    Users: t.Optional(t.Intersect([UsersListTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
  },
  { description: 'The response from the request to list users.' },
)

export const SearchedAttributeNamesListTypeSchema = t.Array(AttributeNameTypeSchema)

export const UserFilterTypeSchema = t.String({ maxLength: 256 })

export const ListUsersRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    AttributesToGet: t.Optional(t.Intersect([SearchedAttributeNamesListTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    PaginationToken: t.Optional(t.Intersect([SearchPaginationTokenTypeSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([UserFilterTypeSchema, t.Unknown()])),
  },
  { title: 'ListUsersRequest', description: 'Represents the request to list users.' },
)

export const ListUsersInGroupResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([UsersListTypeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
})

export const ListUsersInGroupRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([QueryLimitTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { title: 'ListUsersInGroupRequest' },
)

export const ResendConfirmationCodeResponseSchema = t.Object(
  { CodeDeliveryDetails: t.Optional(t.Intersect([CodeDeliveryDetailsTypeSchema, t.Unknown()])) },
  {
    description:
      'The response from the server when Amazon Cognito makes the request to resend a confirmation code.',
  },
)

export const ResendConfirmationCodeRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    SecretHash: t.Optional(t.Intersect([SecretHashTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'ResendConfirmationCodeRequest',
    description: 'Represents the request to resend the confirmation code.',
  },
)

export const RespondToAuthChallengeResponseSchema = t.Object(
  {
    ChallengeName: t.Optional(t.Intersect([ChallengeNameTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    ChallengeParameters: t.Optional(t.Intersect([ChallengeParametersTypeSchema, t.Unknown()])),
    AuthenticationResult: t.Optional(t.Intersect([AuthenticationResultTypeSchema, t.Unknown()])),
  },
  { description: 'The response to respond to the authentication challenge.' },
)

export const RespondToAuthChallengeRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    ChallengeName: t.Intersect([ChallengeNameTypeSchema, t.Unknown()]),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    ChallengeResponses: t.Optional(t.Intersect([ChallengeResponsesTypeSchema, t.Unknown()])),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'RespondToAuthChallengeRequest',
    description: 'The request to respond to an authentication challenge.',
  },
)

export const RevokeTokenResponseSchema = t.Object({})

export const RevokeTokenRequestSchema = t.Object(
  {
    Token: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    ClientSecret: t.Optional(t.Intersect([ClientSecretTypeSchema, t.Unknown()])),
  },
  { title: 'RevokeTokenRequest' },
)

export const UnauthorizedExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const UnsupportedTokenTypeExceptionSchema = t.Unknown()

export const SetLogDeliveryConfigurationResponseSchema = t.Object({
  LogDeliveryConfiguration: t.Optional(
    t.Intersect([LogDeliveryConfigurationTypeSchema, t.Unknown()]),
  ),
})

export const SetLogDeliveryConfigurationRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    LogConfigurations: t.Intersect([LogConfigurationListTypeSchema, t.Unknown()]),
  },
  { title: 'SetLogDeliveryConfigurationRequest' },
)

export const SetRiskConfigurationResponseSchema = t.Object({
  RiskConfiguration: t.Intersect([RiskConfigurationTypeSchema, t.Unknown()]),
})

export const SetRiskConfigurationRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    CompromisedCredentialsRiskConfiguration: t.Optional(
      t.Intersect([CompromisedCredentialsRiskConfigurationTypeSchema, t.Unknown()]),
    ),
    AccountTakeoverRiskConfiguration: t.Optional(
      t.Intersect([AccountTakeoverRiskConfigurationTypeSchema, t.Unknown()]),
    ),
    RiskExceptionConfiguration: t.Optional(
      t.Intersect([RiskExceptionConfigurationTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'SetRiskConfigurationRequest' },
)

export const SetUICustomizationResponseSchema = t.Object({
  UICustomization: t.Intersect([UICustomizationTypeSchema, t.Unknown()]),
})

export const ImageFileTypeSchema = t.String({ minLength: 0, maxLength: 131072 })

export const SetUICustomizationRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Optional(t.Intersect([ClientIdTypeSchema, t.Unknown()])),
    CSS: t.Optional(t.Intersect([CSSTypeSchema, t.Unknown()])),
    ImageFile: t.Optional(t.Intersect([ImageFileTypeSchema, t.Unknown()])),
  },
  { title: 'SetUICustomizationRequest' },
)

export const SetUserMFAPreferenceResponseSchema = t.Object({})

export const SetUserMFAPreferenceRequestSchema = t.Object(
  {
    SMSMfaSettings: t.Optional(t.Intersect([SMSMfaSettingsTypeSchema, t.Unknown()])),
    SoftwareTokenMfaSettings: t.Optional(
      t.Intersect([SoftwareTokenMfaSettingsTypeSchema, t.Unknown()]),
    ),
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
  },
  { title: 'SetUserMFAPreferenceRequest' },
)

export const SetUserPoolMfaConfigResponseSchema = t.Object({
  SmsMfaConfiguration: t.Optional(t.Intersect([SmsMfaConfigTypeSchema, t.Unknown()])),
  SoftwareTokenMfaConfiguration: t.Optional(
    t.Intersect([SoftwareTokenMfaConfigTypeSchema, t.Unknown()]),
  ),
  MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
})

export const SetUserPoolMfaConfigRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    SmsMfaConfiguration: t.Optional(t.Intersect([SmsMfaConfigTypeSchema, t.Unknown()])),
    SoftwareTokenMfaConfiguration: t.Optional(
      t.Intersect([SoftwareTokenMfaConfigTypeSchema, t.Unknown()]),
    ),
    MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
  },
  { title: 'SetUserPoolMfaConfigRequest' },
)

export const SetUserSettingsResponseSchema = t.Object(
  {},
  { description: 'The response from the server for a set user settings request.' },
)

export const SetUserSettingsRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    MFAOptions: t.Intersect([MFAOptionListTypeSchema, t.Unknown()]),
  },
  { title: 'SetUserSettingsRequest', description: 'Represents the request to set user settings.' },
)

export const SignUpResponseSchema = t.Object(
  {
    UserConfirmed: t.Intersect([BooleanTypeSchema, t.Unknown()]),
    CodeDeliveryDetails: t.Optional(t.Intersect([CodeDeliveryDetailsTypeSchema, t.Unknown()])),
    UserSub: t.Intersect([StringTypeSchema, t.Unknown()]),
  },
  { description: 'The response from the server for a registration request.' },
)

export const SignUpRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    SecretHash: t.Optional(t.Intersect([SecretHashTypeSchema, t.Unknown()])),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    Password: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    UserAttributes: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    ValidationData: t.Optional(t.Intersect([AttributeListTypeSchema, t.Unknown()])),
    AnalyticsMetadata: t.Optional(t.Intersect([AnalyticsMetadataTypeSchema, t.Unknown()])),
    UserContextData: t.Optional(t.Intersect([UserContextDataTypeSchema, t.Unknown()])),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  { title: 'SignUpRequest', description: 'Represents the request to register a user.' },
)

export const StartUserImportJobResponseSchema = t.Object(
  { UserImportJob: t.Optional(t.Intersect([UserImportJobTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server to the request to start the user import job.',
  },
)

export const StartUserImportJobRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    JobId: t.Intersect([UserImportJobIdTypeSchema, t.Unknown()]),
  },
  {
    title: 'StartUserImportJobRequest',
    description: 'Represents the request to start the user import job.',
  },
)

export const StopUserImportJobResponseSchema = t.Object(
  { UserImportJob: t.Optional(t.Intersect([UserImportJobTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server to the request to stop the user import job.',
  },
)

export const StopUserImportJobRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    JobId: t.Intersect([UserImportJobIdTypeSchema, t.Unknown()]),
  },
  {
    title: 'StopUserImportJobRequest',
    description: 'Represents the request to stop the user import job.',
  },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Tags: t.Intersect([UserPoolTagsTypeSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const UserPoolTagsListTypeSchema = t.Array(TagKeysTypeSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([UserPoolTagsListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAuthEventFeedbackResponseSchema = t.Object({})

export const UpdateAuthEventFeedbackRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Username: t.Intersect([UsernameTypeSchema, t.Unknown()]),
    EventId: t.Intersect([EventIdTypeSchema, t.Unknown()]),
    FeedbackToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    FeedbackValue: t.Intersect([FeedbackValueTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateAuthEventFeedbackRequest' },
)

export const UpdateDeviceStatusResponseSchema = t.Object(
  {},
  { description: 'The response to the request to update the device status.' },
)

export const UpdateDeviceStatusRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    DeviceKey: t.Intersect([DeviceKeyTypeSchema, t.Unknown()]),
    DeviceRememberedStatus: t.Optional(
      t.Intersect([DeviceRememberedStatusTypeSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateDeviceStatusRequest',
    description: 'Represents the request to update the device status.',
  },
)

export const UpdateGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupTypeSchema, t.Unknown()])),
})

export const UpdateGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionTypeSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Precedence: t.Optional(t.Intersect([PrecedenceTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateGroupRequest' },
)

export const UpdateIdentityProviderResponseSchema = t.Object({
  IdentityProvider: t.Intersect([IdentityProviderTypeSchema, t.Unknown()]),
})

export const UpdateIdentityProviderRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ProviderName: t.Intersect([ProviderNameTypeSchema, t.Unknown()]),
    ProviderDetails: t.Optional(t.Intersect([ProviderDetailsTypeSchema, t.Unknown()])),
    AttributeMapping: t.Optional(t.Intersect([AttributeMappingTypeSchema, t.Unknown()])),
    IdpIdentifiers: t.Optional(t.Intersect([IdpIdentifiersListTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateIdentityProviderRequest' },
)

export const UpdateResourceServerResponseSchema = t.Object({
  ResourceServer: t.Intersect([ResourceServerTypeSchema, t.Unknown()]),
})

export const UpdateResourceServerRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Identifier: t.Intersect([ResourceServerIdentifierTypeSchema, t.Unknown()]),
    Name: t.Intersect([ResourceServerNameTypeSchema, t.Unknown()]),
    Scopes: t.Optional(t.Intersect([ResourceServerScopeListTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateResourceServerRequest' },
)

export const CodeDeliveryDetailsListTypeSchema = t.Array(CodeDeliveryDetailsTypeSchema)

export const UpdateUserAttributesResponseSchema = t.Object(
  {
    CodeDeliveryDetailsList: t.Optional(
      t.Intersect([CodeDeliveryDetailsListTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents the response from the server for the request to update user attributes.',
  },
)

export const UpdateUserAttributesRequestSchema = t.Object(
  {
    UserAttributes: t.Intersect([AttributeListTypeSchema, t.Unknown()]),
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    ClientMetadata: t.Optional(t.Intersect([ClientMetadataTypeSchema, t.Unknown()])),
  },
  {
    title: 'UpdateUserAttributesRequest',
    description: 'Represents the request to update user attributes.',
  },
)

export const UpdateUserPoolResponseSchema = t.Object(
  {},
  {
    description:
      'Represents the response from the server when you make a request to update the user pool.',
  },
)

export const UpdateUserPoolRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    Policies: t.Optional(t.Intersect([UserPoolPolicyTypeSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([DeletionProtectionTypeSchema, t.Unknown()])),
    LambdaConfig: t.Optional(t.Intersect([LambdaConfigTypeSchema, t.Unknown()])),
    AutoVerifiedAttributes: t.Optional(
      t.Intersect([VerifiedAttributesListTypeSchema, t.Unknown()]),
    ),
    SmsVerificationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationMessage: t.Optional(
      t.Intersect([EmailVerificationMessageTypeSchema, t.Unknown()]),
    ),
    EmailVerificationSubject: t.Optional(
      t.Intersect([EmailVerificationSubjectTypeSchema, t.Unknown()]),
    ),
    VerificationMessageTemplate: t.Optional(
      t.Intersect([VerificationMessageTemplateTypeSchema, t.Unknown()]),
    ),
    SmsAuthenticationMessage: t.Optional(
      t.Intersect([SmsVerificationMessageTypeSchema, t.Unknown()]),
    ),
    UserAttributeUpdateSettings: t.Optional(
      t.Intersect([UserAttributeUpdateSettingsTypeSchema, t.Unknown()]),
    ),
    MfaConfiguration: t.Optional(t.Intersect([UserPoolMfaTypeSchema, t.Unknown()])),
    DeviceConfiguration: t.Optional(t.Intersect([DeviceConfigurationTypeSchema, t.Unknown()])),
    EmailConfiguration: t.Optional(t.Intersect([EmailConfigurationTypeSchema, t.Unknown()])),
    SmsConfiguration: t.Optional(t.Intersect([SmsConfigurationTypeSchema, t.Unknown()])),
    UserPoolTags: t.Optional(t.Intersect([UserPoolTagsTypeSchema, t.Unknown()])),
    AdminCreateUserConfig: t.Optional(t.Intersect([AdminCreateUserConfigTypeSchema, t.Unknown()])),
    UserPoolAddOns: t.Optional(t.Intersect([UserPoolAddOnsTypeSchema, t.Unknown()])),
    AccountRecoverySetting: t.Optional(
      t.Intersect([AccountRecoverySettingTypeSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateUserPoolRequest',
    description: 'Represents the request to update the user pool.',
  },
)

export const UpdateUserPoolClientResponseSchema = t.Object(
  { UserPoolClient: t.Optional(t.Intersect([UserPoolClientTypeSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server to the request to update the user pool client.',
  },
)

export const UpdateUserPoolClientRequestSchema = t.Object(
  {
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdTypeSchema, t.Unknown()]),
    ClientName: t.Optional(t.Intersect([ClientNameTypeSchema, t.Unknown()])),
    RefreshTokenValidity: t.Optional(t.Intersect([RefreshTokenValidityTypeSchema, t.Unknown()])),
    AccessTokenValidity: t.Optional(t.Intersect([AccessTokenValidityTypeSchema, t.Unknown()])),
    IdTokenValidity: t.Optional(t.Intersect([IdTokenValidityTypeSchema, t.Unknown()])),
    TokenValidityUnits: t.Optional(t.Intersect([TokenValidityUnitsTypeSchema, t.Unknown()])),
    ReadAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    WriteAttributes: t.Optional(t.Intersect([ClientPermissionListTypeSchema, t.Unknown()])),
    ExplicitAuthFlows: t.Optional(t.Intersect([ExplicitAuthFlowsListTypeSchema, t.Unknown()])),
    SupportedIdentityProviders: t.Optional(
      t.Intersect([SupportedIdentityProvidersListTypeSchema, t.Unknown()]),
    ),
    CallbackURLs: t.Optional(t.Intersect([CallbackURLsListTypeSchema, t.Unknown()])),
    LogoutURLs: t.Optional(t.Intersect([LogoutURLsListTypeSchema, t.Unknown()])),
    DefaultRedirectURI: t.Optional(t.Intersect([RedirectUrlTypeSchema, t.Unknown()])),
    AllowedOAuthFlows: t.Optional(t.Intersect([OAuthFlowsTypeSchema, t.Unknown()])),
    AllowedOAuthScopes: t.Optional(t.Intersect([ScopeListTypeSchema, t.Unknown()])),
    AllowedOAuthFlowsUserPoolClient: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    AnalyticsConfiguration: t.Optional(
      t.Intersect([AnalyticsConfigurationTypeSchema, t.Unknown()]),
    ),
    PreventUserExistenceErrors: t.Optional(
      t.Intersect([PreventUserExistenceErrorTypesSchema, t.Unknown()]),
    ),
    EnableTokenRevocation: t.Optional(t.Intersect([WrappedBooleanTypeSchema, t.Unknown()])),
    EnablePropagateAdditionalUserContextData: t.Optional(
      t.Intersect([WrappedBooleanTypeSchema, t.Unknown()]),
    ),
    AuthSessionValidity: t.Optional(t.Intersect([AuthSessionValidityTypeSchema, t.Unknown()])),
  },
  {
    title: 'UpdateUserPoolClientRequest',
    description: 'Represents the request to update the user pool client.',
  },
)

export const UpdateUserPoolDomainResponseSchema = t.Object(
  { CloudFrontDomain: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])) },
  { description: 'The UpdateUserPoolDomain response output.' },
)

export const UpdateUserPoolDomainRequestSchema = t.Object(
  {
    Domain: t.Intersect([DomainTypeSchema, t.Unknown()]),
    UserPoolId: t.Intersect([UserPoolIdTypeSchema, t.Unknown()]),
    CustomDomainConfig: t.Intersect([CustomDomainConfigTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateUserPoolDomainRequest', description: 'The UpdateUserPoolDomain request input.' },
)

export const VerifySoftwareTokenResponseTypeSchema = t.UnionEnum(['SUCCESS', 'ERROR'], {
  default: undefined,
})

export const VerifySoftwareTokenResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([VerifySoftwareTokenResponseTypeSchema, t.Unknown()])),
  Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
})

export const SoftwareTokenMFAUserCodeTypeSchema = t.String({
  pattern: '[0-9]+',
  minLength: 6,
  maxLength: 6,
})

export const VerifySoftwareTokenRequestSchema = t.Object(
  {
    AccessToken: t.Optional(t.Intersect([TokenModelTypeSchema, t.Unknown()])),
    Session: t.Optional(t.Intersect([SessionTypeSchema, t.Unknown()])),
    UserCode: t.Intersect([SoftwareTokenMFAUserCodeTypeSchema, t.Unknown()]),
    FriendlyDeviceName: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  { title: 'VerifySoftwareTokenRequest' },
)

export const EnableSoftwareTokenMFAExceptionSchema = t.Unknown()

export const VerifyUserAttributeResponseSchema = t.Object(
  {},
  {
    description:
      'A container representing the response from the server from the request to verify user attributes.',
  },
)

export const VerifyUserAttributeRequestSchema = t.Object(
  {
    AccessToken: t.Intersect([TokenModelTypeSchema, t.Unknown()]),
    AttributeName: t.Intersect([AttributeNameTypeSchema, t.Unknown()]),
    Code: t.Intersect([ConfirmationCodeTypeSchema, t.Unknown()]),
  },
  {
    title: 'VerifyUserAttributeRequest',
    description: 'Represents the request to verify user attributes.',
  },
)

export const AttributeMappingKeyTypeSchema = t.String({ minLength: 1, maxLength: 32 })
