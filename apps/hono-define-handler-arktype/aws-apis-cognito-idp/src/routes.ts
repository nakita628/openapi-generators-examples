import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddCustomAttributesResponseSchema = type({}).describe(
  'Represents the response from the server for the request to add custom attributes.',
)

export type AddCustomAttributesResponse = typeof AddCustomAttributesResponseSchema.infer

export const UserPoolIdTypeSchema = type('string')
  .and(/[\w-]+_[0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type UserPoolIdType = typeof UserPoolIdTypeSchema.infer

export const CustomAttributeNameTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type CustomAttributeNameType = typeof CustomAttributeNameTypeSchema.infer

export const AttributeDataTypeSchema = type("'String' | 'Number' | 'DateTime' | 'Boolean'")

export type AttributeDataType = typeof AttributeDataTypeSchema.infer

export const BooleanTypeSchema = type('boolean')

export type BooleanType = typeof BooleanTypeSchema.infer

export const StringTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type StringType = typeof StringTypeSchema.infer

export const NumberAttributeConstraintsTypeSchema = type({
  'MinValue?': type(StringTypeSchema).and(
    type('unknown').describe('The minimum value of an attribute that is of the number data type.'),
  ),
  'MaxValue?': type(StringTypeSchema).and(
    type('unknown').describe('The maximum value of an attribute that is of the number data type.'),
  ),
}).describe('The minimum and maximum values of an attribute that is of the number data type.')

export type NumberAttributeConstraintsType = typeof NumberAttributeConstraintsTypeSchema.infer

export const StringAttributeConstraintsTypeSchema = type({
  'MinLength?': type(StringTypeSchema).and(type('unknown').describe('The minimum length.')),
  'MaxLength?': type(StringTypeSchema).and(type('unknown').describe('The maximum length.')),
}).describe('The constraints associated with a string attribute.')

export type StringAttributeConstraintsType = typeof StringAttributeConstraintsTypeSchema.infer

export const SchemaAttributeTypeSchema = type({
  'Name?': type(CustomAttributeNameTypeSchema).and(
    type('unknown').describe(
      'The name of your user pool attribute, for example <code>username</code> or <code>custom:costcenter</code>.',
    ),
  ),
  'AttributeDataType?': type(AttributeDataTypeSchema).and(
    type('unknown').describe('The data format of the values for your attribute.'),
  ),
  'DeveloperOnlyAttribute?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<note> <p>You should use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserPoolClientType.html#CognitoUserPools-Type-UserPoolClientType-WriteAttributes">WriteAttributes</a> in the user pool client to control how attributes can be mutated for new use cases instead of using <code>DeveloperOnlyAttribute</code>.</p> </note> <p>Specifies whether the attribute type is developer only. This attribute can only be modified by an administrator. Users won\'t be able to modify this attribute using their access token. For example, <code>DeveloperOnlyAttribute</code> can be modified using AdminUpdateUserAttributes but can\'t be updated using UpdateUserAttributes.</p>',
    ),
  ),
  'Mutable?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the value of the attribute can be changed.</p> <p>Any user pool attribute whose value you map from an IdP attribute must be mutable, with a parameter value of <code>true</code>. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If an attribute is immutable, Amazon Cognito throws an error when it attempts to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying Identity Provider Attribute Mappings for Your User Pool</a>.</p>',
    ),
  ),
  'Required?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether a user pool attribute is required. If the attribute is required and the user doesn't provide a value, registration or sign-in will fail.",
    ),
  ),
  'NumberAttributeConstraints?': type(NumberAttributeConstraintsTypeSchema).and(
    type('unknown').describe('Specifies the constraints for an attribute of the number type.'),
  ),
  'StringAttributeConstraints?': type(StringAttributeConstraintsTypeSchema).and(
    type('unknown').describe('Specifies the constraints for an attribute of the string type.'),
  ),
}).describe(
  '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
)

export type SchemaAttributeType = typeof SchemaAttributeTypeSchema.infer

export const CustomAttributesListTypeSchema = type(type(SchemaAttributeTypeSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type CustomAttributesListType = typeof CustomAttributesListTypeSchema.infer

export const AddCustomAttributesRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to add custom attributes.',
    ),
  ),
  CustomAttributes: type(CustomAttributesListTypeSchema).and(
    type('unknown').describe('An array of custom attributes, such as Mutable and Name.'),
  ),
}).describe('Represents the request to add custom attributes.')

export type AddCustomAttributesRequest = typeof AddCustomAttributesRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const UserImportInProgressExceptionSchema = type('unknown')

export type UserImportInProgressException = typeof UserImportInProgressExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const UsernameTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UsernameType = typeof UsernameTypeSchema.infer

export const GroupNameTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GroupNameType = typeof GroupNameTypeSchema.infer

export const AdminAddUserToGroupRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The username for the user.')),
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The group name.')),
})

export type AdminAddUserToGroupRequest = typeof AdminAddUserToGroupRequestSchema.infer

export const UserNotFoundExceptionSchema = type('unknown')

export type UserNotFoundException = typeof UserNotFoundExceptionSchema.infer

export const AdminConfirmSignUpResponseSchema = type({}).describe(
  'Represents the response from the server for the request to confirm registration.',
)

export type AdminConfirmSignUpResponse = typeof AdminConfirmSignUpResponseSchema.infer

export const ClientMetadataTypeSchema = type({ '[string]': StringTypeSchema })

export type ClientMetadataType = typeof ClientMetadataTypeSchema.infer

export const AdminConfirmSignUpRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for which you want to confirm user registration.'),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name for which you want to confirm user registration.'),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>If your user pool configuration includes triggers, the AdminConfirmSignUp API action invokes the Lambda function that is specified for the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. In this payload, the <code>clientMetadata</code> attribute provides the data that you assigned to the ClientMetadata parameter in your AdminConfirmSignUp request. In your function code in Lambda, you can process the ClientMetadata value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe("Confirm a user's registration as a user pool administrator.")

export type AdminConfirmSignUpRequest = typeof AdminConfirmSignUpRequestSchema.infer

export const UnexpectedLambdaExceptionSchema = type('unknown')

export type UnexpectedLambdaException = typeof UnexpectedLambdaExceptionSchema.infer

export const UserLambdaValidationExceptionSchema = type('unknown')

export type UserLambdaValidationException = typeof UserLambdaValidationExceptionSchema.infer

export const TooManyFailedAttemptsExceptionSchema = type('unknown')

export type TooManyFailedAttemptsException = typeof TooManyFailedAttemptsExceptionSchema.infer

export const InvalidLambdaResponseExceptionSchema = type('unknown')

export type InvalidLambdaResponseException = typeof InvalidLambdaResponseExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AttributeNameTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AttributeNameType = typeof AttributeNameTypeSchema.infer

export const AttributeValueTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type AttributeValueType = typeof AttributeValueTypeSchema.infer

export const AttributeTypeSchema = type({
  Name: type(AttributeNameTypeSchema).and(type('unknown').describe('The name of the attribute.')),
  'Value?': type(AttributeValueTypeSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe('Specifies whether the attribute is standard or custom.')

export type AttributeType = typeof AttributeTypeSchema.infer

export const AttributeListTypeSchema = type(AttributeTypeSchema).array()

export type AttributeListType = typeof AttributeListTypeSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateType = typeof DateTypeSchema.infer

export const UserStatusTypeSchema = type(
  "'UNCONFIRMED' | 'CONFIRMED' | 'ARCHIVED' | 'COMPROMISED' | 'UNKNOWN' | 'RESET_REQUIRED' | 'FORCE_CHANGE_PASSWORD'",
)

export type UserStatusType = typeof UserStatusTypeSchema.infer

export const DeliveryMediumTypeSchema = type("'SMS' | 'EMAIL'")

export type DeliveryMediumType = typeof DeliveryMediumTypeSchema.infer

export const MFAOptionTypeSchema = type({
  'DeliveryMedium?': type(DeliveryMediumTypeSchema).and(
    type('unknown').describe(
      'The delivery medium to send the MFA code. You can use this parameter to set only the <code>SMS</code> delivery medium value.',
    ),
  ),
  'AttributeName?': type(AttributeNameTypeSchema).and(
    type('unknown').describe(
      'The attribute name of the MFA option type. The only valid value is <code>phone_number</code>.',
    ),
  ),
}).describe(
  ' <i>This data type is no longer supported.</i> Applies only to SMS multi-factor authentication (MFA) configurations. Does not apply to time-based one-time password (TOTP) software token MFA configurations.',
)

export type MFAOptionType = typeof MFAOptionTypeSchema.infer

export const MFAOptionListTypeSchema = type(MFAOptionTypeSchema).array()

export type MFAOptionListType = typeof MFAOptionListTypeSchema.infer

export const UserTypeSchema = type({
  'Username?': type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to describe.'),
  ),
  'Attributes?': type(AttributeListTypeSchema).and(
    type('unknown').describe('A container with information about the user type attributes.'),
  ),
  'UserCreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The creation date of the user.'),
  ),
  'UserLastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'Enabled?': type(BooleanTypeSchema).and(
    type('unknown').describe('Specifies whether the user is enabled.'),
  ),
  'UserStatus?': type(UserStatusTypeSchema).and(
    type('unknown').describe(
      "<p>The user status. This can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>EXTERNAL_PROVIDER - User signed in with a third-party IdP.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
    ),
  ),
  'MFAOptions?': type(MFAOptionListTypeSchema).and(
    type('unknown').describe('The MFA options for the user.'),
  ),
}).describe('A user profile in a Amazon Cognito user pool.')

export type UserType = typeof UserTypeSchema.infer

export const AdminCreateUserResponseSchema = type({
  'User?': type(UserTypeSchema).and(type('unknown').describe('The newly created user.')),
}).describe('Represents the response from the server to the request to create the user.')

export type AdminCreateUserResponse = typeof AdminCreateUserResponseSchema.infer

export const PasswordTypeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PasswordType = typeof PasswordTypeSchema.infer

export const ForceAliasCreationSchema = type('boolean')

export type ForceAliasCreation = typeof ForceAliasCreationSchema.infer

export const MessageActionTypeSchema = type("'RESEND' | 'SUPPRESS'")

export type MessageActionType = typeof MessageActionTypeSchema.infer

export const DeliveryMediumListTypeSchema = type(DeliveryMediumTypeSchema).array()

export type DeliveryMediumListType = typeof DeliveryMediumListTypeSchema.infer

export const AdminCreateUserRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool where the user will be created.'),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      "The username for the user. Must be unique within the user pool. Must be a UTF-8 string between 1 and 128 characters. After the user is created, the username can't be changed.",
    ),
  ),
  'UserAttributes?': type(AttributeListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs that contain user attributes and attribute values to be set for the user to be created. You can create a user without specifying any attributes other than <code>Username</code>. However, any attributes that you specify as required (when creating a user pool or in the <b>Attributes</b> tab of the console) either you should supply (in your call to <code>AdminCreateUser</code>) or the user should supply (when they sign up in response to your welcome message).</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>To send a message inviting the user to sign up, you must specify the user\'s email address or phone number. You can do this in your call to AdminCreateUser or in the <b>Users</b> tab of the Amazon Cognito console for managing your user pools.</p> <p>In your call to <code>AdminCreateUser</code>, you can set the <code>email_verified</code> attribute to <code>True</code>, and you can set the <code>phone_number_verified</code> attribute to <code>True</code>. You can also do this by calling <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a>.</p> <ul> <li> <p> <b>email</b>: The email address of the user to whom the message that contains the code and username will be sent. Required if the <code>email_verified</code> attribute is set to <code>True</code>, or if <code>"EMAIL"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> <li> <p> <b>phone_number</b>: The phone number of the user to whom the message that contains the code and username will be sent. Required if the <code>phone_number_verified</code> attribute is set to <code>True</code>, or if <code>"SMS"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> </ul>',
    ),
  ),
  'ValidationData?': type(AttributeListTypeSchema).and(
    type('unknown').describe(
      "<p>The user's validation data. This is an array of name-value pairs that contain user attributes and attribute values that you can use for custom validation, such as restricting the types of user accounts that can be registered. For example, you might choose to allow or disallow user sign-up based on the user's domain.</p> <p>To configure custom validation, you must create a Pre Sign-up Lambda trigger for the user pool as described in the Amazon Cognito Developer Guide. The Lambda trigger receives the validation data and uses it in the validation process.</p> <p>The user's validation data isn't persisted.</p>",
    ),
  ),
  'TemporaryPassword?': type(PasswordTypeSchema).and(
    type('unknown').describe(
      "<p>The user's temporary password. This password must conform to the password policy that you specified when you created the user pool.</p> <p>The temporary password is valid only once. To complete the Admin Create User flow, the user must enter the temporary password in the sign-in page, along with a new password to be used in all future sign-ins.</p> <p>This parameter isn't required. If you don't specify a value, Amazon Cognito generates one for you.</p> <p>The temporary password can only be used until the user account expiration limit that you set for your user pool. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again and specify <code>RESEND</code> for the <code>MessageAction</code> parameter.</p>",
    ),
  ),
  'ForceAliasCreation?': type(ForceAliasCreationSchema).and(
    type('unknown').describe(
      '<p>This parameter is used only if the <code>phone_number_verified</code> or <code>email_verified</code> attribute is set to <code>True</code>. Otherwise, it is ignored.</p> <p>If this parameter is set to <code>True</code> and the phone number or email address specified in the UserAttributes parameter already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user. The previous user will no longer be able to log in using that alias.</p> <p>If this parameter is set to <code>False</code>, the API throws an <code>AliasExistsException</code> error if the alias already exists. The default value is <code>False</code>.</p>',
    ),
  ),
  'MessageAction?': type(MessageActionTypeSchema).and(
    type('unknown').describe(
      "Set to <code>RESEND</code> to resend the invitation message to a user that already exists and reset the expiration limit on the user's account. Set to <code>SUPPRESS</code> to suppress sending the message. You can specify only one value.",
    ),
  ),
  'DesiredDeliveryMediums?': type(DeliveryMediumListTypeSchema).and(
    type('unknown').describe(
      'Specify <code>"EMAIL"</code> if email will be used to send the welcome message. Specify <code>"SMS"</code> if the phone number will be used. The default value is <code>"SMS"</code>. You can specify more than one value.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminCreateUser API action, Amazon Cognito invokes the function that is assigned to the <i>pre sign-up</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminCreateUser request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to create a user in the specified user pool.')

export type AdminCreateUserRequest = typeof AdminCreateUserRequestSchema.infer

export const UsernameExistsExceptionSchema = type('unknown')

export type UsernameExistsException = typeof UsernameExistsExceptionSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown')

export type InvalidPasswordException = typeof InvalidPasswordExceptionSchema.infer

export const CodeDeliveryFailureExceptionSchema = type('unknown')

export type CodeDeliveryFailureException = typeof CodeDeliveryFailureExceptionSchema.infer

export const PreconditionNotMetExceptionSchema = type('unknown')

export type PreconditionNotMetException = typeof PreconditionNotMetExceptionSchema.infer

export const InvalidSmsRoleAccessPolicyExceptionSchema = type('unknown')

export type InvalidSmsRoleAccessPolicyException =
  typeof InvalidSmsRoleAccessPolicyExceptionSchema.infer

export const InvalidSmsRoleTrustRelationshipExceptionSchema = type('unknown')

export type InvalidSmsRoleTrustRelationshipException =
  typeof InvalidSmsRoleTrustRelationshipExceptionSchema.infer

export const UnsupportedUserStateExceptionSchema = type('unknown')

export type UnsupportedUserStateException = typeof UnsupportedUserStateExceptionSchema.infer

export const AdminDeleteUserRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to delete the user.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to delete.'),
  ),
}).describe('Represents the request to delete a user as an administrator.')

export type AdminDeleteUserRequest = typeof AdminDeleteUserRequestSchema.infer

export const AdminDeleteUserAttributesResponseSchema = type({}).describe(
  'Represents the response received from the server for a request to delete user attributes.',
)

export type AdminDeleteUserAttributesResponse = typeof AdminDeleteUserAttributesResponseSchema.infer

export const AttributeNameListTypeSchema = type(AttributeNameTypeSchema).array()

export type AttributeNameListType = typeof AttributeNameListTypeSchema.infer

export const AdminDeleteUserAttributesRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to delete user attributes.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      'The user name of the user from which you would like to delete attributes.',
    ),
  ),
  UserAttributeNames: type(AttributeNameListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
    ),
  ),
}).describe('Represents the request to delete user attributes as an administrator.')

export type AdminDeleteUserAttributesRequest = typeof AdminDeleteUserAttributesRequestSchema.infer

export const AdminDisableProviderForUserResponseSchema = type({})

export type AdminDisableProviderForUserResponse =
  typeof AdminDisableProviderForUserResponseSchema.infer

export const ProviderNameTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ProviderNameType = typeof ProviderNameTypeSchema.infer

export const ProviderUserIdentifierTypeSchema = type({
  'ProviderName?': type(ProviderNameTypeSchema).and(
    type('unknown').describe(
      'The name of the provider, such as Facebook, Google, or Login with Amazon.',
    ),
  ),
  'ProviderAttributeName?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The name of the provider attribute to link to, such as <code>NameID</code>.',
    ),
  ),
  'ProviderAttributeValue?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The value of the provider attribute to link to, such as <code>xxxxx_account</code>.',
    ),
  ),
}).describe('A container for information about an IdP for a user pool.')

export type ProviderUserIdentifierType = typeof ProviderUserIdentifierTypeSchema.infer

export const AdminDisableProviderForUserRequestSchema = type({
  UserPoolId: type(StringTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  User: type(ProviderUserIdentifierTypeSchema).and(
    type('unknown').describe('The user to be disabled.'),
  ),
})

export type AdminDisableProviderForUserRequest =
  typeof AdminDisableProviderForUserRequestSchema.infer

export const AliasExistsExceptionSchema = type('unknown')

export type AliasExistsException = typeof AliasExistsExceptionSchema.infer

export const AdminDisableUserResponseSchema = type({}).describe(
  'Represents the response received from the server to disable the user as an administrator.',
)

export type AdminDisableUserResponse = typeof AdminDisableUserResponseSchema.infer

export const AdminDisableUserRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to disable the user.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to disable.'),
  ),
}).describe('Represents the request to disable the user as an administrator.')

export type AdminDisableUserRequest = typeof AdminDisableUserRequestSchema.infer

export const AdminEnableUserResponseSchema = type({}).describe(
  'Represents the response from the server for the request to enable a user as an administrator.',
)

export type AdminEnableUserResponse = typeof AdminEnableUserResponseSchema.infer

export const AdminEnableUserRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to enable the user.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to enable.'),
  ),
}).describe('Represents the request that enables the user as an administrator.')

export type AdminEnableUserRequest = typeof AdminEnableUserRequestSchema.infer

export const DeviceKeyTypeSchema = type('string')
  .and(/[\w-]+_[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type DeviceKeyType = typeof DeviceKeyTypeSchema.infer

export const AdminForgetDeviceRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user name.')),
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
}).describe('Sends the forgot device request, as an administrator.')

export type AdminForgetDeviceRequest = typeof AdminForgetDeviceRequestSchema.infer

export const InvalidUserPoolConfigurationExceptionSchema = type('unknown')

export type InvalidUserPoolConfigurationException =
  typeof InvalidUserPoolConfigurationExceptionSchema.infer

export const DeviceTypeSchema = type({
  'DeviceKey?': type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'DeviceAttributes?': type(AttributeListTypeSchema).and(
    type('unknown').describe('The device attributes.'),
  ),
  'DeviceCreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The creation date of the device.'),
  ),
  'DeviceLastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'DeviceLastAuthenticatedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the device was last authenticated.'),
  ),
}).describe('The device type.')

export type DeviceType = typeof DeviceTypeSchema.infer

export const AdminGetDeviceResponseSchema = type({
  Device: type(DeviceTypeSchema).and(type('unknown').describe('The device.')),
}).describe('Gets the device response, as an administrator.')

export type AdminGetDeviceResponse = typeof AdminGetDeviceResponseSchema.infer

export const AdminGetDeviceRequestSchema = type({
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user name.')),
}).describe('Represents the request to get the device, as an administrator.')

export type AdminGetDeviceRequest = typeof AdminGetDeviceRequestSchema.infer

export const UserMFASettingListTypeSchema = type(StringTypeSchema).array()

export type UserMFASettingListType = typeof UserMFASettingListTypeSchema.infer

export const AdminGetUserResponseSchema = type({
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The username of the user that you requested.'),
  ),
  'UserAttributes?': type(AttributeListTypeSchema).and(
    type('unknown').describe('An array of name-value pairs representing user attributes.'),
  ),
  'UserCreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the user was created.'),
  ),
  'UserLastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'Enabled?': type(BooleanTypeSchema).and(
    type('unknown').describe('Indicates that the status is <code>enabled</code>.'),
  ),
  'UserStatus?': type(UserStatusTypeSchema).and(
    type('unknown').describe(
      "<p>The user status. Can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
    ),
  ),
  'MFAOptions?': type(MFAOptionListTypeSchema).and(
    type('unknown').describe(
      " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
    ),
  ),
  'PreferredMfaSetting?': type(StringTypeSchema).and(
    type('unknown').describe("The user's preferred MFA setting."),
  ),
  'UserMFASettingList?': type(UserMFASettingListTypeSchema).and(
    type('unknown').describe(
      'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
    ),
  ),
}).describe(
  'Represents the response from the server from the request to get the specified user as an administrator.',
)

export type AdminGetUserResponse = typeof AdminGetUserResponseSchema.infer

export const AdminGetUserRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to get information about the user.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to retrieve.'),
  ),
}).describe('Represents the request to get the specified user as an administrator.')

export type AdminGetUserRequest = typeof AdminGetUserRequestSchema.infer

export const ChallengeNameTypeSchema = type(
  "'SMS_MFA' | 'SOFTWARE_TOKEN_MFA' | 'SELECT_MFA_TYPE' | 'MFA_SETUP' | 'PASSWORD_VERIFIER' | 'CUSTOM_CHALLENGE' | 'DEVICE_SRP_AUTH' | 'DEVICE_PASSWORD_VERIFIER' | 'ADMIN_NO_SRP_AUTH' | 'NEW_PASSWORD_REQUIRED'",
)

export type ChallengeNameType = typeof ChallengeNameTypeSchema.infer

export const SessionTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SessionType = typeof SessionTypeSchema.infer

export const ChallengeParametersTypeSchema = type({ '[string]': StringTypeSchema })

export type ChallengeParametersType = typeof ChallengeParametersTypeSchema.infer

export const TokenModelTypeSchema = type('string').and(/[A-Za-z0-9-_=.]+/)

export type TokenModelType = typeof TokenModelTypeSchema.infer

export const IntegerTypeSchema = type('number.integer')

export type IntegerType = typeof IntegerTypeSchema.infer

export const NewDeviceMetadataTypeSchema = type({
  'DeviceKey?': type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'DeviceGroupKey?': type(StringTypeSchema).and(type('unknown').describe('The device group key.')),
}).describe('The new device metadata type.')

export type NewDeviceMetadataType = typeof NewDeviceMetadataTypeSchema.infer

export const AuthenticationResultTypeSchema = type({
  'AccessToken?': type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user who you want to authenticate.',
    ),
  ),
  'ExpiresIn?': type(IntegerTypeSchema).and(
    type('unknown').describe('The expiration period of the authentication result in seconds.'),
  ),
  'TokenType?': type(StringTypeSchema).and(type('unknown').describe('The token type.')),
  'RefreshToken?': type(TokenModelTypeSchema).and(type('unknown').describe('The refresh token.')),
  'IdToken?': type(TokenModelTypeSchema).and(type('unknown').describe('The ID token.')),
  'NewDeviceMetadata?': type(NewDeviceMetadataTypeSchema).and(
    type('unknown').describe('The new device metadata from an authentication result.'),
  ),
}).describe('The authentication result.')

export type AuthenticationResultType = typeof AuthenticationResultTypeSchema.infer

export const AdminInitiateAuthResponseSchema = type({
  'ChallengeName?': type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      "<p>The name of the challenge that you're responding to with this call. This is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <ul> <li> <p> <code>MFA_SETUP</code>: If MFA is required, users who don't have at least one of the MFA methods set up are presented with an <code>MFA_SETUP</code> challenge. The user must set up at least one MFA type to continue to authenticate.</p> </li> <li> <p> <code>SELECT_MFA_TYPE</code>: Selects the MFA type. Valid MFA options are <code>SMS_MFA</code> for text SMS MFA, and <code>SOFTWARE_TOKEN_MFA</code> for time-based one-time password (TOTP) software token MFA.</p> </li> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated in your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: This is returned if you must authenticate with <code>USERNAME</code> and <code>PASSWORD</code> directly. An app client must be enabled to use this flow.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminRespondToAuthChallenge.html\">AdminRespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to set up an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>, and use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, users will need help from an administrator to add a phone number to their account and then call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. If <code>AdminInitiateAuth</code> or <code>AdminRespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>AdminRespondToAuthChallenge</code> API call.',
    ),
  ),
  'ChallengeParameters?': type(ChallengeParametersTypeSchema).and(
    type('unknown').describe(
      "<p>The challenge parameters. These are returned to you in the <code>AdminInitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>AdminRespondToAuthChallenge</code>).</p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p> <p>The value of the <code>USER_ID_FOR_SRP</code> attribute is the user's actual username, not an alias (such as email address or phone number), even if you specified an alias in your call to <code>AdminInitiateAuth</code>. This happens because, in the <code>AdminRespondToAuthChallenge</code> API <code>ChallengeResponses</code>, the <code>USERNAME</code> attribute can't be an alias.</p>",
    ),
  ),
  'AuthenticationResult?': type(AuthenticationResultTypeSchema).and(
    type('unknown').describe(
      "The result of the authentication response. This is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
    ),
  ),
}).describe('Initiates the authentication response, as an administrator.')

export type AdminInitiateAuthResponse = typeof AdminInitiateAuthResponseSchema.infer

export const ClientIdTypeSchema = type('string')
  .and(/[\w+]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientIdType = typeof ClientIdTypeSchema.infer

export const AuthFlowTypeSchema = type(
  "'USER_SRP_AUTH' | 'REFRESH_TOKEN_AUTH' | 'REFRESH_TOKEN' | 'CUSTOM_AUTH' | 'ADMIN_NO_SRP_AUTH' | 'USER_PASSWORD_AUTH' | 'ADMIN_USER_PASSWORD_AUTH'",
)

export type AuthFlowType = typeof AuthFlowTypeSchema.infer

export const AuthParametersTypeSchema = type({ '[string]': StringTypeSchema })

export type AuthParametersType = typeof AuthParametersTypeSchema.infer

export const AnalyticsMetadataTypeSchema = type({
  'AnalyticsEndpointId?': type(StringTypeSchema).and(type('unknown').describe('The endpoint ID.')),
}).describe(
  '<p>An Amazon Pinpoint analytics endpoint.</p> <p>An endpoint uniquely identifies a mobile device, email address, or phone number that can receive messages from Amazon Pinpoint analytics. For more information about Amazon Web Services Regions that can contain Amazon Pinpoint resources for use with Amazon Cognito user pools, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-pinpoint-integration.html">Using Amazon Pinpoint analytics with Amazon Cognito user pools</a>.</p>',
)

export type AnalyticsMetadataType = typeof AnalyticsMetadataTypeSchema.infer

export const HttpHeaderSchema = type({
  'headerName?': type(StringTypeSchema).and(type('unknown').describe('The header name.')),
  'headerValue?': type(StringTypeSchema).and(type('unknown').describe('The header value.')),
}).describe('The HTTP header.')

export type HttpHeader = typeof HttpHeaderSchema.infer

export const HttpHeaderListSchema = type(HttpHeaderSchema).array()

export type HttpHeaderList = typeof HttpHeaderListSchema.infer

export const ContextDataTypeSchema = type({
  IpAddress: type(StringTypeSchema).and(
    type('unknown').describe("The source IP address of your user's device."),
  ),
  ServerName: type(StringTypeSchema).and(
    type('unknown').describe('Your server endpoint where this API is invoked.'),
  ),
  ServerPath: type(StringTypeSchema).and(
    type('unknown').describe('Your server path where this API is invoked.'),
  ),
  HttpHeaders: type(HttpHeaderListSchema).and(
    type('unknown').describe('HttpHeaders received on your server in same order.'),
  ),
  'EncodedData?': type(StringTypeSchema).and(
    type('unknown').describe(
      'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
    ),
  ),
}).describe(
  'Contextual user data type used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.',
)

export type ContextDataType = typeof ContextDataTypeSchema.infer

export const AdminInitiateAuthRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito user pool.'),
  ),
  ClientId: type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
  AuthFlow: type(AuthFlowTypeSchema).and(
    type('unknown').describe(
      '<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> will take in a valid refresh token and return new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> will take in <code>USERNAME</code> and <code>SRP_A</code> and return the Secure Remote Password (SRP) protocol variables to be used for next challenge execution.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code> will take in <code>USERNAME</code> and <code>PASSWORD</code> and return the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: Non-SRP authentication flow; you can pass in the USERNAME and PASSWORD directly if the flow is enabled for calling the app client.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code>: Admin-based user password authentication. This replaces the <code>ADMIN_NO_SRP_AUTH</code> authentication flow. In this flow, Amazon Cognito receives the password in the request instead of using the SRP process to verify passwords.</p> </li> </ul>',
    ),
  ),
  'AuthParameters?': type(AuthParametersTypeSchema).and(
    type('unknown').describe(
      '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>ADMIN_USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminInitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminInitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the AdminInitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminInitiateAuth</code> calls.',
    ),
  ),
  'ContextData?': type(ContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
}).describe('Initiates the authorization request, as an administrator.')

export type AdminInitiateAuthRequest = typeof AdminInitiateAuthRequestSchema.infer

export const MFAMethodNotFoundExceptionSchema = type('unknown')

export type MFAMethodNotFoundException = typeof MFAMethodNotFoundExceptionSchema.infer

export const PasswordResetRequiredExceptionSchema = type('unknown')

export type PasswordResetRequiredException = typeof PasswordResetRequiredExceptionSchema.infer

export const UserNotConfirmedExceptionSchema = type('unknown')

export type UserNotConfirmedException = typeof UserNotConfirmedExceptionSchema.infer

export const AdminLinkProviderForUserResponseSchema = type({})

export type AdminLinkProviderForUserResponse = typeof AdminLinkProviderForUserResponseSchema.infer

export const AdminLinkProviderForUserRequestSchema = type({
  UserPoolId: type(StringTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  DestinationUser: type(ProviderUserIdentifierTypeSchema).and(
    type('unknown').describe(
      "<p>The existing user in the user pool that you want to assign to the external IdP user account. This user can be a local (Username + Password) Amazon Cognito user pools user or a federated user (for example, a SAML or Facebook user). If the user doesn't exist, Amazon Cognito generates an exception. Amazon Cognito returns this user when the new user (with the linked IdP attribute) signs in.</p> <p>For a native username + password user, the <code>ProviderAttributeValue</code> for the <code>DestinationUser</code> should be the username in the user pool. For a federated user, it should be the provider-specific <code>user_id</code>.</p> <p>The <code>ProviderAttributeName</code> of the <code>DestinationUser</code> is ignored.</p> <p>The <code>ProviderName</code> should be set to <code>Cognito</code> for users in Cognito user pools.</p> <important> <p>All attributes in the DestinationUser profile must be mutable. If you have assigned the user any immutable custom attributes, the operation won't succeed.</p> </important>",
    ),
  ),
  SourceUser: type(ProviderUserIdentifierTypeSchema).and(
    type('unknown').describe(
      "<p>An external IdP account for a user who doesn't exist yet in the user pool. This user must be a federated user (for example, a SAML or Facebook user), not another native user.</p> <p>If the <code>SourceUser</code> is using a federated social IdP, such as Facebook, Google, or Login with Amazon, you must set the <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>. For social IdPs, the <code>ProviderName</code> will be <code>Facebook</code>, <code>Google</code>, or <code>LoginWithAmazon</code>, and Amazon Cognito will automatically parse the Facebook, Google, and Login with Amazon tokens for <code>id</code>, <code>sub</code>, and <code>user_id</code>, respectively. The <code>ProviderAttributeValue</code> for the user must be the same value as the <code>id</code>, <code>sub</code>, or <code>user_id</code> value found in the social IdP token.</p> <p/> <p>For OIDC, the <code>ProviderAttributeName</code> can be any value that matches a claim in the ID token, or that your app retrieves from the <code>userInfo</code> endpoint. You must map the claim to a user pool attribute in your IdP configuration, and set the user pool attribute name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For SAML, the <code>ProviderAttributeName</code> can be any value that matches a claim in the SAML assertion. To link SAML users based on the subject of the SAML assertion, map the subject to a claim through the SAML IdP and set that claim name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For both OIDC and SAML users, when you set <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>, Amazon Cognito will automatically parse the default unique identifier found in the subject from the IdP token.</p>",
    ),
  ),
})

export type AdminLinkProviderForUserRequest = typeof AdminLinkProviderForUserRequestSchema.infer

export const DeviceListTypeSchema = type(DeviceTypeSchema).array()

export type DeviceListType = typeof DeviceListTypeSchema.infer

export const SearchPaginationTokenTypeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type SearchPaginationTokenType = typeof SearchPaginationTokenTypeSchema.infer

export const AdminListDevicesResponseSchema = type({
  'Devices?': type(DeviceListTypeSchema).and(
    type('unknown').describe('The devices in the list of devices response.'),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe('The pagination token.'),
  ),
}).describe("Lists the device's response, as an administrator.")

export type AdminListDevicesResponse = typeof AdminListDevicesResponseSchema.infer

export const QueryLimitTypeSchema = type('number.integer >= 0 & number.integer <= 60')

export type QueryLimitType = typeof QueryLimitTypeSchema.infer

export const AdminListDevicesRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user name.')),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('The limit of the devices request.'),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe('The pagination token.'),
  ),
}).describe('Represents the request to list devices, as an administrator.')

export type AdminListDevicesRequest = typeof AdminListDevicesRequestSchema.infer

export const DescriptionTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type DescriptionType = typeof DescriptionTypeSchema.infer

export const ArnTypeSchema = type('string')
  .and(
    /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:([\w+=\/,.@-]*)?:[0-9]+:[\w+=\/,.@-]+(:[\w+=\/,.@-]+)?(:[\w+=\/,.@-]+)?/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ArnType = typeof ArnTypeSchema.infer

export const PrecedenceTypeSchema = type('number.integer >= 0')

export type PrecedenceType = typeof PrecedenceTypeSchema.infer

export const GroupTypeSchema = type({
  'GroupName?': type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('A string containing the description of the group.'),
  ),
  'RoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The role Amazon Resource Name (ARN) for the group.'),
  ),
  'Precedence?': type(PrecedenceTypeSchema).and(
    type('unknown').describe(
      "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher ornull <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null.</p>",
    ),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
}).describe('The group type.')

export type GroupType = typeof GroupTypeSchema.infer

export const GroupListTypeSchema = type(GroupTypeSchema).array()

export type GroupListType = typeof GroupListTypeSchema.infer

export const PaginationKeySchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type PaginationKey = typeof PaginationKeySchema.infer

export const AdminListGroupsForUserResponseSchema = type({
  'Groups?': type(GroupListTypeSchema).and(
    type('unknown').describe('The groups that the user belongs to.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type AdminListGroupsForUserResponse = typeof AdminListGroupsForUserResponseSchema.infer

export const AdminListGroupsForUserRequestSchema = type({
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The username for the user.')),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('The limit of the request to list groups.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type AdminListGroupsForUserRequest = typeof AdminListGroupsForUserRequestSchema.infer

export const EventTypeSchema = type(
  "'SignIn' | 'SignUp' | 'ForgotPassword' | 'PasswordChange' | 'ResendCode'",
)

export type EventType = typeof EventTypeSchema.infer

export const EventResponseTypeSchema = type("'Pass' | 'Fail' | 'InProgress'")

export type EventResponseType = typeof EventResponseTypeSchema.infer

export const RiskDecisionTypeSchema = type("'NoRisk' | 'AccountTakeover' | 'Block'")

export type RiskDecisionType = typeof RiskDecisionTypeSchema.infer

export const RiskLevelTypeSchema = type("'Low' | 'Medium' | 'High'")

export type RiskLevelType = typeof RiskLevelTypeSchema.infer

export const WrappedBooleanTypeSchema = type('boolean')

export type WrappedBooleanType = typeof WrappedBooleanTypeSchema.infer

export const EventRiskTypeSchema = type({
  'RiskDecision?': type(RiskDecisionTypeSchema).and(type('unknown').describe('The risk decision.')),
  'RiskLevel?': type(RiskLevelTypeSchema).and(type('unknown').describe('The risk level.')),
  'CompromisedCredentialsDetected?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      'Indicates whether compromised credentials were detected during an authentication event.',
    ),
  ),
}).describe('The event risk type.')

export type EventRiskType = typeof EventRiskTypeSchema.infer

export const ChallengeNameSchema = type("'Password' | 'Mfa'")

export type ChallengeName = typeof ChallengeNameSchema.infer

export const ChallengeResponseSchema = type("'Success' | 'Failure'")

export type ChallengeResponse = typeof ChallengeResponseSchema.infer

export const ChallengeResponseTypeSchema = type({
  'ChallengeName?': type(ChallengeNameSchema).and(type('unknown').describe('The challenge name.')),
  'ChallengeResponse?': type(ChallengeResponseSchema).and(
    type('unknown').describe('The challenge response.'),
  ),
}).describe('The challenge response type.')

export type ChallengeResponseType = typeof ChallengeResponseTypeSchema.infer

export const ChallengeResponseListTypeSchema = type(ChallengeResponseTypeSchema).array()

export type ChallengeResponseListType = typeof ChallengeResponseListTypeSchema.infer

export const EventContextDataTypeSchema = type({
  'IpAddress?': type(StringTypeSchema).and(
    type('unknown').describe("The source IP address of your user's device."),
  ),
  'DeviceName?': type(StringTypeSchema).and(type('unknown').describe("The user's device name.")),
  'Timezone?': type(StringTypeSchema).and(type('unknown').describe("The user's time zone.")),
  'City?': type(StringTypeSchema).and(type('unknown').describe("The user's city.")),
  'Country?': type(StringTypeSchema).and(type('unknown').describe("The user's country.")),
}).describe('Specifies the user context data captured at the time of an event request.')

export type EventContextDataType = typeof EventContextDataTypeSchema.infer

export const FeedbackValueTypeSchema = type("'Valid' | 'Invalid'")

export type FeedbackValueType = typeof FeedbackValueTypeSchema.infer

export const EventFeedbackTypeSchema = type({
  FeedbackValue: type(FeedbackValueTypeSchema).and(
    type('unknown').describe(
      "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
    ),
  ),
  Provider: type(StringTypeSchema).and(type('unknown').describe('The provider.')),
  'FeedbackDate?': type(DateTypeSchema).and(type('unknown').describe('The event feedback date.')),
}).describe('Specifies the event feedback type.')

export type EventFeedbackType = typeof EventFeedbackTypeSchema.infer

export const AuthEventTypeSchema = type({
  'EventId?': type(StringTypeSchema).and(type('unknown').describe('The event ID.')),
  'EventType?': type(EventTypeSchema).and(type('unknown').describe('The event type.')),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
  'EventResponse?': type(EventResponseTypeSchema).and(
    type('unknown').describe('The event response.'),
  ),
  'EventRisk?': type(EventRiskTypeSchema).and(type('unknown').describe('The event risk.')),
  'ChallengeResponses?': type(ChallengeResponseListTypeSchema).and(
    type('unknown').describe('The challenge responses.'),
  ),
  'EventContextData?': type(EventContextDataTypeSchema).and(
    type('unknown').describe(
      'The user context data captured at the time of an event request. This value provides additional information about the client from which event the request is received.',
    ),
  ),
  'EventFeedback?': type(EventFeedbackTypeSchema).and(
    type('unknown').describe(
      'A flag specifying the user feedback captured at the time of an event request is good or bad. ',
    ),
  ),
}).describe('The authentication event type.')

export type AuthEventType = typeof AuthEventTypeSchema.infer

export const AuthEventsTypeSchema = type(AuthEventTypeSchema).array()

export type AuthEventsType = typeof AuthEventsTypeSchema.infer

export const AdminListUserAuthEventsResponseSchema = type({
  'AuthEvents?': type(AuthEventsTypeSchema).and(
    type('unknown').describe(
      'The response object. It includes the <code>EventID</code>, <code>EventType</code>, <code>CreationDate</code>, <code>EventRisk</code>, and <code>EventResponse</code>.',
    ),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
})

export type AdminListUserAuthEventsResponse = typeof AdminListUserAuthEventsResponseSchema.infer

export const AdminListUserAuthEventsRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user pool username or an alias.'),
  ),
  'MaxResults?': type(QueryLimitTypeSchema).and(
    type('unknown').describe(
      "The maximum number of authentication events to return. Returns 60 events if you set <code>MaxResults</code> to 0, or if you don't include a <code>MaxResults</code> parameter.",
    ),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
})

export type AdminListUserAuthEventsRequest = typeof AdminListUserAuthEventsRequestSchema.infer

export const UserPoolAddOnNotEnabledExceptionSchema = type('unknown')

export type UserPoolAddOnNotEnabledException = typeof UserPoolAddOnNotEnabledExceptionSchema.infer

export const AdminRemoveUserFromGroupRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The username for the user.')),
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The group name.')),
})

export type AdminRemoveUserFromGroupRequest = typeof AdminRemoveUserFromGroupRequestSchema.infer

export const AdminResetUserPasswordResponseSchema = type({}).describe(
  'Represents the response from the server to reset a user password as an administrator.',
)

export type AdminResetUserPasswordResponse = typeof AdminResetUserPasswordResponseSchema.infer

export const AdminResetUserPasswordRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      "The user pool ID for the user pool where you want to reset the user's password.",
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user whose password you want to reset.'),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminResetUserPassword API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminResetUserPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe("Represents the request to reset a user's password as an administrator.")

export type AdminResetUserPasswordRequest = typeof AdminResetUserPasswordRequestSchema.infer

export const InvalidEmailRoleAccessPolicyExceptionSchema = type('unknown')

export type InvalidEmailRoleAccessPolicyException =
  typeof InvalidEmailRoleAccessPolicyExceptionSchema.infer

export const AdminRespondToAuthChallengeResponseSchema = type({
  'ChallengeName?': type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      'The name of the challenge. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
    ),
  ),
  'ChallengeParameters?': type(ChallengeParametersTypeSchema).and(
    type('unknown').describe(
      'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
    ),
  ),
  'AuthenticationResult?': type(AuthenticationResultTypeSchema).and(
    type('unknown').describe(
      'The result returned by the server in response to the authentication request.',
    ),
  ),
}).describe('Responds to the authentication challenge, as an administrator.')

export type AdminRespondToAuthChallengeResponse =
  typeof AdminRespondToAuthChallengeResponseSchema.infer

export const ChallengeResponsesTypeSchema = type({ '[string]': StringTypeSchema })

export type ChallengeResponsesType = typeof ChallengeResponsesTypeSchema.infer

export const AdminRespondToAuthChallengeRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito user pool.'),
  ),
  ClientId: type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
  ChallengeName: type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
    ),
  ),
  'ChallengeResponses?': type(ChallengeResponsesTypeSchema).and(
    type('unknown').describe(
      '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when signing in with a remembered device.</p> </note> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: <code>PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). </p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>AdminInitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>The value of the <code>USERNAME</code> attribute must be the user\'s actual username, not an alias (such as an email address or phone number). To make this simpler, the <code>AdminInitiateAuth</code> response includes the actual username value in the <code>USERNAMEUSER_ID_FOR_SRP</code> attribute. This happens even if you specified an alias in your call to <code>AdminInitiateAuth</code>.</p> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. If an <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, it returns a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminRespondToAuthChallenge</code> calls.',
    ),
  ),
  'ContextData?': type(ContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminRespondToAuthChallenge API action, Amazon Cognito invokes any functions that you have assigned to the following triggers: </p> <ul> <li> <p>pre sign-up</p> </li> <li> <p>custom message</p> </li> <li> <p>post authentication</p> </li> <li> <p>user migration</p> </li> <li> <p>pre token generation</p> </li> <li> <p>define auth challenge</p> </li> <li> <p>create auth challenge</p> </li> <li> <p>verify auth challenge response</p> </li> </ul> <p>When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute that provides the data that you assigned to the ClientMetadata parameter in your AdminRespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('The request to respond to the authentication challenge, as an administrator.')

export type AdminRespondToAuthChallengeRequest =
  typeof AdminRespondToAuthChallengeRequestSchema.infer

export const CodeMismatchExceptionSchema = type('unknown')

export type CodeMismatchException = typeof CodeMismatchExceptionSchema.infer

export const ExpiredCodeExceptionSchema = type('unknown')

export type ExpiredCodeException = typeof ExpiredCodeExceptionSchema.infer

export const SoftwareTokenMFANotFoundExceptionSchema = type('unknown')

export type SoftwareTokenMFANotFoundException = typeof SoftwareTokenMFANotFoundExceptionSchema.infer

export const AdminSetUserMFAPreferenceResponseSchema = type({})

export type AdminSetUserMFAPreferenceResponse = typeof AdminSetUserMFAPreferenceResponseSchema.infer

export const SMSMfaSettingsTypeSchema = type({
  'Enabled?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether SMS text message MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
    ),
  ),
  'PreferredMfa?': type(BooleanTypeSchema).and(
    type('unknown').describe('Specifies whether SMS is the preferred MFA method.'),
  ),
}).describe(
  "The type used for enabling SMS multi-factor authentication (MFA) at the user level. Phone numbers don't need to be verified to be used for SMS MFA. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you would like MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
)

export type SMSMfaSettingsType = typeof SMSMfaSettingsTypeSchema.infer

export const SoftwareTokenMfaSettingsTypeSchema = type({
  'Enabled?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether software token MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
    ),
  ),
  'PreferredMfa?': type(BooleanTypeSchema).and(
    type('unknown').describe('Specifies whether software token MFA is the preferred MFA method.'),
  ),
}).describe(
  'The type used for enabling software token MFA at the user level. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.',
)

export type SoftwareTokenMfaSettingsType = typeof SoftwareTokenMfaSettingsTypeSchema.infer

export const AdminSetUserMFAPreferenceRequestSchema = type({
  'SMSMfaSettings?': type(SMSMfaSettingsTypeSchema).and(
    type('unknown').describe('The SMS text message MFA settings.'),
  ),
  'SoftwareTokenMfaSettings?': type(SoftwareTokenMfaSettingsTypeSchema).and(
    type('unknown').describe('The time-based one-time password software token MFA settings.'),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user pool username or alias.'),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
})

export type AdminSetUserMFAPreferenceRequest = typeof AdminSetUserMFAPreferenceRequestSchema.infer

export const AdminSetUserPasswordResponseSchema = type({})

export type AdminSetUserPasswordResponse = typeof AdminSetUserPasswordResponseSchema.infer

export const AdminSetUserPasswordRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      "The user pool ID for the user pool where you want to set the user's password.",
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user whose password you want to set.'),
  ),
  Password: type(PasswordTypeSchema).and(type('unknown').describe('The password for the user.')),
  'Permanent?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      ' <code>True</code> if the password is permanent, <code>False</code> if it is temporary.',
    ),
  ),
})

export type AdminSetUserPasswordRequest = typeof AdminSetUserPasswordRequestSchema.infer

export const AdminSetUserSettingsResponseSchema = type({}).describe(
  'Represents the response from the server to set user settings as an administrator.',
)

export type AdminSetUserSettingsResponse = typeof AdminSetUserSettingsResponseSchema.infer

export const AdminSetUserSettingsRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      "The ID of the user pool that contains the user whose options you're setting.",
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe("The user name of the user whose options you're setting."),
  ),
  MFAOptions: type(MFAOptionListTypeSchema).and(
    type('unknown').describe(
      'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
    ),
  ),
}).describe(
  'You can use this parameter to set an MFA configuration that uses the SMS delivery medium.',
)

export type AdminSetUserSettingsRequest = typeof AdminSetUserSettingsRequestSchema.infer

export const AdminUpdateAuthEventFeedbackResponseSchema = type({})

export type AdminUpdateAuthEventFeedbackResponse =
  typeof AdminUpdateAuthEventFeedbackResponseSchema.infer

export const EventIdTypeSchema = type('string')
  .and(/[\w+-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type EventIdType = typeof EventIdTypeSchema.infer

export const AdminUpdateAuthEventFeedbackRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user pool username.')),
  EventId: type(EventIdTypeSchema).and(type('unknown').describe('The authentication event ID.')),
  FeedbackValue: type(FeedbackValueTypeSchema).and(
    type('unknown').describe(
      "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
    ),
  ),
})

export type AdminUpdateAuthEventFeedbackRequest =
  typeof AdminUpdateAuthEventFeedbackRequestSchema.infer

export const AdminUpdateDeviceStatusResponseSchema = type({}).describe(
  'The status response to the request to update the device, as an administrator.',
)

export type AdminUpdateDeviceStatusResponse = typeof AdminUpdateDeviceStatusResponseSchema.infer

export const DeviceRememberedStatusTypeSchema = type("'remembered' | 'not_remembered'")

export type DeviceRememberedStatusType = typeof DeviceRememberedStatusTypeSchema.infer

export const AdminUpdateDeviceStatusRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user name.')),
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'DeviceRememberedStatus?': type(DeviceRememberedStatusTypeSchema).and(
    type('unknown').describe('The status indicating whether a device has been remembered or not.'),
  ),
}).describe('The request to update the device status, as an administrator.')

export type AdminUpdateDeviceStatusRequest = typeof AdminUpdateDeviceStatusRequestSchema.infer

export const AdminUpdateUserAttributesResponseSchema = type({}).describe(
  'Represents the response from the server for the request to update user attributes as an administrator.',
)

export type AdminUpdateUserAttributesResponse = typeof AdminUpdateUserAttributesResponseSchema.infer

export const AdminUpdateUserAttributesRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to update user attributes.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      'The user name of the user for whom you want to update user attributes.',
    ),
  ),
  UserAttributes: type(AttributeListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If your user pool requires verification before Amazon Cognito updates an attribute value that you specify in this request, Amazon Cognito doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p> <p>To update the value of an attribute that requires verification in the same API request, include the <code>email_verified</code> or <code>phone_number_verified</code> attribute, with a value of <code>true</code>. If you set the <code>email_verified</code> or <code>phone_number_verified</code> value for an <code>email</code> or <code>phone_number</code> attribute that requires verification to <code>true</code>, Amazon Cognito doesn’t send a verification message to your user.</p>',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminUpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminUpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe("Represents the request to update the user's attributes as an administrator.")

export type AdminUpdateUserAttributesRequest = typeof AdminUpdateUserAttributesRequestSchema.infer

export const AdminUserGlobalSignOutResponseSchema = type({}).describe(
  'The global sign-out response, as an administrator.',
)

export type AdminUserGlobalSignOutResponse = typeof AdminUserGlobalSignOutResponseSchema.infer

export const AdminUserGlobalSignOutRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user name.')),
}).describe('The request to sign out of all devices, as an administrator.')

export type AdminUserGlobalSignOutRequest = typeof AdminUserGlobalSignOutRequestSchema.infer

export const SecretCodeTypeSchema = type('string')
  .and(/[A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))

export type SecretCodeType = typeof SecretCodeTypeSchema.infer

export const AssociateSoftwareTokenResponseSchema = type({
  'SecretCode?': type(SecretCodeTypeSchema).and(
    type('unknown').describe(
      'A unique generated shared secret code that is used in the TOTP algorithm to generate a one-time code.',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
    ),
  ),
})

export type AssociateSoftwareTokenResponse = typeof AssociateSoftwareTokenResponseSchema.infer

export const AssociateSoftwareTokenRequestSchema = type({
  'AccessToken?': type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose software token you want to generate.',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
    ),
  ),
})

export type AssociateSoftwareTokenRequest = typeof AssociateSoftwareTokenRequestSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const ChangePasswordResponseSchema = type({}).describe(
  'The response from the server to the change password request.',
)

export type ChangePasswordResponse = typeof ChangePasswordResponseSchema.infer

export const ChangePasswordRequestSchema = type({
  PreviousPassword: type(PasswordTypeSchema).and(type('unknown').describe('The old password.')),
  ProposedPassword: type(PasswordTypeSchema).and(type('unknown').describe('The new password.')),
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose password you want to change.',
    ),
  ),
}).describe('Represents the request to change a user password.')

export type ChangePasswordRequest = typeof ChangePasswordRequestSchema.infer

export const ConfirmDeviceResponseSchema = type({
  'UserConfirmationNecessary?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Indicates whether the user confirmation must confirm the device response.',
    ),
  ),
}).describe('Confirms the device response.')

export type ConfirmDeviceResponse = typeof ConfirmDeviceResponseSchema.infer

export const DeviceSecretVerifierConfigTypeSchema = type({
  'PasswordVerifier?': type(StringTypeSchema).and(
    type('unknown').describe('The password verifier.'),
  ),
  'Salt?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The <a href="https://en.wikipedia.org/wiki/Salt_(cryptography)">salt</a> ',
    ),
  ),
}).describe('The device verifier against which it is authenticated.')

export type DeviceSecretVerifierConfigType = typeof DeviceSecretVerifierConfigTypeSchema.infer

export const DeviceNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DeviceNameType = typeof DeviceNameTypeSchema.infer

export const ConfirmDeviceRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose device you want to confirm.',
    ),
  ),
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'DeviceSecretVerifierConfig?': type(DeviceSecretVerifierConfigTypeSchema).and(
    type('unknown').describe('The configuration of the device secret verifier.'),
  ),
  'DeviceName?': type(DeviceNameTypeSchema).and(type('unknown').describe('The device name.')),
}).describe('Confirms the device request.')

export type ConfirmDeviceRequest = typeof ConfirmDeviceRequestSchema.infer

export const ConfirmForgotPasswordResponseSchema = type({}).describe(
  "The response from the server that results from a user's request to retrieve a forgotten password.",
)

export type ConfirmForgotPasswordResponse = typeof ConfirmForgotPasswordResponseSchema.infer

export const SecretHashTypeSchema = type('string')
  .and(/[\w+=\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SecretHashType = typeof SecretHashTypeSchema.infer

export const ConfirmationCodeTypeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ConfirmationCodeType = typeof ConfirmationCodeTypeSchema.infer

export const UserContextDataTypeSchema = type({
  'IpAddress?': type(StringTypeSchema).and(
    type('unknown').describe("The source IP address of your user's device."),
  ),
  'EncodedData?': type(StringTypeSchema).and(
    type('unknown').describe(
      'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
    ),
  ),
}).describe(
  "Contextual data, such as the user's device fingerprint, IP address, or location, used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.",
)

export type UserContextDataType = typeof UserContextDataTypeSchema.infer

export const ConfirmForgotPasswordRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The app client ID of the app associated with the user pool.'),
  ),
  'SecretHash?': type(SecretHashTypeSchema).and(
    type('unknown').describe(
      'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message. For more information about <code>SecretHash</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      'The user name of the user for whom you want to enter a code to retrieve a forgotten password.',
    ),
  ),
  ConfirmationCode: type(ConfirmationCodeTypeSchema).and(
    type('unknown').describe(
      'The confirmation code from your user\'s request to reset their password. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ForgotPassword.html">ForgotPassword</a>.',
    ),
  ),
  Password: type(PasswordTypeSchema).and(
    type('unknown').describe('The new password that your user wants to set.'),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmForgotPassword</code> calls.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmForgotPassword API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('The request representing the confirmation for a password reset.')

export type ConfirmForgotPasswordRequest = typeof ConfirmForgotPasswordRequestSchema.infer

export const ConfirmSignUpResponseSchema = type({}).describe(
  'Represents the response from the server for the registration confirmation.',
)

export type ConfirmSignUpResponse = typeof ConfirmSignUpResponseSchema.infer

export const ConfirmSignUpRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the app client associated with the user pool.'),
  ),
  'SecretHash?': type(SecretHashTypeSchema).and(
    type('unknown').describe(
      'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user whose registration you want to confirm.'),
  ),
  ConfirmationCode: type(ConfirmationCodeTypeSchema).and(
    type('unknown').describe(
      "The confirmation code sent by a user's request to confirm registration.",
    ),
  ),
  'ForceAliasCreation?': type(ForceAliasCreationSchema).and(
    type('unknown').describe(
      'Boolean to be specified to force user confirmation irrespective of existing alias. By default set to <code>False</code>. If this parameter is set to <code>True</code> and the phone number/email used for sign up confirmation already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user being confirmed. If set to <code>False</code>, the API will throw an <b>AliasExistsException</b> error.',
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmSignUp</code> calls.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmSignUp API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmSignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to confirm registration of a user.')

export type ConfirmSignUpRequest = typeof ConfirmSignUpRequestSchema.infer

export const CreateGroupResponseSchema = type({
  'Group?': type(GroupTypeSchema).and(type('unknown').describe('The group object for the group.')),
})

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const CreateGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe('The name of the group. Must be unique.'),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('A string containing the description of the group.'),
  ),
  'RoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe('The role Amazon Resource Name (ARN) for the group.'),
  ),
  'Precedence?': type(PrecedenceTypeSchema).and(
    type('unknown').describe(
      "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher or null <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null. The maximum <code>Precedence</code> value is <code>2^31-1</code>.</p>",
    ),
  ),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const GroupExistsExceptionSchema = type('unknown')

export type GroupExistsException = typeof GroupExistsExceptionSchema.infer

export const IdentityProviderTypeTypeSchema = type(
  "'SAML' | 'Facebook' | 'Google' | 'LoginWithAmazon' | 'SignInWithApple' | 'OIDC'",
)

export type IdentityProviderTypeType = typeof IdentityProviderTypeTypeSchema.infer

export const ProviderDetailsTypeSchema = type({ '[string]': StringTypeSchema })

export type ProviderDetailsType = typeof ProviderDetailsTypeSchema.infer

export const AttributeMappingTypeSchema = type({ '[string]': StringTypeSchema })

export type AttributeMappingType = typeof AttributeMappingTypeSchema.infer

export const IdpIdentifierTypeSchema = type('string')
  .and(/[\w\s+=.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type IdpIdentifierType = typeof IdpIdentifierTypeSchema.infer

export const IdpIdentifiersListTypeSchema = type(type(IdpIdentifierTypeSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type IdpIdentifiersListType = typeof IdpIdentifiersListTypeSchema.infer

export const IdentityProviderTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'ProviderName?': type(ProviderNameTypeSchema).and(type('unknown').describe('The IdP name.')),
  'ProviderType?': type(IdentityProviderTypeTypeSchema).and(
    type('unknown').describe('The IdP type.'),
  ),
  'ProviderDetails?': type(ProviderDetailsTypeSchema).and(
    type('unknown').describe(
      "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> <p> <i>You can submit a private_key when you add or update an IdP. Describe operations don't return the private key.</i> </p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OIDC providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
    ),
  ),
  'AttributeMapping?': type(AttributeMappingTypeSchema).and(
    type('unknown').describe(
      'A mapping of IdP attributes to standard and custom user pool attributes.',
    ),
  ),
  'IdpIdentifiers?': type(IdpIdentifiersListTypeSchema).and(
    type('unknown').describe('A list of IdP identifiers.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
}).describe('A container for information about an IdP.')

export type IdentityProviderType = typeof IdentityProviderTypeSchema.infer

export const CreateIdentityProviderResponseSchema = type({
  IdentityProvider: type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The newly created IdP object.'),
  ),
})

export type CreateIdentityProviderResponse = typeof CreateIdentityProviderResponseSchema.infer

export const ProviderNameTypeV1Schema = type('string')
  .and(/[^_][\p{L}\p{M}\p{S}\p{N}\p{P}][^_]+/u)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ProviderNameTypeV1 = typeof ProviderNameTypeV1Schema.infer

export const CreateIdentityProviderRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  ProviderName: type(ProviderNameTypeV1Schema).and(type('unknown').describe('The IdP name.')),
  ProviderType: type(IdentityProviderTypeTypeSchema).and(type('unknown').describe('The IdP type.')),
  ProviderDetails: type(ProviderDetailsTypeSchema).and(
    type('unknown').describe(
      "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OpenID Connect (OIDC) providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
    ),
  ),
  'AttributeMapping?': type(AttributeMappingTypeSchema).and(
    type('unknown').describe(
      'A mapping of IdP attributes to standard and custom user pool attributes.',
    ),
  ),
  'IdpIdentifiers?': type(IdpIdentifiersListTypeSchema).and(
    type('unknown').describe('A list of IdP identifiers.'),
  ),
})

export type CreateIdentityProviderRequest = typeof CreateIdentityProviderRequestSchema.infer

export const DuplicateProviderExceptionSchema = type('unknown')

export type DuplicateProviderException = typeof DuplicateProviderExceptionSchema.infer

export const ResourceServerIdentifierTypeSchema = type('string')
  .and(/[\x21\x23-\x5B\x5D-\x7E]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceServerIdentifierType = typeof ResourceServerIdentifierTypeSchema.infer

export const ResourceServerNameTypeSchema = type('string')
  .and(/[\w\s+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceServerNameType = typeof ResourceServerNameTypeSchema.infer

export const ResourceServerScopeNameTypeSchema = type('string')
  .and(/[\x21\x23-\x2E\x30-\x5B\x5D-\x7E]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceServerScopeNameType = typeof ResourceServerScopeNameTypeSchema.infer

export const ResourceServerScopeDescriptionTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceServerScopeDescriptionType =
  typeof ResourceServerScopeDescriptionTypeSchema.infer

export const ResourceServerScopeTypeSchema = type({
  ScopeName: type(ResourceServerScopeNameTypeSchema).and(
    type('unknown').describe('The name of the scope.'),
  ),
  ScopeDescription: type(ResourceServerScopeDescriptionTypeSchema).and(
    type('unknown').describe('A description of the scope.'),
  ),
}).describe('A resource server scope.')

export type ResourceServerScopeType = typeof ResourceServerScopeTypeSchema.infer

export const ResourceServerScopeListTypeSchema = type(
  type(ResourceServerScopeTypeSchema).array(),
).and(type('unknown[] <= 100'))

export type ResourceServerScopeListType = typeof ResourceServerScopeListTypeSchema.infer

export const ResourceServerTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool that hosts the resource server.'),
  ),
  'Identifier?': type(ResourceServerIdentifierTypeSchema).and(
    type('unknown').describe('The identifier for the resource server.'),
  ),
  'Name?': type(ResourceServerNameTypeSchema).and(
    type('unknown').describe('The name of the resource server.'),
  ),
  'Scopes?': type(ResourceServerScopeListTypeSchema).and(
    type('unknown').describe('A list of scopes that are defined for the resource server.'),
  ),
}).describe('A container for information about a resource server for a user pool.')

export type ResourceServerType = typeof ResourceServerTypeSchema.infer

export const CreateResourceServerResponseSchema = type({
  ResourceServer: type(ResourceServerTypeSchema).and(
    type('unknown').describe('The newly created resource server.'),
  ),
})

export type CreateResourceServerResponse = typeof CreateResourceServerResponseSchema.infer

export const CreateResourceServerRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  Identifier: type(ResourceServerIdentifierTypeSchema).and(
    type('unknown').describe(
      'A unique resource server identifier for the resource server. This could be an HTTPS endpoint where the resource server is located, such as <code>https://my-weather-api.example.com</code>.',
    ),
  ),
  Name: type(ResourceServerNameTypeSchema).and(
    type('unknown').describe('A friendly name for the resource server.'),
  ),
  'Scopes?': type(ResourceServerScopeListTypeSchema).and(
    type('unknown').describe(
      'A list of scopes. Each scope is a key-value map with the keys <code>name</code> and <code>description</code>.',
    ),
  ),
})

export type CreateResourceServerRequest = typeof CreateResourceServerRequestSchema.infer

export const UserImportJobNameTypeSchema = type('string')
  .and(/[\w\s+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserImportJobNameType = typeof UserImportJobNameTypeSchema.infer

export const UserImportJobIdTypeSchema = type('string')
  .and(/import-[0-9a-zA-Z-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type UserImportJobIdType = typeof UserImportJobIdTypeSchema.infer

export const PreSignedUrlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PreSignedUrlType = typeof PreSignedUrlTypeSchema.infer

export const UserImportJobStatusTypeSchema = type(
  "'Created' | 'Pending' | 'InProgress' | 'Stopping' | 'Expired' | 'Stopped' | 'Failed' | 'Succeeded'",
)

export type UserImportJobStatusType = typeof UserImportJobStatusTypeSchema.infer

export const LongTypeSchema = type('number.integer')

export type LongType = typeof LongTypeSchema.infer

export const CompletionMessageTypeSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CompletionMessageType = typeof CompletionMessageTypeSchema.infer

export const UserImportJobTypeSchema = type({
  'JobName?': type(UserImportJobNameTypeSchema).and(
    type('unknown').describe('The job name for the user import job.'),
  ),
  'JobId?': type(UserImportJobIdTypeSchema).and(
    type('unknown').describe('The job ID for the user import job.'),
  ),
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  'PreSignedUrl?': type(PreSignedUrlTypeSchema).and(
    type('unknown').describe('The pre-signed URL to be used to upload the <code>.csv</code> file.'),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
  'StartDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the user import job was started.'),
  ),
  'CompletionDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the user import job was completed.'),
  ),
  'Status?': type(UserImportJobStatusTypeSchema).and(
    type('unknown').describe(
      "<p>The status of the user import job. One of the following:</p> <ul> <li> <p> <code>Created</code> - The job was created but not started.</p> </li> <li> <p> <code>Pending</code> - A transition state. You have started the job, but it has not begun importing users yet.</p> </li> <li> <p> <code>InProgress</code> - The job has started, and users are being imported.</p> </li> <li> <p> <code>Stopping</code> - You have stopped the job, but the job has not stopped importing users yet.</p> </li> <li> <p> <code>Stopped</code> - You have stopped the job, and the job has stopped importing users.</p> </li> <li> <p> <code>Succeeded</code> - The job has completed successfully.</p> </li> <li> <p> <code>Failed</code> - The job has stopped due to an error.</p> </li> <li> <p> <code>Expired</code> - You created a job, but did not start the job within 24-48 hours. All data associated with the job was deleted, and the job can't be started.</p> </li> </ul>",
    ),
  ),
  'CloudWatchLogsRoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The role Amazon Resource Name (ARN) for the Amazon CloudWatch Logging role for the user import job. For more information, see "Creating the CloudWatch Logs IAM Role" in the Amazon Cognito Developer Guide.',
    ),
  ),
  'ImportedUsers?': type(LongTypeSchema).and(
    type('unknown').describe('The number of users that were successfully imported.'),
  ),
  'SkippedUsers?': type(LongTypeSchema).and(
    type('unknown').describe('The number of users that were skipped.'),
  ),
  'FailedUsers?': type(LongTypeSchema).and(
    type('unknown').describe("The number of users that couldn't be imported."),
  ),
  'CompletionMessage?': type(CompletionMessageTypeSchema).and(
    type('unknown').describe('The message returned when the user import job is completed.'),
  ),
}).describe('The user import job type.')

export type UserImportJobType = typeof UserImportJobTypeSchema.infer

export const CreateUserImportJobResponseSchema = type({
  'UserImportJob?': type(UserImportJobTypeSchema).and(
    type('unknown').describe('The job object that represents the user import job.'),
  ),
}).describe('Represents the response from the server to the request to create the user import job.')

export type CreateUserImportJobResponse = typeof CreateUserImportJobResponseSchema.infer

export const CreateUserImportJobRequestSchema = type({
  JobName: type(UserImportJobNameTypeSchema).and(
    type('unknown').describe('The job name for the user import job.'),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  CloudWatchLogsRoleArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The role ARN for the Amazon CloudWatch Logs Logging role for the user import job.',
    ),
  ),
}).describe('Represents the request to create the user import job.')

export type CreateUserImportJobRequest = typeof CreateUserImportJobRequestSchema.infer

export const UserPoolNameTypeSchema = type('string')
  .and(/[\w\s+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserPoolNameType = typeof UserPoolNameTypeSchema.infer

export const PasswordPolicyMinLengthTypeSchema = type('number.integer >= 6 & number.integer <= 99')

export type PasswordPolicyMinLengthType = typeof PasswordPolicyMinLengthTypeSchema.infer

export const TemporaryPasswordValidityDaysTypeSchema = type(
  'number.integer >= 0 & number.integer <= 365',
)

export type TemporaryPasswordValidityDaysType = typeof TemporaryPasswordValidityDaysTypeSchema.infer

export const PasswordPolicyTypeSchema = type({
  'MinimumLength?': type(PasswordPolicyMinLengthTypeSchema).and(
    type('unknown').describe(
      "The minimum length of the password in the policy that you have set. This value can't be less than 6.",
    ),
  ),
  'RequireUppercase?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'In the password policy that you have set, refers to whether you have required users to use at least one uppercase letter in their password.',
    ),
  ),
  'RequireLowercase?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'In the password policy that you have set, refers to whether you have required users to use at least one lowercase letter in their password.',
    ),
  ),
  'RequireNumbers?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'In the password policy that you have set, refers to whether you have required users to use at least one number in their password.',
    ),
  ),
  'RequireSymbols?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'In the password policy that you have set, refers to whether you have required users to use at least one symbol in their password.',
    ),
  ),
  'TemporaryPasswordValidityDays?': type(TemporaryPasswordValidityDaysTypeSchema).and(
    type('unknown').describe(
      "<p>The number of days a temporary password is valid in the password policy. If the user doesn't sign in during this time, an administrator must reset their password.</p> <note> <p>When you set <code>TemporaryPasswordValidityDays</code> for a user pool, you can no longer set a value for the legacy <code>UnusedAccountValidityDays</code> parameter in that user pool.</p> </note>",
    ),
  ),
}).describe('The password policy type.')

export type PasswordPolicyType = typeof PasswordPolicyTypeSchema.infer

export const UserPoolPolicyTypeSchema = type({
  'PasswordPolicy?': type(PasswordPolicyTypeSchema).and(
    type('unknown').describe('The password policy.'),
  ),
}).describe('The policy associated with a user pool.')

export type UserPoolPolicyType = typeof UserPoolPolicyTypeSchema.infer

export const DeletionProtectionTypeSchema = type("'ACTIVE' | 'INACTIVE'")

export type DeletionProtectionType = typeof DeletionProtectionTypeSchema.infer

export const CustomSMSSenderLambdaVersionTypeSchema = type("'V1_0'")

export type CustomSMSSenderLambdaVersionType = typeof CustomSMSSenderLambdaVersionTypeSchema.infer

export const CustomSMSLambdaVersionConfigTypeSchema = type({
  LambdaVersion: type(CustomSMSSenderLambdaVersionTypeSchema).and(
    type('unknown').describe(
      'Signature of the "request" attribute in the "event" information that Amazon Cognito passes to your custom SMS Lambda function. The only supported value is <code>V1_0</code>.',
    ),
  ),
  LambdaArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send SMS notifications to users.',
    ),
  ),
}).describe('A custom SMS sender Lambda configuration type.')

export type CustomSMSLambdaVersionConfigType = typeof CustomSMSLambdaVersionConfigTypeSchema.infer

export const CustomEmailSenderLambdaVersionTypeSchema = type("'V1_0'")

export type CustomEmailSenderLambdaVersionType =
  typeof CustomEmailSenderLambdaVersionTypeSchema.infer

export const CustomEmailLambdaVersionConfigTypeSchema = type({
  LambdaVersion: type(CustomEmailSenderLambdaVersionTypeSchema).and(
    type('unknown').describe(
      'Signature of the "request" attribute in the "event" information Amazon Cognito passes to your custom email Lambda function. The only supported value is <code>V1_0</code>.',
    ),
  ),
  LambdaArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send email notifications to users.',
    ),
  ),
}).describe('A custom email sender Lambda configuration type.')

export type CustomEmailLambdaVersionConfigType =
  typeof CustomEmailLambdaVersionConfigTypeSchema.infer

export const LambdaConfigTypeSchema = type({
  'PreSignUp?': type(ArnTypeSchema).and(
    type('unknown').describe('A pre-registration Lambda trigger.'),
  ),
  'CustomMessage?': type(ArnTypeSchema).and(
    type('unknown').describe('A custom Message Lambda trigger.'),
  ),
  'PostConfirmation?': type(ArnTypeSchema).and(
    type('unknown').describe('A post-confirmation Lambda trigger.'),
  ),
  'PreAuthentication?': type(ArnTypeSchema).and(
    type('unknown').describe('A pre-authentication Lambda trigger.'),
  ),
  'PostAuthentication?': type(ArnTypeSchema).and(
    type('unknown').describe('A post-authentication Lambda trigger.'),
  ),
  'DefineAuthChallenge?': type(ArnTypeSchema).and(
    type('unknown').describe('Defines the authentication challenge.'),
  ),
  'CreateAuthChallenge?': type(ArnTypeSchema).and(
    type('unknown').describe('Creates an authentication challenge.'),
  ),
  'VerifyAuthChallengeResponse?': type(ArnTypeSchema).and(
    type('unknown').describe('Verifies the authentication challenge response.'),
  ),
  'PreTokenGeneration?': type(ArnTypeSchema).and(
    type('unknown').describe('A Lambda trigger that is invoked before token generation.'),
  ),
  'UserMigration?': type(ArnTypeSchema).and(
    type('unknown').describe('The user migration Lambda config type.'),
  ),
  'CustomSMSSender?': type(CustomSMSLambdaVersionConfigTypeSchema).and(
    type('unknown').describe('A custom SMS sender Lambda trigger.'),
  ),
  'CustomEmailSender?': type(CustomEmailLambdaVersionConfigTypeSchema).and(
    type('unknown').describe('A custom email sender Lambda trigger.'),
  ),
  'KMSKeyID?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an <a href="/kms/latest/developerguide/concepts.html#master_keys">KMS key</a>. Amazon Cognito uses the key to encrypt codes and temporary passwords sent to <code>CustomEmailSender</code> and <code>CustomSMSSender</code>.',
    ),
  ),
}).describe('Specifies the configuration for Lambda triggers.')

export type LambdaConfigType = typeof LambdaConfigTypeSchema.infer

export const StatusTypeSchema = type("'Enabled' | 'Disabled'")

export type StatusType = typeof StatusTypeSchema.infer

export const SchemaAttributesListTypeSchema = type(type(SchemaAttributeTypeSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type SchemaAttributesListType = typeof SchemaAttributesListTypeSchema.infer

export const VerifiedAttributeTypeSchema = type("'phone_number' | 'email'")

export type VerifiedAttributeType = typeof VerifiedAttributeTypeSchema.infer

export const VerifiedAttributesListTypeSchema = type(VerifiedAttributeTypeSchema).array()

export type VerifiedAttributesListType = typeof VerifiedAttributesListTypeSchema.infer

export const AliasAttributeTypeSchema = type("'phone_number' | 'email' | 'preferred_username'")

export type AliasAttributeType = typeof AliasAttributeTypeSchema.infer

export const AliasAttributesListTypeSchema = type(AliasAttributeTypeSchema).array()

export type AliasAttributesListType = typeof AliasAttributesListTypeSchema.infer

export const UsernameAttributeTypeSchema = type("'phone_number' | 'email'")

export type UsernameAttributeType = typeof UsernameAttributeTypeSchema.infer

export const UsernameAttributesListTypeSchema = type(UsernameAttributeTypeSchema).array()

export type UsernameAttributesListType = typeof UsernameAttributesListTypeSchema.infer

export const SmsVerificationMessageTypeSchema = type('string')
  .and(/.*\{####\}.*/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type SmsVerificationMessageType = typeof SmsVerificationMessageTypeSchema.infer

export const EmailVerificationMessageTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{####\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type EmailVerificationMessageType = typeof EmailVerificationMessageTypeSchema.infer

export const EmailVerificationSubjectTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type EmailVerificationSubjectType = typeof EmailVerificationSubjectTypeSchema.infer

export const EmailVerificationMessageByLinkTypeSchema = type('string')
  .and(
    /[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{##[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*##\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u,
  )
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type EmailVerificationMessageByLinkType =
  typeof EmailVerificationMessageByLinkTypeSchema.infer

export const EmailVerificationSubjectByLinkTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type EmailVerificationSubjectByLinkType =
  typeof EmailVerificationSubjectByLinkTypeSchema.infer

export const DefaultEmailOptionTypeSchema = type("'CONFIRM_WITH_LINK' | 'CONFIRM_WITH_CODE'")

export type DefaultEmailOptionType = typeof DefaultEmailOptionTypeSchema.infer

export const VerificationMessageTemplateTypeSchema = type({
  'SmsMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'The template for SMS messages that Amazon Cognito sends to your users.',
    ),
  ),
  'EmailMessage?': type(EmailVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'The template for email messages that Amazon Cognito sends to your users. You can set an <code>EmailMessage</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
    ),
  ),
  'EmailSubject?': type(EmailVerificationSubjectTypeSchema).and(
    type('unknown').describe(
      'The subject line for the email message template. You can set an <code>EmailSubject</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
    ),
  ),
  'EmailMessageByLink?': type(EmailVerificationMessageByLinkTypeSchema).and(
    type('unknown').describe(
      'The email message template for sending a confirmation link to the user. You can set an <code>EmailMessageByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
    ),
  ),
  'EmailSubjectByLink?': type(EmailVerificationSubjectByLinkTypeSchema).and(
    type('unknown').describe(
      'The subject line for the email message template for sending a confirmation link to the user. You can set an <code>EmailSubjectByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
    ),
  ),
  'DefaultEmailOption?': type(DefaultEmailOptionTypeSchema).and(
    type('unknown').describe('The default email option.'),
  ),
}).describe('The template for verification messages.')

export type VerificationMessageTemplateType = typeof VerificationMessageTemplateTypeSchema.infer

export const AttributesRequireVerificationBeforeUpdateTypeSchema = type(
  VerifiedAttributeTypeSchema,
).array()

export type AttributesRequireVerificationBeforeUpdateType =
  typeof AttributesRequireVerificationBeforeUpdateTypeSchema.infer

export const UserAttributeUpdateSettingsTypeSchema = type({
  'AttributesRequireVerificationBeforeUpdate?': type(
    AttributesRequireVerificationBeforeUpdateTypeSchema,
  ).and(
    type('unknown').describe(
      '<p>Requires that your user verifies their email address, phone number, or both before Amazon Cognito updates the value of that attribute. When you update a user attribute that has this option activated, Amazon Cognito sends a verification message to the new phone number or email address. Amazon Cognito doesn’t change the value of the attribute until your user responds to the verification message and confirms the new value.</p> <p>You can verify an updated email address or phone number with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifyUserAttribute.html">VerifyUserAttribute</a> API request. You can also call the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a> API and set <code>email_verified</code> or <code>phone_number_verified</code> to true.</p> <p>When <code>AttributesRequireVerificationBeforeUpdate</code> is false, your user pool doesn\'t require that your users verify attribute changes before Amazon Cognito updates them. In a user pool where <code>AttributesRequireVerificationBeforeUpdate</code> is false, API operations that change attribute values can immediately update a user’s <code>email</code> or <code>phone_number</code> attribute.</p>',
    ),
  ),
}).describe(
  'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
)

export type UserAttributeUpdateSettingsType = typeof UserAttributeUpdateSettingsTypeSchema.infer

export const UserPoolMfaTypeSchema = type("'OFF' | 'ON' | 'OPTIONAL'")

export type UserPoolMfaType = typeof UserPoolMfaTypeSchema.infer

export const DeviceConfigurationTypeSchema = type({
  'ChallengeRequiredOnNewDevice?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>When true, a remembered device can sign in with device authentication instead of SMS and time-based one-time password (TOTP) factors for multi-factor authentication (MFA).</p> <note> <p>Whether or not <code>ChallengeRequiredOnNewDevice</code> is true, users who sign in with devices that have not been confirmed or remembered must still provide a second factor in a user pool that requires MFA.</p> </note>',
    ),
  ),
  'DeviceOnlyRememberedOnUserPrompt?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>When true, Amazon Cognito doesn\'t automatically remember a user\'s device when your app sends a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html"> ConfirmDevice</a> API request. In your app, create a prompt for your user to choose whether they want to remember their device. Return the user\'s choice in an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html"> UpdateDeviceStatus</a> API request.</p> <p>When <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>false</code>, Amazon Cognito immediately remembers devices that you register in a <code>ConfirmDevice</code> API request.</p>',
    ),
  ),
}).describe(
  '<p>The device-remembering configuration for a user pool. A <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html"> DescribeUserPool</a> request returns a null value for this object when the user pool isn\'t configured to remember devices. When device remembering is active, you can remember a user\'s device with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html">ConfirmDevice</a> API request. Additionally. when the property <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>true</code>, you must follow <code>ConfirmDevice</code> with an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html">UpdateDeviceStatus</a> API request that sets the user\'s device to <code>remembered</code> or <code>not_remembered</code>.</p> <p>To sign in with a remembered device, include <code>DEVICE_KEY</code> in the authentication parameters in your user\'s <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html"> InitiateAuth</a> request. If your app doesn\'t include a <code>DEVICE_KEY</code> parameter, the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html#API_InitiateAuth_ResponseSyntax">response</a> from Amazon Cognito includes newly-generated <code>DEVICE_KEY</code> and <code>DEVICE_GROUP_KEY</code> values under <code>NewDeviceMetadata</code>. Store these values to use in future device-authentication requests.</p> <note> <p>When you provide a value for any property of <code>DeviceConfiguration</code>, you activate the device remembering for the user pool.</p> </note>',
)

export type DeviceConfigurationType = typeof DeviceConfigurationTypeSchema.infer

export const EmailAddressTypeSchema = type('string').and(
  /[\p{L}\p{M}\p{S}\p{N}\p{P}]+@[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u,
)

export type EmailAddressType = typeof EmailAddressTypeSchema.infer

export const EmailSendingAccountTypeSchema = type("'COGNITO_DEFAULT' | 'DEVELOPER'")

export type EmailSendingAccountType = typeof EmailSendingAccountTypeSchema.infer

export const SESConfigurationSetSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SESConfigurationSet = typeof SESConfigurationSetSchema.infer

export const EmailConfigurationTypeSchema = type({
  'SourceArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of a verified email address or an address from a verified domain in Amazon SES. You can set a <code>SourceArn</code> email from a verified domain only with an API request. You can set a verified email address, but not an address in a verified domain, in the Amazon Cognito console. Amazon Cognito uses the email address that you provide in one of the following ways, depending on the value that you specify for the <code>EmailSendingAccount</code> parameter:</p> <ul> <li> <p>If you specify <code>COGNITO_DEFAULT</code>, Amazon Cognito uses this address as the custom FROM address when it emails your users using its built-in email account.</p> </li> <li> <p>If you specify <code>DEVELOPER</code>, Amazon Cognito emails your users with this address by calling Amazon SES on your behalf.</p> </li> </ul> <p>The Region value of the <code>SourceArn</code> parameter must indicate a supported Amazon Web Services Region of your user pool. Typically, the Region in the <code>SourceArn</code> and the user pool Region are the same. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html#user-pool-email-developer-region-mapping">Amazon SES email configuration regions</a> in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html">Amazon Cognito Developer Guide</a>.</p>',
    ),
  ),
  'ReplyToEmailAddress?': type(EmailAddressTypeSchema).and(
    type('unknown').describe('The destination to which the receiver of the email should reply.'),
  ),
  'EmailSendingAccount?': type(EmailSendingAccountTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Amazon Cognito uses its built-in functionality to send your users email messages, or uses your Amazon Simple Email Service email configuration. Specify one of the following values:</p> <dl> <dt>COGNITO_DEFAULT</dt> <dd> <p>When Amazon Cognito emails your users, it uses its built-in email functionality. When you use the default option, Amazon Cognito allows only a limited number of emails each day for your user pool. For typical production environments, the default email limit is less than the required delivery volume. To achieve a higher delivery volume, specify DEVELOPER to use your Amazon SES email configuration.</p> <p>To look up the email delivery limit for the default option, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/limits.html">Limits</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <p>The default FROM address is <code>no-reply@verificationemail.com</code>. To customize the FROM address, provide the Amazon Resource Name (ARN) of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> </dd> <dt>DEVELOPER</dt> <dd> <p>When Amazon Cognito emails your users, it uses your Amazon SES configuration. Amazon Cognito calls Amazon SES on your behalf to send email from your verified email address. When you use this option, the email delivery limits are the same limits that apply to your Amazon SES verified email address in your Amazon Web Services account.</p> <p>If you use this option, provide the ARN of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> <p>Before Amazon Cognito can email your users, it requires additional permissions to call Amazon SES on your behalf. When you update your user pool with this option, Amazon Cognito creates a <i>service-linked role</i>, which is a type of role in your Amazon Web Services account. This role contains the permissions that allow you to access Amazon SES and send email messages from your email address. For more information about the service-linked role that Amazon Cognito creates, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/using-service-linked-roles.html">Using Service-Linked Roles for Amazon Cognito</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </dd> </dl>',
    ),
  ),
  'From?': type(StringTypeSchema).and(
    type('unknown').describe(
      'Either the sender’s email address or the sender’s name with their email address. For example, <code>testuser@example.com</code> or <code>Test User &lt;testuser@example.com&gt;</code>. This address appears before the body of the email.',
    ),
  ),
  'ConfigurationSet?': type(SESConfigurationSetSchema).and(
    type('unknown').describe(
      '<p>The set of configuration rules that can be applied to emails sent using Amazon Simple Email Service. A configuration set is applied to an email by including a reference to the configuration set in the headers of the email. Once applied, all of the rules in that configuration set are applied to the email. Configuration sets can be used to apply the following types of rules to emails: </p> <dl> <dt>Event publishing</dt> <dd> <p>Amazon Simple Email Service can track the number of send, delivery, open, click, bounce, and complaint events for each email sent. Use event publishing to send information about these events to other Amazon Web Services services such as and Amazon CloudWatch</p> </dd> <dt>IP pool management</dt> <dd> <p>When leasing dedicated IP addresses with Amazon Simple Email Service, you can create groups of IP addresses, called dedicated IP pools. You can then associate the dedicated IP pools with configuration sets.</p> </dd> </dl>',
    ),
  ),
}).describe(
  '<p>The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.</p> <note> <p>Amazon Cognito can send email messages with Amazon Simple Email Service resources in the Amazon Web Services Region where you created your user pool, and in alternate Regions in some cases. For more information on the supported Regions, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html">Email settings for Amazon Cognito user pools</a>.</p> </note>',
)

export type EmailConfigurationType = typeof EmailConfigurationTypeSchema.infer

export const RegionCodeTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type RegionCodeType = typeof RegionCodeTypeSchema.infer

export const SmsConfigurationTypeSchema = type({
  SnsCallerArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS caller. This is the ARN of the IAM role in your Amazon Web Services account that Amazon Cognito will use to send SMS messages. SMS messages are subject to a <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html">spending limit</a>. ',
    ),
  ),
  'ExternalId?': type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The external ID provides additional security for your IAM role. You can use an <code>ExternalId</code> with the IAM role that you use with Amazon SNS to send SMS messages for your user pool. If you provide an <code>ExternalId</code>, your Amazon Cognito user pool includes it in the request to assume your IAM role. You can configure the role trust policy to require that Amazon Cognito, and any principal, provide the <code>ExternalID</code>. If you use the Amazon Cognito Management Console to create a role for SMS multi-factor authentication (MFA), Amazon Cognito creates a role with the required permissions and a trust policy that demonstrates use of the <code>ExternalId</code>.</p> <p>For more information about the <code>ExternalId</code> of a role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html">How to use an external ID when granting access to your Amazon Web Services resources to a third party</a> </p>',
    ),
  ),
  'SnsRegion?': type(RegionCodeTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Region to use with Amazon SNS integration. You can choose the same Region as your user pool, or a supported <b>Legacy Amazon SNS alternate Region</b>. </p> <p> Amazon Cognito resources in the Asia Pacific (Seoul) Amazon Web Services Region must use your Amazon SNS configuration in the Asia Pacific (Tokyo) Region. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html">SMS message settings for Amazon Cognito user pools</a>.</p>',
    ),
  ),
}).describe(
  'The SMS configuration type is the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
)

export type SmsConfigurationType = typeof SmsConfigurationTypeSchema.infer

export const TagValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueType = typeof TagValueTypeSchema.infer

export const UserPoolTagsTypeSchema = type({ '[string]': TagValueTypeSchema })

export type UserPoolTagsType = typeof UserPoolTagsTypeSchema.infer

export const DomainTypeSchema = type('string')
  .and(/^[a-z0-9](?:[a-z0-9\-]{0,61}[a-z0-9])?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DomainType = typeof DomainTypeSchema.infer

export const AdminCreateUserUnusedAccountValidityDaysTypeSchema = type(
  'number.integer >= 0 & number.integer <= 365',
)

export type AdminCreateUserUnusedAccountValidityDaysType =
  typeof AdminCreateUserUnusedAccountValidityDaysTypeSchema.infer

export const MessageTemplateTypeSchema = type({
  'SMSMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe('The message template for SMS messages.'),
  ),
  'EmailMessage?': type(EmailVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'The message template for email messages. EmailMessage is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
    ),
  ),
  'EmailSubject?': type(EmailVerificationSubjectTypeSchema).and(
    type('unknown').describe(
      'The subject line for email messages. EmailSubject is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
    ),
  ),
}).describe('The message template structure.')

export type MessageTemplateType = typeof MessageTemplateTypeSchema.infer

export const AdminCreateUserConfigTypeSchema = type({
  'AllowAdminCreateUserOnly?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Set to <code>True</code> if only the administrator is allowed to create user profiles. Set to <code>False</code> if users can sign themselves up via an app.',
    ),
  ),
  'UnusedAccountValidityDays?': type(AdminCreateUserUnusedAccountValidityDaysTypeSchema).and(
    type('unknown').describe(
      '<p>The user account expiration limit, in days, after which a new account that hasn\'t signed in is no longer usable. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again, specifying <code>"RESEND"</code> for the <code>MessageAction</code> parameter. The default value for this parameter is 7. </p> <note> <p>If you set a value for <code>TemporaryPasswordValidityDays</code> in <code>PasswordPolicy</code>, that value will be used, and <code>UnusedAccountValidityDays</code> will be no longer be an available parameter for that user pool.</p> </note>',
    ),
  ),
  'InviteMessageTemplate?': type(MessageTemplateTypeSchema).and(
    type('unknown').describe(
      '<p>The message template to be used for the welcome message to new users.</p> <p>See also <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-message-customizations.html#cognito-user-pool-settings-user-invitation-message-customization">Customizing User Invitation Messages</a>.</p>',
    ),
  ),
}).describe('The configuration for creating a new user profile.')

export type AdminCreateUserConfigType = typeof AdminCreateUserConfigTypeSchema.infer

export const AdvancedSecurityModeTypeSchema = type("'OFF' | 'AUDIT' | 'ENFORCED'")

export type AdvancedSecurityModeType = typeof AdvancedSecurityModeTypeSchema.infer

export const UserPoolAddOnsTypeSchema = type({
  AdvancedSecurityMode: type(AdvancedSecurityModeTypeSchema).and(
    type('unknown').describe('The operating mode of advanced security features in your user pool.'),
  ),
}).describe(
  '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
)

export type UserPoolAddOnsType = typeof UserPoolAddOnsTypeSchema.infer

export const UsernameConfigurationTypeSchema = type({
  CaseSensitive: type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether user name case sensitivity will be applied for all users in the user pool through Amazon Cognito APIs. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, users can sign in as the same user when they enter a different capitalization of their user name.</p> <p>Valid values include:</p> <dl> <dt>True</dt> <dd> <p>Enables case sensitivity for all username input. When this option is set to <code>True</code>, users must sign in using the exact capitalization of their given username, such as “UserName”. This is the default value.</p> </dd> <dt>False</dt> <dd> <p>Enables case insensitivity for all username input. For example, when this option is set to <code>False</code>, users can sign in using <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>. This option also enables both <code>preferred_username</code> and <code>email</code> alias to be case insensitive, in addition to the <code>username</code> attribute.</p> </dd> </dl>',
    ),
  ),
}).describe('The username configuration type. ')

export type UsernameConfigurationType = typeof UsernameConfigurationTypeSchema.infer

export const PriorityTypeSchema = type('number.integer >= 1 & number.integer <= 2')

export type PriorityType = typeof PriorityTypeSchema.infer

export const RecoveryOptionNameTypeSchema = type(
  "'verified_email' | 'verified_phone_number' | 'admin_only'",
)

export type RecoveryOptionNameType = typeof RecoveryOptionNameTypeSchema.infer

export const RecoveryOptionTypeSchema = type({
  Priority: type(PriorityTypeSchema).and(
    type('unknown').describe(
      'A positive integer specifying priority of a method with 1 being the highest priority.',
    ),
  ),
  Name: type(RecoveryOptionNameTypeSchema).and(
    type('unknown').describe('The recovery method for a user.'),
  ),
}).describe('A map containing a priority as a key, and recovery method name as a value.')

export type RecoveryOptionType = typeof RecoveryOptionTypeSchema.infer

export const RecoveryMechanismsTypeSchema = type(type(RecoveryOptionTypeSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type RecoveryMechanismsType = typeof RecoveryMechanismsTypeSchema.infer

export const AccountRecoverySettingTypeSchema = type({
  'RecoveryMechanisms?': type(RecoveryMechanismsTypeSchema).and(
    type('unknown').describe('The list of <code>RecoveryOptionTypes</code>.'),
  ),
}).describe('The data type for <code>AccountRecoverySetting</code>.')

export type AccountRecoverySettingType = typeof AccountRecoverySettingTypeSchema.infer

export const UserPoolTypeSchema = type({
  'Id?': type(UserPoolIdTypeSchema).and(type('unknown').describe('The ID of the user pool.')),
  'Name?': type(UserPoolNameTypeSchema).and(type('unknown').describe('The name of the user pool.')),
  'Policies?': type(UserPoolPolicyTypeSchema).and(
    type('unknown').describe('The policies associated with the user pool.'),
  ),
  'DeletionProtection?': type(DeletionProtectionTypeSchema).and(
    type('unknown').describe(
      '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
    ),
  ),
  'LambdaConfig?': type(LambdaConfigTypeSchema).and(
    type('unknown').describe('The Lambda triggers associated with the user pool.'),
  ),
  'Status?': type(StatusTypeSchema).and(type('unknown').describe('The status of a user pool.')),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
  'SchemaAttributes?': type(SchemaAttributesListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
    ),
  ),
  'AutoVerifiedAttributes?': type(VerifiedAttributesListTypeSchema).and(
    type('unknown').describe('The attributes that are auto-verified in a user pool.'),
  ),
  'AliasAttributes?': type(AliasAttributesListTypeSchema).and(
    type('unknown').describe('The attributes that are aliased in a user pool.'),
  ),
  'UsernameAttributes?': type(UsernameAttributesListTypeSchema).and(
    type('unknown').describe(
      'Specifies whether a user can use an email address or phone number as a username when they sign up.',
    ),
  ),
  'SmsVerificationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationMessage?': type(EmailVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationSubject?': type(EmailVerificationSubjectTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'VerificationMessageTemplate?': type(VerificationMessageTemplateTypeSchema).and(
    type('unknown').describe('The template for verification messages.'),
  ),
  'SmsAuthenticationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe('The contents of the SMS authentication message.'),
  ),
  'UserAttributeUpdateSettings?': type(UserAttributeUpdateSettingsTypeSchema).and(
    type('unknown').describe(
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
    ),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe(
      "<p>Can be one of the following values:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren't required and can't be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify required when you're initially creating a user pool.</p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>",
    ),
  ),
  'DeviceConfiguration?': type(DeviceConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
    ),
  ),
  'EstimatedNumberOfUsers?': type(IntegerTypeSchema).and(
    type('unknown').describe('A number estimating the size of the user pool.'),
  ),
  'EmailConfiguration?': type(EmailConfigurationTypeSchema).and(
    type('unknown').describe(
      'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
    ),
  ),
  'SmsConfiguration?': type(SmsConfigurationTypeSchema).and(
    type('unknown').describe(
      'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
    ),
  ),
  'UserPoolTags?': type(UserPoolTagsTypeSchema).and(
    type('unknown').describe(
      'The tags that are assigned to the user pool. A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
    ),
  ),
  'SmsConfigurationFailure?': type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The reason why the SMS configuration can\'t send the messages to your users.</p> <p>This message might include comma-separated values to describe why your SMS configuration can\'t send messages to user pool end users.</p> <dl> <dt>InvalidSmsRoleAccessPolicyException</dt> <dd> <p>The Identity and Access Management role that Amazon Cognito uses to send SMS messages isn\'t properly configured. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SmsConfigurationType.html">SmsConfigurationType</a>.</p> </dd> <dt>SNSSandbox</dt> <dd> <p>The Amazon Web Services account is in the SNS SMS Sandbox and messages will only reach verified end users. This parameter won’t get populated with SNSSandbox if the user creating the user pool doesn’t have SNS permissions. To learn how to move your Amazon Web Services account out of the sandbox, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox-moving-to-production.html">Moving out of the SMS sandbox</a>.</p> </dd> </dl>',
    ),
  ),
  'EmailConfigurationFailure?': type(StringTypeSchema).and(
    type('unknown').describe(
      'Deprecated. Review error codes from API requests with <code>EventSource:cognito-idp.amazonaws.com</code> in CloudTrail for information about problems with user pool email configuration.',
    ),
  ),
  'Domain?': type(DomainTypeSchema).and(
    type('unknown').describe(
      'The domain prefix, if the user pool has a domain associated with it.',
    ),
  ),
  'CustomDomain?': type(DomainTypeSchema).and(
    type('unknown').describe(
      '<p>A custom domain name that you provide to Amazon Cognito. This parameter applies only if you use a custom domain to host the sign-up and sign-in pages for your application. An example of a custom domain name might be <code>auth.example.com</code>.</p> <p>For more information about adding a custom domain to your user pool, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html">Using Your Own Domain for the Hosted UI</a>.</p>',
    ),
  ),
  'AdminCreateUserConfig?': type(AdminCreateUserConfigTypeSchema).and(
    type('unknown').describe('The configuration for <code>AdminCreateUser</code> requests.'),
  ),
  'UserPoolAddOns?': type(UserPoolAddOnsTypeSchema).and(
    type('unknown').describe(
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
    ),
  ),
  'UsernameConfiguration?': type(UsernameConfigurationTypeSchema).and(
    type('unknown').describe(
      'Case sensitivity of the username input for the selected sign-in option. For example, when case sensitivity is set to <code>False</code>, users can sign in using either "username" or "Username". This configuration is immutable once it has been set. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.',
    ),
  ),
  'Arn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the user pool.'),
  ),
  'AccountRecoverySetting?': type(AccountRecoverySettingTypeSchema).and(
    type('unknown').describe(
      "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
    ),
  ),
}).describe('A container for information about the user pool.')

export type UserPoolType = typeof UserPoolTypeSchema.infer

export const CreateUserPoolResponseSchema = type({
  'UserPool?': type(UserPoolTypeSchema).and(
    type('unknown').describe('A container for the user pool details.'),
  ),
}).describe('Represents the response from the server for the request to create a user pool.')

export type CreateUserPoolResponse = typeof CreateUserPoolResponseSchema.infer

export const CreateUserPoolRequestSchema = type({
  PoolName: type(UserPoolNameTypeSchema).and(
    type('unknown').describe('A string used to name the user pool.'),
  ),
  'Policies?': type(UserPoolPolicyTypeSchema).and(
    type('unknown').describe('The policies associated with the new user pool.'),
  ),
  'DeletionProtection?': type(DeletionProtectionTypeSchema).and(
    type('unknown').describe(
      '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
    ),
  ),
  'LambdaConfig?': type(LambdaConfigTypeSchema).and(
    type('unknown').describe(
      '<p>The Lambda trigger configuration information for the new user pool.</p> <note> <p>In a push model, event sources (such as Amazon S3 and custom applications) need permission to invoke a function. So you must make an extra call to add permission for these event sources to invoke your Lambda function.</p> <p/> <p>For more information on using the Lambda API to add permission, see<a href="https://docs.aws.amazon.com/lambda/latest/dg/API_AddPermission.html"> AddPermission </a>. </p> <p>For adding permission using the CLI, see<a href="https://docs.aws.amazon.com/cli/latest/reference/lambda/add-permission.html"> add-permission </a>.</p> </note>',
    ),
  ),
  'AutoVerifiedAttributes?': type(VerifiedAttributesListTypeSchema).and(
    type('unknown').describe(
      'The attributes to be auto-verified. Possible values: <b>email</b>, <b>phone_number</b>.',
    ),
  ),
  'AliasAttributes?': type(AliasAttributesListTypeSchema).and(
    type('unknown').describe(
      'Attributes supported as an alias for this user pool. Possible values: <b>phone_number</b>, <b>email</b>, or <b>preferred_username</b>.',
    ),
  ),
  'UsernameAttributes?': type(UsernameAttributesListTypeSchema).and(
    type('unknown').describe(
      'Specifies whether a user can use an email address or phone number as a username when they sign up.',
    ),
  ),
  'SmsVerificationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationMessage?': type(EmailVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationSubject?': type(EmailVerificationSubjectTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'VerificationMessageTemplate?': type(VerificationMessageTemplateTypeSchema).and(
    type('unknown').describe(
      "The template for the verification message that the user sees when the app requests permission to access the user's information.",
    ),
  ),
  'SmsAuthenticationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe('A string representing the SMS authentication message.'),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe('Specifies MFA configuration details.'),
  ),
  'UserAttributeUpdateSettings?': type(UserAttributeUpdateSettingsTypeSchema).and(
    type('unknown').describe(
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
    ),
  ),
  'DeviceConfiguration?': type(DeviceConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
    ),
  ),
  'EmailConfiguration?': type(EmailConfigurationTypeSchema).and(
    type('unknown').describe(
      'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
    ),
  ),
  'SmsConfiguration?': type(SmsConfigurationTypeSchema).and(
    type('unknown').describe(
      'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
    ),
  ),
  'UserPoolTags?': type(UserPoolTagsTypeSchema).and(
    type('unknown').describe(
      'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
    ),
  ),
  'AdminCreateUserConfig?': type(AdminCreateUserConfigTypeSchema).and(
    type('unknown').describe('The configuration for <code>AdminCreateUser</code> requests.'),
  ),
  'Schema?': type(SchemaAttributesListTypeSchema).and(
    type('unknown').describe(
      'An array of schema attributes for the new user pool. These attributes can be standard or custom attributes.',
    ),
  ),
  'UserPoolAddOns?': type(UserPoolAddOnsTypeSchema).and(
    type('unknown').describe(
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
    ),
  ),
  'UsernameConfiguration?': type(UsernameConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>Case sensitivity on the username input for the selected sign-in option. When case sensitivity is set to <code>False</code> (case insensitive), users can sign in with any combination of capital and lowercase letters. For example, <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>, or for email, <code>email@example.com</code> or <code>EMaiL@eXamplE.Com</code>. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, Amazon Cognito treats any variation in case as the same user, and prevents a case variation from being assigned to the same attribute for a different user.</p> <p>This configuration is immutable after you set it. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.</p>',
    ),
  ),
  'AccountRecoverySetting?': type(AccountRecoverySettingTypeSchema).and(
    type('unknown').describe(
      "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
    ),
  ),
}).describe('Represents the request to create a user pool.')

export type CreateUserPoolRequest = typeof CreateUserPoolRequestSchema.infer

export const UserPoolTaggingExceptionSchema = type('unknown')

export type UserPoolTaggingException = typeof UserPoolTaggingExceptionSchema.infer

export const ClientNameTypeSchema = type('string')
  .and(/[\w\s+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientNameType = typeof ClientNameTypeSchema.infer

export const ClientSecretTypeSchema = type('string')
  .and(/[\w+]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientSecretType = typeof ClientSecretTypeSchema.infer

export const RefreshTokenValidityTypeSchema = type(
  'number.integer >= 0 & number.integer <= 315360000',
)

export type RefreshTokenValidityType = typeof RefreshTokenValidityTypeSchema.infer

export const AccessTokenValidityTypeSchema = type('number.integer >= 1 & number.integer <= 86400')

export type AccessTokenValidityType = typeof AccessTokenValidityTypeSchema.infer

export const IdTokenValidityTypeSchema = type('number.integer >= 1 & number.integer <= 86400')

export type IdTokenValidityType = typeof IdTokenValidityTypeSchema.infer

export const TimeUnitsTypeSchema = type("'seconds' | 'minutes' | 'hours' | 'days'")

export type TimeUnitsType = typeof TimeUnitsTypeSchema.infer

export const TokenValidityUnitsTypeSchema = type({
  'AccessToken?': type(TimeUnitsTypeSchema).and(
    type('unknown').describe(
      ' A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>AccessTokenValidity</code> parameter. The default <code>AccessTokenValidity</code> time unit is hours. <code>AccessTokenValidity</code> duration can range from five minutes to one day.',
    ),
  ),
  'IdToken?': type(TimeUnitsTypeSchema).and(
    type('unknown').describe(
      'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>IdTokenValidity</code> parameter. The default <code>IdTokenValidity</code> time unit is hours. <code>IdTokenValidity</code> duration can range from five minutes to one day.',
    ),
  ),
  'RefreshToken?': type(TimeUnitsTypeSchema).and(
    type('unknown').describe(
      'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>RefreshTokenValidity</code> parameter. The default <code>RefreshTokenValidity</code> time unit is days. <code>RefreshTokenValidity</code> duration can range from 60 minutes to 10 years.',
    ),
  ),
}).describe(
  'The data type TokenValidityUnits specifies the time units you use when you set the duration of ID, access, and refresh tokens.',
)

export type TokenValidityUnitsType = typeof TokenValidityUnitsTypeSchema.infer

export const ClientPermissionTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ClientPermissionType = typeof ClientPermissionTypeSchema.infer

export const ClientPermissionListTypeSchema = type(ClientPermissionTypeSchema).array()

export type ClientPermissionListType = typeof ClientPermissionListTypeSchema.infer

export const ExplicitAuthFlowsTypeSchema = type(
  "'ADMIN_NO_SRP_AUTH' | 'CUSTOM_AUTH_FLOW_ONLY' | 'USER_PASSWORD_AUTH' | 'ALLOW_ADMIN_USER_PASSWORD_AUTH' | 'ALLOW_CUSTOM_AUTH' | 'ALLOW_USER_PASSWORD_AUTH' | 'ALLOW_USER_SRP_AUTH' | 'ALLOW_REFRESH_TOKEN_AUTH'",
)

export type ExplicitAuthFlowsType = typeof ExplicitAuthFlowsTypeSchema.infer

export const ExplicitAuthFlowsListTypeSchema = type(ExplicitAuthFlowsTypeSchema).array()

export type ExplicitAuthFlowsListType = typeof ExplicitAuthFlowsListTypeSchema.infer

export const SupportedIdentityProvidersListTypeSchema = type(ProviderNameTypeSchema).array()

export type SupportedIdentityProvidersListType =
  typeof SupportedIdentityProvidersListTypeSchema.infer

export const RedirectUrlTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RedirectUrlType = typeof RedirectUrlTypeSchema.infer

export const CallbackURLsListTypeSchema = type(type(RedirectUrlTypeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type CallbackURLsListType = typeof CallbackURLsListTypeSchema.infer

export const LogoutURLsListTypeSchema = type(type(RedirectUrlTypeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type LogoutURLsListType = typeof LogoutURLsListTypeSchema.infer

export const OAuthFlowTypeSchema = type("'code' | 'implicit' | 'client_credentials'")

export type OAuthFlowType = typeof OAuthFlowTypeSchema.infer

export const OAuthFlowsTypeSchema = type(type(OAuthFlowTypeSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type OAuthFlowsType = typeof OAuthFlowsTypeSchema.infer

export const ScopeTypeSchema = type('string')
  .and(/[\x21\x23-\x5B\x5D-\x7E]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScopeType = typeof ScopeTypeSchema.infer

export const ScopeListTypeSchema = type(type(ScopeTypeSchema).array()).and(type('unknown[] <= 50'))

export type ScopeListType = typeof ScopeListTypeSchema.infer

export const HexStringTypeSchema = type('string').and(/^[0-9a-fA-F]+$/)

export type HexStringType = typeof HexStringTypeSchema.infer

export const AnalyticsConfigurationTypeSchema = type({
  'ApplicationId?': type(HexStringTypeSchema).and(
    type('unknown').describe('The application ID for an Amazon Pinpoint application.'),
  ),
  'ApplicationArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Pinpoint project. You can use the Amazon Pinpoint project to integrate with the chosen user pool Client. Amazon Cognito publishes events to the Amazon Pinpoint project that the app ARN declares.',
    ),
  ),
  'RoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The ARN of an Identity and Access Management role that authorizes Amazon Cognito to publish events to Amazon Pinpoint analytics.',
    ),
  ),
  'ExternalId?': type(StringTypeSchema).and(type('unknown').describe('The external ID.')),
  'UserDataShared?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'If <code>UserDataShared</code> is <code>true</code>, Amazon Cognito includes user data in the events that it publishes to Amazon Pinpoint analytics.',
    ),
  ),
}).describe(
  "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for a user pool.</p> <note> <p>In Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
)

export type AnalyticsConfigurationType = typeof AnalyticsConfigurationTypeSchema.infer

export const PreventUserExistenceErrorTypesSchema = type("'LEGACY' | 'ENABLED'")

export type PreventUserExistenceErrorTypes = typeof PreventUserExistenceErrorTypesSchema.infer

export const AuthSessionValidityTypeSchema = type('number.integer >= 3 & number.integer <= 15')

export type AuthSessionValidityType = typeof AuthSessionValidityTypeSchema.infer

export const UserPoolClientTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool client.'),
  ),
  'ClientName?': type(ClientNameTypeSchema).and(
    type('unknown').describe('The client name from the user pool request of the client type.'),
  ),
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'ClientSecret?': type(ClientSecretTypeSchema).and(
    type('unknown').describe('The client secret from the user pool request of the client type.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
  'RefreshTokenValidity?': type(RefreshTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
    ),
  ),
  'AccessTokenValidity?': type(AccessTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
    ),
  ),
  'IdTokenValidity?': type(IdTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
    ),
  ),
  'TokenValidityUnits?': type(TokenValidityUnitsTypeSchema).and(
    type('unknown').describe(
      'The time units used to specify the token validity times of each token type: ID, access, and refresh.',
    ),
  ),
  'ReadAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe('The Read-only attributes.'),
  ),
  'WriteAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe('The writeable attributes.'),
  ),
  'ExplicitAuthFlows?': type(ExplicitAuthFlowsListTypeSchema).and(
    type('unknown').describe(
      "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
    ),
  ),
  'SupportedIdentityProviders?': type(SupportedIdentityProvidersListTypeSchema).and(
    type('unknown').describe(
      'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
    ),
  ),
  'CallbackURLs?': type(CallbackURLsListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
    ),
  ),
  'LogoutURLs?': type(LogoutURLsListTypeSchema).and(
    type('unknown').describe('A list of allowed logout URLs for the IdPs.'),
  ),
  'DefaultRedirectURI?': type(RedirectUrlTypeSchema).and(
    type('unknown').describe(
      '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
    ),
  ),
  'AllowedOAuthFlows?': type(OAuthFlowsTypeSchema).and(
    type('unknown').describe(
      '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
    ),
  ),
  'AllowedOAuthScopes?': type(ScopeListTypeSchema).and(
    type('unknown').describe(
      'The OAuth scopes that your app client supports. Possible values that OAuth provides are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values that Amazon Web Services provides are <code>aws.cognito.signin.user.admin</code>. Amazon Cognito also supports custom scopes that you create in Resource Servers.',
    ),
  ),
  'AllowedOAuthFlowsUserPoolClient?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
    ),
  ),
  'AnalyticsConfiguration?': type(AnalyticsConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Pinpoint analytics configuration for the user pool client.</p> <note> <p>Amazon Cognito user pools only support sending events to Amazon Pinpoint projects in the US East (N. Virginia) us-east-1 Region, regardless of the Region where the user pool resides.</p> </note>',
    ),
  ),
  'PreventUserExistenceErrors?': type(PreventUserExistenceErrorTypesSchema).and(
    type('unknown').describe(
      "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the old behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
    ),
  ),
  'EnableTokenRevocation?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      'Indicates whether token revocation is activated for the user pool client. When you create a new user pool client, token revocation is activated by default. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
    ),
  ),
  'EnablePropagateAdditionalUserContextData?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      "<p>When <code>EnablePropagateAdditionalUserContextData</code> is true, Amazon Cognito accepts an <code>IpAddress</code> value that you send in the <code>UserContextData</code> parameter. The <code>UserContextData</code> parameter sends information to Amazon Cognito advanced security for risk analysis. You can send <code>UserContextData</code> when you sign in Amazon Cognito native users with the <code>InitiateAuth</code> and <code>RespondToAuthChallenge</code> API operations.</p> <p>When <code>EnablePropagateAdditionalUserContextData</code> is false, you can't send your user's source IP address to Amazon Cognito advanced security with unauthenticated API operations. <code>EnablePropagateAdditionalUserContextData</code> doesn't affect whether you can send a source IP address in a <code>ContextData</code> parameter with the authenticated API operations <code>AdminInitiateAuth</code> and <code>AdminRespondToAuthChallenge</code>.</p> <p>You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint\">Adding user device and session data to API requests</a>.</p>",
    ),
  ),
  'AuthSessionValidity?': type(AuthSessionValidityTypeSchema).and(
    type('unknown').describe(
      'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
    ),
  ),
}).describe('Contains information about a user pool client.')

export type UserPoolClientType = typeof UserPoolClientTypeSchema.infer

export const CreateUserPoolClientResponseSchema = type({
  'UserPoolClient?': type(UserPoolClientTypeSchema).and(
    type('unknown').describe('The user pool client that was just created.'),
  ),
}).describe('Represents the response from the server to create a user pool client.')

export type CreateUserPoolClientResponse = typeof CreateUserPoolClientResponseSchema.infer

export const GenerateSecretSchema = type('boolean')

export type GenerateSecret = typeof GenerateSecretSchema.infer

export const CreateUserPoolClientRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to create a user pool client.',
    ),
  ),
  ClientName: type(ClientNameTypeSchema).and(
    type('unknown').describe('The client name for the user pool client you would like to create.'),
  ),
  'GenerateSecret?': type(GenerateSecretSchema).and(
    type('unknown').describe(
      'Boolean to specify whether you want to generate a secret for the user pool client being created.',
    ),
  ),
  'RefreshTokenValidity?': type(RefreshTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
    ),
  ),
  'AccessTokenValidity?': type(AccessTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
    ),
  ),
  'IdTokenValidity?': type(IdTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
    ),
  ),
  'TokenValidityUnits?': type(TokenValidityUnitsTypeSchema).and(
    type('unknown').describe(
      'The units in which the validity times are represented. The default unit for RefreshToken is days, and default for ID and access tokens are hours.',
    ),
  ),
  'ReadAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe('The read attributes.'),
  ),
  'WriteAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe(
      '<p>The user pool attributes that the app client can write to.</p> <p>If your app client allows users to sign in through an IdP, this array must include all attributes that you have mapped to IdP attributes. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If your app client does not have write access to a mapped attribute, Amazon Cognito throws an error when it tries to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying IdP Attribute Mappings for Your user pool</a>.</p>',
    ),
  ),
  'ExplicitAuthFlows?': type(ExplicitAuthFlowsListTypeSchema).and(
    type('unknown').describe(
      "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
    ),
  ),
  'SupportedIdentityProviders?': type(SupportedIdentityProvidersListTypeSchema).and(
    type('unknown').describe(
      'A list of provider names for the identity providers (IdPs) that are supported on this client. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, and <code>LoginWithAmazon</code>. You can also specify the names that you configured for the SAML and OIDC IdPs in your user pool, for example <code>MySAMLIdP</code> or <code>MyOIDCIdP</code>.',
    ),
  ),
  'CallbackURLs?': type(CallbackURLsListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
    ),
  ),
  'LogoutURLs?': type(LogoutURLsListTypeSchema).and(
    type('unknown').describe('A list of allowed logout URLs for the IdPs.'),
  ),
  'DefaultRedirectURI?': type(RedirectUrlTypeSchema).and(
    type('unknown').describe(
      '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
    ),
  ),
  'AllowedOAuthFlows?': type(OAuthFlowsTypeSchema).and(
    type('unknown').describe(
      '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
    ),
  ),
  'AllowedOAuthScopes?': type(ScopeListTypeSchema).and(
    type('unknown').describe(
      'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
    ),
  ),
  'AllowedOAuthFlowsUserPoolClient?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
    ),
  ),
  'AnalyticsConfiguration?': type(AnalyticsConfigurationTypeSchema).and(
    type('unknown').describe(
      "<p>The user pool analytics configuration for collecting metrics and sending them to your Amazon Pinpoint campaign.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in Amazon Web Services Region us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
    ),
  ),
  'PreventUserExistenceErrors?': type(PreventUserExistenceErrorTypesSchema).and(
    type('unknown').describe(
      "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
    ),
  ),
  'EnableTokenRevocation?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <p>If you don\'t include this parameter, token revocation is automatically activated for the new user pool client.</p>',
    ),
  ),
  'EnablePropagateAdditionalUserContextData?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
    ),
  ),
  'AuthSessionValidity?': type(AuthSessionValidityTypeSchema).and(
    type('unknown').describe(
      'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
    ),
  ),
}).describe('Represents the request to create a user pool client.')

export type CreateUserPoolClientRequest = typeof CreateUserPoolClientRequestSchema.infer

export const ScopeDoesNotExistExceptionSchema = type('unknown')

export type ScopeDoesNotExistException = typeof ScopeDoesNotExistExceptionSchema.infer

export const InvalidOAuthFlowExceptionSchema = type('unknown')

export type InvalidOAuthFlowException = typeof InvalidOAuthFlowExceptionSchema.infer

export const CreateUserPoolDomainResponseSchema = type({
  'CloudFrontDomain?': type(DomainTypeSchema).and(
    type('unknown').describe(
      'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
    ),
  ),
})

export type CreateUserPoolDomainResponse = typeof CreateUserPoolDomainResponseSchema.infer

export const CustomDomainConfigTypeSchema = type({
  CertificateArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Certificate Manager SSL certificate. You use this certificate for the subdomain of your custom domain.',
    ),
  ),
}).describe(
  'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
)

export type CustomDomainConfigType = typeof CustomDomainConfigTypeSchema.infer

export const CreateUserPoolDomainRequestSchema = type({
  Domain: type(DomainTypeSchema).and(
    type('unknown').describe(
      'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
    ),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'CustomDomainConfig?': type(CustomDomainConfigTypeSchema).and(
    type('unknown').describe(
      '<p>The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.</p> <p>Provide this parameter only if you want to use a custom domain for your user pool. Otherwise, you can exclude this parameter and use the Amazon Cognito hosted domain instead.</p> <p>For more information about the hosted domain and custom domains, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html">Configuring a User Pool Domain</a>.</p>',
    ),
  ),
})

export type CreateUserPoolDomainRequest = typeof CreateUserPoolDomainRequestSchema.infer

export const DeleteGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteIdentityProviderRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  ProviderName: type(ProviderNameTypeSchema).and(type('unknown').describe('The IdP name.')),
})

export type DeleteIdentityProviderRequest = typeof DeleteIdentityProviderRequestSchema.infer

export const UnsupportedIdentityProviderExceptionSchema = type('unknown')

export type UnsupportedIdentityProviderException =
  typeof UnsupportedIdentityProviderExceptionSchema.infer

export const DeleteResourceServerRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool that hosts the resource server.'),
  ),
  Identifier: type(ResourceServerIdentifierTypeSchema).and(
    type('unknown').describe('The identifier for the resource server.'),
  ),
})

export type DeleteResourceServerRequest = typeof DeleteResourceServerRequestSchema.infer

export const DeleteUserRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose user profile you want to delete.',
    ),
  ),
}).describe('Represents the request to delete a user.')

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const DeleteUserAttributesResponseSchema = type({}).describe(
  'Represents the response from the server to delete user attributes.',
)

export type DeleteUserAttributesResponse = typeof DeleteUserAttributesResponseSchema.infer

export const DeleteUserAttributesRequestSchema = type({
  UserAttributeNames: type(AttributeNameListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prependattach the <code>custom:</code> prefix to the front of the attribute name.</p>',
    ),
  ),
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose attributes you want to delete.',
    ),
  ),
}).describe('Represents the request to delete user attributes.')

export type DeleteUserAttributesRequest = typeof DeleteUserAttributesRequestSchema.infer

export const DeleteUserPoolRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool you want to delete.'),
  ),
}).describe('Represents the request to delete a user pool.')

export type DeleteUserPoolRequest = typeof DeleteUserPoolRequestSchema.infer

export const DeleteUserPoolClientRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to delete the client.',
    ),
  ),
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The app client ID of the app associated with the user pool.'),
  ),
}).describe('Represents the request to delete a user pool client.')

export type DeleteUserPoolClientRequest = typeof DeleteUserPoolClientRequestSchema.infer

export const DeleteUserPoolDomainResponseSchema = type({})

export type DeleteUserPoolDomainResponse = typeof DeleteUserPoolDomainResponseSchema.infer

export const DeleteUserPoolDomainRequestSchema = type({
  Domain: type(DomainTypeSchema).and(
    type('unknown').describe(
      'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
    ),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
})

export type DeleteUserPoolDomainRequest = typeof DeleteUserPoolDomainRequestSchema.infer

export const DescribeIdentityProviderResponseSchema = type({
  IdentityProvider: type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The identity provider details.'),
  ),
})

export type DescribeIdentityProviderResponse = typeof DescribeIdentityProviderResponseSchema.infer

export const DescribeIdentityProviderRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  ProviderName: type(ProviderNameTypeSchema).and(type('unknown').describe('The IdP name.')),
})

export type DescribeIdentityProviderRequest = typeof DescribeIdentityProviderRequestSchema.infer

export const DescribeResourceServerResponseSchema = type({
  ResourceServer: type(ResourceServerTypeSchema).and(
    type('unknown').describe('The resource server.'),
  ),
})

export type DescribeResourceServerResponse = typeof DescribeResourceServerResponseSchema.infer

export const DescribeResourceServerRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool that hosts the resource server.'),
  ),
  Identifier: type(ResourceServerIdentifierTypeSchema).and(
    type('unknown').describe('The identifier for the resource server'),
  ),
})

export type DescribeResourceServerRequest = typeof DescribeResourceServerRequestSchema.infer

export const EventFilterTypeSchema = type("'SIGN_IN' | 'PASSWORD_CHANGE' | 'SIGN_UP'")

export type EventFilterType = typeof EventFilterTypeSchema.infer

export const EventFiltersTypeSchema = type(EventFilterTypeSchema).array()

export type EventFiltersType = typeof EventFiltersTypeSchema.infer

export const CompromisedCredentialsEventActionTypeSchema = type("'BLOCK' | 'NO_ACTION'")

export type CompromisedCredentialsEventActionType =
  typeof CompromisedCredentialsEventActionTypeSchema.infer

export const CompromisedCredentialsActionsTypeSchema = type({
  EventAction: type(CompromisedCredentialsEventActionTypeSchema).and(
    type('unknown').describe('The event action.'),
  ),
}).describe('The compromised credentials actions type.')

export type CompromisedCredentialsActionsType = typeof CompromisedCredentialsActionsTypeSchema.infer

export const CompromisedCredentialsRiskConfigurationTypeSchema = type({
  'EventFilter?': type(EventFiltersTypeSchema).and(
    type('unknown').describe(
      'Perform the action for these events. The default is to perform all events if no event filter is specified.',
    ),
  ),
  Actions: type(CompromisedCredentialsActionsTypeSchema).and(
    type('unknown').describe('The compromised credentials risk configuration actions.'),
  ),
}).describe('The compromised credentials risk configuration type.')

export type CompromisedCredentialsRiskConfigurationType =
  typeof CompromisedCredentialsRiskConfigurationTypeSchema.infer

export const EmailNotificationSubjectTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type EmailNotificationSubjectType = typeof EmailNotificationSubjectTypeSchema.infer

export const EmailNotificationBodyTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]+/u)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type EmailNotificationBodyType = typeof EmailNotificationBodyTypeSchema.infer

export const NotifyEmailTypeSchema = type({
  Subject: type(EmailNotificationSubjectTypeSchema).and(
    type('unknown').describe('The email subject.'),
  ),
  'HtmlBody?': type(EmailNotificationBodyTypeSchema).and(
    type('unknown').describe('The email HTML body.'),
  ),
  'TextBody?': type(EmailNotificationBodyTypeSchema).and(
    type('unknown').describe('The email text body.'),
  ),
}).describe('The notify email type.')

export type NotifyEmailType = typeof NotifyEmailTypeSchema.infer

export const NotifyConfigurationTypeSchema = type({
  'From?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The email address that is sending the email. The address must be either individually verified with Amazon Simple Email Service, or from a domain that has been verified with Amazon SES.',
    ),
  ),
  'ReplyTo?': type(StringTypeSchema).and(
    type('unknown').describe('The destination to which the receiver of an email should reply to.'),
  ),
  SourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the identity that is associated with the sending authorization policy. This identity permits Amazon Cognito to send for the email address specified in the <code>From</code> parameter.',
    ),
  ),
  'BlockEmail?': type(NotifyEmailTypeSchema).and(
    type('unknown').describe('Email template used when a detected risk event is blocked.'),
  ),
  'NoActionEmail?': type(NotifyEmailTypeSchema).and(
    type('unknown').describe('The email template used when a detected risk event is allowed.'),
  ),
  'MfaEmail?': type(NotifyEmailTypeSchema).and(
    type('unknown').describe(
      'The multi-factor authentication (MFA) email template used when MFA is challenged as part of a detected risk.',
    ),
  ),
}).describe('The notify configuration type.')

export type NotifyConfigurationType = typeof NotifyConfigurationTypeSchema.infer

export const AccountTakeoverActionNotifyTypeSchema = type('boolean')

export type AccountTakeoverActionNotifyType = typeof AccountTakeoverActionNotifyTypeSchema.infer

export const AccountTakeoverEventActionTypeSchema = type(
  "'BLOCK' | 'MFA_IF_CONFIGURED' | 'MFA_REQUIRED' | 'NO_ACTION'",
)

export type AccountTakeoverEventActionType = typeof AccountTakeoverEventActionTypeSchema.infer

export const AccountTakeoverActionTypeSchema = type({
  Notify: type(AccountTakeoverActionNotifyTypeSchema).and(
    type('unknown').describe('Flag specifying whether to send a notification.'),
  ),
  EventAction: type(AccountTakeoverEventActionTypeSchema).and(
    type('unknown').describe(
      '<p>The action to take in response to the account takeover action. Valid values are as follows:</p> <ul> <li> <p> <code>BLOCK</code> Choosing this action will block the request.</p> </li> <li> <p> <code>MFA_IF_CONFIGURED</code> Present an MFA challenge if user has configured it, else allow the request.</p> </li> <li> <p> <code>MFA_REQUIRED</code> Present an MFA challenge if user has configured it, else block the request.</p> </li> <li> <p> <code>NO_ACTION</code> Allow the user to sign in.</p> </li> </ul>',
    ),
  ),
}).describe('Account takeover action type.')

export type AccountTakeoverActionType = typeof AccountTakeoverActionTypeSchema.infer

export const AccountTakeoverActionsTypeSchema = type({
  'LowAction?': type(AccountTakeoverActionTypeSchema).and(
    type('unknown').describe('Action to take for a low risk.'),
  ),
  'MediumAction?': type(AccountTakeoverActionTypeSchema).and(
    type('unknown').describe('Action to take for a medium risk.'),
  ),
  'HighAction?': type(AccountTakeoverActionTypeSchema).and(
    type('unknown').describe('Action to take for a high risk.'),
  ),
}).describe('Account takeover actions type.')

export type AccountTakeoverActionsType = typeof AccountTakeoverActionsTypeSchema.infer

export const AccountTakeoverRiskConfigurationTypeSchema = type({
  'NotifyConfiguration?': type(NotifyConfigurationTypeSchema).and(
    type('unknown').describe('The notify configuration used to construct email notifications.'),
  ),
  Actions: type(AccountTakeoverActionsTypeSchema).and(
    type('unknown').describe('Account takeover risk configuration actions.'),
  ),
}).describe(
  'Configuration for mitigation actions and notification for different levels of risk detected for a potential account takeover.',
)

export type AccountTakeoverRiskConfigurationType =
  typeof AccountTakeoverRiskConfigurationTypeSchema.infer

export const BlockedIPRangeListTypeSchema = type(type(StringTypeSchema).array()).and(
  type('unknown[] <= 200'),
)

export type BlockedIPRangeListType = typeof BlockedIPRangeListTypeSchema.infer

export const SkippedIPRangeListTypeSchema = type(type(StringTypeSchema).array()).and(
  type('unknown[] <= 200'),
)

export type SkippedIPRangeListType = typeof SkippedIPRangeListTypeSchema.infer

export const RiskExceptionConfigurationTypeSchema = type({
  'BlockedIPRangeList?': type(BlockedIPRangeListTypeSchema).and(
    type('unknown').describe(
      'Overrides the risk decision to always block the pre-authentication requests. The IP range is in CIDR notation, a compact representation of an IP address and its routing prefix.',
    ),
  ),
  'SkippedIPRangeList?': type(SkippedIPRangeListTypeSchema).and(
    type('unknown').describe(
      "Risk detection isn't performed on the IP addresses in this range list. The IP range is in CIDR notation.",
    ),
  ),
}).describe('The type of the configuration to override the risk decision.')

export type RiskExceptionConfigurationType = typeof RiskExceptionConfigurationTypeSchema.infer

export const RiskConfigurationTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'ClientId?': type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
  'CompromisedCredentialsRiskConfiguration?': type(
    CompromisedCredentialsRiskConfigurationTypeSchema,
  ).and(
    type('unknown').describe(
      'The compromised credentials risk configuration object, including the <code>EventFilter</code> and the <code>EventAction</code>.',
    ),
  ),
  'AccountTakeoverRiskConfiguration?': type(AccountTakeoverRiskConfigurationTypeSchema).and(
    type('unknown').describe(
      'The account takeover risk configuration object, including the <code>NotifyConfiguration</code> object and <code>Actions</code> to take if there is an account takeover.',
    ),
  ),
  'RiskExceptionConfiguration?': type(RiskExceptionConfigurationTypeSchema).and(
    type('unknown').describe('The configuration to override the risk decision.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
}).describe('The risk configuration type.')

export type RiskConfigurationType = typeof RiskConfigurationTypeSchema.infer

export const DescribeRiskConfigurationResponseSchema = type({
  RiskConfiguration: type(RiskConfigurationTypeSchema).and(
    type('unknown').describe('The risk configuration.'),
  ),
})

export type DescribeRiskConfigurationResponse = typeof DescribeRiskConfigurationResponseSchema.infer

export const DescribeRiskConfigurationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'ClientId?': type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
})

export type DescribeRiskConfigurationRequest = typeof DescribeRiskConfigurationRequestSchema.infer

export const DescribeUserImportJobResponseSchema = type({
  'UserImportJob?': type(UserImportJobTypeSchema).and(
    type('unknown').describe('The job object that represents the user import job.'),
  ),
}).describe(
  'Represents the response from the server to the request to describe the user import job.',
)

export type DescribeUserImportJobResponse = typeof DescribeUserImportJobResponseSchema.infer

export const DescribeUserImportJobRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  JobId: type(UserImportJobIdTypeSchema).and(
    type('unknown').describe('The job ID for the user import job.'),
  ),
}).describe('Represents the request to describe the user import job.')

export type DescribeUserImportJobRequest = typeof DescribeUserImportJobRequestSchema.infer

export const DescribeUserPoolResponseSchema = type({
  'UserPool?': type(UserPoolTypeSchema).and(
    type('unknown').describe(
      'The container of metadata returned by the server to describe the pool.',
    ),
  ),
}).describe('Represents the response to describe the user pool.')

export type DescribeUserPoolResponse = typeof DescribeUserPoolResponseSchema.infer

export const DescribeUserPoolRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool you want to describe.'),
  ),
}).describe('Represents the request to describe the user pool.')

export type DescribeUserPoolRequest = typeof DescribeUserPoolRequestSchema.infer

export const DescribeUserPoolClientResponseSchema = type({
  'UserPoolClient?': type(UserPoolClientTypeSchema).and(
    type('unknown').describe(
      'The user pool client from a server response to describe the user pool client.',
    ),
  ),
}).describe(
  'Represents the response from the server from a request to describe the user pool client.',
)

export type DescribeUserPoolClientResponse = typeof DescribeUserPoolClientResponseSchema.infer

export const DescribeUserPoolClientRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool you want to describe.'),
  ),
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The app client ID of the app associated with the user pool.'),
  ),
}).describe('Represents the request to describe a user pool client.')

export type DescribeUserPoolClientRequest = typeof DescribeUserPoolClientRequestSchema.infer

export const AWSAccountIdTypeSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type AWSAccountIdType = typeof AWSAccountIdTypeSchema.infer

export const S3BucketTypeSchema = type('string')
  .and(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3BucketType = typeof S3BucketTypeSchema.infer

export const DomainVersionTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type DomainVersionType = typeof DomainVersionTypeSchema.infer

export const DomainStatusTypeSchema = type(
  "'CREATING' | 'DELETING' | 'UPDATING' | 'ACTIVE' | 'FAILED'",
)

export type DomainStatusType = typeof DomainStatusTypeSchema.infer

export const DomainDescriptionTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'AWSAccountId?': type(AWSAccountIdTypeSchema).and(
    type('unknown').describe('The Amazon Web Services ID for the user pool owner.'),
  ),
  'Domain?': type(DomainTypeSchema).and(
    type('unknown').describe(
      'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
    ),
  ),
  'S3Bucket?': type(S3BucketTypeSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket where the static files for this domain are stored.',
    ),
  ),
  'CloudFrontDistribution?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
    ),
  ),
  'Version?': type(DomainVersionTypeSchema).and(type('unknown').describe('The app version.')),
  'Status?': type(DomainStatusTypeSchema).and(type('unknown').describe('The domain status.')),
  'CustomDomainConfig?': type(CustomDomainConfigTypeSchema).and(
    type('unknown').describe(
      'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
    ),
  ),
}).describe('A container for information about a domain.')

export type DomainDescriptionType = typeof DomainDescriptionTypeSchema.infer

export const DescribeUserPoolDomainResponseSchema = type({
  'DomainDescription?': type(DomainDescriptionTypeSchema).and(
    type('unknown').describe(
      'A domain description object containing information about the domain.',
    ),
  ),
})

export type DescribeUserPoolDomainResponse = typeof DescribeUserPoolDomainResponseSchema.infer

export const DescribeUserPoolDomainRequestSchema = type({
  Domain: type(DomainTypeSchema).and(
    type('unknown').describe(
      'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
    ),
  ),
})

export type DescribeUserPoolDomainRequest = typeof DescribeUserPoolDomainRequestSchema.infer

export const ForgetDeviceRequestSchema = type({
  'AccessToken?': type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose registered device you want to forget.',
    ),
  ),
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
}).describe('Represents the request to forget the device.')

export type ForgetDeviceRequest = typeof ForgetDeviceRequestSchema.infer

export const CodeDeliveryDetailsTypeSchema = type({
  'Destination?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The email address or phone number destination where Amazon Cognito sent the code.',
    ),
  ),
  'DeliveryMedium?': type(DeliveryMediumTypeSchema).and(
    type('unknown').describe('The method that Amazon Cognito used to send the code.'),
  ),
  'AttributeName?': type(AttributeNameTypeSchema).and(
    type('unknown').describe(
      'The name of the attribute that Amazon Cognito verifies with the code.',
    ),
  ),
}).describe(
  'The delivery details for an email or SMS message that Amazon Cognito sent for authentication or verification.',
)

export type CodeDeliveryDetailsType = typeof CodeDeliveryDetailsTypeSchema.infer

export const ForgotPasswordResponseSchema = type({
  'CodeDeliveryDetails?': type(CodeDeliveryDetailsTypeSchema).and(
    type('unknown').describe(
      'The code delivery details returned by the server in response to the request to reset a password.',
    ),
  ),
}).describe('The response from Amazon Cognito to a request to reset a password.')

export type ForgotPasswordResponse = typeof ForgotPasswordResponseSchema.infer

export const ForgotPasswordRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'SecretHash?': type(SecretHashTypeSchema).and(
    type('unknown').describe(
      'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      'The user name of the user for whom you want to enter a code to reset a forgotten password.',
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ForgotPassword</code> calls.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ForgotPassword API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>user migration</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe("Represents the request to reset a user's password.")

export type ForgotPasswordRequest = typeof ForgotPasswordRequestSchema.infer

export const ListOfStringTypesSchema = type(StringTypeSchema).array()

export type ListOfStringTypes = typeof ListOfStringTypesSchema.infer

export const GetCSVHeaderResponseSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are to be imported into.',
    ),
  ),
  'CSVHeader?': type(ListOfStringTypesSchema).and(
    type('unknown').describe('The header information of the CSV file for the user import job.'),
  ),
}).describe(
  'Represents the response from the server to the request to get the header information of the CSV file for the user import job.',
)

export type GetCSVHeaderResponse = typeof GetCSVHeaderResponseSchema.infer

export const GetCSVHeaderRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are to be imported into.',
    ),
  ),
}).describe(
  'Represents the request to get the header information of the CSV file for the user import job.',
)

export type GetCSVHeaderRequest = typeof GetCSVHeaderRequestSchema.infer

export const GetDeviceResponseSchema = type({
  Device: type(DeviceTypeSchema).and(type('unknown').describe('The device.')),
}).describe('Gets the device response.')

export type GetDeviceResponse = typeof GetDeviceResponseSchema.infer

export const GetDeviceRequestSchema = type({
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'AccessToken?': type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose device information you want to request.',
    ),
  ),
}).describe('Represents the request to get the device.')

export type GetDeviceRequest = typeof GetDeviceRequestSchema.infer

export const GetGroupResponseSchema = type({
  'Group?': type(GroupTypeSchema).and(type('unknown').describe('The group object for the group.')),
})

export type GetGroupResponse = typeof GetGroupResponseSchema.infer

export const GetGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
})

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const GetIdentityProviderByIdentifierResponseSchema = type({
  IdentityProvider: type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The identity provider details.'),
  ),
})

export type GetIdentityProviderByIdentifierResponse =
  typeof GetIdentityProviderByIdentifierResponseSchema.infer

export const GetIdentityProviderByIdentifierRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  IdpIdentifier: type(IdpIdentifierTypeSchema).and(type('unknown').describe('The IdP identifier.')),
})

export type GetIdentityProviderByIdentifierRequest =
  typeof GetIdentityProviderByIdentifierRequestSchema.infer

export const LogLevelSchema = type("'ERROR'")

export type LogLevel = typeof LogLevelSchema.infer

export const EventSourceNameSchema = type("'userNotification'")

export type EventSourceName = typeof EventSourceNameSchema.infer

export const CloudWatchLogsConfigurationTypeSchema = type({
  'LogGroupArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of a CloudWatch Logs log group where your user pool sends logs. The log group must not be encrypted with Key Management Service and must be in the same Amazon Web Services account as your user pool.',
    ),
  ),
}).describe(
  'The CloudWatch logging destination of a user pool detailed activity logging configuration.',
)

export type CloudWatchLogsConfigurationType = typeof CloudWatchLogsConfigurationTypeSchema.infer

export const LogConfigurationTypeSchema = type({
  LogLevel: type(LogLevelSchema).and(
    type('unknown').describe(
      'The <code>errorlevel</code> selection of logs that a user pool sends for detailed activity logging.',
    ),
  ),
  EventSource: type(EventSourceNameSchema).and(
    type('unknown').describe(
      'The source of events that your user pool sends for detailed activity logging.',
    ),
  ),
  'CloudWatchLogsConfiguration?': type(CloudWatchLogsConfigurationTypeSchema).and(
    type('unknown').describe('The CloudWatch logging destination of a user pool.'),
  ),
}).describe('The logging parameters of a user pool.')

export type LogConfigurationType = typeof LogConfigurationTypeSchema.infer

export const LogConfigurationListTypeSchema = type(type(LogConfigurationTypeSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type LogConfigurationListType = typeof LogConfigurationListTypeSchema.infer

export const LogDeliveryConfigurationTypeSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The ID of the user pool where you configured detailed activity logging.',
    ),
  ),
  LogConfigurations: type(LogConfigurationListTypeSchema).and(
    type('unknown').describe('The detailed activity logging destination of a user pool.'),
  ),
}).describe('The logging parameters of a user pool.')

export type LogDeliveryConfigurationType = typeof LogDeliveryConfigurationTypeSchema.infer

export const GetLogDeliveryConfigurationResponseSchema = type({
  'LogDeliveryConfiguration?': type(LogDeliveryConfigurationTypeSchema).and(
    type('unknown').describe(
      'The detailed activity logging configuration of the requested user pool.',
    ),
  ),
})

export type GetLogDeliveryConfigurationResponse =
  typeof GetLogDeliveryConfigurationResponseSchema.infer

export const GetLogDeliveryConfigurationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The ID of the user pool where you want to view detailed activity logging configuration.',
    ),
  ),
})

export type GetLogDeliveryConfigurationRequest =
  typeof GetLogDeliveryConfigurationRequestSchema.infer

export const GetSigningCertificateResponseSchema = type({
  'Certificate?': type(StringTypeSchema).and(type('unknown').describe('The signing certificate.')),
}).describe('Response from Amazon Cognito for a signing certificate request.')

export type GetSigningCertificateResponse = typeof GetSigningCertificateResponseSchema.infer

export const GetSigningCertificateRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
}).describe('Request to get a signing certificate from Amazon Cognito.')

export type GetSigningCertificateRequest = typeof GetSigningCertificateRequestSchema.infer

export const ImageUrlTypeSchema = type('string')

export type ImageUrlType = typeof ImageUrlTypeSchema.infer

export const CSSTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type CSSType = typeof CSSTypeSchema.infer

export const CSSVersionTypeSchema = type('string')

export type CSSVersionType = typeof CSSVersionTypeSchema.infer

export const UICustomizationTypeSchema = type({
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe('The client ID for the client app.'),
  ),
  'ImageUrl?': type(ImageUrlTypeSchema).and(
    type('unknown').describe('The logo image for the UI customization.'),
  ),
  'CSS?': type(CSSTypeSchema).and(
    type('unknown').describe('The CSS values in the UI customization.'),
  ),
  'CSSVersion?': type(CSSVersionTypeSchema).and(
    type('unknown').describe('The CSS version number.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
}).describe("A container for the UI customization information for a user pool's built-in app UI.")

export type UICustomizationType = typeof UICustomizationTypeSchema.infer

export const GetUICustomizationResponseSchema = type({
  UICustomization: type(UICustomizationTypeSchema).and(
    type('unknown').describe('The UI customization information.'),
  ),
})

export type GetUICustomizationResponse = typeof GetUICustomizationResponseSchema.infer

export const GetUICustomizationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe('The client ID for the client app.'),
  ),
})

export type GetUICustomizationRequest = typeof GetUICustomizationRequestSchema.infer

export const GetUserResponseSchema = type({
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The username of the user that you requested.'),
  ),
  UserAttributes: type(AttributeListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
    ),
  ),
  'MFAOptions?': type(MFAOptionListTypeSchema).and(
    type('unknown').describe(
      " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
    ),
  ),
  'PreferredMfaSetting?': type(StringTypeSchema).and(
    type('unknown').describe("The user's preferred MFA setting."),
  ),
  'UserMFASettingList?': type(UserMFASettingListTypeSchema).and(
    type('unknown').describe(
      'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
    ),
  ),
}).describe(
  'Represents the response from the server from the request to get information about the user.',
)

export type GetUserResponse = typeof GetUserResponseSchema.infer

export const GetUserRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A non-expired access token for the user whose information you want to query.',
    ),
  ),
}).describe('Represents the request to get information about the user.')

export type GetUserRequest = typeof GetUserRequestSchema.infer

export const GetUserAttributeVerificationCodeResponseSchema = type({
  'CodeDeliveryDetails?': type(CodeDeliveryDetailsTypeSchema).and(
    type('unknown').describe(
      'The code delivery details returned by the server in response to the request to get the user attribute verification code.',
    ),
  ),
}).describe(
  'The verification code response returned by the server response to get the user attribute verification code.',
)

export type GetUserAttributeVerificationCodeResponse =
  typeof GetUserAttributeVerificationCodeResponseSchema.infer

export const GetUserAttributeVerificationCodeRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A non-expired access token for the user whose attribute verification code you want to generate.',
    ),
  ),
  AttributeName: type(AttributeNameTypeSchema).and(
    type('unknown').describe(
      'The attribute name returned by the server response to get the user attribute verification code.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the GetUserAttributeVerificationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your GetUserAttributeVerificationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to get user attribute verification.')

export type GetUserAttributeVerificationCodeRequest =
  typeof GetUserAttributeVerificationCodeRequestSchema.infer

export const SmsMfaConfigTypeSchema = type({
  'SmsAuthenticationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe(
      "The SMS authentication message that will be sent to users with the code they must sign in. The message must contain the ‘{####}’ placeholder, which is replaced with the code. If the message isn't included, and default message will be used.",
    ),
  ),
  'SmsConfiguration?': type(SmsConfigurationTypeSchema).and(
    type('unknown').describe(
      'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To request Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role that you provide for your Amazon Web Services account.',
    ),
  ),
}).describe('The SMS text message multi-factor authentication (MFA) configuration type.')

export type SmsMfaConfigType = typeof SmsMfaConfigTypeSchema.infer

export const SoftwareTokenMfaConfigTypeSchema = type({
  'Enabled?': type(BooleanTypeSchema).and(
    type('unknown').describe('Specifies whether software token MFA is activated.'),
  ),
}).describe('The type used for enabling software token MFA at the user pool level.')

export type SoftwareTokenMfaConfigType = typeof SoftwareTokenMfaConfigTypeSchema.infer

export const GetUserPoolMfaConfigResponseSchema = type({
  'SmsMfaConfiguration?': type(SmsMfaConfigTypeSchema).and(
    type('unknown').describe(
      'The SMS text message multi-factor authentication (MFA) configuration.',
    ),
  ),
  'SoftwareTokenMfaConfiguration?': type(SoftwareTokenMfaConfigTypeSchema).and(
    type('unknown').describe('The software token multi-factor authentication (MFA) configuration.'),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe(
      "<p>The multi-factor authentication (MFA) configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>",
    ),
  ),
})

export type GetUserPoolMfaConfigResponse = typeof GetUserPoolMfaConfigResponseSchema.infer

export const GetUserPoolMfaConfigRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
})

export type GetUserPoolMfaConfigRequest = typeof GetUserPoolMfaConfigRequestSchema.infer

export const GlobalSignOutResponseSchema = type({}).describe(
  'The response to the request to sign out all devices.',
)

export type GlobalSignOutResponse = typeof GlobalSignOutResponseSchema.infer

export const GlobalSignOutRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user who you want to sign out.',
    ),
  ),
}).describe('Represents the request to sign out all devices.')

export type GlobalSignOutRequest = typeof GlobalSignOutRequestSchema.infer

export const InitiateAuthResponseSchema = type({
  'ChallengeName?': type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      "<p>The name of the challenge that you're responding to with this call. This name is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <p>Valid values include the following:</p> <note> <p>All of the following challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable) in the parameters.</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated on your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. </p> <p>Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RespondToAuthChallenge.html\">RespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to setup an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>. Use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, an administrator should help the user to add a phone number to their account, and then the user should call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should pass both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
    ),
  ),
  'ChallengeParameters?': type(ChallengeParametersTypeSchema).and(
    type('unknown').describe(
      '<p>The challenge parameters. These are returned in the <code>InitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>RespondToAuthChallenge</code>). </p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p>',
    ),
  ),
  'AuthenticationResult?': type(AuthenticationResultTypeSchema).and(
    type('unknown').describe(
      "The result of the authentication response. This result is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
    ),
  ),
}).describe('Initiates the authentication response.')

export type InitiateAuthResponse = typeof InitiateAuthResponseSchema.infer

export const InitiateAuthRequestSchema = type({
  AuthFlow: type(AuthFlowTypeSchema).and(
    type('unknown').describe(
      "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> takes in a valid refresh token and returns new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> takes in <code>USERNAME</code> and <code>SRP_A</code> and returns the SRP variables to be used for next challenge execution.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code> takes in <code>USERNAME</code> and <code>PASSWORD</code> and returns the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code>: Non-SRP authentication flow; user name and password are passed directly. If a user migration Lambda trigger is set, this flow will invoke the user migration Lambda if it doesn't find the user name in the user pool. </p> </li> </ul> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
    ),
  ),
  'AuthParameters?': type(AuthParametersTypeSchema).and(
    type('unknown').describe(
      '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the InitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your InitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the InitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
  ClientId: type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>InitiateAuth</code> calls.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
}).describe('Initiates the authentication request.')

export type InitiateAuthRequest = typeof InitiateAuthRequestSchema.infer

export const ListDevicesResponseSchema = type({
  'Devices?': type(DeviceListTypeSchema).and(
    type('unknown').describe('The devices returned in the list devices response.'),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe('The pagination token for the list device response.'),
  ),
}).describe('Represents the response to list devices.')

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const ListDevicesRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose list of devices you want to view.',
    ),
  ),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('The limit of the device request.'),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe('The pagination token for the list request.'),
  ),
}).describe('Represents the request to list the devices.')

export type ListDevicesRequest = typeof ListDevicesRequestSchema.infer

export const ListGroupsResponseSchema = type({
  'Groups?': type(GroupListTypeSchema).and(
    type('unknown').describe('The group objects for the groups.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListGroupsRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('The limit of the request to list groups.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ProviderDescriptionSchema = type({
  'ProviderName?': type(ProviderNameTypeSchema).and(type('unknown').describe('The IdP name.')),
  'ProviderType?': type(IdentityProviderTypeTypeSchema).and(
    type('unknown').describe('The IdP type.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the provider was last modified.'),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
}).describe('A container for IdP details.')

export type ProviderDescription = typeof ProviderDescriptionSchema.infer

export const ProvidersListTypeSchema = type(type(ProviderDescriptionSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type ProvidersListType = typeof ProvidersListTypeSchema.infer

export const PaginationKeyTypeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type PaginationKeyType = typeof PaginationKeyTypeSchema.infer

export const ListIdentityProvidersResponseSchema = type({
  Providers: type(ProvidersListTypeSchema).and(type('unknown').describe('A list of IdP objects.')),
  'NextToken?': type(PaginationKeyTypeSchema).and(type('unknown').describe('A pagination token.')),
})

export type ListIdentityProvidersResponse = typeof ListIdentityProvidersResponseSchema.infer

export const ListProvidersLimitTypeSchema = type('number.integer >= 0 & number.integer <= 60')

export type ListProvidersLimitType = typeof ListProvidersLimitTypeSchema.infer

export const ListIdentityProvidersRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'MaxResults?': type(ListProvidersLimitTypeSchema).and(
    type('unknown').describe('The maximum number of IdPs to return.'),
  ),
  'NextToken?': type(PaginationKeyTypeSchema).and(type('unknown').describe('A pagination token.')),
})

export type ListIdentityProvidersRequest = typeof ListIdentityProvidersRequestSchema.infer

export const ResourceServersListTypeSchema = type(ResourceServerTypeSchema).array()

export type ResourceServersListType = typeof ResourceServersListTypeSchema.infer

export const ListResourceServersResponseSchema = type({
  ResourceServers: type(ResourceServersListTypeSchema).and(
    type('unknown').describe('The resource servers.'),
  ),
  'NextToken?': type(PaginationKeyTypeSchema).and(type('unknown').describe('A pagination token.')),
})

export type ListResourceServersResponse = typeof ListResourceServersResponseSchema.infer

export const ListResourceServersLimitTypeSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListResourceServersLimitType = typeof ListResourceServersLimitTypeSchema.infer

export const ListResourceServersRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'MaxResults?': type(ListResourceServersLimitTypeSchema).and(
    type('unknown').describe('The maximum number of resource servers to return.'),
  ),
  'NextToken?': type(PaginationKeyTypeSchema).and(type('unknown').describe('A pagination token.')),
})

export type ListResourceServersRequest = typeof ListResourceServersRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(UserPoolTagsTypeSchema).and(
    type('unknown').describe('The tags that are assigned to the user pool.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const UserImportJobsListTypeSchema = type(type(UserImportJobTypeSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type UserImportJobsListType = typeof UserImportJobsListTypeSchema.infer

export const ListUserImportJobsResponseSchema = type({
  'UserImportJobs?': type(UserImportJobsListTypeSchema).and(
    type('unknown').describe('The user import jobs.'),
  ),
  'PaginationToken?': type(PaginationKeyTypeSchema).and(
    type('unknown').describe(
      'An identifier that can be used to return the next set of user import jobs in the list.',
    ),
  ),
}).describe('Represents the response from the server to the request to list the user import jobs.')

export type ListUserImportJobsResponse = typeof ListUserImportJobsResponseSchema.infer

export const PoolQueryLimitTypeSchema = type('number.integer >= 1 & number.integer <= 60')

export type PoolQueryLimitType = typeof PoolQueryLimitTypeSchema.infer

export const ListUserImportJobsRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  MaxResults: type(PoolQueryLimitTypeSchema).and(
    type('unknown').describe('The maximum number of import jobs you want the request to return.'),
  ),
  'PaginationToken?': type(PaginationKeyTypeSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to <code>ListUserImportJobs</code>, which can be used to return the next set of import jobs in the list.',
    ),
  ),
}).describe('Represents the request to list the user import jobs.')

export type ListUserImportJobsRequest = typeof ListUserImportJobsRequestSchema.infer

export const UserPoolClientDescriptionSchema = type({
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'UserPoolId?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to describe the user pool client.',
    ),
  ),
  'ClientName?': type(ClientNameTypeSchema).and(
    type('unknown').describe('The client name from the user pool client description.'),
  ),
}).describe('The description of the user pool client.')

export type UserPoolClientDescription = typeof UserPoolClientDescriptionSchema.infer

export const UserPoolClientListTypeSchema = type(UserPoolClientDescriptionSchema).array()

export type UserPoolClientListType = typeof UserPoolClientListTypeSchema.infer

export const ListUserPoolClientsResponseSchema = type({
  'UserPoolClients?': type(UserPoolClientListTypeSchema).and(
    type('unknown').describe('The user pool clients in the response that lists user pool clients.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the response from the server that lists user pool clients.')

export type ListUserPoolClientsResponse = typeof ListUserPoolClientsResponseSchema.infer

export const QueryLimitSchema = type('number.integer >= 1 & number.integer <= 60')

export type QueryLimit = typeof QueryLimitSchema.infer

export const ListUserPoolClientsRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to list user pool clients.',
    ),
  ),
  'MaxResults?': type(QueryLimitSchema).and(
    type('unknown').describe(
      'The maximum number of results you want the request to return when listing the user pool clients.',
    ),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the request to list the user pool clients.')

export type ListUserPoolClientsRequest = typeof ListUserPoolClientsRequestSchema.infer

export const UserPoolDescriptionTypeSchema = type({
  'Id?': type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The ID in a user pool description.'),
  ),
  'Name?': type(UserPoolNameTypeSchema).and(
    type('unknown').describe('The name in a user pool description.'),
  ),
  'LambdaConfig?': type(LambdaConfigTypeSchema).and(
    type('unknown').describe('The Lambda configuration information in a user pool description.'),
  ),
  'Status?': type(StatusTypeSchema).and(
    type('unknown').describe('The user pool status in a user pool description.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
    ),
  ),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
    ),
  ),
}).describe('A user pool description.')

export type UserPoolDescriptionType = typeof UserPoolDescriptionTypeSchema.infer

export const UserPoolListTypeSchema = type(UserPoolDescriptionTypeSchema).array()

export type UserPoolListType = typeof UserPoolListTypeSchema.infer

export const ListUserPoolsResponseSchema = type({
  'UserPools?': type(UserPoolListTypeSchema).and(
    type('unknown').describe('The user pools from the response to list users.'),
  ),
  'NextToken?': type(PaginationKeyTypeSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the response to list user pools.')

export type ListUserPoolsResponse = typeof ListUserPoolsResponseSchema.infer

export const ListUserPoolsRequestSchema = type({
  'NextToken?': type(PaginationKeyTypeSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
  MaxResults: type(PoolQueryLimitTypeSchema).and(
    type('unknown').describe(
      'The maximum number of results you want the request to return when listing the user pools.',
    ),
  ),
}).describe('Represents the request to list user pools.')

export type ListUserPoolsRequest = typeof ListUserPoolsRequestSchema.infer

export const UsersListTypeSchema = type(UserTypeSchema).array()

export type UsersListType = typeof UsersListTypeSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UsersListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of the user pool users, and their attributes, that match your query.</p> <note> <p>Amazon Cognito creates a profile in your user pool for each native user in your user pool, and each unique user ID from your third-party identity providers (IdPs). When you link users with the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html">AdminLinkProviderForUser</a> API operation, the output of <code>ListUsers</code> displays both the IdP user and the native user that you linked. You can identify IdP users in the <code>Users</code> object of this API response by the IdP prefix that Amazon Cognito appends to <code>Username</code>.</p> </note>',
    ),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('The response from the request to list users.')

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const SearchedAttributeNamesListTypeSchema = type(AttributeNameTypeSchema).array()

export type SearchedAttributeNamesListType = typeof SearchedAttributeNamesListTypeSchema.infer

export const UserFilterTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type UserFilterType = typeof UserFilterTypeSchema.infer

export const ListUsersRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool on which the search should be performed.',
    ),
  ),
  'AttributesToGet?': type(SearchedAttributeNamesListTypeSchema).and(
    type('unknown').describe(
      "A JSON array of user attribute names, for example <code>given_name</code>, that you want Amazon Cognito to include in the response for each user. When you don't provide an <code>AttributesToGet</code> parameter, Amazon Cognito returns all attributes for each user.",
    ),
  ),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('Maximum number of users to be returned.'),
  ),
  'PaginationToken?': type(SearchPaginationTokenTypeSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
  'Filter?': type(UserFilterTypeSchema).and(
    type('unknown').describe(
      '<p>A filter string of the form "<i>AttributeName</i> <i>Filter-Type</i> "<i>AttributeValue</i>"". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, "<code>family_name</code> = \\"Reddy\\"".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, "<code>given_name</code> = \\"Jon\\"". For a prefix ("starts with") match, use ^=, for example, "<code>given_name</code> ^= \\"Jon\\"". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren\'t searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">FilteringCLI output</a> in the <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api">Searching for Users Using the ListUsers API</a> and <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>',
    ),
  ),
}).describe('Represents the request to list users.')

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const ListUsersInGroupResponseSchema = type({
  'Users?': type(UsersListTypeSchema).and(
    type('unknown').describe('The users returned in the request to list users.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that you can use in a later request to return the next set of items in the list.',
    ),
  ),
})

export type ListUsersInGroupResponse = typeof ListUsersInGroupResponseSchema.infer

export const ListUsersInGroupRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
  'Limit?': type(QueryLimitTypeSchema).and(
    type('unknown').describe('The limit of the request to list users.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListUsersInGroupRequest = typeof ListUsersInGroupRequestSchema.infer

export const ResendConfirmationCodeResponseSchema = type({
  'CodeDeliveryDetails?': type(CodeDeliveryDetailsTypeSchema).and(
    type('unknown').describe(
      'The code delivery details returned by the server in response to the request to resend the confirmation code.',
    ),
  ),
}).describe(
  'The response from the server when Amazon Cognito makes the request to resend a confirmation code.',
)

export type ResendConfirmationCodeResponse = typeof ResendConfirmationCodeResponseSchema.infer

export const ResendConfirmationCodeRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'SecretHash?': type(SecretHashTypeSchema).and(
    type('unknown').describe(
      'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe(
      'The <code>username</code> attribute of the user to whom you want to resend a confirmation code.',
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ResendConfirmationCode</code> calls.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ResendConfirmationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ResendConfirmationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to resend the confirmation code.')

export type ResendConfirmationCodeRequest = typeof ResendConfirmationCodeRequestSchema.infer

export const RespondToAuthChallengeResponseSchema = type({
  'ChallengeName?': type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
    ),
  ),
  'ChallengeParameters?': type(ChallengeParametersTypeSchema).and(
    type('unknown').describe(
      'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
    ),
  ),
  'AuthenticationResult?': type(AuthenticationResultTypeSchema).and(
    type('unknown').describe(
      'The result returned by the server in response to the request to respond to the authentication challenge.',
    ),
  ),
}).describe('The response to respond to the authentication challenge.')

export type RespondToAuthChallengeResponse = typeof RespondToAuthChallengeResponseSchema.infer

export const RespondToAuthChallengeRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(type('unknown').describe('The app client ID.')),
  ChallengeName: type(ChallengeNameTypeSchema).and(
    type('unknown').describe(
      '<p>The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.</p> <p> <code>ADMIN_NO_SRP_AUTH</code> isn\'t a valid value.</p>',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service. If <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
    ),
  ),
  'ChallengeResponses?': type(ChallengeResponsesTypeSchema).and(
    type('unknown').describe(
      '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <note> <p> <code>SECRET_HASH</code> (if app client is configured with client secret) applies to all of the inputs that follow (including <code>SOFTWARE_TOKEN_MFA</code>).</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>.</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when you sign in with a remembered device.</p> </note> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>InitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>SOFTWARE_TOKEN_MFA</code>: <code>USERNAME</code> and <code>SOFTWARE_TOKEN_MFA_CODE</code> are required attributes.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code> requires <code>USERNAME</code>, <code>DEVICE_KEY</code>, <code>SRP_A</code> (and <code>SECRET_HASH</code>).</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code> requires everything that <code>PASSWORD_VERIFIER</code> requires, plus <code>DEVICE_KEY</code>.</p> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
    ),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>RespondToAuthChallenge</code> calls.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the RespondToAuthChallenge API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>post authentication</i>, <i>pre token generation</i>, <i>define auth challenge</i>, <i>create auth challenge</i>, and <i>verify auth challenge</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your RespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('The request to respond to an authentication challenge.')

export type RespondToAuthChallengeRequest = typeof RespondToAuthChallengeRequestSchema.infer

export const RevokeTokenResponseSchema = type({})

export type RevokeTokenResponse = typeof RevokeTokenResponseSchema.infer

export const RevokeTokenRequestSchema = type({
  Token: type(TokenModelTypeSchema).and(
    type('unknown').describe('The refresh token that you want to revoke.'),
  ),
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The client ID for the token that you want to revoke.'),
  ),
  'ClientSecret?': type(ClientSecretTypeSchema).and(
    type('unknown').describe(
      'The secret for the client ID. This is required only if the client ID has a secret.',
    ),
  ),
})

export type RevokeTokenRequest = typeof RevokeTokenRequestSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const UnsupportedTokenTypeExceptionSchema = type('unknown')

export type UnsupportedTokenTypeException = typeof UnsupportedTokenTypeExceptionSchema.infer

export const SetLogDeliveryConfigurationResponseSchema = type({
  'LogDeliveryConfiguration?': type(LogDeliveryConfigurationTypeSchema).and(
    type('unknown').describe(
      'The detailed activity logging configuration that you applied to the requested user pool.',
    ),
  ),
})

export type SetLogDeliveryConfigurationResponse =
  typeof SetLogDeliveryConfigurationResponseSchema.infer

export const SetLogDeliveryConfigurationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The ID of the user pool where you want to configure detailed activity logging .',
    ),
  ),
  LogConfigurations: type(LogConfigurationListTypeSchema).and(
    type('unknown').describe(
      'A collection of all of the detailed activity logging configurations for a user pool.',
    ),
  ),
})

export type SetLogDeliveryConfigurationRequest =
  typeof SetLogDeliveryConfigurationRequestSchema.infer

export const SetRiskConfigurationResponseSchema = type({
  RiskConfiguration: type(RiskConfigurationTypeSchema).and(
    type('unknown').describe('The risk configuration.'),
  ),
})

export type SetRiskConfigurationResponse = typeof SetRiskConfigurationResponseSchema.infer

export const SetRiskConfigurationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID. ')),
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe(
      "<p>The app client ID. If <code>ClientId</code> is null, then the risk configuration is mapped to <code>userPoolId</code>. When the client ID is null, the same risk configuration is applied to all the clients in the userPool.</p> <p>Otherwise, <code>ClientId</code> is mapped to the client. When the client ID isn't null, the user pool configuration is overridden and the risk configuration for the client is used instead.</p>",
    ),
  ),
  'CompromisedCredentialsRiskConfiguration?': type(
    CompromisedCredentialsRiskConfigurationTypeSchema,
  ).and(type('unknown').describe('The compromised credentials risk configuration.')),
  'AccountTakeoverRiskConfiguration?': type(AccountTakeoverRiskConfigurationTypeSchema).and(
    type('unknown').describe('The account takeover risk configuration.'),
  ),
  'RiskExceptionConfiguration?': type(RiskExceptionConfigurationTypeSchema).and(
    type('unknown').describe('The configuration to override the risk decision.'),
  ),
})

export type SetRiskConfigurationRequest = typeof SetRiskConfigurationRequestSchema.infer

export const SetUICustomizationResponseSchema = type({
  UICustomization: type(UICustomizationTypeSchema).and(
    type('unknown').describe('The UI customization information.'),
  ),
})

export type SetUICustomizationResponse = typeof SetUICustomizationResponseSchema.infer

export const ImageFileTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type ImageFileType = typeof ImageFileTypeSchema.infer

export const SetUICustomizationRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'ClientId?': type(ClientIdTypeSchema).and(
    type('unknown').describe('The client ID for the client app.'),
  ),
  'CSS?': type(CSSTypeSchema).and(
    type('unknown').describe('The CSS values in the UI customization.'),
  ),
  'ImageFile?': type(ImageFileTypeSchema).and(
    type('unknown').describe('The uploaded logo image for the UI customization.'),
  ),
})

export type SetUICustomizationRequest = typeof SetUICustomizationRequestSchema.infer

export const SetUserMFAPreferenceResponseSchema = type({})

export type SetUserMFAPreferenceResponse = typeof SetUserMFAPreferenceResponseSchema.infer

export const SetUserMFAPreferenceRequestSchema = type({
  'SMSMfaSettings?': type(SMSMfaSettingsTypeSchema).and(
    type('unknown').describe('The SMS text message multi-factor authentication (MFA) settings.'),
  ),
  'SoftwareTokenMfaSettings?': type(SoftwareTokenMfaSettingsTypeSchema).and(
    type('unknown').describe(
      'The time-based one-time password (TOTP) software token MFA settings.',
    ),
  ),
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose MFA preference you want to set.',
    ),
  ),
})

export type SetUserMFAPreferenceRequest = typeof SetUserMFAPreferenceRequestSchema.infer

export const SetUserPoolMfaConfigResponseSchema = type({
  'SmsMfaConfiguration?': type(SmsMfaConfigTypeSchema).and(
    type('unknown').describe('The SMS text message MFA configuration.'),
  ),
  'SoftwareTokenMfaConfiguration?': type(SoftwareTokenMfaConfigTypeSchema).and(
    type('unknown').describe('The software token MFA configuration.'),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe(
      "<p>The MFA configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor enabled.</p> </li> </ul>",
    ),
  ),
})

export type SetUserPoolMfaConfigResponse = typeof SetUserPoolMfaConfigResponseSchema.infer

export const SetUserPoolMfaConfigRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  'SmsMfaConfiguration?': type(SmsMfaConfigTypeSchema).and(
    type('unknown').describe('The SMS text message MFA configuration.'),
  ),
  'SoftwareTokenMfaConfiguration?': type(SoftwareTokenMfaConfigTypeSchema).and(
    type('unknown').describe('The software token MFA configuration.'),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe(
      '<p>The MFA configuration. If you set the MfaConfiguration value to ‘ON’, only users who have set up an MFA factor can sign in. To learn more, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html">Adding Multi-Factor Authentication (MFA) to a user pool</a>. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won\'t be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>',
    ),
  ),
})

export type SetUserPoolMfaConfigRequest = typeof SetUserPoolMfaConfigRequestSchema.infer

export const SetUserSettingsResponseSchema = type({}).describe(
  'The response from the server for a set user settings request.',
)

export type SetUserSettingsResponse = typeof SetUserSettingsResponseSchema.infer

export const SetUserSettingsRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose user settings you want to configure.',
    ),
  ),
  MFAOptions: type(MFAOptionListTypeSchema).and(
    type('unknown').describe(
      'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
    ),
  ),
}).describe('Represents the request to set user settings.')

export type SetUserSettingsRequest = typeof SetUserSettingsRequestSchema.infer

export const SignUpResponseSchema = type({
  UserConfirmed: type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A response from the server indicating that a user registration has been confirmed.',
    ),
  ),
  'CodeDeliveryDetails?': type(CodeDeliveryDetailsTypeSchema).and(
    type('unknown').describe(
      'The code delivery details returned by the server response to the user registration request.',
    ),
  ),
  UserSub: type(StringTypeSchema).and(
    type('unknown').describe(
      "The UUID of the authenticated user. This isn't the same as <code>username</code>.",
    ),
  ),
}).describe('The response from the server for a registration request.')

export type SignUpResponse = typeof SignUpResponseSchema.infer

export const SignUpRequestSchema = type({
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'SecretHash?': type(SecretHashTypeSchema).and(
    type('unknown').describe(
      'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
    ),
  ),
  Username: type(UsernameTypeSchema).and(
    type('unknown').describe('The user name of the user you want to register.'),
  ),
  Password: type(PasswordTypeSchema).and(
    type('unknown').describe('The password of the user you want to register.'),
  ),
  'UserAttributes?': type(AttributeListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
    ),
  ),
  'ValidationData?': type(AttributeListTypeSchema).and(
    type('unknown').describe('The validation data in the request to register a user.'),
  ),
  'AnalyticsMetadata?': type(AnalyticsMetadataTypeSchema).and(
    type('unknown').describe(
      'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>SignUp</code> calls.',
    ),
  ),
  'UserContextData?': type(UserContextDataTypeSchema).and(
    type('unknown').describe(
      'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the SignUp API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>post confirmation</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your SignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to register a user.')

export type SignUpRequest = typeof SignUpRequestSchema.infer

export const StartUserImportJobResponseSchema = type({
  'UserImportJob?': type(UserImportJobTypeSchema).and(
    type('unknown').describe('The job object that represents the user import job.'),
  ),
}).describe('Represents the response from the server to the request to start the user import job.')

export type StartUserImportJobResponse = typeof StartUserImportJobResponseSchema.infer

export const StartUserImportJobRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  JobId: type(UserImportJobIdTypeSchema).and(
    type('unknown').describe('The job ID for the user import job.'),
  ),
}).describe('Represents the request to start the user import job.')

export type StartUserImportJobRequest = typeof StartUserImportJobRequestSchema.infer

export const StopUserImportJobResponseSchema = type({
  'UserImportJob?': type(UserImportJobTypeSchema).and(
    type('unknown').describe('The job object that represents the user import job.'),
  ),
}).describe('Represents the response from the server to the request to stop the user import job.')

export type StopUserImportJobResponse = typeof StopUserImportJobResponseSchema.infer

export const StopUserImportJobRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool that the users are being imported into.',
    ),
  ),
  JobId: type(UserImportJobIdTypeSchema).and(
    type('unknown').describe('The job ID for the user import job.'),
  ),
}).describe('Represents the request to stop the user import job.')

export type StopUserImportJobRequest = typeof StopUserImportJobRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user pool to assign the tags to.',
    ),
  ),
  Tags: type(UserPoolTagsTypeSchema).and(
    type('unknown').describe('The tags to assign to the user pool.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeysType = typeof TagKeysTypeSchema.infer

export const UserPoolTagsListTypeSchema = type(TagKeysTypeSchema).array()

export type UserPoolTagsListType = typeof UserPoolTagsListTypeSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
    ),
  ),
  TagKeys: type(UserPoolTagsListTypeSchema).and(
    type('unknown').describe('The keys of the tags to remove from the user pool.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAuthEventFeedbackResponseSchema = type({})

export type UpdateAuthEventFeedbackResponse = typeof UpdateAuthEventFeedbackResponseSchema.infer

export const UpdateAuthEventFeedbackRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  Username: type(UsernameTypeSchema).and(type('unknown').describe('The user pool username.')),
  EventId: type(EventIdTypeSchema).and(type('unknown').describe('The event ID.')),
  FeedbackToken: type(TokenModelTypeSchema).and(type('unknown').describe('The feedback token.')),
  FeedbackValue: type(FeedbackValueTypeSchema).and(
    type('unknown').describe(
      "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
    ),
  ),
})

export type UpdateAuthEventFeedbackRequest = typeof UpdateAuthEventFeedbackRequestSchema.infer

export const UpdateDeviceStatusResponseSchema = type({}).describe(
  'The response to the request to update the device status.',
)

export type UpdateDeviceStatusResponse = typeof UpdateDeviceStatusResponseSchema.infer

export const UpdateDeviceStatusRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose device status you want to update.',
    ),
  ),
  DeviceKey: type(DeviceKeyTypeSchema).and(type('unknown').describe('The device key.')),
  'DeviceRememberedStatus?': type(DeviceRememberedStatusTypeSchema).and(
    type('unknown').describe('The status of whether a device is remembered.'),
  ),
}).describe('Represents the request to update the device status.')

export type UpdateDeviceStatusRequest = typeof UpdateDeviceStatusRequestSchema.infer

export const UpdateGroupResponseSchema = type({
  'Group?': type(GroupTypeSchema).and(type('unknown').describe('The group object for the group.')),
})

export type UpdateGroupResponse = typeof UpdateGroupResponseSchema.infer

export const UpdateGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(type('unknown').describe('The name of the group.')),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('A string containing the new description of the group.'),
  ),
  'RoleArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The new role Amazon Resource Name (ARN) for the group. This is used for setting the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims in the token.',
    ),
  ),
  'Precedence?': type(PrecedenceTypeSchema).and(
    type('unknown').describe(
      'The new precedence value for the group. For more information about this parameter, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_CreateGroup.html">CreateGroup</a>.',
    ),
  ),
})

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateIdentityProviderResponseSchema = type({
  IdentityProvider: type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The identity provider details.'),
  ),
})

export type UpdateIdentityProviderResponse = typeof UpdateIdentityProviderResponseSchema.infer

export const UpdateIdentityProviderRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(type('unknown').describe('The user pool ID.')),
  ProviderName: type(ProviderNameTypeSchema).and(type('unknown').describe('The IdP name.')),
  'ProviderDetails?': type(ProviderDetailsTypeSchema).and(
    type('unknown').describe(
      'The IdP details to be updated, such as <code>MetadataURL</code> and <code>MetadataFile</code>.',
    ),
  ),
  'AttributeMapping?': type(AttributeMappingTypeSchema).and(
    type('unknown').describe('The IdP attribute mapping to be changed.'),
  ),
  'IdpIdentifiers?': type(IdpIdentifiersListTypeSchema).and(
    type('unknown').describe('A list of IdP identifiers.'),
  ),
})

export type UpdateIdentityProviderRequest = typeof UpdateIdentityProviderRequestSchema.infer

export const UpdateResourceServerResponseSchema = type({
  ResourceServer: type(ResourceServerTypeSchema).and(
    type('unknown').describe('The resource server.'),
  ),
})

export type UpdateResourceServerResponse = typeof UpdateResourceServerResponseSchema.infer

export const UpdateResourceServerRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool.'),
  ),
  Identifier: type(ResourceServerIdentifierTypeSchema).and(
    type('unknown').describe('The identifier for the resource server.'),
  ),
  Name: type(ResourceServerNameTypeSchema).and(
    type('unknown').describe('The name of the resource server.'),
  ),
  'Scopes?': type(ResourceServerScopeListTypeSchema).and(
    type('unknown').describe('The scope values to be set for the resource server.'),
  ),
})

export type UpdateResourceServerRequest = typeof UpdateResourceServerRequestSchema.infer

export const CodeDeliveryDetailsListTypeSchema = type(CodeDeliveryDetailsTypeSchema).array()

export type CodeDeliveryDetailsListType = typeof CodeDeliveryDetailsListTypeSchema.infer

export const UpdateUserAttributesResponseSchema = type({
  'CodeDeliveryDetailsList?': type(CodeDeliveryDetailsListTypeSchema).and(
    type('unknown').describe(
      'The code delivery details list from the server for the request to update user attributes.',
    ),
  ),
}).describe('Represents the response from the server for the request to update user attributes.')

export type UpdateUserAttributesResponse = typeof UpdateUserAttributesResponseSchema.infer

export const UpdateUserAttributesRequestSchema = type({
  UserAttributes: type(AttributeListTypeSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If you have set an attribute to require verification before Amazon Cognito updates its value, this request doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p>',
    ),
  ),
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose user attributes you want to update.',
    ),
  ),
  'ClientMetadata?': type(ClientMetadataTypeSchema).and(
    type('unknown').describe(
      "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action initiates. </p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the UpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your UpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
    ),
  ),
}).describe('Represents the request to update user attributes.')

export type UpdateUserAttributesRequest = typeof UpdateUserAttributesRequestSchema.infer

export const UpdateUserPoolResponseSchema = type({}).describe(
  'Represents the response from the server when you make a request to update the user pool.',
)

export type UpdateUserPoolResponse = typeof UpdateUserPoolResponseSchema.infer

export const UpdateUserPoolRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe('The user pool ID for the user pool you want to update.'),
  ),
  'Policies?': type(UserPoolPolicyTypeSchema).and(
    type('unknown').describe('A container with the policies you want to update in a user pool.'),
  ),
  'DeletionProtection?': type(DeletionProtectionTypeSchema).and(
    type('unknown').describe(
      '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
    ),
  ),
  'LambdaConfig?': type(LambdaConfigTypeSchema).and(
    type('unknown').describe(
      'The Lambda configuration information from the request to update the user pool.',
    ),
  ),
  'AutoVerifiedAttributes?': type(VerifiedAttributesListTypeSchema).and(
    type('unknown').describe(
      'The attributes that are automatically verified when Amazon Cognito requests to update user pools.',
    ),
  ),
  'SmsVerificationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationMessage?': type(EmailVerificationMessageTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'EmailVerificationSubject?': type(EmailVerificationSubjectTypeSchema).and(
    type('unknown').describe(
      'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
    ),
  ),
  'VerificationMessageTemplate?': type(VerificationMessageTemplateTypeSchema).and(
    type('unknown').describe('The template for verification messages.'),
  ),
  'SmsAuthenticationMessage?': type(SmsVerificationMessageTypeSchema).and(
    type('unknown').describe('The contents of the SMS authentication message.'),
  ),
  'UserAttributeUpdateSettings?': type(UserAttributeUpdateSettingsTypeSchema).and(
    type('unknown').describe(
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
    ),
  ),
  'MfaConfiguration?': type(UserPoolMfaTypeSchema).and(
    type('unknown').describe(
      '<p>Possible values include:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren\'t required and can\'t be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify ON when you\'re initially creating a user pool. You can use the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserPoolMfaConfig.html">SetUserPoolMfaConfig</a> API operation to turn MFA "ON" for existing user pools. </p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>',
    ),
  ),
  'DeviceConfiguration?': type(DeviceConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
    ),
  ),
  'EmailConfiguration?': type(EmailConfigurationTypeSchema).and(
    type('unknown').describe(
      'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for email invitation and verification messages from your user pool.',
    ),
  ),
  'SmsConfiguration?': type(SmsConfigurationTypeSchema).and(
    type('unknown').describe(
      'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
    ),
  ),
  'UserPoolTags?': type(UserPoolTagsTypeSchema).and(
    type('unknown').describe(
      'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
    ),
  ),
  'AdminCreateUserConfig?': type(AdminCreateUserConfigTypeSchema).and(
    type('unknown').describe('The configuration for <code>AdminCreateUser</code> requests.'),
  ),
  'UserPoolAddOns?': type(UserPoolAddOnsTypeSchema).and(
    type('unknown').describe(
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
    ),
  ),
  'AccountRecoverySetting?': type(AccountRecoverySettingTypeSchema).and(
    type('unknown').describe(
      "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
    ),
  ),
}).describe('Represents the request to update the user pool.')

export type UpdateUserPoolRequest = typeof UpdateUserPoolRequestSchema.infer

export const UpdateUserPoolClientResponseSchema = type({
  'UserPoolClient?': type(UserPoolClientTypeSchema).and(
    type('unknown').describe(
      'The user pool client value from the response from the server when you request to update the user pool client.',
    ),
  ),
}).describe(
  'Represents the response from the server to the request to update the user pool client.',
)

export type UpdateUserPoolClientResponse = typeof UpdateUserPoolClientResponseSchema.infer

export const UpdateUserPoolClientRequestSchema = type({
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      'The user pool ID for the user pool where you want to update the user pool client.',
    ),
  ),
  ClientId: type(ClientIdTypeSchema).and(
    type('unknown').describe('The ID of the client associated with the user pool.'),
  ),
  'ClientName?': type(ClientNameTypeSchema).and(
    type('unknown').describe('The client name from the update user pool client request.'),
  ),
  'RefreshTokenValidity?': type(RefreshTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
    ),
  ),
  'AccessTokenValidity?': type(AccessTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
    ),
  ),
  'IdTokenValidity?': type(IdTokenValidityTypeSchema).and(
    type('unknown').describe(
      "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
    ),
  ),
  'TokenValidityUnits?': type(TokenValidityUnitsTypeSchema).and(
    type('unknown').describe(
      'The time units you use when you set the duration of ID, access, and refresh tokens. The default unit for RefreshToken is days, and the default for ID and access tokens is hours.',
    ),
  ),
  'ReadAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe('The read-only attributes of the user pool.'),
  ),
  'WriteAttributes?': type(ClientPermissionListTypeSchema).and(
    type('unknown').describe('The writeable attributes of the user pool.'),
  ),
  'ExplicitAuthFlows?': type(ExplicitAuthFlowsListTypeSchema).and(
    type('unknown').describe(
      "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
    ),
  ),
  'SupportedIdentityProviders?': type(SupportedIdentityProvidersListTypeSchema).and(
    type('unknown').describe(
      'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
    ),
  ),
  'CallbackURLs?': type(CallbackURLsListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
    ),
  ),
  'LogoutURLs?': type(LogoutURLsListTypeSchema).and(
    type('unknown').describe('A list of allowed logout URLs for the IdPs.'),
  ),
  'DefaultRedirectURI?': type(RedirectUrlTypeSchema).and(
    type('unknown').describe(
      '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for <code>http://localhost</code> for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
    ),
  ),
  'AllowedOAuthFlows?': type(OAuthFlowsTypeSchema).and(
    type('unknown').describe(
      '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
    ),
  ),
  'AllowedOAuthScopes?': type(ScopeListTypeSchema).and(
    type('unknown').describe(
      'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
    ),
  ),
  'AllowedOAuthFlowsUserPoolClient?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
    ),
  ),
  'AnalyticsConfiguration?': type(AnalyticsConfigurationTypeSchema).and(
    type('unknown').describe(
      "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for this user pool.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
    ),
  ),
  'PreventUserExistenceErrors?': type(PreventUserExistenceErrorTypesSchema).and(
    type('unknown').describe(
      "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
    ),
  ),
  'EnableTokenRevocation?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      'Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
    ),
  ),
  'EnablePropagateAdditionalUserContextData?': type(WrappedBooleanTypeSchema).and(
    type('unknown').describe(
      'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
    ),
  ),
  'AuthSessionValidity?': type(AuthSessionValidityTypeSchema).and(
    type('unknown').describe(
      'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
    ),
  ),
}).describe('Represents the request to update the user pool client.')

export type UpdateUserPoolClientRequest = typeof UpdateUserPoolClientRequestSchema.infer

export const UpdateUserPoolDomainResponseSchema = type({
  'CloudFrontDomain?': type(DomainTypeSchema).and(
    type('unknown').describe(
      'The Amazon CloudFront endpoint that Amazon Cognito set up when you added the custom domain to your user pool.',
    ),
  ),
}).describe('The UpdateUserPoolDomain response output.')

export type UpdateUserPoolDomainResponse = typeof UpdateUserPoolDomainResponseSchema.infer

export const UpdateUserPoolDomainRequestSchema = type({
  Domain: type(DomainTypeSchema).and(
    type('unknown').describe(
      "<p>The domain name for the custom domain that hosts the sign-up and sign-in pages for your application. One example might be <code>auth.example.com</code>. </p> <p>This string can include only lowercase letters, numbers, and hyphens. Don't use a hyphen for the first or last character. Use periods to separate subdomain names.</p>",
    ),
  ),
  UserPoolId: type(UserPoolIdTypeSchema).and(
    type('unknown').describe(
      "The ID of the user pool that is associated with the custom domain whose certificate you're updating.",
    ),
  ),
  CustomDomainConfig: type(CustomDomainConfigTypeSchema).and(
    type('unknown').describe(
      'The configuration for a custom domain that hosts the sign-up and sign-in pages for your application. Use this object to specify an SSL certificate that is managed by ACM.',
    ),
  ),
}).describe('The UpdateUserPoolDomain request input.')

export type UpdateUserPoolDomainRequest = typeof UpdateUserPoolDomainRequestSchema.infer

export const VerifySoftwareTokenResponseTypeSchema = type("'SUCCESS' | 'ERROR'")

export type VerifySoftwareTokenResponseType = typeof VerifySoftwareTokenResponseTypeSchema.infer

export const VerifySoftwareTokenResponseSchema = type({
  'Status?': type(VerifySoftwareTokenResponseTypeSchema).and(
    type('unknown').describe('The status of the verify software token.'),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service.',
    ),
  ),
})

export type VerifySoftwareTokenResponse = typeof VerifySoftwareTokenResponseSchema.infer

export const SoftwareTokenMFAUserCodeTypeSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))

export type SoftwareTokenMFAUserCodeType = typeof SoftwareTokenMFAUserCodeTypeSchema.infer

export const VerifySoftwareTokenRequestSchema = type({
  'AccessToken?': type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose software token you want to verify.',
    ),
  ),
  'Session?': type(SessionTypeSchema).and(
    type('unknown').describe(
      'The session that should be passed both ways in challenge-response calls to the service.',
    ),
  ),
  UserCode: type(SoftwareTokenMFAUserCodeTypeSchema).and(
    type('unknown').describe(
      'The one- time password computed using the secret code returned by <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AssociateSoftwareToken.html">AssociateSoftwareToken</a>.',
    ),
  ),
  'FriendlyDeviceName?': type(StringTypeSchema).and(
    type('unknown').describe('The friendly device name.'),
  ),
})

export type VerifySoftwareTokenRequest = typeof VerifySoftwareTokenRequestSchema.infer

export const EnableSoftwareTokenMFAExceptionSchema = type('unknown')

export type EnableSoftwareTokenMFAException = typeof EnableSoftwareTokenMFAExceptionSchema.infer

export const VerifyUserAttributeResponseSchema = type({}).describe(
  'A container representing the response from the server from the request to verify user attributes.',
)

export type VerifyUserAttributeResponse = typeof VerifyUserAttributeResponseSchema.infer

export const VerifyUserAttributeRequestSchema = type({
  AccessToken: type(TokenModelTypeSchema).and(
    type('unknown').describe(
      'A valid access token that Amazon Cognito issued to the user whose user attributes you want to verify.',
    ),
  ),
  AttributeName: type(AttributeNameTypeSchema).and(
    type('unknown').describe('The attribute name in the request to verify user attributes.'),
  ),
  Code: type(ConfirmationCodeTypeSchema).and(
    type('unknown').describe('The verification code in the request to verify user attributes.'),
  ),
}).describe('Represents the request to verify user attributes.')

export type VerifyUserAttributeRequest = typeof VerifyUserAttributeRequestSchema.infer

export const AttributeMappingKeyTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AttributeMappingKeyType = typeof AttributeMappingKeyTypeSchema.infer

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

export const postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AddCustomAttributes'",
      })['~standard'],
    },
    json: { '~standard': AddCustomAttributesRequestSchema['~standard'] },
    response: { '~standard': AddCustomAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminAddUserToGroup'",
      })['~standard'],
    },
    json: { '~standard': AdminAddUserToGroupRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminConfirmSignUp'",
      })['~standard'],
    },
    json: { '~standard': AdminConfirmSignUpRequestSchema['~standard'] },
    response: { '~standard': AdminConfirmSignUpResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminCreateUser'",
    })['~standard'],
  },
  json: { '~standard': AdminCreateUserRequestSchema['~standard'] },
  response: { '~standard': AdminCreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminDeleteUser'",
    })['~standard'],
  },
  json: { '~standard': AdminDeleteUserRequestSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'",
      })['~standard'],
    },
    json: { '~standard': AdminDeleteUserAttributesRequestSchema['~standard'] },
    response: { '~standard': AdminDeleteUserAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminDisableProviderForUser'",
      })['~standard'],
    },
    json: { '~standard': AdminDisableProviderForUserRequestSchema['~standard'] },
    response: { '~standard': AdminDisableProviderForUserResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminDisableUser'",
      })['~standard'],
    },
    json: { '~standard': AdminDisableUserRequestSchema['~standard'] },
    response: { '~standard': AdminDisableUserResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminEnableUser'",
    })['~standard'],
  },
  json: { '~standard': AdminEnableUserRequestSchema['~standard'] },
  response: { '~standard': AdminEnableUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminForgetDevice'",
      })['~standard'],
    },
    json: { '~standard': AdminForgetDeviceRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminGetDevice'",
    })['~standard'],
  },
  json: { '~standard': AdminGetDeviceRequestSchema['~standard'] },
  response: { '~standard': AdminGetDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.AdminGetUser'",
    })['~standard'],
  },
  json: { '~standard': AdminGetUserRequestSchema['~standard'] },
  response: { '~standard': AdminGetUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminInitiateAuth'",
      })['~standard'],
    },
    json: { '~standard': AdminInitiateAuthRequestSchema['~standard'] },
    response: { '~standard': AdminInitiateAuthResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminLinkProviderForUser'",
      })['~standard'],
    },
    json: { '~standard': AdminLinkProviderForUserRequestSchema['~standard'] },
    response: { '~standard': AdminLinkProviderForUserResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminListDevices'",
      })['~standard'],
    },
    json: { '~standard': AdminListDevicesRequestSchema['~standard'] },
    response: { '~standard': AdminListDevicesResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserHandler =
  defineHandler({
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminListGroupsForUser'",
      })['~standard'],
    },
    json: { '~standard': AdminListGroupsForUserRequestSchema['~standard'] },
    response: { '~standard': AdminListGroupsForUserResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminListUserAuthEvents'",
      })['~standard'],
    },
    json: { '~standard': AdminListUserAuthEventsRequestSchema['~standard'] },
    response: { '~standard': AdminListUserAuthEventsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'",
      })['~standard'],
    },
    json: { '~standard': AdminRemoveUserFromGroupRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminResetUserPassword'",
      })['~standard'],
    },
    json: { '~standard': AdminResetUserPasswordRequestSchema['~standard'] },
    response: { '~standard': AdminResetUserPasswordResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'",
      })['~standard'],
    },
    json: { '~standard': AdminRespondToAuthChallengeRequestSchema['~standard'] },
    response: { '~standard': AdminRespondToAuthChallengeResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'",
      })['~standard'],
    },
    json: { '~standard': AdminSetUserMFAPreferenceRequestSchema['~standard'] },
    response: { '~standard': AdminSetUserMFAPreferenceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminSetUserPassword'",
      })['~standard'],
    },
    json: { '~standard': AdminSetUserPasswordRequestSchema['~standard'] },
    response: { '~standard': AdminSetUserPasswordResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminSetUserSettings'",
      })['~standard'],
    },
    json: { '~standard': AdminSetUserSettingsRequestSchema['~standard'] },
    response: { '~standard': AdminSetUserSettingsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'",
      })['~standard'],
    },
    json: { '~standard': AdminUpdateAuthEventFeedbackRequestSchema['~standard'] },
    response: { '~standard': AdminUpdateAuthEventFeedbackResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'",
      })['~standard'],
    },
    json: { '~standard': AdminUpdateDeviceStatusRequestSchema['~standard'] },
    response: { '~standard': AdminUpdateDeviceStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'",
      })['~standard'],
    },
    json: { '~standard': AdminUpdateUserAttributesRequestSchema['~standard'] },
    response: { '~standard': AdminUpdateUserAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'",
      })['~standard'],
    },
    json: { '~standard': AdminUserGlobalSignOutRequestSchema['~standard'] },
    response: { '~standard': AdminUserGlobalSignOutResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.AssociateSoftwareToken'",
      })['~standard'],
    },
    json: { '~standard': AssociateSoftwareTokenRequestSchema['~standard'] },
    response: { '~standard': AssociateSoftwareTokenResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ChangePassword'",
    })['~standard'],
  },
  json: { '~standard': ChangePasswordRequestSchema['~standard'] },
  response: { '~standard': ChangePasswordResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ConfirmDevice'",
    })['~standard'],
  },
  json: { '~standard': ConfirmDeviceRequestSchema['~standard'] },
  response: { '~standard': ConfirmDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ConfirmForgotPassword'",
      })['~standard'],
    },
    json: { '~standard': ConfirmForgotPasswordRequestSchema['~standard'] },
    response: { '~standard': ConfirmForgotPasswordResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ConfirmSignUp'",
    })['~standard'],
  },
  json: { '~standard': ConfirmSignUpRequestSchema['~standard'] },
  response: { '~standard': ConfirmSignUpResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.CreateGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateGroupRequestSchema['~standard'] },
  response: { '~standard': CreateGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateIdentityProvider'",
      })['~standard'],
    },
    json: { '~standard': CreateIdentityProviderRequestSchema['~standard'] },
    response: { '~standard': CreateIdentityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateResourceServer'",
      })['~standard'],
    },
    json: { '~standard': CreateResourceServerRequestSchema['~standard'] },
    response: { '~standard': CreateResourceServerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateUserImportJob'",
      })['~standard'],
    },
    json: { '~standard': CreateUserImportJobRequestSchema['~standard'] },
    response: { '~standard': CreateUserImportJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.CreateUserPool'",
    })['~standard'],
  },
  json: { '~standard': CreateUserPoolRequestSchema['~standard'] },
  response: { '~standard': CreateUserPoolResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateUserPoolClient'",
      })['~standard'],
    },
    json: { '~standard': CreateUserPoolClientRequestSchema['~standard'] },
    response: { '~standard': CreateUserPoolClientResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.CreateUserPoolDomain'",
      })['~standard'],
    },
    json: { '~standard': CreateUserPoolDomainRequestSchema['~standard'] },
    response: { '~standard': CreateUserPoolDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteGroupRequestSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteIdentityProvider'",
      })['~standard'],
    },
    json: { '~standard': DeleteIdentityProviderRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteResourceServer'",
      })['~standard'],
    },
    json: { '~standard': DeleteResourceServerRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteUserAttributes'",
      })['~standard'],
    },
    json: { '~standard': DeleteUserAttributesRequestSchema['~standard'] },
    response: { '~standard': DeleteUserAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteUserPool'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserPoolRequestSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteUserPoolClient'",
      })['~standard'],
    },
    json: { '~standard': DeleteUserPoolClientRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteUserPoolDomain'",
      })['~standard'],
    },
    json: { '~standard': DeleteUserPoolDomainRequestSchema['~standard'] },
    response: { '~standard': DeleteUserPoolDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeIdentityProvider'",
      })['~standard'],
    },
    json: { '~standard': DescribeIdentityProviderRequestSchema['~standard'] },
    response: { '~standard': DescribeIdentityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeResourceServer'",
      })['~standard'],
    },
    json: { '~standard': DescribeResourceServerRequestSchema['~standard'] },
    response: { '~standard': DescribeResourceServerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeRiskConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeRiskConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeRiskConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserImportJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeUserImportJobRequestSchema['~standard'] },
    response: { '~standard': DescribeUserImportJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserPool'",
      })['~standard'],
    },
    json: { '~standard': DescribeUserPoolRequestSchema['~standard'] },
    response: { '~standard': DescribeUserPoolResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserPoolClient'",
      })['~standard'],
    },
    json: { '~standard': DescribeUserPoolClientRequestSchema['~standard'] },
    response: { '~standard': DescribeUserPoolClientResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserPoolDomain'",
      })['~standard'],
    },
    json: { '~standard': DescribeUserPoolDomainRequestSchema['~standard'] },
    response: { '~standard': DescribeUserPoolDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ForgetDevice'",
    })['~standard'],
  },
  json: { '~standard': ForgetDeviceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ForgotPassword'",
    })['~standard'],
  },
  json: { '~standard': ForgotPasswordRequestSchema['~standard'] },
  response: { '~standard': ForgotPasswordResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.GetCSVHeader'",
    })['~standard'],
  },
  json: { '~standard': GetCSVHeaderRequestSchema['~standard'] },
  response: { '~standard': GetCSVHeaderResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.GetDevice'",
    })['~standard'],
  },
  json: { '~standard': GetDeviceRequestSchema['~standard'] },
  response: { '~standard': GetDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.GetGroup'",
    })['~standard'],
  },
  json: { '~standard': GetGroupRequestSchema['~standard'] },
  response: { '~standard': GetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier'",
      })['~standard'],
    },
    json: { '~standard': GetIdentityProviderByIdentifierRequestSchema['~standard'] },
    response: { '~standard': GetIdentityProviderByIdentifierResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'",
      })['~standard'],
    },
    json: { '~standard': GetLogDeliveryConfigurationRequestSchema['~standard'] },
    response: { '~standard': GetLogDeliveryConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetSigningCertificate'",
      })['~standard'],
    },
    json: { '~standard': GetSigningCertificateRequestSchema['~standard'] },
    response: { '~standard': GetSigningCertificateResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetUICustomization'",
      })['~standard'],
    },
    json: { '~standard': GetUICustomizationRequestSchema['~standard'] },
    response: { '~standard': GetUICustomizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.GetUser'",
    })['~standard'],
  },
  json: { '~standard': GetUserRequestSchema['~standard'] },
  response: { '~standard': GetUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode'",
      })['~standard'],
    },
    json: { '~standard': GetUserAttributeVerificationCodeRequestSchema['~standard'] },
    response: { '~standard': GetUserAttributeVerificationCodeResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'",
      })['~standard'],
    },
    json: { '~standard': GetUserPoolMfaConfigRequestSchema['~standard'] },
    response: { '~standard': GetUserPoolMfaConfigResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.GlobalSignOut'",
    })['~standard'],
  },
  json: { '~standard': GlobalSignOutRequestSchema['~standard'] },
  response: { '~standard': GlobalSignOutResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.InitiateAuth'",
    })['~standard'],
  },
  json: { '~standard': InitiateAuthRequestSchema['~standard'] },
  response: { '~standard': InitiateAuthResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListDevicesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListDevices'",
    })['~standard'],
  },
  json: { '~standard': ListDevicesRequestSchema['~standard'] },
  response: { '~standard': ListDevicesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListGroupsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListGroups'",
    })['~standard'],
  },
  json: { '~standard': ListGroupsRequestSchema['~standard'] },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListIdentityProviders'",
      })['~standard'],
    },
    json: { '~standard': ListIdentityProvidersRequestSchema['~standard'] },
    response: { '~standard': ListIdentityProvidersResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListResourceServers'",
      })['~standard'],
    },
    json: { '~standard': ListResourceServersRequestSchema['~standard'] },
    response: { '~standard': ListResourceServersResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListUserImportJobs'",
      })['~standard'],
    },
    json: { '~standard': ListUserImportJobsRequestSchema['~standard'] },
    response: { '~standard': ListUserImportJobsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListUserPoolClients'",
      })['~standard'],
    },
    json: { '~standard': ListUserPoolClientsRequestSchema['~standard'] },
    response: { '~standard': ListUserPoolClientsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListUserPools'",
    })['~standard'],
  },
  json: { '~standard': ListUserPoolsRequestSchema['~standard'] },
  response: { '~standard': ListUserPoolsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'PaginationToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListUsers'",
    })['~standard'],
  },
  json: { '~standard': ListUsersRequestSchema['~standard'] },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupHandler = defineHandler(
  {
    query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ListUsersInGroup'",
      })['~standard'],
    },
    json: { '~standard': ListUsersInGroupRequestSchema['~standard'] },
    response: { '~standard': ListUsersInGroupResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.ResendConfirmationCode'",
      })['~standard'],
    },
    json: { '~standard': ResendConfirmationCodeRequestSchema['~standard'] },
    response: { '~standard': ResendConfirmationCodeResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.RespondToAuthChallenge'",
      })['~standard'],
    },
    json: { '~standard': RespondToAuthChallengeRequestSchema['~standard'] },
    response: { '~standard': RespondToAuthChallengeResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.RevokeToken'",
    })['~standard'],
  },
  json: { '~standard': RevokeTokenRequestSchema['~standard'] },
  response: { '~standard': RevokeTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'",
      })['~standard'],
    },
    json: { '~standard': SetLogDeliveryConfigurationRequestSchema['~standard'] },
    response: { '~standard': SetLogDeliveryConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetRiskConfiguration'",
      })['~standard'],
    },
    json: { '~standard': SetRiskConfigurationRequestSchema['~standard'] },
    response: { '~standard': SetRiskConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetUICustomization'",
      })['~standard'],
    },
    json: { '~standard': SetUICustomizationRequestSchema['~standard'] },
    response: { '~standard': SetUICustomizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetUserMFAPreference'",
      })['~standard'],
    },
    json: { '~standard': SetUserMFAPreferenceRequestSchema['~standard'] },
    response: { '~standard': SetUserMFAPreferenceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'",
      })['~standard'],
    },
    json: { '~standard': SetUserPoolMfaConfigRequestSchema['~standard'] },
    response: { '~standard': SetUserPoolMfaConfigResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.SetUserSettings'",
    })['~standard'],
  },
  json: { '~standard': SetUserSettingsRequestSchema['~standard'] },
  response: { '~standard': SetUserSettingsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSignUpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.SignUp'",
    })['~standard'],
  },
  json: { '~standard': SignUpRequestSchema['~standard'] },
  response: { '~standard': SignUpResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.StartUserImportJob'",
      })['~standard'],
    },
    json: { '~standard': StartUserImportJobRequestSchema['~standard'] },
    response: { '~standard': StartUserImportJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.StopUserImportJob'",
      })['~standard'],
    },
    json: { '~standard': StopUserImportJobRequestSchema['~standard'] },
    response: { '~standard': StopUserImportJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'",
      })['~standard'],
    },
    json: { '~standard': UpdateAuthEventFeedbackRequestSchema['~standard'] },
    response: { '~standard': UpdateAuthEventFeedbackResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateDeviceStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateDeviceStatusRequestSchema['~standard'] },
    response: { '~standard': UpdateDeviceStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateIdentityProvider'",
      })['~standard'],
    },
    json: { '~standard': UpdateIdentityProviderRequestSchema['~standard'] },
    response: { '~standard': UpdateIdentityProviderResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateResourceServer'",
      })['~standard'],
    },
    json: { '~standard': UpdateResourceServerRequestSchema['~standard'] },
    response: { '~standard': UpdateResourceServerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserAttributes'",
      })['~standard'],
    },
    json: { '~standard': UpdateUserAttributesRequestSchema['~standard'] },
    response: { '~standard': UpdateUserAttributesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserPool'",
    })['~standard'],
  },
  json: { '~standard': UpdateUserPoolRequestSchema['~standard'] },
  response: { '~standard': UpdateUserPoolResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserPoolClient'",
      })['~standard'],
    },
    json: { '~standard': UpdateUserPoolClientRequestSchema['~standard'] },
    response: { '~standard': UpdateUserPoolClientResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.UpdateUserPoolDomain'",
      })['~standard'],
    },
    json: { '~standard': UpdateUserPoolDomainRequestSchema['~standard'] },
    response: { '~standard': UpdateUserPoolDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.VerifySoftwareToken'",
      })['~standard'],
    },
    json: { '~standard': VerifySoftwareTokenRequestSchema['~standard'] },
    response: { '~standard': VerifySoftwareTokenResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.VerifyUserAttribute'",
      })['~standard'],
    },
    json: { '~standard': VerifyUserAttributeRequestSchema['~standard'] },
    response: { '~standard': VerifyUserAttributeResponseSchema['~standard'] },
  })
