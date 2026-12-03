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

export const AddCustomAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'AddCustomAttributesResponse',
    description:
      'Represents the response from the server for the request to add custom attributes.',
  },
)

export type AddCustomAttributesResponse = Static<typeof AddCustomAttributesResponseSchema>

export const UserPoolIdTypeSchema = Type.String({
  ref: 'UserPoolIdType',
  pattern: '[\\w-]+_[0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 55,
})

export type UserPoolIdType = Static<typeof UserPoolIdTypeSchema>

export const CustomAttributeNameTypeSchema = Type.String({
  ref: 'CustomAttributeNameType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 20,
})

export type CustomAttributeNameType = Static<typeof CustomAttributeNameTypeSchema>

export const AttributeDataTypeSchema = Type.Union(
  [
    Type.Literal('String'),
    Type.Literal('Number'),
    Type.Literal('DateTime'),
    Type.Literal('Boolean'),
  ],
  { ref: 'AttributeDataType' },
)

export type AttributeDataType = Static<typeof AttributeDataTypeSchema>

export const BooleanTypeSchema = Type.Boolean({ ref: 'BooleanType' })

export type BooleanType = Static<typeof BooleanTypeSchema>

export const StringTypeSchema = Type.String({ ref: 'StringType', minLength: 0, maxLength: 131072 })

export type StringType = Static<typeof StringTypeSchema>

export const NumberAttributeConstraintsTypeSchema = Type.Object(
  {
    MinValue: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description: 'The minimum value of an attribute that is of the number data type.',
        }),
      ]),
    ),
    MaxValue: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description: 'The maximum value of an attribute that is of the number data type.',
        }),
      ]),
    ),
  },
  {
    ref: 'NumberAttributeConstraintsType',
    description: 'The minimum and maximum values of an attribute that is of the number data type.',
  },
)

export type NumberAttributeConstraintsType = Static<typeof NumberAttributeConstraintsTypeSchema>

export const StringAttributeConstraintsTypeSchema = Type.Object(
  {
    MinLength: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The minimum length.' })]),
    ),
    MaxLength: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The maximum length.' })]),
    ),
  },
  {
    ref: 'StringAttributeConstraintsType',
    description: 'The constraints associated with a string attribute.',
  },
)

export type StringAttributeConstraintsType = Static<typeof StringAttributeConstraintsTypeSchema>

export const SchemaAttributeTypeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CustomAttributeNameTypeSchema,
        Type.Any({
          description:
            'The name of your user pool attribute, for example <code>username</code> or <code>custom:costcenter</code>.',
        }),
      ]),
    ),
    AttributeDataType: Type.Optional(
      Type.Intersect([
        AttributeDataTypeSchema,
        Type.Any({ description: 'The data format of the values for your attribute.' }),
      ]),
    ),
    DeveloperOnlyAttribute: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<note> <p>You should use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserPoolClientType.html#CognitoUserPools-Type-UserPoolClientType-WriteAttributes">WriteAttributes</a> in the user pool client to control how attributes can be mutated for new use cases instead of using <code>DeveloperOnlyAttribute</code>.</p> </note> <p>Specifies whether the attribute type is developer only. This attribute can only be modified by an administrator. Users won\'t be able to modify this attribute using their access token. For example, <code>DeveloperOnlyAttribute</code> can be modified using AdminUpdateUserAttributes but can\'t be updated using UpdateUserAttributes.</p>',
        }),
      ]),
    ),
    Mutable: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether the value of the attribute can be changed.</p> <p>Any user pool attribute whose value you map from an IdP attribute must be mutable, with a parameter value of <code>true</code>. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If an attribute is immutable, Amazon Cognito throws an error when it attempts to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying Identity Provider Attribute Mappings for Your User Pool</a>.</p>',
        }),
      ]),
    ),
    Required: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether a user pool attribute is required. If the attribute is required and the user doesn't provide a value, registration or sign-in will fail.",
        }),
      ]),
    ),
    NumberAttributeConstraints: Type.Optional(
      Type.Intersect([
        NumberAttributeConstraintsTypeSchema,
        Type.Any({ description: 'Specifies the constraints for an attribute of the number type.' }),
      ]),
    ),
    StringAttributeConstraints: Type.Optional(
      Type.Intersect([
        StringAttributeConstraintsTypeSchema,
        Type.Any({ description: 'Specifies the constraints for an attribute of the string type.' }),
      ]),
    ),
  },
  {
    ref: 'SchemaAttributeType',
    description:
      '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
  },
)

export type SchemaAttributeType = Static<typeof SchemaAttributeTypeSchema>

export const CustomAttributesListTypeSchema = Type.Array(SchemaAttributeTypeSchema, {
  ref: 'CustomAttributesListType',
  minItems: 1,
  maxItems: 25,
})

export type CustomAttributesListType = Static<typeof CustomAttributesListTypeSchema>

export const AddCustomAttributesRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to add custom attributes.',
      }),
    ]),
    CustomAttributes: Type.Intersect([
      CustomAttributesListTypeSchema,
      Type.Any({ description: 'An array of custom attributes, such as Mutable and Name.' }),
    ]),
  },
  {
    ref: 'AddCustomAttributesRequest',
    description: 'Represents the request to add custom attributes.',
  },
)

export type AddCustomAttributesRequest = Static<typeof AddCustomAttributesRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const UserImportInProgressExceptionSchema = Type.Any({
  ref: 'UserImportInProgressException',
})

export type UserImportInProgressException = Static<typeof UserImportInProgressExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const UsernameTypeSchema = Type.String({
  ref: 'UsernameType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export type UsernameType = Static<typeof UsernameTypeSchema>

export const GroupNameTypeSchema = Type.String({
  ref: 'GroupNameType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export type GroupNameType = Static<typeof GroupNameTypeSchema>

export const AdminAddUserToGroupRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The username for the user.' }),
    ]),
    GroupName: Type.Intersect([GroupNameTypeSchema, Type.Any({ description: 'The group name.' })]),
  },
  { ref: 'AdminAddUserToGroupRequest' },
)

export type AdminAddUserToGroupRequest = Static<typeof AdminAddUserToGroupRequestSchema>

export const UserNotFoundExceptionSchema = Type.Any({ ref: 'UserNotFoundException' })

export type UserNotFoundException = Static<typeof UserNotFoundExceptionSchema>

export const AdminConfirmSignUpResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminConfirmSignUpResponse',
    description: 'Represents the response from the server for the request to confirm registration.',
  },
)

export type AdminConfirmSignUpResponse = Static<typeof AdminConfirmSignUpResponseSchema>

export const ClientMetadataTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'ClientMetadataType',
})

export type ClientMetadataType = Static<typeof ClientMetadataTypeSchema>

export const AdminConfirmSignUpRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for which you want to confirm user registration.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name for which you want to confirm user registration.' }),
    ]),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>If your user pool configuration includes triggers, the AdminConfirmSignUp API action invokes the Lambda function that is specified for the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. In this payload, the <code>clientMetadata</code> attribute provides the data that you assigned to the ClientMetadata parameter in your AdminConfirmSignUp request. In your function code in Lambda, you can process the ClientMetadata value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminConfirmSignUpRequest',
    description: "Confirm a user's registration as a user pool administrator.",
  },
)

export type AdminConfirmSignUpRequest = Static<typeof AdminConfirmSignUpRequestSchema>

export const UnexpectedLambdaExceptionSchema = Type.Any({ ref: 'UnexpectedLambdaException' })

export type UnexpectedLambdaException = Static<typeof UnexpectedLambdaExceptionSchema>

export const UserLambdaValidationExceptionSchema = Type.Any({
  ref: 'UserLambdaValidationException',
})

export type UserLambdaValidationException = Static<typeof UserLambdaValidationExceptionSchema>

export const TooManyFailedAttemptsExceptionSchema = Type.Any({
  ref: 'TooManyFailedAttemptsException',
})

export type TooManyFailedAttemptsException = Static<typeof TooManyFailedAttemptsExceptionSchema>

export const InvalidLambdaResponseExceptionSchema = Type.Any({
  ref: 'InvalidLambdaResponseException',
})

export type InvalidLambdaResponseException = Static<typeof InvalidLambdaResponseExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AttributeNameTypeSchema = Type.String({
  ref: 'AttributeNameType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 32,
})

export type AttributeNameType = Static<typeof AttributeNameTypeSchema>

export const AttributeValueTypeSchema = Type.String({ ref: 'AttributeValueType', maxLength: 2048 })

export type AttributeValueType = Static<typeof AttributeValueTypeSchema>

export const AttributeTypeSchema = Type.Object(
  {
    Name: Type.Intersect([
      AttributeNameTypeSchema,
      Type.Any({ description: 'The name of the attribute.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        AttributeValueTypeSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'AttributeType', description: 'Specifies whether the attribute is standard or custom.' },
)

export type AttributeType = Static<typeof AttributeTypeSchema>

export const AttributeListTypeSchema = Type.Array(AttributeTypeSchema, { ref: 'AttributeListType' })

export type AttributeListType = Static<typeof AttributeListTypeSchema>

export const DateTypeSchema = Type.String({ ref: 'DateType', format: 'date-time' })

export type DateType = Static<typeof DateTypeSchema>

export const UserStatusTypeSchema = Type.Union(
  [
    Type.Literal('UNCONFIRMED'),
    Type.Literal('CONFIRMED'),
    Type.Literal('ARCHIVED'),
    Type.Literal('COMPROMISED'),
    Type.Literal('UNKNOWN'),
    Type.Literal('RESET_REQUIRED'),
    Type.Literal('FORCE_CHANGE_PASSWORD'),
  ],
  { ref: 'UserStatusType' },
)

export type UserStatusType = Static<typeof UserStatusTypeSchema>

export const DeliveryMediumTypeSchema = Type.Union([Type.Literal('SMS'), Type.Literal('EMAIL')], {
  ref: 'DeliveryMediumType',
})

export type DeliveryMediumType = Static<typeof DeliveryMediumTypeSchema>

export const MFAOptionTypeSchema = Type.Object(
  {
    DeliveryMedium: Type.Optional(
      Type.Intersect([
        DeliveryMediumTypeSchema,
        Type.Any({
          description:
            'The delivery medium to send the MFA code. You can use this parameter to set only the <code>SMS</code> delivery medium value.',
        }),
      ]),
    ),
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameTypeSchema,
        Type.Any({
          description:
            'The attribute name of the MFA option type. The only valid value is <code>phone_number</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MFAOptionType',
    description:
      ' <i>This data type is no longer supported.</i> Applies only to SMS multi-factor authentication (MFA) configurations. Does not apply to time-based one-time password (TOTP) software token MFA configurations.',
  },
)

export type MFAOptionType = Static<typeof MFAOptionTypeSchema>

export const MFAOptionListTypeSchema = Type.Array(MFAOptionTypeSchema, { ref: 'MFAOptionListType' })

export type MFAOptionListType = Static<typeof MFAOptionListTypeSchema>

export const UserTypeSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        UsernameTypeSchema,
        Type.Any({ description: 'The user name of the user you want to describe.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({ description: 'A container with information about the user type attributes.' }),
      ]),
    ),
    UserCreateDate: Type.Optional(
      Type.Intersect([DateTypeSchema, Type.Any({ description: 'The creation date of the user.' })]),
    ),
    UserLastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({ description: 'Specifies whether the user is enabled.' }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusTypeSchema,
        Type.Any({
          description:
            "<p>The user status. This can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>EXTERNAL_PROVIDER - User signed in with a third-party IdP.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
        }),
      ]),
    ),
    MFAOptions: Type.Optional(
      Type.Intersect([
        MFAOptionListTypeSchema,
        Type.Any({ description: 'The MFA options for the user.' }),
      ]),
    ),
  },
  { ref: 'UserType', description: 'A user profile in a Amazon Cognito user pool.' },
)

export type UserType = Static<typeof UserTypeSchema>

export const AdminCreateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The newly created user.' })]),
    ),
  },
  {
    ref: 'AdminCreateUserResponse',
    description: 'Represents the response from the server to the request to create the user.',
  },
)

export type AdminCreateUserResponse = Static<typeof AdminCreateUserResponseSchema>

export const PasswordTypeSchema = Type.String({
  ref: 'PasswordType',
  pattern: '[\\S]+',
  maxLength: 256,
})

export type PasswordType = Static<typeof PasswordTypeSchema>

export const ForceAliasCreationSchema = Type.Boolean({ ref: 'ForceAliasCreation' })

export type ForceAliasCreation = Static<typeof ForceAliasCreationSchema>

export const MessageActionTypeSchema = Type.Union(
  [Type.Literal('RESEND'), Type.Literal('SUPPRESS')],
  { ref: 'MessageActionType' },
)

export type MessageActionType = Static<typeof MessageActionTypeSchema>

export const DeliveryMediumListTypeSchema = Type.Array(DeliveryMediumTypeSchema, {
  ref: 'DeliveryMediumListType',
})

export type DeliveryMediumListType = Static<typeof DeliveryMediumListTypeSchema>

export const AdminCreateUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where the user will be created.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description:
          "The username for the user. Must be unique within the user pool. Must be a UTF-8 string between 1 and 128 characters. After the user is created, the username can't be changed.",
      }),
    ]),
    UserAttributes: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({
          description:
            '<p>An array of name-value pairs that contain user attributes and attribute values to be set for the user to be created. You can create a user without specifying any attributes other than <code>Username</code>. However, any attributes that you specify as required (when creating a user pool or in the <b>Attributes</b> tab of the console) either you should supply (in your call to <code>AdminCreateUser</code>) or the user should supply (when they sign up in response to your welcome message).</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>To send a message inviting the user to sign up, you must specify the user\'s email address or phone number. You can do this in your call to AdminCreateUser or in the <b>Users</b> tab of the Amazon Cognito console for managing your user pools.</p> <p>In your call to <code>AdminCreateUser</code>, you can set the <code>email_verified</code> attribute to <code>True</code>, and you can set the <code>phone_number_verified</code> attribute to <code>True</code>. You can also do this by calling <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a>.</p> <ul> <li> <p> <b>email</b>: The email address of the user to whom the message that contains the code and username will be sent. Required if the <code>email_verified</code> attribute is set to <code>True</code>, or if <code>"EMAIL"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> <li> <p> <b>phone_number</b>: The phone number of the user to whom the message that contains the code and username will be sent. Required if the <code>phone_number_verified</code> attribute is set to <code>True</code>, or if <code>"SMS"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    ValidationData: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({
          description:
            "<p>The user's validation data. This is an array of name-value pairs that contain user attributes and attribute values that you can use for custom validation, such as restricting the types of user accounts that can be registered. For example, you might choose to allow or disallow user sign-up based on the user's domain.</p> <p>To configure custom validation, you must create a Pre Sign-up Lambda trigger for the user pool as described in the Amazon Cognito Developer Guide. The Lambda trigger receives the validation data and uses it in the validation process.</p> <p>The user's validation data isn't persisted.</p>",
        }),
      ]),
    ),
    TemporaryPassword: Type.Optional(
      Type.Intersect([
        PasswordTypeSchema,
        Type.Any({
          description:
            "<p>The user's temporary password. This password must conform to the password policy that you specified when you created the user pool.</p> <p>The temporary password is valid only once. To complete the Admin Create User flow, the user must enter the temporary password in the sign-in page, along with a new password to be used in all future sign-ins.</p> <p>This parameter isn't required. If you don't specify a value, Amazon Cognito generates one for you.</p> <p>The temporary password can only be used until the user account expiration limit that you set for your user pool. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again and specify <code>RESEND</code> for the <code>MessageAction</code> parameter.</p>",
        }),
      ]),
    ),
    ForceAliasCreation: Type.Optional(
      Type.Intersect([
        ForceAliasCreationSchema,
        Type.Any({
          description:
            '<p>This parameter is used only if the <code>phone_number_verified</code> or <code>email_verified</code> attribute is set to <code>True</code>. Otherwise, it is ignored.</p> <p>If this parameter is set to <code>True</code> and the phone number or email address specified in the UserAttributes parameter already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user. The previous user will no longer be able to log in using that alias.</p> <p>If this parameter is set to <code>False</code>, the API throws an <code>AliasExistsException</code> error if the alias already exists. The default value is <code>False</code>.</p>',
        }),
      ]),
    ),
    MessageAction: Type.Optional(
      Type.Intersect([
        MessageActionTypeSchema,
        Type.Any({
          description:
            "Set to <code>RESEND</code> to resend the invitation message to a user that already exists and reset the expiration limit on the user's account. Set to <code>SUPPRESS</code> to suppress sending the message. You can specify only one value.",
        }),
      ]),
    ),
    DesiredDeliveryMediums: Type.Optional(
      Type.Intersect([
        DeliveryMediumListTypeSchema,
        Type.Any({
          description:
            'Specify <code>"EMAIL"</code> if email will be used to send the welcome message. Specify <code>"SMS"</code> if the phone number will be used. The default value is <code>"SMS"</code>. You can specify more than one value.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminCreateUser API action, Amazon Cognito invokes the function that is assigned to the <i>pre sign-up</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminCreateUser request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminCreateUserRequest',
    description: 'Represents the request to create a user in the specified user pool.',
  },
)

export type AdminCreateUserRequest = Static<typeof AdminCreateUserRequestSchema>

export const UsernameExistsExceptionSchema = Type.Any({ ref: 'UsernameExistsException' })

export type UsernameExistsException = Static<typeof UsernameExistsExceptionSchema>

export const InvalidPasswordExceptionSchema = Type.Any({ ref: 'InvalidPasswordException' })

export type InvalidPasswordException = Static<typeof InvalidPasswordExceptionSchema>

export const CodeDeliveryFailureExceptionSchema = Type.Any({ ref: 'CodeDeliveryFailureException' })

export type CodeDeliveryFailureException = Static<typeof CodeDeliveryFailureExceptionSchema>

export const PreconditionNotMetExceptionSchema = Type.Any({ ref: 'PreconditionNotMetException' })

export type PreconditionNotMetException = Static<typeof PreconditionNotMetExceptionSchema>

export const InvalidSmsRoleAccessPolicyExceptionSchema = Type.Any({
  ref: 'InvalidSmsRoleAccessPolicyException',
})

export type InvalidSmsRoleAccessPolicyException = Static<
  typeof InvalidSmsRoleAccessPolicyExceptionSchema
>

export const InvalidSmsRoleTrustRelationshipExceptionSchema = Type.Any({
  ref: 'InvalidSmsRoleTrustRelationshipException',
})

export type InvalidSmsRoleTrustRelationshipException = Static<
  typeof InvalidSmsRoleTrustRelationshipExceptionSchema
>

export const UnsupportedUserStateExceptionSchema = Type.Any({
  ref: 'UnsupportedUserStateException',
})

export type UnsupportedUserStateException = Static<typeof UnsupportedUserStateExceptionSchema>

export const AdminDeleteUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to delete the user.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user you want to delete.' }),
    ]),
  },
  {
    ref: 'AdminDeleteUserRequest',
    description: 'Represents the request to delete a user as an administrator.',
  },
)

export type AdminDeleteUserRequest = Static<typeof AdminDeleteUserRequestSchema>

export const AdminDeleteUserAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminDeleteUserAttributesResponse',
    description:
      'Represents the response received from the server for a request to delete user attributes.',
  },
)

export type AdminDeleteUserAttributesResponse = Static<
  typeof AdminDeleteUserAttributesResponseSchema
>

export const AttributeNameListTypeSchema = Type.Array(AttributeNameTypeSchema, {
  ref: 'AttributeNameListType',
})

export type AttributeNameListType = Static<typeof AttributeNameListTypeSchema>

export const AdminDeleteUserAttributesRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to delete user attributes.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description: 'The user name of the user from which you would like to delete attributes.',
      }),
    ]),
    UserAttributeNames: Type.Intersect([
      AttributeNameListTypeSchema,
      Type.Any({
        description:
          '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
      }),
    ]),
  },
  {
    ref: 'AdminDeleteUserAttributesRequest',
    description: 'Represents the request to delete user attributes as an administrator.',
  },
)

export type AdminDeleteUserAttributesRequest = Static<typeof AdminDeleteUserAttributesRequestSchema>

export const AdminDisableProviderForUserResponseSchema = Type.Object(
  {},
  { ref: 'AdminDisableProviderForUserResponse' },
)

export type AdminDisableProviderForUserResponse = Static<
  typeof AdminDisableProviderForUserResponseSchema
>

export const ProviderNameTypeSchema = Type.String({
  ref: 'ProviderNameType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 32,
})

export type ProviderNameType = Static<typeof ProviderNameTypeSchema>

export const ProviderUserIdentifierTypeSchema = Type.Object(
  {
    ProviderName: Type.Optional(
      Type.Intersect([
        ProviderNameTypeSchema,
        Type.Any({
          description: 'The name of the provider, such as Facebook, Google, or Login with Amazon.',
        }),
      ]),
    ),
    ProviderAttributeName: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The name of the provider attribute to link to, such as <code>NameID</code>.',
        }),
      ]),
    ),
    ProviderAttributeValue: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The value of the provider attribute to link to, such as <code>xxxxx_account</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProviderUserIdentifierType',
    description: 'A container for information about an IdP for a user pool.',
  },
)

export type ProviderUserIdentifierType = Static<typeof ProviderUserIdentifierTypeSchema>

export const AdminDisableProviderForUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    User: Type.Intersect([
      ProviderUserIdentifierTypeSchema,
      Type.Any({ description: 'The user to be disabled.' }),
    ]),
  },
  { ref: 'AdminDisableProviderForUserRequest' },
)

export type AdminDisableProviderForUserRequest = Static<
  typeof AdminDisableProviderForUserRequestSchema
>

export const AliasExistsExceptionSchema = Type.Any({ ref: 'AliasExistsException' })

export type AliasExistsException = Static<typeof AliasExistsExceptionSchema>

export const AdminDisableUserResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminDisableUserResponse',
    description:
      'Represents the response received from the server to disable the user as an administrator.',
  },
)

export type AdminDisableUserResponse = Static<typeof AdminDisableUserResponseSchema>

export const AdminDisableUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to disable the user.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user you want to disable.' }),
    ]),
  },
  {
    ref: 'AdminDisableUserRequest',
    description: 'Represents the request to disable the user as an administrator.',
  },
)

export type AdminDisableUserRequest = Static<typeof AdminDisableUserRequestSchema>

export const AdminEnableUserResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminEnableUserResponse',
    description:
      'Represents the response from the server for the request to enable a user as an administrator.',
  },
)

export type AdminEnableUserResponse = Static<typeof AdminEnableUserResponseSchema>

export const AdminEnableUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to enable the user.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user you want to enable.' }),
    ]),
  },
  {
    ref: 'AdminEnableUserRequest',
    description: 'Represents the request that enables the user as an administrator.',
  },
)

export type AdminEnableUserRequest = Static<typeof AdminEnableUserRequestSchema>

export const DeviceKeyTypeSchema = Type.String({
  ref: 'DeviceKeyType',
  pattern: '[\\w-]+_[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type DeviceKeyType = Static<typeof DeviceKeyTypeSchema>

export const AdminForgetDeviceRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The user name.' })]),
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
  },
  {
    ref: 'AdminForgetDeviceRequest',
    description: 'Sends the forgot device request, as an administrator.',
  },
)

export type AdminForgetDeviceRequest = Static<typeof AdminForgetDeviceRequestSchema>

export const InvalidUserPoolConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidUserPoolConfigurationException',
})

export type InvalidUserPoolConfigurationException = Static<
  typeof InvalidUserPoolConfigurationExceptionSchema
>

export const DeviceTypeSchema = Type.Object(
  {
    DeviceKey: Type.Optional(
      Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    ),
    DeviceAttributes: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({ description: 'The device attributes.' }),
      ]),
    ),
    DeviceCreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The creation date of the device.' }),
      ]),
    ),
    DeviceLastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    DeviceLastAuthenticatedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the device was last authenticated.' }),
      ]),
    ),
  },
  { ref: 'DeviceType', description: 'The device type.' },
)

export type DeviceType = Static<typeof DeviceTypeSchema>

export const AdminGetDeviceResponseSchema = Type.Object(
  { Device: Type.Intersect([DeviceTypeSchema, Type.Any({ description: 'The device.' })]) },
  { ref: 'AdminGetDeviceResponse', description: 'Gets the device response, as an administrator.' },
)

export type AdminGetDeviceResponse = Static<typeof AdminGetDeviceResponseSchema>

export const AdminGetDeviceRequestSchema = Type.Object(
  {
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The user name.' })]),
  },
  {
    ref: 'AdminGetDeviceRequest',
    description: 'Represents the request to get the device, as an administrator.',
  },
)

export type AdminGetDeviceRequest = Static<typeof AdminGetDeviceRequestSchema>

export const UserMFASettingListTypeSchema = Type.Array(StringTypeSchema, {
  ref: 'UserMFASettingListType',
})

export type UserMFASettingListType = Static<typeof UserMFASettingListTypeSchema>

export const AdminGetUserResponseSchema = Type.Object(
  {
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The username of the user that you requested.' }),
    ]),
    UserAttributes: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({ description: 'An array of name-value pairs representing user attributes.' }),
      ]),
    ),
    UserCreateDate: Type.Optional(
      Type.Intersect([DateTypeSchema, Type.Any({ description: 'The date the user was created.' })]),
    ),
    UserLastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({ description: 'Indicates that the status is <code>enabled</code>.' }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusTypeSchema,
        Type.Any({
          description:
            "<p>The user status. Can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
        }),
      ]),
    ),
    MFAOptions: Type.Optional(
      Type.Intersect([
        MFAOptionListTypeSchema,
        Type.Any({
          description:
            " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
        }),
      ]),
    ),
    PreferredMfaSetting: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: "The user's preferred MFA setting." }),
      ]),
    ),
    UserMFASettingList: Type.Optional(
      Type.Intersect([
        UserMFASettingListTypeSchema,
        Type.Any({
          description:
            'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminGetUserResponse',
    description:
      'Represents the response from the server from the request to get the specified user as an administrator.',
  },
)

export type AdminGetUserResponse = Static<typeof AdminGetUserResponseSchema>

export const AdminGetUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          'The user pool ID for the user pool where you want to get information about the user.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user you want to retrieve.' }),
    ]),
  },
  {
    ref: 'AdminGetUserRequest',
    description: 'Represents the request to get the specified user as an administrator.',
  },
)

export type AdminGetUserRequest = Static<typeof AdminGetUserRequestSchema>

export const ChallengeNameTypeSchema = Type.Union(
  [
    Type.Literal('SMS_MFA'),
    Type.Literal('SOFTWARE_TOKEN_MFA'),
    Type.Literal('SELECT_MFA_TYPE'),
    Type.Literal('MFA_SETUP'),
    Type.Literal('PASSWORD_VERIFIER'),
    Type.Literal('CUSTOM_CHALLENGE'),
    Type.Literal('DEVICE_SRP_AUTH'),
    Type.Literal('DEVICE_PASSWORD_VERIFIER'),
    Type.Literal('ADMIN_NO_SRP_AUTH'),
    Type.Literal('NEW_PASSWORD_REQUIRED'),
  ],
  { ref: 'ChallengeNameType' },
)

export type ChallengeNameType = Static<typeof ChallengeNameTypeSchema>

export const SessionTypeSchema = Type.String({ ref: 'SessionType', minLength: 20, maxLength: 2048 })

export type SessionType = Static<typeof SessionTypeSchema>

export const ChallengeParametersTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'ChallengeParametersType',
})

export type ChallengeParametersType = Static<typeof ChallengeParametersTypeSchema>

export const TokenModelTypeSchema = Type.String({
  ref: 'TokenModelType',
  pattern: '[A-Za-z0-9-_=.]+',
})

export type TokenModelType = Static<typeof TokenModelTypeSchema>

export const IntegerTypeSchema = Type.Integer({ ref: 'IntegerType' })

export type IntegerType = Static<typeof IntegerTypeSchema>

export const NewDeviceMetadataTypeSchema = Type.Object(
  {
    DeviceKey: Type.Optional(
      Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    ),
    DeviceGroupKey: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The device group key.' })]),
    ),
  },
  { ref: 'NewDeviceMetadataType', description: 'The new device metadata type.' },
)

export type NewDeviceMetadataType = Static<typeof NewDeviceMetadataTypeSchema>

export const AuthenticationResultTypeSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        TokenModelTypeSchema,
        Type.Any({
          description:
            'A valid access token that Amazon Cognito issued to the user who you want to authenticate.',
        }),
      ]),
    ),
    ExpiresIn: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({ description: 'The expiration period of the authentication result in seconds.' }),
      ]),
    ),
    TokenType: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The token type.' })]),
    ),
    RefreshToken: Type.Optional(
      Type.Intersect([TokenModelTypeSchema, Type.Any({ description: 'The refresh token.' })]),
    ),
    IdToken: Type.Optional(
      Type.Intersect([TokenModelTypeSchema, Type.Any({ description: 'The ID token.' })]),
    ),
    NewDeviceMetadata: Type.Optional(
      Type.Intersect([
        NewDeviceMetadataTypeSchema,
        Type.Any({ description: 'The new device metadata from an authentication result.' }),
      ]),
    ),
  },
  { ref: 'AuthenticationResultType', description: 'The authentication result.' },
)

export type AuthenticationResultType = Static<typeof AuthenticationResultTypeSchema>

export const AdminInitiateAuthResponseSchema = Type.Object(
  {
    ChallengeName: Type.Optional(
      Type.Intersect([
        ChallengeNameTypeSchema,
        Type.Any({
          description:
            "<p>The name of the challenge that you're responding to with this call. This is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <ul> <li> <p> <code>MFA_SETUP</code>: If MFA is required, users who don't have at least one of the MFA methods set up are presented with an <code>MFA_SETUP</code> challenge. The user must set up at least one MFA type to continue to authenticate.</p> </li> <li> <p> <code>SELECT_MFA_TYPE</code>: Selects the MFA type. Valid MFA options are <code>SMS_MFA</code> for text SMS MFA, and <code>SOFTWARE_TOKEN_MFA</code> for time-based one-time password (TOTP) software token MFA.</p> </li> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated in your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: This is returned if you must authenticate with <code>USERNAME</code> and <code>PASSWORD</code> directly. An app client must be enabled to use this flow.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminRespondToAuthChallenge.html\">AdminRespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to set up an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>, and use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, users will need help from an administrator to add a phone number to their account and then call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. If <code>AdminInitiateAuth</code> or <code>AdminRespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>AdminRespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    ChallengeParameters: Type.Optional(
      Type.Intersect([
        ChallengeParametersTypeSchema,
        Type.Any({
          description:
            "<p>The challenge parameters. These are returned to you in the <code>AdminInitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>AdminRespondToAuthChallenge</code>).</p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p> <p>The value of the <code>USER_ID_FOR_SRP</code> attribute is the user's actual username, not an alias (such as email address or phone number), even if you specified an alias in your call to <code>AdminInitiateAuth</code>. This happens because, in the <code>AdminRespondToAuthChallenge</code> API <code>ChallengeResponses</code>, the <code>USERNAME</code> attribute can't be an alias.</p>",
        }),
      ]),
    ),
    AuthenticationResult: Type.Optional(
      Type.Intersect([
        AuthenticationResultTypeSchema,
        Type.Any({
          description:
            "The result of the authentication response. This is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminInitiateAuthResponse',
    description: 'Initiates the authentication response, as an administrator.',
  },
)

export type AdminInitiateAuthResponse = Static<typeof AdminInitiateAuthResponseSchema>

export const ClientIdTypeSchema = Type.String({
  ref: 'ClientIdType',
  pattern: '[\\w+]+',
  minLength: 1,
  maxLength: 128,
})

export type ClientIdType = Static<typeof ClientIdTypeSchema>

export const AuthFlowTypeSchema = Type.Union(
  [
    Type.Literal('USER_SRP_AUTH'),
    Type.Literal('REFRESH_TOKEN_AUTH'),
    Type.Literal('REFRESH_TOKEN'),
    Type.Literal('CUSTOM_AUTH'),
    Type.Literal('ADMIN_NO_SRP_AUTH'),
    Type.Literal('USER_PASSWORD_AUTH'),
    Type.Literal('ADMIN_USER_PASSWORD_AUTH'),
  ],
  { ref: 'AuthFlowType' },
)

export type AuthFlowType = Static<typeof AuthFlowTypeSchema>

export const AuthParametersTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'AuthParametersType',
})

export type AuthParametersType = Static<typeof AuthParametersTypeSchema>

export const AnalyticsMetadataTypeSchema = Type.Object(
  {
    AnalyticsEndpointId: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The endpoint ID.' })]),
    ),
  },
  {
    ref: 'AnalyticsMetadataType',
    description:
      '<p>An Amazon Pinpoint analytics endpoint.</p> <p>An endpoint uniquely identifies a mobile device, email address, or phone number that can receive messages from Amazon Pinpoint analytics. For more information about Amazon Web Services Regions that can contain Amazon Pinpoint resources for use with Amazon Cognito user pools, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-pinpoint-integration.html">Using Amazon Pinpoint analytics with Amazon Cognito user pools</a>.</p>',
  },
)

export type AnalyticsMetadataType = Static<typeof AnalyticsMetadataTypeSchema>

export const HttpHeaderSchema = Type.Object(
  {
    headerName: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The header name.' })]),
    ),
    headerValue: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The header value.' })]),
    ),
  },
  { ref: 'HttpHeader', description: 'The HTTP header.' },
)

export type HttpHeader = Static<typeof HttpHeaderSchema>

export const HttpHeaderListSchema = Type.Array(HttpHeaderSchema, { ref: 'HttpHeaderList' })

export type HttpHeaderList = Static<typeof HttpHeaderListSchema>

export const ContextDataTypeSchema = Type.Object(
  {
    IpAddress: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: "The source IP address of your user's device." }),
    ]),
    ServerName: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'Your server endpoint where this API is invoked.' }),
    ]),
    ServerPath: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'Your server path where this API is invoked.' }),
    ]),
    HttpHeaders: Type.Intersect([
      HttpHeaderListSchema,
      Type.Any({ description: 'HttpHeaders received on your server in same order.' }),
    ]),
    EncodedData: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContextDataType',
    description:
      'Contextual user data type used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.',
  },
)

export type ContextDataType = Static<typeof ContextDataTypeSchema>

export const AdminInitiateAuthRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito user pool.' }),
    ]),
    ClientId: Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    AuthFlow: Type.Intersect([
      AuthFlowTypeSchema,
      Type.Any({
        description:
          '<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> will take in a valid refresh token and return new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> will take in <code>USERNAME</code> and <code>SRP_A</code> and return the Secure Remote Password (SRP) protocol variables to be used for next challenge execution.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code> will take in <code>USERNAME</code> and <code>PASSWORD</code> and return the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: Non-SRP authentication flow; you can pass in the USERNAME and PASSWORD directly if the flow is enabled for calling the app client.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code>: Admin-based user password authentication. This replaces the <code>ADMIN_NO_SRP_AUTH</code> authentication flow. In this flow, Amazon Cognito receives the password in the request instead of using the SRP process to verify passwords.</p> </li> </ul>',
      }),
    ]),
    AuthParameters: Type.Optional(
      Type.Intersect([
        AuthParametersTypeSchema,
        Type.Any({
          description:
            '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>ADMIN_USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminInitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminInitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the AdminInitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminInitiateAuth</code> calls.',
        }),
      ]),
    ),
    ContextData: Type.Optional(
      Type.Intersect([
        ContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminInitiateAuthRequest',
    description: 'Initiates the authorization request, as an administrator.',
  },
)

export type AdminInitiateAuthRequest = Static<typeof AdminInitiateAuthRequestSchema>

export const MFAMethodNotFoundExceptionSchema = Type.Any({ ref: 'MFAMethodNotFoundException' })

export type MFAMethodNotFoundException = Static<typeof MFAMethodNotFoundExceptionSchema>

export const PasswordResetRequiredExceptionSchema = Type.Any({
  ref: 'PasswordResetRequiredException',
})

export type PasswordResetRequiredException = Static<typeof PasswordResetRequiredExceptionSchema>

export const UserNotConfirmedExceptionSchema = Type.Any({ ref: 'UserNotConfirmedException' })

export type UserNotConfirmedException = Static<typeof UserNotConfirmedExceptionSchema>

export const AdminLinkProviderForUserResponseSchema = Type.Object(
  {},
  { ref: 'AdminLinkProviderForUserResponse' },
)

export type AdminLinkProviderForUserResponse = Static<typeof AdminLinkProviderForUserResponseSchema>

export const AdminLinkProviderForUserRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    DestinationUser: Type.Intersect([
      ProviderUserIdentifierTypeSchema,
      Type.Any({
        description:
          "<p>The existing user in the user pool that you want to assign to the external IdP user account. This user can be a local (Username + Password) Amazon Cognito user pools user or a federated user (for example, a SAML or Facebook user). If the user doesn't exist, Amazon Cognito generates an exception. Amazon Cognito returns this user when the new user (with the linked IdP attribute) signs in.</p> <p>For a native username + password user, the <code>ProviderAttributeValue</code> for the <code>DestinationUser</code> should be the username in the user pool. For a federated user, it should be the provider-specific <code>user_id</code>.</p> <p>The <code>ProviderAttributeName</code> of the <code>DestinationUser</code> is ignored.</p> <p>The <code>ProviderName</code> should be set to <code>Cognito</code> for users in Cognito user pools.</p> <important> <p>All attributes in the DestinationUser profile must be mutable. If you have assigned the user any immutable custom attributes, the operation won't succeed.</p> </important>",
      }),
    ]),
    SourceUser: Type.Intersect([
      ProviderUserIdentifierTypeSchema,
      Type.Any({
        description:
          "<p>An external IdP account for a user who doesn't exist yet in the user pool. This user must be a federated user (for example, a SAML or Facebook user), not another native user.</p> <p>If the <code>SourceUser</code> is using a federated social IdP, such as Facebook, Google, or Login with Amazon, you must set the <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>. For social IdPs, the <code>ProviderName</code> will be <code>Facebook</code>, <code>Google</code>, or <code>LoginWithAmazon</code>, and Amazon Cognito will automatically parse the Facebook, Google, and Login with Amazon tokens for <code>id</code>, <code>sub</code>, and <code>user_id</code>, respectively. The <code>ProviderAttributeValue</code> for the user must be the same value as the <code>id</code>, <code>sub</code>, or <code>user_id</code> value found in the social IdP token.</p> <p/> <p>For OIDC, the <code>ProviderAttributeName</code> can be any value that matches a claim in the ID token, or that your app retrieves from the <code>userInfo</code> endpoint. You must map the claim to a user pool attribute in your IdP configuration, and set the user pool attribute name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For SAML, the <code>ProviderAttributeName</code> can be any value that matches a claim in the SAML assertion. To link SAML users based on the subject of the SAML assertion, map the subject to a claim through the SAML IdP and set that claim name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For both OIDC and SAML users, when you set <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>, Amazon Cognito will automatically parse the default unique identifier found in the subject from the IdP token.</p>",
      }),
    ]),
  },
  { ref: 'AdminLinkProviderForUserRequest' },
)

export type AdminLinkProviderForUserRequest = Static<typeof AdminLinkProviderForUserRequestSchema>

export const DeviceListTypeSchema = Type.Array(DeviceTypeSchema, { ref: 'DeviceListType' })

export type DeviceListType = Static<typeof DeviceListTypeSchema>

export const SearchPaginationTokenTypeSchema = Type.String({
  ref: 'SearchPaginationTokenType',
  pattern: '[\\S]+',
  minLength: 1,
})

export type SearchPaginationTokenType = Static<typeof SearchPaginationTokenTypeSchema>

export const AdminListDevicesResponseSchema = Type.Object(
  {
    Devices: Type.Optional(
      Type.Intersect([
        DeviceListTypeSchema,
        Type.Any({ description: 'The devices in the list of devices response.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({ description: 'The pagination token.' }),
      ]),
    ),
  },
  {
    ref: 'AdminListDevicesResponse',
    description: "Lists the device's response, as an administrator.",
  },
)

export type AdminListDevicesResponse = Static<typeof AdminListDevicesResponseSchema>

export const QueryLimitTypeSchema = Type.Integer({ ref: 'QueryLimitType', minimum: 0, maximum: 60 })

export type QueryLimitType = Static<typeof QueryLimitTypeSchema>

export const AdminListDevicesRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The user name.' })]),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'The limit of the devices request.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({ description: 'The pagination token.' }),
      ]),
    ),
  },
  {
    ref: 'AdminListDevicesRequest',
    description: 'Represents the request to list devices, as an administrator.',
  },
)

export type AdminListDevicesRequest = Static<typeof AdminListDevicesRequestSchema>

export const DescriptionTypeSchema = Type.String({ ref: 'DescriptionType', maxLength: 2048 })

export type DescriptionType = Static<typeof DescriptionTypeSchema>

export const ArnTypeSchema = Type.String({
  ref: 'ArnType',
  pattern:
    'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?',
  minLength: 20,
  maxLength: 2048,
})

export type ArnType = Static<typeof ArnTypeSchema>

export const PrecedenceTypeSchema = Type.Integer({ ref: 'PrecedenceType', minimum: 0 })

export type PrecedenceType = Static<typeof PrecedenceTypeSchema>

export const GroupTypeSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([GroupNameTypeSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({ description: 'The user pool ID for the user pool.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'A string containing the description of the group.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The role Amazon Resource Name (ARN) for the group.' }),
      ]),
    ),
    Precedence: Type.Optional(
      Type.Intersect([
        PrecedenceTypeSchema,
        Type.Any({
          description:
            "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher ornull <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null.</p>",
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
  },
  { ref: 'GroupType', description: 'The group type.' },
)

export type GroupType = Static<typeof GroupTypeSchema>

export const GroupListTypeSchema = Type.Array(GroupTypeSchema, { ref: 'GroupListType' })

export type GroupListType = Static<typeof GroupListTypeSchema>

export const PaginationKeySchema = Type.String({
  ref: 'PaginationKey',
  pattern: '[\\S]+',
  minLength: 1,
})

export type PaginationKey = Static<typeof PaginationKeySchema>

export const AdminListGroupsForUserResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupListTypeSchema,
        Type.Any({ description: 'The groups that the user belongs to.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'AdminListGroupsForUserResponse' },
)

export type AdminListGroupsForUserResponse = Static<typeof AdminListGroupsForUserResponseSchema>

export const AdminListGroupsForUserRequestSchema = Type.Object(
  {
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The username for the user.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'The limit of the request to list groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'AdminListGroupsForUserRequest' },
)

export type AdminListGroupsForUserRequest = Static<typeof AdminListGroupsForUserRequestSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('SignIn'),
    Type.Literal('SignUp'),
    Type.Literal('ForgotPassword'),
    Type.Literal('PasswordChange'),
    Type.Literal('ResendCode'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventResponseTypeSchema = Type.Union(
  [Type.Literal('Pass'), Type.Literal('Fail'), Type.Literal('InProgress')],
  { ref: 'EventResponseType' },
)

export type EventResponseType = Static<typeof EventResponseTypeSchema>

export const RiskDecisionTypeSchema = Type.Union(
  [Type.Literal('NoRisk'), Type.Literal('AccountTakeover'), Type.Literal('Block')],
  { ref: 'RiskDecisionType' },
)

export type RiskDecisionType = Static<typeof RiskDecisionTypeSchema>

export const RiskLevelTypeSchema = Type.Union(
  [Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  { ref: 'RiskLevelType' },
)

export type RiskLevelType = Static<typeof RiskLevelTypeSchema>

export const WrappedBooleanTypeSchema = Type.Boolean({ ref: 'WrappedBooleanType' })

export type WrappedBooleanType = Static<typeof WrappedBooleanTypeSchema>

export const EventRiskTypeSchema = Type.Object(
  {
    RiskDecision: Type.Optional(
      Type.Intersect([RiskDecisionTypeSchema, Type.Any({ description: 'The risk decision.' })]),
    ),
    RiskLevel: Type.Optional(
      Type.Intersect([RiskLevelTypeSchema, Type.Any({ description: 'The risk level.' })]),
    ),
    CompromisedCredentialsDetected: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            'Indicates whether compromised credentials were detected during an authentication event.',
        }),
      ]),
    ),
  },
  { ref: 'EventRiskType', description: 'The event risk type.' },
)

export type EventRiskType = Static<typeof EventRiskTypeSchema>

export const ChallengeNameSchema = Type.Union([Type.Literal('Password'), Type.Literal('Mfa')], {
  ref: 'ChallengeName',
})

export type ChallengeName = Static<typeof ChallengeNameSchema>

export const ChallengeResponseSchema = Type.Union(
  [Type.Literal('Success'), Type.Literal('Failure')],
  { ref: 'ChallengeResponse' },
)

export type ChallengeResponse = Static<typeof ChallengeResponseSchema>

export const ChallengeResponseTypeSchema = Type.Object(
  {
    ChallengeName: Type.Optional(
      Type.Intersect([ChallengeNameSchema, Type.Any({ description: 'The challenge name.' })]),
    ),
    ChallengeResponse: Type.Optional(
      Type.Intersect([
        ChallengeResponseSchema,
        Type.Any({ description: 'The challenge response.' }),
      ]),
    ),
  },
  { ref: 'ChallengeResponseType', description: 'The challenge response type.' },
)

export type ChallengeResponseType = Static<typeof ChallengeResponseTypeSchema>

export const ChallengeResponseListTypeSchema = Type.Array(ChallengeResponseTypeSchema, {
  ref: 'ChallengeResponseListType',
})

export type ChallengeResponseListType = Static<typeof ChallengeResponseListTypeSchema>

export const EventContextDataTypeSchema = Type.Object(
  {
    IpAddress: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: "The source IP address of your user's device." }),
      ]),
    ),
    DeviceName: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: "The user's device name." })]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: "The user's time zone." })]),
    ),
    City: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: "The user's city." })]),
    ),
    Country: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: "The user's country." })]),
    ),
  },
  {
    ref: 'EventContextDataType',
    description: 'Specifies the user context data captured at the time of an event request.',
  },
)

export type EventContextDataType = Static<typeof EventContextDataTypeSchema>

export const FeedbackValueTypeSchema = Type.Union(
  [Type.Literal('Valid'), Type.Literal('Invalid')],
  { ref: 'FeedbackValueType' },
)

export type FeedbackValueType = Static<typeof FeedbackValueTypeSchema>

export const EventFeedbackTypeSchema = Type.Object(
  {
    FeedbackValue: Type.Intersect([
      FeedbackValueTypeSchema,
      Type.Any({
        description:
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      }),
    ]),
    Provider: Type.Intersect([StringTypeSchema, Type.Any({ description: 'The provider.' })]),
    FeedbackDate: Type.Optional(
      Type.Intersect([DateTypeSchema, Type.Any({ description: 'The event feedback date.' })]),
    ),
  },
  { ref: 'EventFeedbackType', description: 'Specifies the event feedback type.' },
)

export type EventFeedbackType = Static<typeof EventFeedbackTypeSchema>

export const AuthEventTypeSchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The event ID.' })]),
    ),
    EventType: Type.Optional(
      Type.Intersect([EventTypeSchema, Type.Any({ description: 'The event type.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
    EventResponse: Type.Optional(
      Type.Intersect([EventResponseTypeSchema, Type.Any({ description: 'The event response.' })]),
    ),
    EventRisk: Type.Optional(
      Type.Intersect([EventRiskTypeSchema, Type.Any({ description: 'The event risk.' })]),
    ),
    ChallengeResponses: Type.Optional(
      Type.Intersect([
        ChallengeResponseListTypeSchema,
        Type.Any({ description: 'The challenge responses.' }),
      ]),
    ),
    EventContextData: Type.Optional(
      Type.Intersect([
        EventContextDataTypeSchema,
        Type.Any({
          description:
            'The user context data captured at the time of an event request. This value provides additional information about the client from which event the request is received.',
        }),
      ]),
    ),
    EventFeedback: Type.Optional(
      Type.Intersect([
        EventFeedbackTypeSchema,
        Type.Any({
          description:
            'A flag specifying the user feedback captured at the time of an event request is good or bad. ',
        }),
      ]),
    ),
  },
  { ref: 'AuthEventType', description: 'The authentication event type.' },
)

export type AuthEventType = Static<typeof AuthEventTypeSchema>

export const AuthEventsTypeSchema = Type.Array(AuthEventTypeSchema, { ref: 'AuthEventsType' })

export type AuthEventsType = Static<typeof AuthEventsTypeSchema>

export const AdminListUserAuthEventsResponseSchema = Type.Object(
  {
    AuthEvents: Type.Optional(
      Type.Intersect([
        AuthEventsTypeSchema,
        Type.Any({
          description:
            'The response object. It includes the <code>EventID</code>, <code>EventType</code>, <code>CreationDate</code>, <code>EventRisk</code>, and <code>EventResponse</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'AdminListUserAuthEventsResponse' },
)

export type AdminListUserAuthEventsResponse = Static<typeof AdminListUserAuthEventsResponseSchema>

export const AdminListUserAuthEventsRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user pool username or an alias.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({
          description:
            "The maximum number of authentication events to return. Returns 60 events if you set <code>MaxResults</code> to 0, or if you don't include a <code>MaxResults</code> parameter.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'AdminListUserAuthEventsRequest' },
)

export type AdminListUserAuthEventsRequest = Static<typeof AdminListUserAuthEventsRequestSchema>

export const UserPoolAddOnNotEnabledExceptionSchema = Type.Any({
  ref: 'UserPoolAddOnNotEnabledException',
})

export type UserPoolAddOnNotEnabledException = Static<typeof UserPoolAddOnNotEnabledExceptionSchema>

export const AdminRemoveUserFromGroupRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The username for the user.' }),
    ]),
    GroupName: Type.Intersect([GroupNameTypeSchema, Type.Any({ description: 'The group name.' })]),
  },
  { ref: 'AdminRemoveUserFromGroupRequest' },
)

export type AdminRemoveUserFromGroupRequest = Static<typeof AdminRemoveUserFromGroupRequestSchema>

export const AdminResetUserPasswordResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminResetUserPasswordResponse',
    description:
      'Represents the response from the server to reset a user password as an administrator.',
  },
)

export type AdminResetUserPasswordResponse = Static<typeof AdminResetUserPasswordResponseSchema>

export const AdminResetUserPasswordRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          "The user pool ID for the user pool where you want to reset the user's password.",
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user whose password you want to reset.' }),
    ]),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminResetUserPassword API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminResetUserPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminResetUserPasswordRequest',
    description: "Represents the request to reset a user's password as an administrator.",
  },
)

export type AdminResetUserPasswordRequest = Static<typeof AdminResetUserPasswordRequestSchema>

export const InvalidEmailRoleAccessPolicyExceptionSchema = Type.Any({
  ref: 'InvalidEmailRoleAccessPolicyException',
})

export type InvalidEmailRoleAccessPolicyException = Static<
  typeof InvalidEmailRoleAccessPolicyExceptionSchema
>

export const AdminRespondToAuthChallengeResponseSchema = Type.Object(
  {
    ChallengeName: Type.Optional(
      Type.Intersect([
        ChallengeNameTypeSchema,
        Type.Any({
          description:
            'The name of the challenge. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    ChallengeParameters: Type.Optional(
      Type.Intersect([
        ChallengeParametersTypeSchema,
        Type.Any({
          description:
            'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
        }),
      ]),
    ),
    AuthenticationResult: Type.Optional(
      Type.Intersect([
        AuthenticationResultTypeSchema,
        Type.Any({
          description:
            'The result returned by the server in response to the authentication request.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminRespondToAuthChallengeResponse',
    description: 'Responds to the authentication challenge, as an administrator.',
  },
)

export type AdminRespondToAuthChallengeResponse = Static<
  typeof AdminRespondToAuthChallengeResponseSchema
>

export const ChallengeResponsesTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'ChallengeResponsesType',
})

export type ChallengeResponsesType = Static<typeof ChallengeResponsesTypeSchema>

export const AdminRespondToAuthChallengeRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito user pool.' }),
    ]),
    ClientId: Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    ChallengeName: Type.Intersect([
      ChallengeNameTypeSchema,
      Type.Any({
        description:
          'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
      }),
    ]),
    ChallengeResponses: Type.Optional(
      Type.Intersect([
        ChallengeResponsesTypeSchema,
        Type.Any({
          description:
            '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when signing in with a remembered device.</p> </note> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: <code>PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). </p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>AdminInitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>The value of the <code>USERNAME</code> attribute must be the user\'s actual username, not an alias (such as an email address or phone number). To make this simpler, the <code>AdminInitiateAuth</code> response includes the actual username value in the <code>USERNAMEUSER_ID_FOR_SRP</code> attribute. This happens even if you specified an alias in your call to <code>AdminInitiateAuth</code>.</p> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. If an <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, it returns a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminRespondToAuthChallenge</code> calls.',
        }),
      ]),
    ),
    ContextData: Type.Optional(
      Type.Intersect([
        ContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminRespondToAuthChallenge API action, Amazon Cognito invokes any functions that you have assigned to the following triggers: </p> <ul> <li> <p>pre sign-up</p> </li> <li> <p>custom message</p> </li> <li> <p>post authentication</p> </li> <li> <p>user migration</p> </li> <li> <p>pre token generation</p> </li> <li> <p>define auth challenge</p> </li> <li> <p>create auth challenge</p> </li> <li> <p>verify auth challenge response</p> </li> </ul> <p>When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute that provides the data that you assigned to the ClientMetadata parameter in your AdminRespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminRespondToAuthChallengeRequest',
    description: 'The request to respond to the authentication challenge, as an administrator.',
  },
)

export type AdminRespondToAuthChallengeRequest = Static<
  typeof AdminRespondToAuthChallengeRequestSchema
>

export const CodeMismatchExceptionSchema = Type.Any({ ref: 'CodeMismatchException' })

export type CodeMismatchException = Static<typeof CodeMismatchExceptionSchema>

export const ExpiredCodeExceptionSchema = Type.Any({ ref: 'ExpiredCodeException' })

export type ExpiredCodeException = Static<typeof ExpiredCodeExceptionSchema>

export const SoftwareTokenMFANotFoundExceptionSchema = Type.Any({
  ref: 'SoftwareTokenMFANotFoundException',
})

export type SoftwareTokenMFANotFoundException = Static<
  typeof SoftwareTokenMFANotFoundExceptionSchema
>

export const AdminSetUserMFAPreferenceResponseSchema = Type.Object(
  {},
  { ref: 'AdminSetUserMFAPreferenceResponse' },
)

export type AdminSetUserMFAPreferenceResponse = Static<
  typeof AdminSetUserMFAPreferenceResponseSchema
>

export const SMSMfaSettingsTypeSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether SMS text message MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
        }),
      ]),
    ),
    PreferredMfa: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({ description: 'Specifies whether SMS is the preferred MFA method.' }),
      ]),
    ),
  },
  {
    ref: 'SMSMfaSettingsType',
    description:
      "The type used for enabling SMS multi-factor authentication (MFA) at the user level. Phone numbers don't need to be verified to be used for SMS MFA. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you would like MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
  },
)

export type SMSMfaSettingsType = Static<typeof SMSMfaSettingsTypeSchema>

export const SoftwareTokenMfaSettingsTypeSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether software token MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
        }),
      ]),
    ),
    PreferredMfa: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description: 'Specifies whether software token MFA is the preferred MFA method.',
        }),
      ]),
    ),
  },
  {
    ref: 'SoftwareTokenMfaSettingsType',
    description:
      'The type used for enabling software token MFA at the user level. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.',
  },
)

export type SoftwareTokenMfaSettingsType = Static<typeof SoftwareTokenMfaSettingsTypeSchema>

export const AdminSetUserMFAPreferenceRequestSchema = Type.Object(
  {
    SMSMfaSettings: Type.Optional(
      Type.Intersect([
        SMSMfaSettingsTypeSchema,
        Type.Any({ description: 'The SMS text message MFA settings.' }),
      ]),
    ),
    SoftwareTokenMfaSettings: Type.Optional(
      Type.Intersect([
        SoftwareTokenMfaSettingsTypeSchema,
        Type.Any({ description: 'The time-based one-time password software token MFA settings.' }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user pool username or alias.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
  },
  { ref: 'AdminSetUserMFAPreferenceRequest' },
)

export type AdminSetUserMFAPreferenceRequest = Static<typeof AdminSetUserMFAPreferenceRequestSchema>

export const AdminSetUserPasswordResponseSchema = Type.Object(
  {},
  { ref: 'AdminSetUserPasswordResponse' },
)

export type AdminSetUserPasswordResponse = Static<typeof AdminSetUserPasswordResponseSchema>

export const AdminSetUserPasswordRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          "The user pool ID for the user pool where you want to set the user's password.",
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user whose password you want to set.' }),
    ]),
    Password: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The password for the user.' }),
    ]),
    Permanent: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            ' <code>True</code> if the password is permanent, <code>False</code> if it is temporary.',
        }),
      ]),
    ),
  },
  { ref: 'AdminSetUserPasswordRequest' },
)

export type AdminSetUserPasswordRequest = Static<typeof AdminSetUserPasswordRequestSchema>

export const AdminSetUserSettingsResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminSetUserSettingsResponse',
    description:
      'Represents the response from the server to set user settings as an administrator.',
  },
)

export type AdminSetUserSettingsResponse = Static<typeof AdminSetUserSettingsResponseSchema>

export const AdminSetUserSettingsRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: "The ID of the user pool that contains the user whose options you're setting.",
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: "The user name of the user whose options you're setting." }),
    ]),
    MFAOptions: Type.Intersect([
      MFAOptionListTypeSchema,
      Type.Any({
        description:
          'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
      }),
    ]),
  },
  {
    ref: 'AdminSetUserSettingsRequest',
    description:
      'You can use this parameter to set an MFA configuration that uses the SMS delivery medium.',
  },
)

export type AdminSetUserSettingsRequest = Static<typeof AdminSetUserSettingsRequestSchema>

export const AdminUpdateAuthEventFeedbackResponseSchema = Type.Object(
  {},
  { ref: 'AdminUpdateAuthEventFeedbackResponse' },
)

export type AdminUpdateAuthEventFeedbackResponse = Static<
  typeof AdminUpdateAuthEventFeedbackResponseSchema
>

export const EventIdTypeSchema = Type.String({
  ref: 'EventIdType',
  pattern: '[\\w+-]+',
  minLength: 1,
  maxLength: 50,
})

export type EventIdType = Static<typeof EventIdTypeSchema>

export const AdminUpdateAuthEventFeedbackRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user pool username.' }),
    ]),
    EventId: Type.Intersect([
      EventIdTypeSchema,
      Type.Any({ description: 'The authentication event ID.' }),
    ]),
    FeedbackValue: Type.Intersect([
      FeedbackValueTypeSchema,
      Type.Any({
        description:
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      }),
    ]),
  },
  { ref: 'AdminUpdateAuthEventFeedbackRequest' },
)

export type AdminUpdateAuthEventFeedbackRequest = Static<
  typeof AdminUpdateAuthEventFeedbackRequestSchema
>

export const AdminUpdateDeviceStatusResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminUpdateDeviceStatusResponse',
    description: 'The status response to the request to update the device, as an administrator.',
  },
)

export type AdminUpdateDeviceStatusResponse = Static<typeof AdminUpdateDeviceStatusResponseSchema>

export const DeviceRememberedStatusTypeSchema = Type.Union(
  [Type.Literal('remembered'), Type.Literal('not_remembered')],
  { ref: 'DeviceRememberedStatusType' },
)

export type DeviceRememberedStatusType = Static<typeof DeviceRememberedStatusTypeSchema>

export const AdminUpdateDeviceStatusRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The user name.' })]),
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    DeviceRememberedStatus: Type.Optional(
      Type.Intersect([
        DeviceRememberedStatusTypeSchema,
        Type.Any({
          description: 'The status indicating whether a device has been remembered or not.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminUpdateDeviceStatusRequest',
    description: 'The request to update the device status, as an administrator.',
  },
)

export type AdminUpdateDeviceStatusRequest = Static<typeof AdminUpdateDeviceStatusRequestSchema>

export const AdminUpdateUserAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminUpdateUserAttributesResponse',
    description:
      'Represents the response from the server for the request to update user attributes as an administrator.',
  },
)

export type AdminUpdateUserAttributesResponse = Static<
  typeof AdminUpdateUserAttributesResponseSchema
>

export const AdminUpdateUserAttributesRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to update user attributes.',
      }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description: 'The user name of the user for whom you want to update user attributes.',
      }),
    ]),
    UserAttributes: Type.Intersect([
      AttributeListTypeSchema,
      Type.Any({
        description:
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If your user pool requires verification before Amazon Cognito updates an attribute value that you specify in this request, Amazon Cognito doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p> <p>To update the value of an attribute that requires verification in the same API request, include the <code>email_verified</code> or <code>phone_number_verified</code> attribute, with a value of <code>true</code>. If you set the <code>email_verified</code> or <code>phone_number_verified</code> value for an <code>email</code> or <code>phone_number</code> attribute that requires verification to <code>true</code>, Amazon Cognito doesn’t send a verification message to your user.</p>',
      }),
    ]),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminUpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminUpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AdminUpdateUserAttributesRequest',
    description: "Represents the request to update the user's attributes as an administrator.",
  },
)

export type AdminUpdateUserAttributesRequest = Static<typeof AdminUpdateUserAttributesRequestSchema>

export const AdminUserGlobalSignOutResponseSchema = Type.Object(
  {},
  {
    ref: 'AdminUserGlobalSignOutResponse',
    description: 'The global sign-out response, as an administrator.',
  },
)

export type AdminUserGlobalSignOutResponse = Static<typeof AdminUserGlobalSignOutResponseSchema>

export const AdminUserGlobalSignOutRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([UsernameTypeSchema, Type.Any({ description: 'The user name.' })]),
  },
  {
    ref: 'AdminUserGlobalSignOutRequest',
    description: 'The request to sign out of all devices, as an administrator.',
  },
)

export type AdminUserGlobalSignOutRequest = Static<typeof AdminUserGlobalSignOutRequestSchema>

export const SecretCodeTypeSchema = Type.String({
  ref: 'SecretCodeType',
  pattern: '[A-Za-z0-9]+',
  minLength: 16,
})

export type SecretCodeType = Static<typeof SecretCodeTypeSchema>

export const AssociateSoftwareTokenResponseSchema = Type.Object(
  {
    SecretCode: Type.Optional(
      Type.Intersect([
        SecretCodeTypeSchema,
        Type.Any({
          description:
            'A unique generated shared secret code that is used in the TOTP algorithm to generate a one-time code.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateSoftwareTokenResponse' },
)

export type AssociateSoftwareTokenResponse = Static<typeof AssociateSoftwareTokenResponseSchema>

export const AssociateSoftwareTokenRequestSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        TokenModelTypeSchema,
        Type.Any({
          description:
            'A valid access token that Amazon Cognito issued to the user whose software token you want to generate.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateSoftwareTokenRequest' },
)

export type AssociateSoftwareTokenRequest = Static<typeof AssociateSoftwareTokenRequestSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const ChangePasswordResponseSchema = Type.Object(
  {},
  {
    ref: 'ChangePasswordResponse',
    description: 'The response from the server to the change password request.',
  },
)

export type ChangePasswordResponse = Static<typeof ChangePasswordResponseSchema>

export const ChangePasswordRequestSchema = Type.Object(
  {
    PreviousPassword: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The old password.' }),
    ]),
    ProposedPassword: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The new password.' }),
    ]),
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose password you want to change.',
      }),
    ]),
  },
  {
    ref: 'ChangePasswordRequest',
    description: 'Represents the request to change a user password.',
  },
)

export type ChangePasswordRequest = Static<typeof ChangePasswordRequestSchema>

export const ConfirmDeviceResponseSchema = Type.Object(
  {
    UserConfirmationNecessary: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description: 'Indicates whether the user confirmation must confirm the device response.',
        }),
      ]),
    ),
  },
  { ref: 'ConfirmDeviceResponse', description: 'Confirms the device response.' },
)

export type ConfirmDeviceResponse = Static<typeof ConfirmDeviceResponseSchema>

export const DeviceSecretVerifierConfigTypeSchema = Type.Object(
  {
    PasswordVerifier: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The password verifier.' })]),
    ),
    Salt: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description: 'The <a href="https://en.wikipedia.org/wiki/Salt_(cryptography)">salt</a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceSecretVerifierConfigType',
    description: 'The device verifier against which it is authenticated.',
  },
)

export type DeviceSecretVerifierConfigType = Static<typeof DeviceSecretVerifierConfigTypeSchema>

export const DeviceNameTypeSchema = Type.String({
  ref: 'DeviceNameType',
  minLength: 1,
  maxLength: 1024,
})

export type DeviceNameType = Static<typeof DeviceNameTypeSchema>

export const ConfirmDeviceRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose device you want to confirm.',
      }),
    ]),
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    DeviceSecretVerifierConfig: Type.Optional(
      Type.Intersect([
        DeviceSecretVerifierConfigTypeSchema,
        Type.Any({ description: 'The configuration of the device secret verifier.' }),
      ]),
    ),
    DeviceName: Type.Optional(
      Type.Intersect([DeviceNameTypeSchema, Type.Any({ description: 'The device name.' })]),
    ),
  },
  { ref: 'ConfirmDeviceRequest', description: 'Confirms the device request.' },
)

export type ConfirmDeviceRequest = Static<typeof ConfirmDeviceRequestSchema>

export const ConfirmForgotPasswordResponseSchema = Type.Object(
  {},
  {
    ref: 'ConfirmForgotPasswordResponse',
    description:
      "The response from the server that results from a user's request to retrieve a forgotten password.",
  },
)

export type ConfirmForgotPasswordResponse = Static<typeof ConfirmForgotPasswordResponseSchema>

export const SecretHashTypeSchema = Type.String({
  ref: 'SecretHashType',
  pattern: '[\\w+=/]+',
  minLength: 1,
  maxLength: 128,
})

export type SecretHashType = Static<typeof SecretHashTypeSchema>

export const ConfirmationCodeTypeSchema = Type.String({
  ref: 'ConfirmationCodeType',
  pattern: '[\\S]+',
  minLength: 1,
  maxLength: 2048,
})

export type ConfirmationCodeType = Static<typeof ConfirmationCodeTypeSchema>

export const UserContextDataTypeSchema = Type.Object(
  {
    IpAddress: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: "The source IP address of your user's device." }),
      ]),
    ),
    EncodedData: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserContextDataType',
    description:
      "Contextual data, such as the user's device fingerprint, IP address, or location, used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.",
  },
)

export type UserContextDataType = Static<typeof UserContextDataTypeSchema>

export const ConfirmForgotPasswordRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The app client ID of the app associated with the user pool.' }),
    ]),
    SecretHash: Type.Optional(
      Type.Intersect([
        SecretHashTypeSchema,
        Type.Any({
          description:
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message. For more information about <code>SecretHash</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>.',
        }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description:
          'The user name of the user for whom you want to enter a code to retrieve a forgotten password.',
      }),
    ]),
    ConfirmationCode: Type.Intersect([
      ConfirmationCodeTypeSchema,
      Type.Any({
        description:
          'The confirmation code from your user\'s request to reset their password. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ForgotPassword.html">ForgotPassword</a>.',
      }),
    ]),
    Password: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The new password that your user wants to set.' }),
    ]),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmForgotPassword</code> calls.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmForgotPassword API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ConfirmForgotPasswordRequest',
    description: 'The request representing the confirmation for a password reset.',
  },
)

export type ConfirmForgotPasswordRequest = Static<typeof ConfirmForgotPasswordRequestSchema>

export const ConfirmSignUpResponseSchema = Type.Object(
  {},
  {
    ref: 'ConfirmSignUpResponse',
    description: 'Represents the response from the server for the registration confirmation.',
  },
)

export type ConfirmSignUpResponse = Static<typeof ConfirmSignUpResponseSchema>

export const ConfirmSignUpRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The ID of the app client associated with the user pool.' }),
    ]),
    SecretHash: Type.Optional(
      Type.Intersect([
        SecretHashTypeSchema,
        Type.Any({
          description:
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
        }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description: 'The user name of the user whose registration you want to confirm.',
      }),
    ]),
    ConfirmationCode: Type.Intersect([
      ConfirmationCodeTypeSchema,
      Type.Any({
        description: "The confirmation code sent by a user's request to confirm registration.",
      }),
    ]),
    ForceAliasCreation: Type.Optional(
      Type.Intersect([
        ForceAliasCreationSchema,
        Type.Any({
          description:
            'Boolean to be specified to force user confirmation irrespective of existing alias. By default set to <code>False</code>. If this parameter is set to <code>True</code> and the phone number/email used for sign up confirmation already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user being confirmed. If set to <code>False</code>, the API will throw an <b>AliasExistsException</b> error.',
        }),
      ]),
    ),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmSignUp</code> calls.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmSignUp API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmSignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ConfirmSignUpRequest',
    description: 'Represents the request to confirm registration of a user.',
  },
)

export type ConfirmSignUpRequest = Static<typeof ConfirmSignUpRequestSchema>

export const CreateGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupTypeSchema,
        Type.Any({ description: 'The group object for the group.' }),
      ]),
    ),
  },
  { ref: 'CreateGroupResponse' },
)

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The name of the group. Must be unique.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'A string containing the description of the group.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The role Amazon Resource Name (ARN) for the group.' }),
      ]),
    ),
    Precedence: Type.Optional(
      Type.Intersect([
        PrecedenceTypeSchema,
        Type.Any({
          description:
            "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher or null <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null. The maximum <code>Precedence</code> value is <code>2^31-1</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupRequest' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const GroupExistsExceptionSchema = Type.Any({ ref: 'GroupExistsException' })

export type GroupExistsException = Static<typeof GroupExistsExceptionSchema>

export const IdentityProviderTypeTypeSchema = Type.Union(
  [
    Type.Literal('SAML'),
    Type.Literal('Facebook'),
    Type.Literal('Google'),
    Type.Literal('LoginWithAmazon'),
    Type.Literal('SignInWithApple'),
    Type.Literal('OIDC'),
  ],
  { ref: 'IdentityProviderTypeType' },
)

export type IdentityProviderTypeType = Static<typeof IdentityProviderTypeTypeSchema>

export const ProviderDetailsTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'ProviderDetailsType',
})

export type ProviderDetailsType = Static<typeof ProviderDetailsTypeSchema>

export const AttributeMappingTypeSchema = Type.Record(Type.String(), StringTypeSchema, {
  ref: 'AttributeMappingType',
})

export type AttributeMappingType = Static<typeof AttributeMappingTypeSchema>

export const IdpIdentifierTypeSchema = Type.String({
  ref: 'IdpIdentifierType',
  pattern: '[\\w\\s+=.@-]+',
  minLength: 1,
  maxLength: 40,
})

export type IdpIdentifierType = Static<typeof IdpIdentifierTypeSchema>

export const IdpIdentifiersListTypeSchema = Type.Array(IdpIdentifierTypeSchema, {
  ref: 'IdpIdentifiersListType',
  minItems: 0,
  maxItems: 50,
})

export type IdpIdentifiersListType = Static<typeof IdpIdentifiersListTypeSchema>

export const IdentityProviderTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([UserPoolIdTypeSchema, Type.Any({ description: 'The user pool ID.' })]),
    ),
    ProviderName: Type.Optional(
      Type.Intersect([ProviderNameTypeSchema, Type.Any({ description: 'The IdP name.' })]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([IdentityProviderTypeTypeSchema, Type.Any({ description: 'The IdP type.' })]),
    ),
    ProviderDetails: Type.Optional(
      Type.Intersect([
        ProviderDetailsTypeSchema,
        Type.Any({
          description:
            "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> <p> <i>You can submit a private_key when you add or update an IdP. Describe operations don't return the private key.</i> </p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OIDC providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    AttributeMapping: Type.Optional(
      Type.Intersect([
        AttributeMappingTypeSchema,
        Type.Any({
          description: 'A mapping of IdP attributes to standard and custom user pool attributes.',
        }),
      ]),
    ),
    IdpIdentifiers: Type.Optional(
      Type.Intersect([
        IdpIdentifiersListTypeSchema,
        Type.Any({ description: 'A list of IdP identifiers.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
  },
  { ref: 'IdentityProviderType', description: 'A container for information about an IdP.' },
)

export type IdentityProviderType = Static<typeof IdentityProviderTypeSchema>

export const CreateIdentityProviderResponseSchema = Type.Object(
  {
    IdentityProvider: Type.Intersect([
      IdentityProviderTypeSchema,
      Type.Any({ description: 'The newly created IdP object.' }),
    ]),
  },
  { ref: 'CreateIdentityProviderResponse' },
)

export type CreateIdentityProviderResponse = Static<typeof CreateIdentityProviderResponseSchema>

export const ProviderNameTypeV1Schema = Type.String({
  ref: 'ProviderNameTypeV1',
  pattern: '[^_][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_]+',
  minLength: 3,
  maxLength: 32,
})

export type ProviderNameTypeV1 = Static<typeof ProviderNameTypeV1Schema>

export const CreateIdentityProviderRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    ProviderName: Type.Intersect([
      ProviderNameTypeV1Schema,
      Type.Any({ description: 'The IdP name.' }),
    ]),
    ProviderType: Type.Intersect([
      IdentityProviderTypeTypeSchema,
      Type.Any({ description: 'The IdP type.' }),
    ]),
    ProviderDetails: Type.Intersect([
      ProviderDetailsTypeSchema,
      Type.Any({
        description:
          "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OpenID Connect (OIDC) providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
      }),
    ]),
    AttributeMapping: Type.Optional(
      Type.Intersect([
        AttributeMappingTypeSchema,
        Type.Any({
          description: 'A mapping of IdP attributes to standard and custom user pool attributes.',
        }),
      ]),
    ),
    IdpIdentifiers: Type.Optional(
      Type.Intersect([
        IdpIdentifiersListTypeSchema,
        Type.Any({ description: 'A list of IdP identifiers.' }),
      ]),
    ),
  },
  { ref: 'CreateIdentityProviderRequest' },
)

export type CreateIdentityProviderRequest = Static<typeof CreateIdentityProviderRequestSchema>

export const DuplicateProviderExceptionSchema = Type.Any({ ref: 'DuplicateProviderException' })

export type DuplicateProviderException = Static<typeof DuplicateProviderExceptionSchema>

export const ResourceServerIdentifierTypeSchema = Type.String({
  ref: 'ResourceServerIdentifierType',
  pattern: '[\\x21\\x23-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export type ResourceServerIdentifierType = Static<typeof ResourceServerIdentifierTypeSchema>

export const ResourceServerNameTypeSchema = Type.String({
  ref: 'ResourceServerNameType',
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 256,
})

export type ResourceServerNameType = Static<typeof ResourceServerNameTypeSchema>

export const ResourceServerScopeNameTypeSchema = Type.String({
  ref: 'ResourceServerScopeNameType',
  pattern: '[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export type ResourceServerScopeNameType = Static<typeof ResourceServerScopeNameTypeSchema>

export const ResourceServerScopeDescriptionTypeSchema = Type.String({
  ref: 'ResourceServerScopeDescriptionType',
  minLength: 1,
  maxLength: 256,
})

export type ResourceServerScopeDescriptionType = Static<
  typeof ResourceServerScopeDescriptionTypeSchema
>

export const ResourceServerScopeTypeSchema = Type.Object(
  {
    ScopeName: Type.Intersect([
      ResourceServerScopeNameTypeSchema,
      Type.Any({ description: 'The name of the scope.' }),
    ]),
    ScopeDescription: Type.Intersect([
      ResourceServerScopeDescriptionTypeSchema,
      Type.Any({ description: 'A description of the scope.' }),
    ]),
  },
  { ref: 'ResourceServerScopeType', description: 'A resource server scope.' },
)

export type ResourceServerScopeType = Static<typeof ResourceServerScopeTypeSchema>

export const ResourceServerScopeListTypeSchema = Type.Array(ResourceServerScopeTypeSchema, {
  ref: 'ResourceServerScopeListType',
  maxItems: 100,
})

export type ResourceServerScopeListType = Static<typeof ResourceServerScopeListTypeSchema>

export const ResourceServerTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({
          description: 'The user pool ID for the user pool that hosts the resource server.',
        }),
      ]),
    ),
    Identifier: Type.Optional(
      Type.Intersect([
        ResourceServerIdentifierTypeSchema,
        Type.Any({ description: 'The identifier for the resource server.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceServerNameTypeSchema,
        Type.Any({ description: 'The name of the resource server.' }),
      ]),
    ),
    Scopes: Type.Optional(
      Type.Intersect([
        ResourceServerScopeListTypeSchema,
        Type.Any({ description: 'A list of scopes that are defined for the resource server.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceServerType',
    description: 'A container for information about a resource server for a user pool.',
  },
)

export type ResourceServerType = Static<typeof ResourceServerTypeSchema>

export const CreateResourceServerResponseSchema = Type.Object(
  {
    ResourceServer: Type.Intersect([
      ResourceServerTypeSchema,
      Type.Any({ description: 'The newly created resource server.' }),
    ]),
  },
  { ref: 'CreateResourceServerResponse' },
)

export type CreateResourceServerResponse = Static<typeof CreateResourceServerResponseSchema>

export const CreateResourceServerRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Identifier: Type.Intersect([
      ResourceServerIdentifierTypeSchema,
      Type.Any({
        description:
          'A unique resource server identifier for the resource server. This could be an HTTPS endpoint where the resource server is located, such as <code>https://my-weather-api.example.com</code>.',
      }),
    ]),
    Name: Type.Intersect([
      ResourceServerNameTypeSchema,
      Type.Any({ description: 'A friendly name for the resource server.' }),
    ]),
    Scopes: Type.Optional(
      Type.Intersect([
        ResourceServerScopeListTypeSchema,
        Type.Any({
          description:
            'A list of scopes. Each scope is a key-value map with the keys <code>name</code> and <code>description</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourceServerRequest' },
)

export type CreateResourceServerRequest = Static<typeof CreateResourceServerRequestSchema>

export const UserImportJobNameTypeSchema = Type.String({
  ref: 'UserImportJobNameType',
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type UserImportJobNameType = Static<typeof UserImportJobNameTypeSchema>

export const UserImportJobIdTypeSchema = Type.String({
  ref: 'UserImportJobIdType',
  pattern: 'import-[0-9a-zA-Z-]+',
  minLength: 1,
  maxLength: 55,
})

export type UserImportJobIdType = Static<typeof UserImportJobIdTypeSchema>

export const PreSignedUrlTypeSchema = Type.String({
  ref: 'PreSignedUrlType',
  minLength: 0,
  maxLength: 2048,
})

export type PreSignedUrlType = Static<typeof PreSignedUrlTypeSchema>

export const UserImportJobStatusTypeSchema = Type.Union(
  [
    Type.Literal('Created'),
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Stopping'),
    Type.Literal('Expired'),
    Type.Literal('Stopped'),
    Type.Literal('Failed'),
    Type.Literal('Succeeded'),
  ],
  { ref: 'UserImportJobStatusType' },
)

export type UserImportJobStatusType = Static<typeof UserImportJobStatusTypeSchema>

export const LongTypeSchema = Type.Integer({ ref: 'LongType' })

export type LongType = Static<typeof LongTypeSchema>

export const CompletionMessageTypeSchema = Type.String({
  ref: 'CompletionMessageType',
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export type CompletionMessageType = Static<typeof CompletionMessageTypeSchema>

export const UserImportJobTypeSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        UserImportJobNameTypeSchema,
        Type.Any({ description: 'The job name for the user import job.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        UserImportJobIdTypeSchema,
        Type.Any({ description: 'The job ID for the user import job.' }),
      ]),
    ),
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
      ]),
    ),
    PreSignedUrl: Type.Optional(
      Type.Intersect([
        PreSignedUrlTypeSchema,
        Type.Any({
          description: 'The pre-signed URL to be used to upload the <code>.csv</code> file.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the user import job was started.' }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the user import job was completed.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        UserImportJobStatusTypeSchema,
        Type.Any({
          description:
            "<p>The status of the user import job. One of the following:</p> <ul> <li> <p> <code>Created</code> - The job was created but not started.</p> </li> <li> <p> <code>Pending</code> - A transition state. You have started the job, but it has not begun importing users yet.</p> </li> <li> <p> <code>InProgress</code> - The job has started, and users are being imported.</p> </li> <li> <p> <code>Stopping</code> - You have stopped the job, but the job has not stopped importing users yet.</p> </li> <li> <p> <code>Stopped</code> - You have stopped the job, and the job has stopped importing users.</p> </li> <li> <p> <code>Succeeded</code> - The job has completed successfully.</p> </li> <li> <p> <code>Failed</code> - The job has stopped due to an error.</p> </li> <li> <p> <code>Expired</code> - You created a job, but did not start the job within 24-48 hours. All data associated with the job was deleted, and the job can't be started.</p> </li> </ul>",
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The role Amazon Resource Name (ARN) for the Amazon CloudWatch Logging role for the user import job. For more information, see "Creating the CloudWatch Logs IAM Role" in the Amazon Cognito Developer Guide.',
        }),
      ]),
    ),
    ImportedUsers: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({ description: 'The number of users that were successfully imported.' }),
      ]),
    ),
    SkippedUsers: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({ description: 'The number of users that were skipped.' }),
      ]),
    ),
    FailedUsers: Type.Optional(
      Type.Intersect([
        LongTypeSchema,
        Type.Any({ description: "The number of users that couldn't be imported." }),
      ]),
    ),
    CompletionMessage: Type.Optional(
      Type.Intersect([
        CompletionMessageTypeSchema,
        Type.Any({ description: 'The message returned when the user import job is completed.' }),
      ]),
    ),
  },
  { ref: 'UserImportJobType', description: 'The user import job type.' },
)

export type UserImportJobType = Static<typeof UserImportJobTypeSchema>

export const CreateUserImportJobResponseSchema = Type.Object(
  {
    UserImportJob: Type.Optional(
      Type.Intersect([
        UserImportJobTypeSchema,
        Type.Any({ description: 'The job object that represents the user import job.' }),
      ]),
    ),
  },
  {
    ref: 'CreateUserImportJobResponse',
    description:
      'Represents the response from the server to the request to create the user import job.',
  },
)

export type CreateUserImportJobResponse = Static<typeof CreateUserImportJobResponseSchema>

export const CreateUserImportJobRequestSchema = Type.Object(
  {
    JobName: Type.Intersect([
      UserImportJobNameTypeSchema,
      Type.Any({ description: 'The job name for the user import job.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are being imported into.',
      }),
    ]),
    CloudWatchLogsRoleArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The role ARN for the Amazon CloudWatch Logs Logging role for the user import job.',
      }),
    ]),
  },
  {
    ref: 'CreateUserImportJobRequest',
    description: 'Represents the request to create the user import job.',
  },
)

export type CreateUserImportJobRequest = Static<typeof CreateUserImportJobRequestSchema>

export const UserPoolNameTypeSchema = Type.String({
  ref: 'UserPoolNameType',
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type UserPoolNameType = Static<typeof UserPoolNameTypeSchema>

export const PasswordPolicyMinLengthTypeSchema = Type.Integer({
  ref: 'PasswordPolicyMinLengthType',
  minimum: 6,
  maximum: 99,
})

export type PasswordPolicyMinLengthType = Static<typeof PasswordPolicyMinLengthTypeSchema>

export const TemporaryPasswordValidityDaysTypeSchema = Type.Integer({
  ref: 'TemporaryPasswordValidityDaysType',
  minimum: 0,
  maximum: 365,
})

export type TemporaryPasswordValidityDaysType = Static<
  typeof TemporaryPasswordValidityDaysTypeSchema
>

export const PasswordPolicyTypeSchema = Type.Object(
  {
    MinimumLength: Type.Optional(
      Type.Intersect([
        PasswordPolicyMinLengthTypeSchema,
        Type.Any({
          description:
            "The minimum length of the password in the policy that you have set. This value can't be less than 6.",
        }),
      ]),
    ),
    RequireUppercase: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'In the password policy that you have set, refers to whether you have required users to use at least one uppercase letter in their password.',
        }),
      ]),
    ),
    RequireLowercase: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'In the password policy that you have set, refers to whether you have required users to use at least one lowercase letter in their password.',
        }),
      ]),
    ),
    RequireNumbers: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'In the password policy that you have set, refers to whether you have required users to use at least one number in their password.',
        }),
      ]),
    ),
    RequireSymbols: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'In the password policy that you have set, refers to whether you have required users to use at least one symbol in their password.',
        }),
      ]),
    ),
    TemporaryPasswordValidityDays: Type.Optional(
      Type.Intersect([
        TemporaryPasswordValidityDaysTypeSchema,
        Type.Any({
          description:
            "<p>The number of days a temporary password is valid in the password policy. If the user doesn't sign in during this time, an administrator must reset their password.</p> <note> <p>When you set <code>TemporaryPasswordValidityDays</code> for a user pool, you can no longer set a value for the legacy <code>UnusedAccountValidityDays</code> parameter in that user pool.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'PasswordPolicyType', description: 'The password policy type.' },
)

export type PasswordPolicyType = Static<typeof PasswordPolicyTypeSchema>

export const UserPoolPolicyTypeSchema = Type.Object(
  {
    PasswordPolicy: Type.Optional(
      Type.Intersect([PasswordPolicyTypeSchema, Type.Any({ description: 'The password policy.' })]),
    ),
  },
  { ref: 'UserPoolPolicyType', description: 'The policy associated with a user pool.' },
)

export type UserPoolPolicyType = Static<typeof UserPoolPolicyTypeSchema>

export const DeletionProtectionTypeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'DeletionProtectionType' },
)

export type DeletionProtectionType = Static<typeof DeletionProtectionTypeSchema>

export const CustomSMSSenderLambdaVersionTypeSchema = Type.Literal('V1_0', {
  ref: 'CustomSMSSenderLambdaVersionType',
})

export type CustomSMSSenderLambdaVersionType = Static<typeof CustomSMSSenderLambdaVersionTypeSchema>

export const CustomSMSLambdaVersionConfigTypeSchema = Type.Object(
  {
    LambdaVersion: Type.Intersect([
      CustomSMSSenderLambdaVersionTypeSchema,
      Type.Any({
        description:
          'Signature of the "request" attribute in the "event" information that Amazon Cognito passes to your custom SMS Lambda function. The only supported value is <code>V1_0</code>.',
      }),
    ]),
    LambdaArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send SMS notifications to users.',
      }),
    ]),
  },
  {
    ref: 'CustomSMSLambdaVersionConfigType',
    description: 'A custom SMS sender Lambda configuration type.',
  },
)

export type CustomSMSLambdaVersionConfigType = Static<typeof CustomSMSLambdaVersionConfigTypeSchema>

export const CustomEmailSenderLambdaVersionTypeSchema = Type.Literal('V1_0', {
  ref: 'CustomEmailSenderLambdaVersionType',
})

export type CustomEmailSenderLambdaVersionType = Static<
  typeof CustomEmailSenderLambdaVersionTypeSchema
>

export const CustomEmailLambdaVersionConfigTypeSchema = Type.Object(
  {
    LambdaVersion: Type.Intersect([
      CustomEmailSenderLambdaVersionTypeSchema,
      Type.Any({
        description:
          'Signature of the "request" attribute in the "event" information Amazon Cognito passes to your custom email Lambda function. The only supported value is <code>V1_0</code>.',
      }),
    ]),
    LambdaArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send email notifications to users.',
      }),
    ]),
  },
  {
    ref: 'CustomEmailLambdaVersionConfigType',
    description: 'A custom email sender Lambda configuration type.',
  },
)

export type CustomEmailLambdaVersionConfigType = Static<
  typeof CustomEmailLambdaVersionConfigTypeSchema
>

export const LambdaConfigTypeSchema = Type.Object(
  {
    PreSignUp: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A pre-registration Lambda trigger.' }),
      ]),
    ),
    CustomMessage: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A custom Message Lambda trigger.' }),
      ]),
    ),
    PostConfirmation: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A post-confirmation Lambda trigger.' }),
      ]),
    ),
    PreAuthentication: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A pre-authentication Lambda trigger.' }),
      ]),
    ),
    PostAuthentication: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A post-authentication Lambda trigger.' }),
      ]),
    ),
    DefineAuthChallenge: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'Defines the authentication challenge.' }),
      ]),
    ),
    CreateAuthChallenge: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'Creates an authentication challenge.' }),
      ]),
    ),
    VerifyAuthChallengeResponse: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'Verifies the authentication challenge response.' }),
      ]),
    ),
    PreTokenGeneration: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'A Lambda trigger that is invoked before token generation.' }),
      ]),
    ),
    UserMigration: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The user migration Lambda config type.' }),
      ]),
    ),
    CustomSMSSender: Type.Optional(
      Type.Intersect([
        CustomSMSLambdaVersionConfigTypeSchema,
        Type.Any({ description: 'A custom SMS sender Lambda trigger.' }),
      ]),
    ),
    CustomEmailSender: Type.Optional(
      Type.Intersect([
        CustomEmailLambdaVersionConfigTypeSchema,
        Type.Any({ description: 'A custom email sender Lambda trigger.' }),
      ]),
    ),
    KMSKeyID: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an <a href="/kms/latest/developerguide/concepts.html#master_keys">KMS key</a>. Amazon Cognito uses the key to encrypt codes and temporary passwords sent to <code>CustomEmailSender</code> and <code>CustomSMSSender</code>.',
        }),
      ]),
    ),
  },
  { ref: 'LambdaConfigType', description: 'Specifies the configuration for Lambda triggers.' },
)

export type LambdaConfigType = Static<typeof LambdaConfigTypeSchema>

export const StatusTypeSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'StatusType',
})

export type StatusType = Static<typeof StatusTypeSchema>

export const SchemaAttributesListTypeSchema = Type.Array(SchemaAttributeTypeSchema, {
  ref: 'SchemaAttributesListType',
  minItems: 1,
  maxItems: 50,
})

export type SchemaAttributesListType = Static<typeof SchemaAttributesListTypeSchema>

export const VerifiedAttributeTypeSchema = Type.Union(
  [Type.Literal('phone_number'), Type.Literal('email')],
  { ref: 'VerifiedAttributeType' },
)

export type VerifiedAttributeType = Static<typeof VerifiedAttributeTypeSchema>

export const VerifiedAttributesListTypeSchema = Type.Array(VerifiedAttributeTypeSchema, {
  ref: 'VerifiedAttributesListType',
})

export type VerifiedAttributesListType = Static<typeof VerifiedAttributesListTypeSchema>

export const AliasAttributeTypeSchema = Type.Union(
  [Type.Literal('phone_number'), Type.Literal('email'), Type.Literal('preferred_username')],
  { ref: 'AliasAttributeType' },
)

export type AliasAttributeType = Static<typeof AliasAttributeTypeSchema>

export const AliasAttributesListTypeSchema = Type.Array(AliasAttributeTypeSchema, {
  ref: 'AliasAttributesListType',
})

export type AliasAttributesListType = Static<typeof AliasAttributesListTypeSchema>

export const UsernameAttributeTypeSchema = Type.Union(
  [Type.Literal('phone_number'), Type.Literal('email')],
  { ref: 'UsernameAttributeType' },
)

export type UsernameAttributeType = Static<typeof UsernameAttributeTypeSchema>

export const UsernameAttributesListTypeSchema = Type.Array(UsernameAttributeTypeSchema, {
  ref: 'UsernameAttributesListType',
})

export type UsernameAttributesListType = Static<typeof UsernameAttributesListTypeSchema>

export const SmsVerificationMessageTypeSchema = Type.String({
  ref: 'SmsVerificationMessageType',
  pattern: '.*\\{####\\}.*',
  minLength: 6,
  maxLength: 140,
})

export type SmsVerificationMessageType = Static<typeof SmsVerificationMessageTypeSchema>

export const EmailVerificationMessageTypeSchema = Type.String({
  ref: 'EmailVerificationMessageType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*',
  minLength: 6,
  maxLength: 20000,
})

export type EmailVerificationMessageType = Static<typeof EmailVerificationMessageTypeSchema>

export const EmailVerificationSubjectTypeSchema = Type.String({
  ref: 'EmailVerificationSubjectType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export type EmailVerificationSubjectType = Static<typeof EmailVerificationSubjectTypeSchema>

export const EmailVerificationMessageByLinkTypeSchema = Type.String({
  ref: 'EmailVerificationMessageByLinkType',
  pattern:
    '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*',
  minLength: 6,
  maxLength: 20000,
})

export type EmailVerificationMessageByLinkType = Static<
  typeof EmailVerificationMessageByLinkTypeSchema
>

export const EmailVerificationSubjectByLinkTypeSchema = Type.String({
  ref: 'EmailVerificationSubjectByLinkType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export type EmailVerificationSubjectByLinkType = Static<
  typeof EmailVerificationSubjectByLinkTypeSchema
>

export const DefaultEmailOptionTypeSchema = Type.Union(
  [Type.Literal('CONFIRM_WITH_LINK'), Type.Literal('CONFIRM_WITH_CODE')],
  { ref: 'DefaultEmailOptionType' },
)

export type DefaultEmailOptionType = Static<typeof DefaultEmailOptionTypeSchema>

export const VerificationMessageTemplateTypeSchema = Type.Object(
  {
    SmsMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({
          description: 'The template for SMS messages that Amazon Cognito sends to your users.',
        }),
      ]),
    ),
    EmailMessage: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageTypeSchema,
        Type.Any({
          description:
            'The template for email messages that Amazon Cognito sends to your users. You can set an <code>EmailMessage</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
        }),
      ]),
    ),
    EmailSubject: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectTypeSchema,
        Type.Any({
          description:
            'The subject line for the email message template. You can set an <code>EmailSubject</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
        }),
      ]),
    ),
    EmailMessageByLink: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageByLinkTypeSchema,
        Type.Any({
          description:
            'The email message template for sending a confirmation link to the user. You can set an <code>EmailMessageByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
        }),
      ]),
    ),
    EmailSubjectByLink: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectByLinkTypeSchema,
        Type.Any({
          description:
            'The subject line for the email message template for sending a confirmation link to the user. You can set an <code>EmailSubjectByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
        }),
      ]),
    ),
    DefaultEmailOption: Type.Optional(
      Type.Intersect([
        DefaultEmailOptionTypeSchema,
        Type.Any({ description: 'The default email option.' }),
      ]),
    ),
  },
  {
    ref: 'VerificationMessageTemplateType',
    description: 'The template for verification messages.',
  },
)

export type VerificationMessageTemplateType = Static<typeof VerificationMessageTemplateTypeSchema>

export const AttributesRequireVerificationBeforeUpdateTypeSchema = Type.Array(
  VerifiedAttributeTypeSchema,
  { ref: 'AttributesRequireVerificationBeforeUpdateType' },
)

export type AttributesRequireVerificationBeforeUpdateType = Static<
  typeof AttributesRequireVerificationBeforeUpdateTypeSchema
>

export const UserAttributeUpdateSettingsTypeSchema = Type.Object(
  {
    AttributesRequireVerificationBeforeUpdate: Type.Optional(
      Type.Intersect([
        AttributesRequireVerificationBeforeUpdateTypeSchema,
        Type.Any({
          description:
            '<p>Requires that your user verifies their email address, phone number, or both before Amazon Cognito updates the value of that attribute. When you update a user attribute that has this option activated, Amazon Cognito sends a verification message to the new phone number or email address. Amazon Cognito doesn’t change the value of the attribute until your user responds to the verification message and confirms the new value.</p> <p>You can verify an updated email address or phone number with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifyUserAttribute.html">VerifyUserAttribute</a> API request. You can also call the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a> API and set <code>email_verified</code> or <code>phone_number_verified</code> to true.</p> <p>When <code>AttributesRequireVerificationBeforeUpdate</code> is false, your user pool doesn\'t require that your users verify attribute changes before Amazon Cognito updates them. In a user pool where <code>AttributesRequireVerificationBeforeUpdate</code> is false, API operations that change attribute values can immediately update a user’s <code>email</code> or <code>phone_number</code> attribute.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UserAttributeUpdateSettingsType',
    description:
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
  },
)

export type UserAttributeUpdateSettingsType = Static<typeof UserAttributeUpdateSettingsTypeSchema>

export const UserPoolMfaTypeSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('ON'), Type.Literal('OPTIONAL')],
  { ref: 'UserPoolMfaType' },
)

export type UserPoolMfaType = Static<typeof UserPoolMfaTypeSchema>

export const DeviceConfigurationTypeSchema = Type.Object(
  {
    ChallengeRequiredOnNewDevice: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>When true, a remembered device can sign in with device authentication instead of SMS and time-based one-time password (TOTP) factors for multi-factor authentication (MFA).</p> <note> <p>Whether or not <code>ChallengeRequiredOnNewDevice</code> is true, users who sign in with devices that have not been confirmed or remembered must still provide a second factor in a user pool that requires MFA.</p> </note>',
        }),
      ]),
    ),
    DeviceOnlyRememberedOnUserPrompt: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>When true, Amazon Cognito doesn\'t automatically remember a user\'s device when your app sends a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html"> ConfirmDevice</a> API request. In your app, create a prompt for your user to choose whether they want to remember their device. Return the user\'s choice in an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html"> UpdateDeviceStatus</a> API request.</p> <p>When <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>false</code>, Amazon Cognito immediately remembers devices that you register in a <code>ConfirmDevice</code> API request.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceConfigurationType',
    description:
      '<p>The device-remembering configuration for a user pool. A <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html"> DescribeUserPool</a> request returns a null value for this object when the user pool isn\'t configured to remember devices. When device remembering is active, you can remember a user\'s device with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html">ConfirmDevice</a> API request. Additionally. when the property <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>true</code>, you must follow <code>ConfirmDevice</code> with an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html">UpdateDeviceStatus</a> API request that sets the user\'s device to <code>remembered</code> or <code>not_remembered</code>.</p> <p>To sign in with a remembered device, include <code>DEVICE_KEY</code> in the authentication parameters in your user\'s <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html"> InitiateAuth</a> request. If your app doesn\'t include a <code>DEVICE_KEY</code> parameter, the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html#API_InitiateAuth_ResponseSyntax">response</a> from Amazon Cognito includes newly-generated <code>DEVICE_KEY</code> and <code>DEVICE_GROUP_KEY</code> values under <code>NewDeviceMetadata</code>. Store these values to use in future device-authentication requests.</p> <note> <p>When you provide a value for any property of <code>DeviceConfiguration</code>, you activate the device remembering for the user pool.</p> </note>',
  },
)

export type DeviceConfigurationType = Static<typeof DeviceConfigurationTypeSchema>

export const EmailAddressTypeSchema = Type.String({
  ref: 'EmailAddressType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
})

export type EmailAddressType = Static<typeof EmailAddressTypeSchema>

export const EmailSendingAccountTypeSchema = Type.Union(
  [Type.Literal('COGNITO_DEFAULT'), Type.Literal('DEVELOPER')],
  { ref: 'EmailSendingAccountType' },
)

export type EmailSendingAccountType = Static<typeof EmailSendingAccountTypeSchema>

export const SESConfigurationSetSchema = Type.String({
  ref: 'SESConfigurationSet',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type SESConfigurationSet = Static<typeof SESConfigurationSetSchema>

export const EmailConfigurationTypeSchema = Type.Object(
  {
    SourceArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            '<p>The ARN of a verified email address or an address from a verified domain in Amazon SES. You can set a <code>SourceArn</code> email from a verified domain only with an API request. You can set a verified email address, but not an address in a verified domain, in the Amazon Cognito console. Amazon Cognito uses the email address that you provide in one of the following ways, depending on the value that you specify for the <code>EmailSendingAccount</code> parameter:</p> <ul> <li> <p>If you specify <code>COGNITO_DEFAULT</code>, Amazon Cognito uses this address as the custom FROM address when it emails your users using its built-in email account.</p> </li> <li> <p>If you specify <code>DEVELOPER</code>, Amazon Cognito emails your users with this address by calling Amazon SES on your behalf.</p> </li> </ul> <p>The Region value of the <code>SourceArn</code> parameter must indicate a supported Amazon Web Services Region of your user pool. Typically, the Region in the <code>SourceArn</code> and the user pool Region are the same. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html#user-pool-email-developer-region-mapping">Amazon SES email configuration regions</a> in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html">Amazon Cognito Developer Guide</a>.</p>',
        }),
      ]),
    ),
    ReplyToEmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressTypeSchema,
        Type.Any({
          description: 'The destination to which the receiver of the email should reply.',
        }),
      ]),
    ),
    EmailSendingAccount: Type.Optional(
      Type.Intersect([
        EmailSendingAccountTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether Amazon Cognito uses its built-in functionality to send your users email messages, or uses your Amazon Simple Email Service email configuration. Specify one of the following values:</p> <dl> <dt>COGNITO_DEFAULT</dt> <dd> <p>When Amazon Cognito emails your users, it uses its built-in email functionality. When you use the default option, Amazon Cognito allows only a limited number of emails each day for your user pool. For typical production environments, the default email limit is less than the required delivery volume. To achieve a higher delivery volume, specify DEVELOPER to use your Amazon SES email configuration.</p> <p>To look up the email delivery limit for the default option, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/limits.html">Limits</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <p>The default FROM address is <code>no-reply@verificationemail.com</code>. To customize the FROM address, provide the Amazon Resource Name (ARN) of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> </dd> <dt>DEVELOPER</dt> <dd> <p>When Amazon Cognito emails your users, it uses your Amazon SES configuration. Amazon Cognito calls Amazon SES on your behalf to send email from your verified email address. When you use this option, the email delivery limits are the same limits that apply to your Amazon SES verified email address in your Amazon Web Services account.</p> <p>If you use this option, provide the ARN of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> <p>Before Amazon Cognito can email your users, it requires additional permissions to call Amazon SES on your behalf. When you update your user pool with this option, Amazon Cognito creates a <i>service-linked role</i>, which is a type of role in your Amazon Web Services account. This role contains the permissions that allow you to access Amazon SES and send email messages from your email address. For more information about the service-linked role that Amazon Cognito creates, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/using-service-linked-roles.html">Using Service-Linked Roles for Amazon Cognito</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </dd> </dl>',
        }),
      ]),
    ),
    From: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'Either the sender’s email address or the sender’s name with their email address. For example, <code>testuser@example.com</code> or <code>Test User &lt;testuser@example.com&gt;</code>. This address appears before the body of the email.',
        }),
      ]),
    ),
    ConfigurationSet: Type.Optional(
      Type.Intersect([
        SESConfigurationSetSchema,
        Type.Any({
          description:
            '<p>The set of configuration rules that can be applied to emails sent using Amazon Simple Email Service. A configuration set is applied to an email by including a reference to the configuration set in the headers of the email. Once applied, all of the rules in that configuration set are applied to the email. Configuration sets can be used to apply the following types of rules to emails: </p> <dl> <dt>Event publishing</dt> <dd> <p>Amazon Simple Email Service can track the number of send, delivery, open, click, bounce, and complaint events for each email sent. Use event publishing to send information about these events to other Amazon Web Services services such as and Amazon CloudWatch</p> </dd> <dt>IP pool management</dt> <dd> <p>When leasing dedicated IP addresses with Amazon Simple Email Service, you can create groups of IP addresses, called dedicated IP pools. You can then associate the dedicated IP pools with configuration sets.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'EmailConfigurationType',
    description:
      '<p>The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.</p> <note> <p>Amazon Cognito can send email messages with Amazon Simple Email Service resources in the Amazon Web Services Region where you created your user pool, and in alternate Regions in some cases. For more information on the supported Regions, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html">Email settings for Amazon Cognito user pools</a>.</p> </note>',
  },
)

export type EmailConfigurationType = Static<typeof EmailConfigurationTypeSchema>

export const RegionCodeTypeSchema = Type.String({
  ref: 'RegionCodeType',
  minLength: 5,
  maxLength: 32,
})

export type RegionCodeType = Static<typeof RegionCodeTypeSchema>

export const SmsConfigurationTypeSchema = Type.Object(
  {
    SnsCallerArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS caller. This is the ARN of the IAM role in your Amazon Web Services account that Amazon Cognito will use to send SMS messages. SMS messages are subject to a <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html">spending limit</a>. ',
      }),
    ]),
    ExternalId: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            '<p>The external ID provides additional security for your IAM role. You can use an <code>ExternalId</code> with the IAM role that you use with Amazon SNS to send SMS messages for your user pool. If you provide an <code>ExternalId</code>, your Amazon Cognito user pool includes it in the request to assume your IAM role. You can configure the role trust policy to require that Amazon Cognito, and any principal, provide the <code>ExternalID</code>. If you use the Amazon Cognito Management Console to create a role for SMS multi-factor authentication (MFA), Amazon Cognito creates a role with the required permissions and a trust policy that demonstrates use of the <code>ExternalId</code>.</p> <p>For more information about the <code>ExternalId</code> of a role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html">How to use an external ID when granting access to your Amazon Web Services resources to a third party</a> </p>',
        }),
      ]),
    ),
    SnsRegion: Type.Optional(
      Type.Intersect([
        RegionCodeTypeSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services Region to use with Amazon SNS integration. You can choose the same Region as your user pool, or a supported <b>Legacy Amazon SNS alternate Region</b>. </p> <p> Amazon Cognito resources in the Asia Pacific (Seoul) Amazon Web Services Region must use your Amazon SNS configuration in the Asia Pacific (Tokyo) Region. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html">SMS message settings for Amazon Cognito user pools</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SmsConfigurationType',
    description:
      'The SMS configuration type is the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
  },
)

export type SmsConfigurationType = Static<typeof SmsConfigurationTypeSchema>

export const TagValueTypeSchema = Type.String({ ref: 'TagValueType', minLength: 0, maxLength: 256 })

export type TagValueType = Static<typeof TagValueTypeSchema>

export const UserPoolTagsTypeSchema = Type.Record(Type.String(), TagValueTypeSchema, {
  ref: 'UserPoolTagsType',
})

export type UserPoolTagsType = Static<typeof UserPoolTagsTypeSchema>

export const DomainTypeSchema = Type.String({
  ref: 'DomainType',
  pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$',
  minLength: 1,
  maxLength: 63,
})

export type DomainType = Static<typeof DomainTypeSchema>

export const AdminCreateUserUnusedAccountValidityDaysTypeSchema = Type.Integer({
  ref: 'AdminCreateUserUnusedAccountValidityDaysType',
  minimum: 0,
  maximum: 365,
})

export type AdminCreateUserUnusedAccountValidityDaysType = Static<
  typeof AdminCreateUserUnusedAccountValidityDaysTypeSchema
>

export const MessageTemplateTypeSchema = Type.Object(
  {
    SMSMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({ description: 'The message template for SMS messages.' }),
      ]),
    ),
    EmailMessage: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageTypeSchema,
        Type.Any({
          description:
            'The message template for email messages. EmailMessage is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
        }),
      ]),
    ),
    EmailSubject: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectTypeSchema,
        Type.Any({
          description:
            'The subject line for email messages. EmailSubject is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
        }),
      ]),
    ),
  },
  { ref: 'MessageTemplateType', description: 'The message template structure.' },
)

export type MessageTemplateType = Static<typeof MessageTemplateTypeSchema>

export const AdminCreateUserConfigTypeSchema = Type.Object(
  {
    AllowAdminCreateUserOnly: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Set to <code>True</code> if only the administrator is allowed to create user profiles. Set to <code>False</code> if users can sign themselves up via an app.',
        }),
      ]),
    ),
    UnusedAccountValidityDays: Type.Optional(
      Type.Intersect([
        AdminCreateUserUnusedAccountValidityDaysTypeSchema,
        Type.Any({
          description:
            '<p>The user account expiration limit, in days, after which a new account that hasn\'t signed in is no longer usable. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again, specifying <code>"RESEND"</code> for the <code>MessageAction</code> parameter. The default value for this parameter is 7. </p> <note> <p>If you set a value for <code>TemporaryPasswordValidityDays</code> in <code>PasswordPolicy</code>, that value will be used, and <code>UnusedAccountValidityDays</code> will be no longer be an available parameter for that user pool.</p> </note>',
        }),
      ]),
    ),
    InviteMessageTemplate: Type.Optional(
      Type.Intersect([
        MessageTemplateTypeSchema,
        Type.Any({
          description:
            '<p>The message template to be used for the welcome message to new users.</p> <p>See also <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-message-customizations.html#cognito-user-pool-settings-user-invitation-message-customization">Customizing User Invitation Messages</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminCreateUserConfigType',
    description: 'The configuration for creating a new user profile.',
  },
)

export type AdminCreateUserConfigType = Static<typeof AdminCreateUserConfigTypeSchema>

export const AdvancedSecurityModeTypeSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('AUDIT'), Type.Literal('ENFORCED')],
  { ref: 'AdvancedSecurityModeType' },
)

export type AdvancedSecurityModeType = Static<typeof AdvancedSecurityModeTypeSchema>

export const UserPoolAddOnsTypeSchema = Type.Object(
  {
    AdvancedSecurityMode: Type.Intersect([
      AdvancedSecurityModeTypeSchema,
      Type.Any({
        description: 'The operating mode of advanced security features in your user pool.',
      }),
    ]),
  },
  {
    ref: 'UserPoolAddOnsType',
    description:
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
  },
)

export type UserPoolAddOnsType = Static<typeof UserPoolAddOnsTypeSchema>

export const UsernameConfigurationTypeSchema = Type.Object(
  {
    CaseSensitive: Type.Intersect([
      WrappedBooleanTypeSchema,
      Type.Any({
        description:
          '<p>Specifies whether user name case sensitivity will be applied for all users in the user pool through Amazon Cognito APIs. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, users can sign in as the same user when they enter a different capitalization of their user name.</p> <p>Valid values include:</p> <dl> <dt>True</dt> <dd> <p>Enables case sensitivity for all username input. When this option is set to <code>True</code>, users must sign in using the exact capitalization of their given username, such as “UserName”. This is the default value.</p> </dd> <dt>False</dt> <dd> <p>Enables case insensitivity for all username input. For example, when this option is set to <code>False</code>, users can sign in using <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>. This option also enables both <code>preferred_username</code> and <code>email</code> alias to be case insensitive, in addition to the <code>username</code> attribute.</p> </dd> </dl>',
      }),
    ]),
  },
  { ref: 'UsernameConfigurationType', description: 'The username configuration type. ' },
)

export type UsernameConfigurationType = Static<typeof UsernameConfigurationTypeSchema>

export const PriorityTypeSchema = Type.Integer({ ref: 'PriorityType', minimum: 1, maximum: 2 })

export type PriorityType = Static<typeof PriorityTypeSchema>

export const RecoveryOptionNameTypeSchema = Type.Union(
  [
    Type.Literal('verified_email'),
    Type.Literal('verified_phone_number'),
    Type.Literal('admin_only'),
  ],
  { ref: 'RecoveryOptionNameType' },
)

export type RecoveryOptionNameType = Static<typeof RecoveryOptionNameTypeSchema>

export const RecoveryOptionTypeSchema = Type.Object(
  {
    Priority: Type.Intersect([
      PriorityTypeSchema,
      Type.Any({
        description:
          'A positive integer specifying priority of a method with 1 being the highest priority.',
      }),
    ]),
    Name: Type.Intersect([
      RecoveryOptionNameTypeSchema,
      Type.Any({ description: 'The recovery method for a user.' }),
    ]),
  },
  {
    ref: 'RecoveryOptionType',
    description: 'A map containing a priority as a key, and recovery method name as a value.',
  },
)

export type RecoveryOptionType = Static<typeof RecoveryOptionTypeSchema>

export const RecoveryMechanismsTypeSchema = Type.Array(RecoveryOptionTypeSchema, {
  ref: 'RecoveryMechanismsType',
  minItems: 1,
  maxItems: 2,
})

export type RecoveryMechanismsType = Static<typeof RecoveryMechanismsTypeSchema>

export const AccountRecoverySettingTypeSchema = Type.Object(
  {
    RecoveryMechanisms: Type.Optional(
      Type.Intersect([
        RecoveryMechanismsTypeSchema,
        Type.Any({ description: 'The list of <code>RecoveryOptionTypes</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AccountRecoverySettingType',
    description: 'The data type for <code>AccountRecoverySetting</code>.',
  },
)

export type AccountRecoverySettingType = Static<typeof AccountRecoverySettingTypeSchema>

export const UserPoolTypeSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([UserPoolIdTypeSchema, Type.Any({ description: 'The ID of the user pool.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        UserPoolNameTypeSchema,
        Type.Any({ description: 'The name of the user pool.' }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        UserPoolPolicyTypeSchema,
        Type.Any({ description: 'The policies associated with the user pool.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionTypeSchema,
        Type.Any({
          description:
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
        }),
      ]),
    ),
    LambdaConfig: Type.Optional(
      Type.Intersect([
        LambdaConfigTypeSchema,
        Type.Any({ description: 'The Lambda triggers associated with the user pool.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusTypeSchema, Type.Any({ description: 'The status of a user pool.' })]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
    SchemaAttributes: Type.Optional(
      Type.Intersect([
        SchemaAttributesListTypeSchema,
        Type.Any({
          description:
            '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
        }),
      ]),
    ),
    AutoVerifiedAttributes: Type.Optional(
      Type.Intersect([
        VerifiedAttributesListTypeSchema,
        Type.Any({ description: 'The attributes that are auto-verified in a user pool.' }),
      ]),
    ),
    AliasAttributes: Type.Optional(
      Type.Intersect([
        AliasAttributesListTypeSchema,
        Type.Any({ description: 'The attributes that are aliased in a user pool.' }),
      ]),
    ),
    UsernameAttributes: Type.Optional(
      Type.Intersect([
        UsernameAttributesListTypeSchema,
        Type.Any({
          description:
            'Specifies whether a user can use an email address or phone number as a username when they sign up.',
        }),
      ]),
    ),
    SmsVerificationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationMessage: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationSubject: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    VerificationMessageTemplate: Type.Optional(
      Type.Intersect([
        VerificationMessageTemplateTypeSchema,
        Type.Any({ description: 'The template for verification messages.' }),
      ]),
    ),
    SmsAuthenticationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({ description: 'The contents of the SMS authentication message.' }),
      ]),
    ),
    UserAttributeUpdateSettings: Type.Optional(
      Type.Intersect([
        UserAttributeUpdateSettingsTypeSchema,
        Type.Any({
          description:
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
        }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({
          description:
            "<p>Can be one of the following values:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren't required and can't be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify required when you're initially creating a user pool.</p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>",
        }),
      ]),
    ),
    DeviceConfiguration: Type.Optional(
      Type.Intersect([
        DeviceConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
        }),
      ]),
    ),
    EstimatedNumberOfUsers: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({ description: 'A number estimating the size of the user pool.' }),
      ]),
    ),
    EmailConfiguration: Type.Optional(
      Type.Intersect([
        EmailConfigurationTypeSchema,
        Type.Any({
          description:
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
        }),
      ]),
    ),
    SmsConfiguration: Type.Optional(
      Type.Intersect([
        SmsConfigurationTypeSchema,
        Type.Any({
          description:
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
        }),
      ]),
    ),
    UserPoolTags: Type.Optional(
      Type.Intersect([
        UserPoolTagsTypeSchema,
        Type.Any({
          description:
            'The tags that are assigned to the user pool. A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
        }),
      ]),
    ),
    SmsConfigurationFailure: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            '<p>The reason why the SMS configuration can\'t send the messages to your users.</p> <p>This message might include comma-separated values to describe why your SMS configuration can\'t send messages to user pool end users.</p> <dl> <dt>InvalidSmsRoleAccessPolicyException</dt> <dd> <p>The Identity and Access Management role that Amazon Cognito uses to send SMS messages isn\'t properly configured. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SmsConfigurationType.html">SmsConfigurationType</a>.</p> </dd> <dt>SNSSandbox</dt> <dd> <p>The Amazon Web Services account is in the SNS SMS Sandbox and messages will only reach verified end users. This parameter won’t get populated with SNSSandbox if the user creating the user pool doesn’t have SNS permissions. To learn how to move your Amazon Web Services account out of the sandbox, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox-moving-to-production.html">Moving out of the SMS sandbox</a>.</p> </dd> </dl>',
        }),
      ]),
    ),
    EmailConfigurationFailure: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'Deprecated. Review error codes from API requests with <code>EventSource:cognito-idp.amazonaws.com</code> in CloudTrail for information about problems with user pool email configuration.',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainTypeSchema,
        Type.Any({
          description: 'The domain prefix, if the user pool has a domain associated with it.',
        }),
      ]),
    ),
    CustomDomain: Type.Optional(
      Type.Intersect([
        DomainTypeSchema,
        Type.Any({
          description:
            '<p>A custom domain name that you provide to Amazon Cognito. This parameter applies only if you use a custom domain to host the sign-up and sign-in pages for your application. An example of a custom domain name might be <code>auth.example.com</code>.</p> <p>For more information about adding a custom domain to your user pool, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html">Using Your Own Domain for the Hosted UI</a>.</p>',
        }),
      ]),
    ),
    AdminCreateUserConfig: Type.Optional(
      Type.Intersect([
        AdminCreateUserConfigTypeSchema,
        Type.Any({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      ]),
    ),
    UserPoolAddOns: Type.Optional(
      Type.Intersect([
        UserPoolAddOnsTypeSchema,
        Type.Any({
          description:
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
        }),
      ]),
    ),
    UsernameConfiguration: Type.Optional(
      Type.Intersect([
        UsernameConfigurationTypeSchema,
        Type.Any({
          description:
            'Case sensitivity of the username input for the selected sign-in option. For example, when case sensitivity is set to <code>False</code>, users can sign in using either "username" or "Username". This configuration is immutable once it has been set. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the user pool.' }),
      ]),
    ),
    AccountRecoverySetting: Type.Optional(
      Type.Intersect([
        AccountRecoverySettingTypeSchema,
        Type.Any({
          description:
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
        }),
      ]),
    ),
  },
  { ref: 'UserPoolType', description: 'A container for information about the user pool.' },
)

export type UserPoolType = Static<typeof UserPoolTypeSchema>

export const CreateUserPoolResponseSchema = Type.Object(
  {
    UserPool: Type.Optional(
      Type.Intersect([
        UserPoolTypeSchema,
        Type.Any({ description: 'A container for the user pool details.' }),
      ]),
    ),
  },
  {
    ref: 'CreateUserPoolResponse',
    description: 'Represents the response from the server for the request to create a user pool.',
  },
)

export type CreateUserPoolResponse = Static<typeof CreateUserPoolResponseSchema>

export const CreateUserPoolRequestSchema = Type.Object(
  {
    PoolName: Type.Intersect([
      UserPoolNameTypeSchema,
      Type.Any({ description: 'A string used to name the user pool.' }),
    ]),
    Policies: Type.Optional(
      Type.Intersect([
        UserPoolPolicyTypeSchema,
        Type.Any({ description: 'The policies associated with the new user pool.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionTypeSchema,
        Type.Any({
          description:
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
        }),
      ]),
    ),
    LambdaConfig: Type.Optional(
      Type.Intersect([
        LambdaConfigTypeSchema,
        Type.Any({
          description:
            '<p>The Lambda trigger configuration information for the new user pool.</p> <note> <p>In a push model, event sources (such as Amazon S3 and custom applications) need permission to invoke a function. So you must make an extra call to add permission for these event sources to invoke your Lambda function.</p> <p/> <p>For more information on using the Lambda API to add permission, see<a href="https://docs.aws.amazon.com/lambda/latest/dg/API_AddPermission.html"> AddPermission </a>. </p> <p>For adding permission using the CLI, see<a href="https://docs.aws.amazon.com/cli/latest/reference/lambda/add-permission.html"> add-permission </a>.</p> </note>',
        }),
      ]),
    ),
    AutoVerifiedAttributes: Type.Optional(
      Type.Intersect([
        VerifiedAttributesListTypeSchema,
        Type.Any({
          description:
            'The attributes to be auto-verified. Possible values: <b>email</b>, <b>phone_number</b>.',
        }),
      ]),
    ),
    AliasAttributes: Type.Optional(
      Type.Intersect([
        AliasAttributesListTypeSchema,
        Type.Any({
          description:
            'Attributes supported as an alias for this user pool. Possible values: <b>phone_number</b>, <b>email</b>, or <b>preferred_username</b>.',
        }),
      ]),
    ),
    UsernameAttributes: Type.Optional(
      Type.Intersect([
        UsernameAttributesListTypeSchema,
        Type.Any({
          description:
            'Specifies whether a user can use an email address or phone number as a username when they sign up.',
        }),
      ]),
    ),
    SmsVerificationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationMessage: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationSubject: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    VerificationMessageTemplate: Type.Optional(
      Type.Intersect([
        VerificationMessageTemplateTypeSchema,
        Type.Any({
          description:
            "The template for the verification message that the user sees when the app requests permission to access the user's information.",
        }),
      ]),
    ),
    SmsAuthenticationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({ description: 'A string representing the SMS authentication message.' }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({ description: 'Specifies MFA configuration details.' }),
      ]),
    ),
    UserAttributeUpdateSettings: Type.Optional(
      Type.Intersect([
        UserAttributeUpdateSettingsTypeSchema,
        Type.Any({
          description:
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
        }),
      ]),
    ),
    DeviceConfiguration: Type.Optional(
      Type.Intersect([
        DeviceConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
        }),
      ]),
    ),
    EmailConfiguration: Type.Optional(
      Type.Intersect([
        EmailConfigurationTypeSchema,
        Type.Any({
          description:
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
        }),
      ]),
    ),
    SmsConfiguration: Type.Optional(
      Type.Intersect([
        SmsConfigurationTypeSchema,
        Type.Any({
          description:
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
        }),
      ]),
    ),
    UserPoolTags: Type.Optional(
      Type.Intersect([
        UserPoolTagsTypeSchema,
        Type.Any({
          description:
            'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
        }),
      ]),
    ),
    AdminCreateUserConfig: Type.Optional(
      Type.Intersect([
        AdminCreateUserConfigTypeSchema,
        Type.Any({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        SchemaAttributesListTypeSchema,
        Type.Any({
          description:
            'An array of schema attributes for the new user pool. These attributes can be standard or custom attributes.',
        }),
      ]),
    ),
    UserPoolAddOns: Type.Optional(
      Type.Intersect([
        UserPoolAddOnsTypeSchema,
        Type.Any({
          description:
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
        }),
      ]),
    ),
    UsernameConfiguration: Type.Optional(
      Type.Intersect([
        UsernameConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>Case sensitivity on the username input for the selected sign-in option. When case sensitivity is set to <code>False</code> (case insensitive), users can sign in with any combination of capital and lowercase letters. For example, <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>, or for email, <code>email@example.com</code> or <code>EMaiL@eXamplE.Com</code>. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, Amazon Cognito treats any variation in case as the same user, and prevents a case variation from being assigned to the same attribute for a different user.</p> <p>This configuration is immutable after you set it. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.</p>',
        }),
      ]),
    ),
    AccountRecoverySetting: Type.Optional(
      Type.Intersect([
        AccountRecoverySettingTypeSchema,
        Type.Any({
          description:
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
        }),
      ]),
    ),
  },
  { ref: 'CreateUserPoolRequest', description: 'Represents the request to create a user pool.' },
)

export type CreateUserPoolRequest = Static<typeof CreateUserPoolRequestSchema>

export const UserPoolTaggingExceptionSchema = Type.Any({ ref: 'UserPoolTaggingException' })

export type UserPoolTaggingException = Static<typeof UserPoolTaggingExceptionSchema>

export const ClientNameTypeSchema = Type.String({
  ref: 'ClientNameType',
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type ClientNameType = Static<typeof ClientNameTypeSchema>

export const ClientSecretTypeSchema = Type.String({
  ref: 'ClientSecretType',
  pattern: '[\\w+]+',
  minLength: 1,
  maxLength: 64,
})

export type ClientSecretType = Static<typeof ClientSecretTypeSchema>

export const RefreshTokenValidityTypeSchema = Type.Integer({
  ref: 'RefreshTokenValidityType',
  minimum: 0,
  maximum: 315360000,
})

export type RefreshTokenValidityType = Static<typeof RefreshTokenValidityTypeSchema>

export const AccessTokenValidityTypeSchema = Type.Integer({
  ref: 'AccessTokenValidityType',
  minimum: 1,
  maximum: 86400,
})

export type AccessTokenValidityType = Static<typeof AccessTokenValidityTypeSchema>

export const IdTokenValidityTypeSchema = Type.Integer({
  ref: 'IdTokenValidityType',
  minimum: 1,
  maximum: 86400,
})

export type IdTokenValidityType = Static<typeof IdTokenValidityTypeSchema>

export const TimeUnitsTypeSchema = Type.Union(
  [Type.Literal('seconds'), Type.Literal('minutes'), Type.Literal('hours'), Type.Literal('days')],
  { ref: 'TimeUnitsType' },
)

export type TimeUnitsType = Static<typeof TimeUnitsTypeSchema>

export const TokenValidityUnitsTypeSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        TimeUnitsTypeSchema,
        Type.Any({
          description:
            ' A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>AccessTokenValidity</code> parameter. The default <code>AccessTokenValidity</code> time unit is hours. <code>AccessTokenValidity</code> duration can range from five minutes to one day.',
        }),
      ]),
    ),
    IdToken: Type.Optional(
      Type.Intersect([
        TimeUnitsTypeSchema,
        Type.Any({
          description:
            'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>IdTokenValidity</code> parameter. The default <code>IdTokenValidity</code> time unit is hours. <code>IdTokenValidity</code> duration can range from five minutes to one day.',
        }),
      ]),
    ),
    RefreshToken: Type.Optional(
      Type.Intersect([
        TimeUnitsTypeSchema,
        Type.Any({
          description:
            'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>RefreshTokenValidity</code> parameter. The default <code>RefreshTokenValidity</code> time unit is days. <code>RefreshTokenValidity</code> duration can range from 60 minutes to 10 years.',
        }),
      ]),
    ),
  },
  {
    ref: 'TokenValidityUnitsType',
    description:
      'The data type TokenValidityUnits specifies the time units you use when you set the duration of ID, access, and refresh tokens.',
  },
)

export type TokenValidityUnitsType = Static<typeof TokenValidityUnitsTypeSchema>

export const ClientPermissionTypeSchema = Type.String({
  ref: 'ClientPermissionType',
  minLength: 1,
  maxLength: 2048,
})

export type ClientPermissionType = Static<typeof ClientPermissionTypeSchema>

export const ClientPermissionListTypeSchema = Type.Array(ClientPermissionTypeSchema, {
  ref: 'ClientPermissionListType',
})

export type ClientPermissionListType = Static<typeof ClientPermissionListTypeSchema>

export const ExplicitAuthFlowsTypeSchema = Type.Union(
  [
    Type.Literal('ADMIN_NO_SRP_AUTH'),
    Type.Literal('CUSTOM_AUTH_FLOW_ONLY'),
    Type.Literal('USER_PASSWORD_AUTH'),
    Type.Literal('ALLOW_ADMIN_USER_PASSWORD_AUTH'),
    Type.Literal('ALLOW_CUSTOM_AUTH'),
    Type.Literal('ALLOW_USER_PASSWORD_AUTH'),
    Type.Literal('ALLOW_USER_SRP_AUTH'),
    Type.Literal('ALLOW_REFRESH_TOKEN_AUTH'),
  ],
  { ref: 'ExplicitAuthFlowsType' },
)

export type ExplicitAuthFlowsType = Static<typeof ExplicitAuthFlowsTypeSchema>

export const ExplicitAuthFlowsListTypeSchema = Type.Array(ExplicitAuthFlowsTypeSchema, {
  ref: 'ExplicitAuthFlowsListType',
})

export type ExplicitAuthFlowsListType = Static<typeof ExplicitAuthFlowsListTypeSchema>

export const SupportedIdentityProvidersListTypeSchema = Type.Array(ProviderNameTypeSchema, {
  ref: 'SupportedIdentityProvidersListType',
})

export type SupportedIdentityProvidersListType = Static<
  typeof SupportedIdentityProvidersListTypeSchema
>

export const RedirectUrlTypeSchema = Type.String({
  ref: 'RedirectUrlType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 1024,
})

export type RedirectUrlType = Static<typeof RedirectUrlTypeSchema>

export const CallbackURLsListTypeSchema = Type.Array(RedirectUrlTypeSchema, {
  ref: 'CallbackURLsListType',
  minItems: 0,
  maxItems: 100,
})

export type CallbackURLsListType = Static<typeof CallbackURLsListTypeSchema>

export const LogoutURLsListTypeSchema = Type.Array(RedirectUrlTypeSchema, {
  ref: 'LogoutURLsListType',
  minItems: 0,
  maxItems: 100,
})

export type LogoutURLsListType = Static<typeof LogoutURLsListTypeSchema>

export const OAuthFlowTypeSchema = Type.Union(
  [Type.Literal('code'), Type.Literal('implicit'), Type.Literal('client_credentials')],
  { ref: 'OAuthFlowType' },
)

export type OAuthFlowType = Static<typeof OAuthFlowTypeSchema>

export const OAuthFlowsTypeSchema = Type.Array(OAuthFlowTypeSchema, {
  ref: 'OAuthFlowsType',
  minItems: 0,
  maxItems: 3,
})

export type OAuthFlowsType = Static<typeof OAuthFlowsTypeSchema>

export const ScopeTypeSchema = Type.String({
  ref: 'ScopeType',
  pattern: '[\\x21\\x23-\\x5B\\x5D-\\x7E]+',
  minLength: 1,
  maxLength: 256,
})

export type ScopeType = Static<typeof ScopeTypeSchema>

export const ScopeListTypeSchema = Type.Array(ScopeTypeSchema, {
  ref: 'ScopeListType',
  maxItems: 50,
})

export type ScopeListType = Static<typeof ScopeListTypeSchema>

export const HexStringTypeSchema = Type.String({ ref: 'HexStringType', pattern: '^[0-9a-fA-F]+$' })

export type HexStringType = Static<typeof HexStringTypeSchema>

export const AnalyticsConfigurationTypeSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        HexStringTypeSchema,
        Type.Any({ description: 'The application ID for an Amazon Pinpoint application.' }),
      ]),
    ),
    ApplicationArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Pinpoint project. You can use the Amazon Pinpoint project to integrate with the chosen user pool Client. Amazon Cognito publishes events to the Amazon Pinpoint project that the app ARN declares.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The ARN of an Identity and Access Management role that authorizes Amazon Cognito to publish events to Amazon Pinpoint analytics.',
        }),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The external ID.' })]),
    ),
    UserDataShared: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'If <code>UserDataShared</code> is <code>true</code>, Amazon Cognito includes user data in the events that it publishes to Amazon Pinpoint analytics.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnalyticsConfigurationType',
    description:
      "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for a user pool.</p> <note> <p>In Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
  },
)

export type AnalyticsConfigurationType = Static<typeof AnalyticsConfigurationTypeSchema>

export const PreventUserExistenceErrorTypesSchema = Type.Union(
  [Type.Literal('LEGACY'), Type.Literal('ENABLED')],
  { ref: 'PreventUserExistenceErrorTypes' },
)

export type PreventUserExistenceErrorTypes = Static<typeof PreventUserExistenceErrorTypesSchema>

export const AuthSessionValidityTypeSchema = Type.Integer({
  ref: 'AuthSessionValidityType',
  minimum: 3,
  maximum: 15,
})

export type AuthSessionValidityType = Static<typeof AuthSessionValidityTypeSchema>

export const UserPoolClientTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({ description: 'The user pool ID for the user pool client.' }),
      ]),
    ),
    ClientName: Type.Optional(
      Type.Intersect([
        ClientNameTypeSchema,
        Type.Any({ description: 'The client name from the user pool request of the client type.' }),
      ]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({ description: 'The ID of the client associated with the user pool.' }),
      ]),
    ),
    ClientSecret: Type.Optional(
      Type.Intersect([
        ClientSecretTypeSchema,
        Type.Any({
          description: 'The client secret from the user pool request of the client type.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
    RefreshTokenValidity: Type.Optional(
      Type.Intersect([
        RefreshTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
        }),
      ]),
    ),
    AccessTokenValidity: Type.Optional(
      Type.Intersect([
        AccessTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    IdTokenValidity: Type.Optional(
      Type.Intersect([
        IdTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    TokenValidityUnits: Type.Optional(
      Type.Intersect([
        TokenValidityUnitsTypeSchema,
        Type.Any({
          description:
            'The time units used to specify the token validity times of each token type: ID, access, and refresh.',
        }),
      ]),
    ),
    ReadAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({ description: 'The Read-only attributes.' }),
      ]),
    ),
    WriteAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({ description: 'The writeable attributes.' }),
      ]),
    ),
    ExplicitAuthFlows: Type.Optional(
      Type.Intersect([
        ExplicitAuthFlowsListTypeSchema,
        Type.Any({
          description:
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
        }),
      ]),
    ),
    SupportedIdentityProviders: Type.Optional(
      Type.Intersect([
        SupportedIdentityProvidersListTypeSchema,
        Type.Any({
          description:
            'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
        }),
      ]),
    ),
    CallbackURLs: Type.Optional(
      Type.Intersect([
        CallbackURLsListTypeSchema,
        Type.Any({
          description:
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
        }),
      ]),
    ),
    LogoutURLs: Type.Optional(
      Type.Intersect([
        LogoutURLsListTypeSchema,
        Type.Any({ description: 'A list of allowed logout URLs for the IdPs.' }),
      ]),
    ),
    DefaultRedirectURI: Type.Optional(
      Type.Intersect([
        RedirectUrlTypeSchema,
        Type.Any({
          description:
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
        }),
      ]),
    ),
    AllowedOAuthFlows: Type.Optional(
      Type.Intersect([
        OAuthFlowsTypeSchema,
        Type.Any({
          description:
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
        }),
      ]),
    ),
    AllowedOAuthScopes: Type.Optional(
      Type.Intersect([
        ScopeListTypeSchema,
        Type.Any({
          description:
            'The OAuth scopes that your app client supports. Possible values that OAuth provides are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values that Amazon Web Services provides are <code>aws.cognito.signin.user.admin</code>. Amazon Cognito also supports custom scopes that you create in Resource Servers.',
        }),
      ]),
    ),
    AllowedOAuthFlowsUserPoolClient: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
        }),
      ]),
    ),
    AnalyticsConfiguration: Type.Optional(
      Type.Intersect([
        AnalyticsConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>The Amazon Pinpoint analytics configuration for the user pool client.</p> <note> <p>Amazon Cognito user pools only support sending events to Amazon Pinpoint projects in the US East (N. Virginia) us-east-1 Region, regardless of the Region where the user pool resides.</p> </note>',
        }),
      ]),
    ),
    PreventUserExistenceErrors: Type.Optional(
      Type.Intersect([
        PreventUserExistenceErrorTypesSchema,
        Type.Any({
          description:
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the old behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
        }),
      ]),
    ),
    EnableTokenRevocation: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            'Indicates whether token revocation is activated for the user pool client. When you create a new user pool client, token revocation is activated by default. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
        }),
      ]),
    ),
    EnablePropagateAdditionalUserContextData: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            "<p>When <code>EnablePropagateAdditionalUserContextData</code> is true, Amazon Cognito accepts an <code>IpAddress</code> value that you send in the <code>UserContextData</code> parameter. The <code>UserContextData</code> parameter sends information to Amazon Cognito advanced security for risk analysis. You can send <code>UserContextData</code> when you sign in Amazon Cognito native users with the <code>InitiateAuth</code> and <code>RespondToAuthChallenge</code> API operations.</p> <p>When <code>EnablePropagateAdditionalUserContextData</code> is false, you can't send your user's source IP address to Amazon Cognito advanced security with unauthenticated API operations. <code>EnablePropagateAdditionalUserContextData</code> doesn't affect whether you can send a source IP address in a <code>ContextData</code> parameter with the authenticated API operations <code>AdminInitiateAuth</code> and <code>AdminRespondToAuthChallenge</code>.</p> <p>You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint\">Adding user device and session data to API requests</a>.</p>",
        }),
      ]),
    ),
    AuthSessionValidity: Type.Optional(
      Type.Intersect([
        AuthSessionValidityTypeSchema,
        Type.Any({
          description:
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
        }),
      ]),
    ),
  },
  { ref: 'UserPoolClientType', description: 'Contains information about a user pool client.' },
)

export type UserPoolClientType = Static<typeof UserPoolClientTypeSchema>

export const CreateUserPoolClientResponseSchema = Type.Object(
  {
    UserPoolClient: Type.Optional(
      Type.Intersect([
        UserPoolClientTypeSchema,
        Type.Any({ description: 'The user pool client that was just created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateUserPoolClientResponse',
    description: 'Represents the response from the server to create a user pool client.',
  },
)

export type CreateUserPoolClientResponse = Static<typeof CreateUserPoolClientResponseSchema>

export const GenerateSecretSchema = Type.Boolean({ ref: 'GenerateSecret' })

export type GenerateSecret = Static<typeof GenerateSecretSchema>

export const CreateUserPoolClientRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          'The user pool ID for the user pool where you want to create a user pool client.',
      }),
    ]),
    ClientName: Type.Intersect([
      ClientNameTypeSchema,
      Type.Any({
        description: 'The client name for the user pool client you would like to create.',
      }),
    ]),
    GenerateSecret: Type.Optional(
      Type.Intersect([
        GenerateSecretSchema,
        Type.Any({
          description:
            'Boolean to specify whether you want to generate a secret for the user pool client being created.',
        }),
      ]),
    ),
    RefreshTokenValidity: Type.Optional(
      Type.Intersect([
        RefreshTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
        }),
      ]),
    ),
    AccessTokenValidity: Type.Optional(
      Type.Intersect([
        AccessTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    IdTokenValidity: Type.Optional(
      Type.Intersect([
        IdTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    TokenValidityUnits: Type.Optional(
      Type.Intersect([
        TokenValidityUnitsTypeSchema,
        Type.Any({
          description:
            'The units in which the validity times are represented. The default unit for RefreshToken is days, and default for ID and access tokens are hours.',
        }),
      ]),
    ),
    ReadAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({ description: 'The read attributes.' }),
      ]),
    ),
    WriteAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({
          description:
            '<p>The user pool attributes that the app client can write to.</p> <p>If your app client allows users to sign in through an IdP, this array must include all attributes that you have mapped to IdP attributes. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If your app client does not have write access to a mapped attribute, Amazon Cognito throws an error when it tries to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying IdP Attribute Mappings for Your user pool</a>.</p>',
        }),
      ]),
    ),
    ExplicitAuthFlows: Type.Optional(
      Type.Intersect([
        ExplicitAuthFlowsListTypeSchema,
        Type.Any({
          description:
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
        }),
      ]),
    ),
    SupportedIdentityProviders: Type.Optional(
      Type.Intersect([
        SupportedIdentityProvidersListTypeSchema,
        Type.Any({
          description:
            'A list of provider names for the identity providers (IdPs) that are supported on this client. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, and <code>LoginWithAmazon</code>. You can also specify the names that you configured for the SAML and OIDC IdPs in your user pool, for example <code>MySAMLIdP</code> or <code>MyOIDCIdP</code>.',
        }),
      ]),
    ),
    CallbackURLs: Type.Optional(
      Type.Intersect([
        CallbackURLsListTypeSchema,
        Type.Any({
          description:
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
        }),
      ]),
    ),
    LogoutURLs: Type.Optional(
      Type.Intersect([
        LogoutURLsListTypeSchema,
        Type.Any({ description: 'A list of allowed logout URLs for the IdPs.' }),
      ]),
    ),
    DefaultRedirectURI: Type.Optional(
      Type.Intersect([
        RedirectUrlTypeSchema,
        Type.Any({
          description:
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
        }),
      ]),
    ),
    AllowedOAuthFlows: Type.Optional(
      Type.Intersect([
        OAuthFlowsTypeSchema,
        Type.Any({
          description:
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
        }),
      ]),
    ),
    AllowedOAuthScopes: Type.Optional(
      Type.Intersect([
        ScopeListTypeSchema,
        Type.Any({
          description:
            'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
        }),
      ]),
    ),
    AllowedOAuthFlowsUserPoolClient: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
        }),
      ]),
    ),
    AnalyticsConfiguration: Type.Optional(
      Type.Intersect([
        AnalyticsConfigurationTypeSchema,
        Type.Any({
          description:
            "<p>The user pool analytics configuration for collecting metrics and sending them to your Amazon Pinpoint campaign.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in Amazon Web Services Region us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
        }),
      ]),
    ),
    PreventUserExistenceErrors: Type.Optional(
      Type.Intersect([
        PreventUserExistenceErrorTypesSchema,
        Type.Any({
          description:
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
        }),
      ]),
    ),
    EnableTokenRevocation: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            '<p>Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <p>If you don\'t include this parameter, token revocation is automatically activated for the new user pool client.</p>',
        }),
      ]),
    ),
    EnablePropagateAdditionalUserContextData: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
        }),
      ]),
    ),
    AuthSessionValidity: Type.Optional(
      Type.Intersect([
        AuthSessionValidityTypeSchema,
        Type.Any({
          description:
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateUserPoolClientRequest',
    description: 'Represents the request to create a user pool client.',
  },
)

export type CreateUserPoolClientRequest = Static<typeof CreateUserPoolClientRequestSchema>

export const ScopeDoesNotExistExceptionSchema = Type.Any({ ref: 'ScopeDoesNotExistException' })

export type ScopeDoesNotExistException = Static<typeof ScopeDoesNotExistExceptionSchema>

export const InvalidOAuthFlowExceptionSchema = Type.Any({ ref: 'InvalidOAuthFlowException' })

export type InvalidOAuthFlowException = Static<typeof InvalidOAuthFlowExceptionSchema>

export const CreateUserPoolDomainResponseSchema = Type.Object(
  {
    CloudFrontDomain: Type.Optional(
      Type.Intersect([
        DomainTypeSchema,
        Type.Any({
          description:
            'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserPoolDomainResponse' },
)

export type CreateUserPoolDomainResponse = Static<typeof CreateUserPoolDomainResponseSchema>

export const CustomDomainConfigTypeSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an Certificate Manager SSL certificate. You use this certificate for the subdomain of your custom domain.',
      }),
    ]),
  },
  {
    ref: 'CustomDomainConfigType',
    description:
      'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
  },
)

export type CustomDomainConfigType = Static<typeof CustomDomainConfigTypeSchema>

export const CreateUserPoolDomainRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainTypeSchema,
      Type.Any({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    CustomDomainConfig: Type.Optional(
      Type.Intersect([
        CustomDomainConfigTypeSchema,
        Type.Any({
          description:
            '<p>The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.</p> <p>Provide this parameter only if you want to use a custom domain for your user pool. Otherwise, you can exclude this parameter and use the Amazon Cognito hosted domain instead.</p> <p>For more information about the hosted domain and custom domains, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html">Configuring a User Pool Domain</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserPoolDomainRequest' },
)

export type CreateUserPoolDomainRequest = Static<typeof CreateUserPoolDomainRequestSchema>

export const DeleteGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
  },
  { ref: 'DeleteGroupRequest' },
)

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteIdentityProviderRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    ProviderName: Type.Intersect([
      ProviderNameTypeSchema,
      Type.Any({ description: 'The IdP name.' }),
    ]),
  },
  { ref: 'DeleteIdentityProviderRequest' },
)

export type DeleteIdentityProviderRequest = Static<typeof DeleteIdentityProviderRequestSchema>

export const UnsupportedIdentityProviderExceptionSchema = Type.Any({
  ref: 'UnsupportedIdentityProviderException',
})

export type UnsupportedIdentityProviderException = Static<
  typeof UnsupportedIdentityProviderExceptionSchema
>

export const DeleteResourceServerRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that hosts the resource server.',
      }),
    ]),
    Identifier: Type.Intersect([
      ResourceServerIdentifierTypeSchema,
      Type.Any({ description: 'The identifier for the resource server.' }),
    ]),
  },
  { ref: 'DeleteResourceServerRequest' },
)

export type DeleteResourceServerRequest = Static<typeof DeleteResourceServerRequestSchema>

export const DeleteUserRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose user profile you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteUserRequest', description: 'Represents the request to delete a user.' },
)

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DeleteUserAttributesResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteUserAttributesResponse',
    description: 'Represents the response from the server to delete user attributes.',
  },
)

export type DeleteUserAttributesResponse = Static<typeof DeleteUserAttributesResponseSchema>

export const DeleteUserAttributesRequestSchema = Type.Object(
  {
    UserAttributeNames: Type.Intersect([
      AttributeNameListTypeSchema,
      Type.Any({
        description:
          '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prependattach the <code>custom:</code> prefix to the front of the attribute name.</p>',
      }),
    ]),
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose attributes you want to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteUserAttributesRequest',
    description: 'Represents the request to delete user attributes.',
  },
)

export type DeleteUserAttributesRequest = Static<typeof DeleteUserAttributesRequestSchema>

export const DeleteUserPoolRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool you want to delete.' }),
    ]),
  },
  { ref: 'DeleteUserPoolRequest', description: 'Represents the request to delete a user pool.' },
)

export type DeleteUserPoolRequest = Static<typeof DeleteUserPoolRequestSchema>

export const DeleteUserPoolClientRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to delete the client.',
      }),
    ]),
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The app client ID of the app associated with the user pool.' }),
    ]),
  },
  {
    ref: 'DeleteUserPoolClientRequest',
    description: 'Represents the request to delete a user pool client.',
  },
)

export type DeleteUserPoolClientRequest = Static<typeof DeleteUserPoolClientRequestSchema>

export const DeleteUserPoolDomainResponseSchema = Type.Object(
  {},
  { ref: 'DeleteUserPoolDomainResponse' },
)

export type DeleteUserPoolDomainResponse = Static<typeof DeleteUserPoolDomainResponseSchema>

export const DeleteUserPoolDomainRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainTypeSchema,
      Type.Any({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
  },
  { ref: 'DeleteUserPoolDomainRequest' },
)

export type DeleteUserPoolDomainRequest = Static<typeof DeleteUserPoolDomainRequestSchema>

export const DescribeIdentityProviderResponseSchema = Type.Object(
  {
    IdentityProvider: Type.Intersect([
      IdentityProviderTypeSchema,
      Type.Any({ description: 'The identity provider details.' }),
    ]),
  },
  { ref: 'DescribeIdentityProviderResponse' },
)

export type DescribeIdentityProviderResponse = Static<typeof DescribeIdentityProviderResponseSchema>

export const DescribeIdentityProviderRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    ProviderName: Type.Intersect([
      ProviderNameTypeSchema,
      Type.Any({ description: 'The IdP name.' }),
    ]),
  },
  { ref: 'DescribeIdentityProviderRequest' },
)

export type DescribeIdentityProviderRequest = Static<typeof DescribeIdentityProviderRequestSchema>

export const DescribeResourceServerResponseSchema = Type.Object(
  {
    ResourceServer: Type.Intersect([
      ResourceServerTypeSchema,
      Type.Any({ description: 'The resource server.' }),
    ]),
  },
  { ref: 'DescribeResourceServerResponse' },
)

export type DescribeResourceServerResponse = Static<typeof DescribeResourceServerResponseSchema>

export const DescribeResourceServerRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that hosts the resource server.',
      }),
    ]),
    Identifier: Type.Intersect([
      ResourceServerIdentifierTypeSchema,
      Type.Any({ description: 'The identifier for the resource server' }),
    ]),
  },
  { ref: 'DescribeResourceServerRequest' },
)

export type DescribeResourceServerRequest = Static<typeof DescribeResourceServerRequestSchema>

export const EventFilterTypeSchema = Type.Union(
  [Type.Literal('SIGN_IN'), Type.Literal('PASSWORD_CHANGE'), Type.Literal('SIGN_UP')],
  { ref: 'EventFilterType' },
)

export type EventFilterType = Static<typeof EventFilterTypeSchema>

export const EventFiltersTypeSchema = Type.Array(EventFilterTypeSchema, { ref: 'EventFiltersType' })

export type EventFiltersType = Static<typeof EventFiltersTypeSchema>

export const CompromisedCredentialsEventActionTypeSchema = Type.Union(
  [Type.Literal('BLOCK'), Type.Literal('NO_ACTION')],
  { ref: 'CompromisedCredentialsEventActionType' },
)

export type CompromisedCredentialsEventActionType = Static<
  typeof CompromisedCredentialsEventActionTypeSchema
>

export const CompromisedCredentialsActionsTypeSchema = Type.Object(
  {
    EventAction: Type.Intersect([
      CompromisedCredentialsEventActionTypeSchema,
      Type.Any({ description: 'The event action.' }),
    ]),
  },
  {
    ref: 'CompromisedCredentialsActionsType',
    description: 'The compromised credentials actions type.',
  },
)

export type CompromisedCredentialsActionsType = Static<
  typeof CompromisedCredentialsActionsTypeSchema
>

export const CompromisedCredentialsRiskConfigurationTypeSchema = Type.Object(
  {
    EventFilter: Type.Optional(
      Type.Intersect([
        EventFiltersTypeSchema,
        Type.Any({
          description:
            'Perform the action for these events. The default is to perform all events if no event filter is specified.',
        }),
      ]),
    ),
    Actions: Type.Intersect([
      CompromisedCredentialsActionsTypeSchema,
      Type.Any({ description: 'The compromised credentials risk configuration actions.' }),
    ]),
  },
  {
    ref: 'CompromisedCredentialsRiskConfigurationType',
    description: 'The compromised credentials risk configuration type.',
  },
)

export type CompromisedCredentialsRiskConfigurationType = Static<
  typeof CompromisedCredentialsRiskConfigurationTypeSchema
>

export const EmailNotificationSubjectTypeSchema = Type.String({
  ref: 'EmailNotificationSubjectType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+',
  minLength: 1,
  maxLength: 140,
})

export type EmailNotificationSubjectType = Static<typeof EmailNotificationSubjectTypeSchema>

export const EmailNotificationBodyTypeSchema = Type.String({
  ref: 'EmailNotificationBodyType',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+',
  minLength: 6,
  maxLength: 20000,
})

export type EmailNotificationBodyType = Static<typeof EmailNotificationBodyTypeSchema>

export const NotifyEmailTypeSchema = Type.Object(
  {
    Subject: Type.Intersect([
      EmailNotificationSubjectTypeSchema,
      Type.Any({ description: 'The email subject.' }),
    ]),
    HtmlBody: Type.Optional(
      Type.Intersect([
        EmailNotificationBodyTypeSchema,
        Type.Any({ description: 'The email HTML body.' }),
      ]),
    ),
    TextBody: Type.Optional(
      Type.Intersect([
        EmailNotificationBodyTypeSchema,
        Type.Any({ description: 'The email text body.' }),
      ]),
    ),
  },
  { ref: 'NotifyEmailType', description: 'The notify email type.' },
)

export type NotifyEmailType = Static<typeof NotifyEmailTypeSchema>

export const NotifyConfigurationTypeSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The email address that is sending the email. The address must be either individually verified with Amazon Simple Email Service, or from a domain that has been verified with Amazon SES.',
        }),
      ]),
    ),
    ReplyTo: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description: 'The destination to which the receiver of an email should reply to.',
        }),
      ]),
    ),
    SourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the identity that is associated with the sending authorization policy. This identity permits Amazon Cognito to send for the email address specified in the <code>From</code> parameter.',
      }),
    ]),
    BlockEmail: Type.Optional(
      Type.Intersect([
        NotifyEmailTypeSchema,
        Type.Any({ description: 'Email template used when a detected risk event is blocked.' }),
      ]),
    ),
    NoActionEmail: Type.Optional(
      Type.Intersect([
        NotifyEmailTypeSchema,
        Type.Any({ description: 'The email template used when a detected risk event is allowed.' }),
      ]),
    ),
    MfaEmail: Type.Optional(
      Type.Intersect([
        NotifyEmailTypeSchema,
        Type.Any({
          description:
            'The multi-factor authentication (MFA) email template used when MFA is challenged as part of a detected risk.',
        }),
      ]),
    ),
  },
  { ref: 'NotifyConfigurationType', description: 'The notify configuration type.' },
)

export type NotifyConfigurationType = Static<typeof NotifyConfigurationTypeSchema>

export const AccountTakeoverActionNotifyTypeSchema = Type.Boolean({
  ref: 'AccountTakeoverActionNotifyType',
})

export type AccountTakeoverActionNotifyType = Static<typeof AccountTakeoverActionNotifyTypeSchema>

export const AccountTakeoverEventActionTypeSchema = Type.Union(
  [
    Type.Literal('BLOCK'),
    Type.Literal('MFA_IF_CONFIGURED'),
    Type.Literal('MFA_REQUIRED'),
    Type.Literal('NO_ACTION'),
  ],
  { ref: 'AccountTakeoverEventActionType' },
)

export type AccountTakeoverEventActionType = Static<typeof AccountTakeoverEventActionTypeSchema>

export const AccountTakeoverActionTypeSchema = Type.Object(
  {
    Notify: Type.Intersect([
      AccountTakeoverActionNotifyTypeSchema,
      Type.Any({ description: 'Flag specifying whether to send a notification.' }),
    ]),
    EventAction: Type.Intersect([
      AccountTakeoverEventActionTypeSchema,
      Type.Any({
        description:
          '<p>The action to take in response to the account takeover action. Valid values are as follows:</p> <ul> <li> <p> <code>BLOCK</code> Choosing this action will block the request.</p> </li> <li> <p> <code>MFA_IF_CONFIGURED</code> Present an MFA challenge if user has configured it, else allow the request.</p> </li> <li> <p> <code>MFA_REQUIRED</code> Present an MFA challenge if user has configured it, else block the request.</p> </li> <li> <p> <code>NO_ACTION</code> Allow the user to sign in.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AccountTakeoverActionType', description: 'Account takeover action type.' },
)

export type AccountTakeoverActionType = Static<typeof AccountTakeoverActionTypeSchema>

export const AccountTakeoverActionsTypeSchema = Type.Object(
  {
    LowAction: Type.Optional(
      Type.Intersect([
        AccountTakeoverActionTypeSchema,
        Type.Any({ description: 'Action to take for a low risk.' }),
      ]),
    ),
    MediumAction: Type.Optional(
      Type.Intersect([
        AccountTakeoverActionTypeSchema,
        Type.Any({ description: 'Action to take for a medium risk.' }),
      ]),
    ),
    HighAction: Type.Optional(
      Type.Intersect([
        AccountTakeoverActionTypeSchema,
        Type.Any({ description: 'Action to take for a high risk.' }),
      ]),
    ),
  },
  { ref: 'AccountTakeoverActionsType', description: 'Account takeover actions type.' },
)

export type AccountTakeoverActionsType = Static<typeof AccountTakeoverActionsTypeSchema>

export const AccountTakeoverRiskConfigurationTypeSchema = Type.Object(
  {
    NotifyConfiguration: Type.Optional(
      Type.Intersect([
        NotifyConfigurationTypeSchema,
        Type.Any({
          description: 'The notify configuration used to construct email notifications.',
        }),
      ]),
    ),
    Actions: Type.Intersect([
      AccountTakeoverActionsTypeSchema,
      Type.Any({ description: 'Account takeover risk configuration actions.' }),
    ]),
  },
  {
    ref: 'AccountTakeoverRiskConfigurationType',
    description:
      'Configuration for mitigation actions and notification for different levels of risk detected for a potential account takeover.',
  },
)

export type AccountTakeoverRiskConfigurationType = Static<
  typeof AccountTakeoverRiskConfigurationTypeSchema
>

export const BlockedIPRangeListTypeSchema = Type.Array(StringTypeSchema, {
  ref: 'BlockedIPRangeListType',
  maxItems: 200,
})

export type BlockedIPRangeListType = Static<typeof BlockedIPRangeListTypeSchema>

export const SkippedIPRangeListTypeSchema = Type.Array(StringTypeSchema, {
  ref: 'SkippedIPRangeListType',
  maxItems: 200,
})

export type SkippedIPRangeListType = Static<typeof SkippedIPRangeListTypeSchema>

export const RiskExceptionConfigurationTypeSchema = Type.Object(
  {
    BlockedIPRangeList: Type.Optional(
      Type.Intersect([
        BlockedIPRangeListTypeSchema,
        Type.Any({
          description:
            'Overrides the risk decision to always block the pre-authentication requests. The IP range is in CIDR notation, a compact representation of an IP address and its routing prefix.',
        }),
      ]),
    ),
    SkippedIPRangeList: Type.Optional(
      Type.Intersect([
        SkippedIPRangeListTypeSchema,
        Type.Any({
          description:
            "Risk detection isn't performed on the IP addresses in this range list. The IP range is in CIDR notation.",
        }),
      ]),
    ),
  },
  {
    ref: 'RiskExceptionConfigurationType',
    description: 'The type of the configuration to override the risk decision.',
  },
)

export type RiskExceptionConfigurationType = Static<typeof RiskExceptionConfigurationTypeSchema>

export const RiskConfigurationTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([UserPoolIdTypeSchema, Type.Any({ description: 'The user pool ID.' })]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    ),
    CompromisedCredentialsRiskConfiguration: Type.Optional(
      Type.Intersect([
        CompromisedCredentialsRiskConfigurationTypeSchema,
        Type.Any({
          description:
            'The compromised credentials risk configuration object, including the <code>EventFilter</code> and the <code>EventAction</code>.',
        }),
      ]),
    ),
    AccountTakeoverRiskConfiguration: Type.Optional(
      Type.Intersect([
        AccountTakeoverRiskConfigurationTypeSchema,
        Type.Any({
          description:
            'The account takeover risk configuration object, including the <code>NotifyConfiguration</code> object and <code>Actions</code> to take if there is an account takeover.',
        }),
      ]),
    ),
    RiskExceptionConfiguration: Type.Optional(
      Type.Intersect([
        RiskExceptionConfigurationTypeSchema,
        Type.Any({ description: 'The configuration to override the risk decision.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
  },
  { ref: 'RiskConfigurationType', description: 'The risk configuration type.' },
)

export type RiskConfigurationType = Static<typeof RiskConfigurationTypeSchema>

export const DescribeRiskConfigurationResponseSchema = Type.Object(
  {
    RiskConfiguration: Type.Intersect([
      RiskConfigurationTypeSchema,
      Type.Any({ description: 'The risk configuration.' }),
    ]),
  },
  { ref: 'DescribeRiskConfigurationResponse' },
)

export type DescribeRiskConfigurationResponse = Static<
  typeof DescribeRiskConfigurationResponseSchema
>

export const DescribeRiskConfigurationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    ClientId: Type.Optional(
      Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    ),
  },
  { ref: 'DescribeRiskConfigurationRequest' },
)

export type DescribeRiskConfigurationRequest = Static<typeof DescribeRiskConfigurationRequestSchema>

export const DescribeUserImportJobResponseSchema = Type.Object(
  {
    UserImportJob: Type.Optional(
      Type.Intersect([
        UserImportJobTypeSchema,
        Type.Any({ description: 'The job object that represents the user import job.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeUserImportJobResponse',
    description:
      'Represents the response from the server to the request to describe the user import job.',
  },
)

export type DescribeUserImportJobResponse = Static<typeof DescribeUserImportJobResponseSchema>

export const DescribeUserImportJobRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are being imported into.',
      }),
    ]),
    JobId: Type.Intersect([
      UserImportJobIdTypeSchema,
      Type.Any({ description: 'The job ID for the user import job.' }),
    ]),
  },
  {
    ref: 'DescribeUserImportJobRequest',
    description: 'Represents the request to describe the user import job.',
  },
)

export type DescribeUserImportJobRequest = Static<typeof DescribeUserImportJobRequestSchema>

export const DescribeUserPoolResponseSchema = Type.Object(
  {
    UserPool: Type.Optional(
      Type.Intersect([
        UserPoolTypeSchema,
        Type.Any({
          description: 'The container of metadata returned by the server to describe the pool.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeUserPoolResponse',
    description: 'Represents the response to describe the user pool.',
  },
)

export type DescribeUserPoolResponse = Static<typeof DescribeUserPoolResponseSchema>

export const DescribeUserPoolRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool you want to describe.' }),
    ]),
  },
  {
    ref: 'DescribeUserPoolRequest',
    description: 'Represents the request to describe the user pool.',
  },
)

export type DescribeUserPoolRequest = Static<typeof DescribeUserPoolRequestSchema>

export const DescribeUserPoolClientResponseSchema = Type.Object(
  {
    UserPoolClient: Type.Optional(
      Type.Intersect([
        UserPoolClientTypeSchema,
        Type.Any({
          description:
            'The user pool client from a server response to describe the user pool client.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeUserPoolClientResponse',
    description:
      'Represents the response from the server from a request to describe the user pool client.',
  },
)

export type DescribeUserPoolClientResponse = Static<typeof DescribeUserPoolClientResponseSchema>

export const DescribeUserPoolClientRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool you want to describe.' }),
    ]),
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The app client ID of the app associated with the user pool.' }),
    ]),
  },
  {
    ref: 'DescribeUserPoolClientRequest',
    description: 'Represents the request to describe a user pool client.',
  },
)

export type DescribeUserPoolClientRequest = Static<typeof DescribeUserPoolClientRequestSchema>

export const AWSAccountIdTypeSchema = Type.String({
  ref: 'AWSAccountIdType',
  pattern: '[0-9]+',
  maxLength: 12,
})

export type AWSAccountIdType = Static<typeof AWSAccountIdTypeSchema>

export const S3BucketTypeSchema = Type.String({
  ref: 'S3BucketType',
  pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
  minLength: 3,
  maxLength: 1024,
})

export type S3BucketType = Static<typeof S3BucketTypeSchema>

export const DomainVersionTypeSchema = Type.String({
  ref: 'DomainVersionType',
  minLength: 1,
  maxLength: 20,
})

export type DomainVersionType = Static<typeof DomainVersionTypeSchema>

export const DomainStatusTypeSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'DomainStatusType' },
)

export type DomainStatusType = Static<typeof DomainStatusTypeSchema>

export const DomainDescriptionTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([UserPoolIdTypeSchema, Type.Any({ description: 'The user pool ID.' })]),
    ),
    AWSAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdTypeSchema,
        Type.Any({ description: 'The Amazon Web Services ID for the user pool owner.' }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainTypeSchema,
        Type.Any({
          description:
            'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
        }),
      ]),
    ),
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketTypeSchema,
        Type.Any({
          description: 'The Amazon S3 bucket where the static files for this domain are stored.',
        }),
      ]),
    ),
    CloudFrontDistribution: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([DomainVersionTypeSchema, Type.Any({ description: 'The app version.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([DomainStatusTypeSchema, Type.Any({ description: 'The domain status.' })]),
    ),
    CustomDomainConfig: Type.Optional(
      Type.Intersect([
        CustomDomainConfigTypeSchema,
        Type.Any({
          description:
            'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
        }),
      ]),
    ),
  },
  { ref: 'DomainDescriptionType', description: 'A container for information about a domain.' },
)

export type DomainDescriptionType = Static<typeof DomainDescriptionTypeSchema>

export const DescribeUserPoolDomainResponseSchema = Type.Object(
  {
    DomainDescription: Type.Optional(
      Type.Intersect([
        DomainDescriptionTypeSchema,
        Type.Any({
          description: 'A domain description object containing information about the domain.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUserPoolDomainResponse' },
)

export type DescribeUserPoolDomainResponse = Static<typeof DescribeUserPoolDomainResponseSchema>

export const DescribeUserPoolDomainRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainTypeSchema,
      Type.Any({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
    ]),
  },
  { ref: 'DescribeUserPoolDomainRequest' },
)

export type DescribeUserPoolDomainRequest = Static<typeof DescribeUserPoolDomainRequestSchema>

export const ForgetDeviceRequestSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        TokenModelTypeSchema,
        Type.Any({
          description:
            'A valid access token that Amazon Cognito issued to the user whose registered device you want to forget.',
        }),
      ]),
    ),
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
  },
  { ref: 'ForgetDeviceRequest', description: 'Represents the request to forget the device.' },
)

export type ForgetDeviceRequest = Static<typeof ForgetDeviceRequestSchema>

export const CodeDeliveryDetailsTypeSchema = Type.Object(
  {
    Destination: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The email address or phone number destination where Amazon Cognito sent the code.',
        }),
      ]),
    ),
    DeliveryMedium: Type.Optional(
      Type.Intersect([
        DeliveryMediumTypeSchema,
        Type.Any({ description: 'The method that Amazon Cognito used to send the code.' }),
      ]),
    ),
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameTypeSchema,
        Type.Any({
          description: 'The name of the attribute that Amazon Cognito verifies with the code.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeDeliveryDetailsType',
    description:
      'The delivery details for an email or SMS message that Amazon Cognito sent for authentication or verification.',
  },
)

export type CodeDeliveryDetailsType = Static<typeof CodeDeliveryDetailsTypeSchema>

export const ForgotPasswordResponseSchema = Type.Object(
  {
    CodeDeliveryDetails: Type.Optional(
      Type.Intersect([
        CodeDeliveryDetailsTypeSchema,
        Type.Any({
          description:
            'The code delivery details returned by the server in response to the request to reset a password.',
        }),
      ]),
    ),
  },
  {
    ref: 'ForgotPasswordResponse',
    description: 'The response from Amazon Cognito to a request to reset a password.',
  },
)

export type ForgotPasswordResponse = Static<typeof ForgotPasswordResponseSchema>

export const ForgotPasswordRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The ID of the client associated with the user pool.' }),
    ]),
    SecretHash: Type.Optional(
      Type.Intersect([
        SecretHashTypeSchema,
        Type.Any({
          description:
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description:
          'The user name of the user for whom you want to enter a code to reset a forgotten password.',
      }),
    ]),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ForgotPassword</code> calls.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ForgotPassword API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>user migration</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ForgotPasswordRequest',
    description: "Represents the request to reset a user's password.",
  },
)

export type ForgotPasswordRequest = Static<typeof ForgotPasswordRequestSchema>

export const ListOfStringTypesSchema = Type.Array(StringTypeSchema, { ref: 'ListOfStringTypes' })

export type ListOfStringTypes = Static<typeof ListOfStringTypesSchema>

export const GetCSVHeaderResponseSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({
          description: 'The user pool ID for the user pool that the users are to be imported into.',
        }),
      ]),
    ),
    CSVHeader: Type.Optional(
      Type.Intersect([
        ListOfStringTypesSchema,
        Type.Any({
          description: 'The header information of the CSV file for the user import job.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCSVHeaderResponse',
    description:
      'Represents the response from the server to the request to get the header information of the CSV file for the user import job.',
  },
)

export type GetCSVHeaderResponse = Static<typeof GetCSVHeaderResponseSchema>

export const GetCSVHeaderRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are to be imported into.',
      }),
    ]),
  },
  {
    ref: 'GetCSVHeaderRequest',
    description:
      'Represents the request to get the header information of the CSV file for the user import job.',
  },
)

export type GetCSVHeaderRequest = Static<typeof GetCSVHeaderRequestSchema>

export const GetDeviceResponseSchema = Type.Object(
  { Device: Type.Intersect([DeviceTypeSchema, Type.Any({ description: 'The device.' })]) },
  { ref: 'GetDeviceResponse', description: 'Gets the device response.' },
)

export type GetDeviceResponse = Static<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = Type.Object(
  {
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    AccessToken: Type.Optional(
      Type.Intersect([
        TokenModelTypeSchema,
        Type.Any({
          description:
            'A valid access token that Amazon Cognito issued to the user whose device information you want to request.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeviceRequest', description: 'Represents the request to get the device.' },
)

export type GetDeviceRequest = Static<typeof GetDeviceRequestSchema>

export const GetGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupTypeSchema,
        Type.Any({ description: 'The group object for the group.' }),
      ]),
    ),
  },
  { ref: 'GetGroupResponse' },
)

export type GetGroupResponse = Static<typeof GetGroupResponseSchema>

export const GetGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
  },
  { ref: 'GetGroupRequest' },
)

export type GetGroupRequest = Static<typeof GetGroupRequestSchema>

export const GetIdentityProviderByIdentifierResponseSchema = Type.Object(
  {
    IdentityProvider: Type.Intersect([
      IdentityProviderTypeSchema,
      Type.Any({ description: 'The identity provider details.' }),
    ]),
  },
  { ref: 'GetIdentityProviderByIdentifierResponse' },
)

export type GetIdentityProviderByIdentifierResponse = Static<
  typeof GetIdentityProviderByIdentifierResponseSchema
>

export const GetIdentityProviderByIdentifierRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    IdpIdentifier: Type.Intersect([
      IdpIdentifierTypeSchema,
      Type.Any({ description: 'The IdP identifier.' }),
    ]),
  },
  { ref: 'GetIdentityProviderByIdentifierRequest' },
)

export type GetIdentityProviderByIdentifierRequest = Static<
  typeof GetIdentityProviderByIdentifierRequestSchema
>

export const LogLevelSchema = Type.Literal('ERROR', { ref: 'LogLevel' })

export type LogLevel = Static<typeof LogLevelSchema>

export const EventSourceNameSchema = Type.Literal('userNotification', { ref: 'EventSourceName' })

export type EventSourceName = Static<typeof EventSourceNameSchema>

export const CloudWatchLogsConfigurationTypeSchema = Type.Object(
  {
    LogGroupArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (arn) of a CloudWatch Logs log group where your user pool sends logs. The log group must not be encrypted with Key Management Service and must be in the same Amazon Web Services account as your user pool.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLogsConfigurationType',
    description:
      'The CloudWatch logging destination of a user pool detailed activity logging configuration.',
  },
)

export type CloudWatchLogsConfigurationType = Static<typeof CloudWatchLogsConfigurationTypeSchema>

export const LogConfigurationTypeSchema = Type.Object(
  {
    LogLevel: Type.Intersect([
      LogLevelSchema,
      Type.Any({
        description:
          'The <code>errorlevel</code> selection of logs that a user pool sends for detailed activity logging.',
      }),
    ]),
    EventSource: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({
        description:
          'The source of events that your user pool sends for detailed activity logging.',
      }),
    ]),
    CloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchLogsConfigurationTypeSchema,
        Type.Any({ description: 'The CloudWatch logging destination of a user pool.' }),
      ]),
    ),
  },
  { ref: 'LogConfigurationType', description: 'The logging parameters of a user pool.' },
)

export type LogConfigurationType = Static<typeof LogConfigurationTypeSchema>

export const LogConfigurationListTypeSchema = Type.Array(LogConfigurationTypeSchema, {
  ref: 'LogConfigurationListType',
  minItems: 0,
  maxItems: 1,
})

export type LogConfigurationListType = Static<typeof LogConfigurationListTypeSchema>

export const LogDeliveryConfigurationTypeSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The ID of the user pool where you configured detailed activity logging.',
      }),
    ]),
    LogConfigurations: Type.Intersect([
      LogConfigurationListTypeSchema,
      Type.Any({ description: 'The detailed activity logging destination of a user pool.' }),
    ]),
  },
  { ref: 'LogDeliveryConfigurationType', description: 'The logging parameters of a user pool.' },
)

export type LogDeliveryConfigurationType = Static<typeof LogDeliveryConfigurationTypeSchema>

export const GetLogDeliveryConfigurationResponseSchema = Type.Object(
  {
    LogDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationTypeSchema,
        Type.Any({
          description: 'The detailed activity logging configuration of the requested user pool.',
        }),
      ]),
    ),
  },
  { ref: 'GetLogDeliveryConfigurationResponse' },
)

export type GetLogDeliveryConfigurationResponse = Static<
  typeof GetLogDeliveryConfigurationResponseSchema
>

export const GetLogDeliveryConfigurationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          'The ID of the user pool where you want to view detailed activity logging configuration.',
      }),
    ]),
  },
  { ref: 'GetLogDeliveryConfigurationRequest' },
)

export type GetLogDeliveryConfigurationRequest = Static<
  typeof GetLogDeliveryConfigurationRequestSchema
>

export const GetSigningCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The signing certificate.' })]),
    ),
  },
  {
    ref: 'GetSigningCertificateResponse',
    description: 'Response from Amazon Cognito for a signing certificate request.',
  },
)

export type GetSigningCertificateResponse = Static<typeof GetSigningCertificateResponseSchema>

export const GetSigningCertificateRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
  },
  {
    ref: 'GetSigningCertificateRequest',
    description: 'Request to get a signing certificate from Amazon Cognito.',
  },
)

export type GetSigningCertificateRequest = Static<typeof GetSigningCertificateRequestSchema>

export const ImageUrlTypeSchema = Type.String({ ref: 'ImageUrlType' })

export type ImageUrlType = Static<typeof ImageUrlTypeSchema>

export const CSSTypeSchema = Type.String({ ref: 'CSSType', minLength: 0, maxLength: 131072 })

export type CSSType = Static<typeof CSSTypeSchema>

export const CSSVersionTypeSchema = Type.String({ ref: 'CSSVersionType' })

export type CSSVersionType = Static<typeof CSSVersionTypeSchema>

export const UICustomizationTypeSchema = Type.Object(
  {
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({ description: 'The user pool ID for the user pool.' }),
      ]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({ description: 'The client ID for the client app.' }),
      ]),
    ),
    ImageUrl: Type.Optional(
      Type.Intersect([
        ImageUrlTypeSchema,
        Type.Any({ description: 'The logo image for the UI customization.' }),
      ]),
    ),
    CSS: Type.Optional(
      Type.Intersect([
        CSSTypeSchema,
        Type.Any({ description: 'The CSS values in the UI customization.' }),
      ]),
    ),
    CSSVersion: Type.Optional(
      Type.Intersect([CSSVersionTypeSchema, Type.Any({ description: 'The CSS version number.' })]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'UICustomizationType',
    description:
      "A container for the UI customization information for a user pool's built-in app UI.",
  },
)

export type UICustomizationType = Static<typeof UICustomizationTypeSchema>

export const GetUICustomizationResponseSchema = Type.Object(
  {
    UICustomization: Type.Intersect([
      UICustomizationTypeSchema,
      Type.Any({ description: 'The UI customization information.' }),
    ]),
  },
  { ref: 'GetUICustomizationResponse' },
)

export type GetUICustomizationResponse = Static<typeof GetUICustomizationResponseSchema>

export const GetUICustomizationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({ description: 'The client ID for the client app.' }),
      ]),
    ),
  },
  { ref: 'GetUICustomizationRequest' },
)

export type GetUICustomizationRequest = Static<typeof GetUICustomizationRequestSchema>

export const GetUserResponseSchema = Type.Object(
  {
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The username of the user that you requested.' }),
    ]),
    UserAttributes: Type.Intersect([
      AttributeListTypeSchema,
      Type.Any({
        description:
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
      }),
    ]),
    MFAOptions: Type.Optional(
      Type.Intersect([
        MFAOptionListTypeSchema,
        Type.Any({
          description:
            " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
        }),
      ]),
    ),
    PreferredMfaSetting: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({ description: "The user's preferred MFA setting." }),
      ]),
    ),
    UserMFASettingList: Type.Optional(
      Type.Intersect([
        UserMFASettingListTypeSchema,
        Type.Any({
          description:
            'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetUserResponse',
    description:
      'Represents the response from the server from the request to get information about the user.',
  },
)

export type GetUserResponse = Static<typeof GetUserResponseSchema>

export const GetUserRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description: 'A non-expired access token for the user whose information you want to query.',
      }),
    ]),
  },
  {
    ref: 'GetUserRequest',
    description: 'Represents the request to get information about the user.',
  },
)

export type GetUserRequest = Static<typeof GetUserRequestSchema>

export const GetUserAttributeVerificationCodeResponseSchema = Type.Object(
  {
    CodeDeliveryDetails: Type.Optional(
      Type.Intersect([
        CodeDeliveryDetailsTypeSchema,
        Type.Any({
          description:
            'The code delivery details returned by the server in response to the request to get the user attribute verification code.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetUserAttributeVerificationCodeResponse',
    description:
      'The verification code response returned by the server response to get the user attribute verification code.',
  },
)

export type GetUserAttributeVerificationCodeResponse = Static<
  typeof GetUserAttributeVerificationCodeResponseSchema
>

export const GetUserAttributeVerificationCodeRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A non-expired access token for the user whose attribute verification code you want to generate.',
      }),
    ]),
    AttributeName: Type.Intersect([
      AttributeNameTypeSchema,
      Type.Any({
        description:
          'The attribute name returned by the server response to get the user attribute verification code.',
      }),
    ]),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the GetUserAttributeVerificationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your GetUserAttributeVerificationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'GetUserAttributeVerificationCodeRequest',
    description: 'Represents the request to get user attribute verification.',
  },
)

export type GetUserAttributeVerificationCodeRequest = Static<
  typeof GetUserAttributeVerificationCodeRequestSchema
>

export const SmsMfaConfigTypeSchema = Type.Object(
  {
    SmsAuthenticationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({
          description:
            "The SMS authentication message that will be sent to users with the code they must sign in. The message must contain the ‘{####}’ placeholder, which is replaced with the code. If the message isn't included, and default message will be used.",
        }),
      ]),
    ),
    SmsConfiguration: Type.Optional(
      Type.Intersect([
        SmsConfigurationTypeSchema,
        Type.Any({
          description:
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To request Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role that you provide for your Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'SmsMfaConfigType',
    description: 'The SMS text message multi-factor authentication (MFA) configuration type.',
  },
)

export type SmsMfaConfigType = Static<typeof SmsMfaConfigTypeSchema>

export const SoftwareTokenMfaConfigTypeSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({ description: 'Specifies whether software token MFA is activated.' }),
      ]),
    ),
  },
  {
    ref: 'SoftwareTokenMfaConfigType',
    description: 'The type used for enabling software token MFA at the user pool level.',
  },
)

export type SoftwareTokenMfaConfigType = Static<typeof SoftwareTokenMfaConfigTypeSchema>

export const GetUserPoolMfaConfigResponseSchema = Type.Object(
  {
    SmsMfaConfiguration: Type.Optional(
      Type.Intersect([
        SmsMfaConfigTypeSchema,
        Type.Any({
          description: 'The SMS text message multi-factor authentication (MFA) configuration.',
        }),
      ]),
    ),
    SoftwareTokenMfaConfiguration: Type.Optional(
      Type.Intersect([
        SoftwareTokenMfaConfigTypeSchema,
        Type.Any({
          description: 'The software token multi-factor authentication (MFA) configuration.',
        }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({
          description:
            "<p>The multi-factor authentication (MFA) configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'GetUserPoolMfaConfigResponse' },
)

export type GetUserPoolMfaConfigResponse = Static<typeof GetUserPoolMfaConfigResponseSchema>

export const GetUserPoolMfaConfigRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
  },
  { ref: 'GetUserPoolMfaConfigRequest' },
)

export type GetUserPoolMfaConfigRequest = Static<typeof GetUserPoolMfaConfigRequestSchema>

export const GlobalSignOutResponseSchema = Type.Object(
  {},
  {
    ref: 'GlobalSignOutResponse',
    description: 'The response to the request to sign out all devices.',
  },
)

export type GlobalSignOutResponse = Static<typeof GlobalSignOutResponseSchema>

export const GlobalSignOutRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user who you want to sign out.',
      }),
    ]),
  },
  { ref: 'GlobalSignOutRequest', description: 'Represents the request to sign out all devices.' },
)

export type GlobalSignOutRequest = Static<typeof GlobalSignOutRequestSchema>

export const InitiateAuthResponseSchema = Type.Object(
  {
    ChallengeName: Type.Optional(
      Type.Intersect([
        ChallengeNameTypeSchema,
        Type.Any({
          description:
            "<p>The name of the challenge that you're responding to with this call. This name is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <p>Valid values include the following:</p> <note> <p>All of the following challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable) in the parameters.</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated on your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. </p> <p>Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RespondToAuthChallenge.html\">RespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to setup an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>. Use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, an administrator should help the user to add a phone number to their account, and then the user should call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should pass both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    ChallengeParameters: Type.Optional(
      Type.Intersect([
        ChallengeParametersTypeSchema,
        Type.Any({
          description:
            '<p>The challenge parameters. These are returned in the <code>InitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>RespondToAuthChallenge</code>). </p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p>',
        }),
      ]),
    ),
    AuthenticationResult: Type.Optional(
      Type.Intersect([
        AuthenticationResultTypeSchema,
        Type.Any({
          description:
            "The result of the authentication response. This result is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
        }),
      ]),
    ),
  },
  { ref: 'InitiateAuthResponse', description: 'Initiates the authentication response.' },
)

export type InitiateAuthResponse = Static<typeof InitiateAuthResponseSchema>

export const InitiateAuthRequestSchema = Type.Object(
  {
    AuthFlow: Type.Intersect([
      AuthFlowTypeSchema,
      Type.Any({
        description:
          "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> takes in a valid refresh token and returns new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> takes in <code>USERNAME</code> and <code>SRP_A</code> and returns the SRP variables to be used for next challenge execution.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code> takes in <code>USERNAME</code> and <code>PASSWORD</code> and returns the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code>: Non-SRP authentication flow; user name and password are passed directly. If a user migration Lambda trigger is set, this flow will invoke the user migration Lambda if it doesn't find the user name in the user pool. </p> </li> </ul> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
      }),
    ]),
    AuthParameters: Type.Optional(
      Type.Intersect([
        AuthParametersTypeSchema,
        Type.Any({
          description:
            '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the InitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your InitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the InitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ClientId: Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>InitiateAuth</code> calls.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
  },
  { ref: 'InitiateAuthRequest', description: 'Initiates the authentication request.' },
)

export type InitiateAuthRequest = Static<typeof InitiateAuthRequestSchema>

export const ListDevicesResponseSchema = Type.Object(
  {
    Devices: Type.Optional(
      Type.Intersect([
        DeviceListTypeSchema,
        Type.Any({ description: 'The devices returned in the list devices response.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({ description: 'The pagination token for the list device response.' }),
      ]),
    ),
  },
  { ref: 'ListDevicesResponse', description: 'Represents the response to list devices.' },
)

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ListDevicesRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose list of devices you want to view.',
      }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'The limit of the device request.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({ description: 'The pagination token for the list request.' }),
      ]),
    ),
  },
  { ref: 'ListDevicesRequest', description: 'Represents the request to list the devices.' },
)

export type ListDevicesRequest = Static<typeof ListDevicesRequestSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupListTypeSchema,
        Type.Any({ description: 'The group objects for the groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsResponse' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'The limit of the request to list groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsRequest' },
)

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ProviderDescriptionSchema = Type.Object(
  {
    ProviderName: Type.Optional(
      Type.Intersect([ProviderNameTypeSchema, Type.Any({ description: 'The IdP name.' })]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([IdentityProviderTypeTypeSchema, Type.Any({ description: 'The IdP type.' })]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the provider was last modified.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
  },
  { ref: 'ProviderDescription', description: 'A container for IdP details.' },
)

export type ProviderDescription = Static<typeof ProviderDescriptionSchema>

export const ProvidersListTypeSchema = Type.Array(ProviderDescriptionSchema, {
  ref: 'ProvidersListType',
  minItems: 0,
  maxItems: 50,
})

export type ProvidersListType = Static<typeof ProvidersListTypeSchema>

export const PaginationKeyTypeSchema = Type.String({
  ref: 'PaginationKeyType',
  pattern: '[\\S]+',
  minLength: 1,
})

export type PaginationKeyType = Static<typeof PaginationKeyTypeSchema>

export const ListIdentityProvidersResponseSchema = Type.Object(
  {
    Providers: Type.Intersect([
      ProvidersListTypeSchema,
      Type.Any({ description: 'A list of IdP objects.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeyTypeSchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListIdentityProvidersResponse' },
)

export type ListIdentityProvidersResponse = Static<typeof ListIdentityProvidersResponseSchema>

export const ListProvidersLimitTypeSchema = Type.Integer({
  ref: 'ListProvidersLimitType',
  minimum: 0,
  maximum: 60,
})

export type ListProvidersLimitType = Static<typeof ListProvidersLimitTypeSchema>

export const ListIdentityProvidersRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListProvidersLimitTypeSchema,
        Type.Any({ description: 'The maximum number of IdPs to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeyTypeSchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListIdentityProvidersRequest' },
)

export type ListIdentityProvidersRequest = Static<typeof ListIdentityProvidersRequestSchema>

export const ResourceServersListTypeSchema = Type.Array(ResourceServerTypeSchema, {
  ref: 'ResourceServersListType',
})

export type ResourceServersListType = Static<typeof ResourceServersListTypeSchema>

export const ListResourceServersResponseSchema = Type.Object(
  {
    ResourceServers: Type.Intersect([
      ResourceServersListTypeSchema,
      Type.Any({ description: 'The resource servers.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeyTypeSchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListResourceServersResponse' },
)

export type ListResourceServersResponse = Static<typeof ListResourceServersResponseSchema>

export const ListResourceServersLimitTypeSchema = Type.Integer({
  ref: 'ListResourceServersLimitType',
  minimum: 1,
  maximum: 50,
})

export type ListResourceServersLimitType = Static<typeof ListResourceServersLimitTypeSchema>

export const ListResourceServersRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListResourceServersLimitTypeSchema,
        Type.Any({ description: 'The maximum number of resource servers to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeyTypeSchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListResourceServersRequest' },
)

export type ListResourceServersRequest = Static<typeof ListResourceServersRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        UserPoolTagsTypeSchema,
        Type.Any({ description: 'The tags that are assigned to the user pool.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const UserImportJobsListTypeSchema = Type.Array(UserImportJobTypeSchema, {
  ref: 'UserImportJobsListType',
  minItems: 1,
  maxItems: 50,
})

export type UserImportJobsListType = Static<typeof UserImportJobsListTypeSchema>

export const ListUserImportJobsResponseSchema = Type.Object(
  {
    UserImportJobs: Type.Optional(
      Type.Intersect([
        UserImportJobsListTypeSchema,
        Type.Any({ description: 'The user import jobs.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        PaginationKeyTypeSchema,
        Type.Any({
          description:
            'An identifier that can be used to return the next set of user import jobs in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserImportJobsResponse',
    description:
      'Represents the response from the server to the request to list the user import jobs.',
  },
)

export type ListUserImportJobsResponse = Static<typeof ListUserImportJobsResponseSchema>

export const PoolQueryLimitTypeSchema = Type.Integer({
  ref: 'PoolQueryLimitType',
  minimum: 1,
  maximum: 60,
})

export type PoolQueryLimitType = Static<typeof PoolQueryLimitTypeSchema>

export const ListUserImportJobsRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are being imported into.',
      }),
    ]),
    MaxResults: Type.Intersect([
      PoolQueryLimitTypeSchema,
      Type.Any({
        description: 'The maximum number of import jobs you want the request to return.',
      }),
    ]),
    PaginationToken: Type.Optional(
      Type.Intersect([
        PaginationKeyTypeSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to <code>ListUserImportJobs</code>, which can be used to return the next set of import jobs in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserImportJobsRequest',
    description: 'Represents the request to list the user import jobs.',
  },
)

export type ListUserImportJobsRequest = Static<typeof ListUserImportJobsRequestSchema>

export const UserPoolClientDescriptionSchema = Type.Object(
  {
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({ description: 'The ID of the client associated with the user pool.' }),
      ]),
    ),
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({
          description:
            'The user pool ID for the user pool where you want to describe the user pool client.',
        }),
      ]),
    ),
    ClientName: Type.Optional(
      Type.Intersect([
        ClientNameTypeSchema,
        Type.Any({ description: 'The client name from the user pool client description.' }),
      ]),
    ),
  },
  { ref: 'UserPoolClientDescription', description: 'The description of the user pool client.' },
)

export type UserPoolClientDescription = Static<typeof UserPoolClientDescriptionSchema>

export const UserPoolClientListTypeSchema = Type.Array(UserPoolClientDescriptionSchema, {
  ref: 'UserPoolClientListType',
})

export type UserPoolClientListType = Static<typeof UserPoolClientListTypeSchema>

export const ListUserPoolClientsResponseSchema = Type.Object(
  {
    UserPoolClients: Type.Optional(
      Type.Intersect([
        UserPoolClientListTypeSchema,
        Type.Any({
          description: 'The user pool clients in the response that lists user pool clients.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserPoolClientsResponse',
    description: 'Represents the response from the server that lists user pool clients.',
  },
)

export type ListUserPoolClientsResponse = Static<typeof ListUserPoolClientsResponseSchema>

export const QueryLimitSchema = Type.Integer({ ref: 'QueryLimit', minimum: 1, maximum: 60 })

export type QueryLimit = Static<typeof QueryLimitSchema>

export const ListUserPoolClientsRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool where you want to list user pool clients.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        QueryLimitSchema,
        Type.Any({
          description:
            'The maximum number of results you want the request to return when listing the user pool clients.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserPoolClientsRequest',
    description: 'Represents the request to list the user pool clients.',
  },
)

export type ListUserPoolClientsRequest = Static<typeof ListUserPoolClientsRequestSchema>

export const UserPoolDescriptionTypeSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UserPoolIdTypeSchema,
        Type.Any({ description: 'The ID in a user pool description.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        UserPoolNameTypeSchema,
        Type.Any({ description: 'The name in a user pool description.' }),
      ]),
    ),
    LambdaConfig: Type.Optional(
      Type.Intersect([
        LambdaConfigTypeSchema,
        Type.Any({
          description: 'The Lambda configuration information in a user pool description.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({ description: 'The user pool status in a user pool description.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
        }),
      ]),
    ),
  },
  { ref: 'UserPoolDescriptionType', description: 'A user pool description.' },
)

export type UserPoolDescriptionType = Static<typeof UserPoolDescriptionTypeSchema>

export const UserPoolListTypeSchema = Type.Array(UserPoolDescriptionTypeSchema, {
  ref: 'UserPoolListType',
})

export type UserPoolListType = Static<typeof UserPoolListTypeSchema>

export const ListUserPoolsResponseSchema = Type.Object(
  {
    UserPools: Type.Optional(
      Type.Intersect([
        UserPoolListTypeSchema,
        Type.Any({ description: 'The user pools from the response to list users.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeyTypeSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListUserPoolsResponse', description: 'Represents the response to list user pools.' },
)

export type ListUserPoolsResponse = Static<typeof ListUserPoolsResponseSchema>

export const ListUserPoolsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeyTypeSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
    MaxResults: Type.Intersect([
      PoolQueryLimitTypeSchema,
      Type.Any({
        description:
          'The maximum number of results you want the request to return when listing the user pools.',
      }),
    ]),
  },
  { ref: 'ListUserPoolsRequest', description: 'Represents the request to list user pools.' },
)

export type ListUserPoolsRequest = Static<typeof ListUserPoolsRequestSchema>

export const UsersListTypeSchema = Type.Array(UserTypeSchema, { ref: 'UsersListType' })

export type UsersListType = Static<typeof UsersListTypeSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UsersListTypeSchema,
        Type.Any({
          description:
            '<p>A list of the user pool users, and their attributes, that match your query.</p> <note> <p>Amazon Cognito creates a profile in your user pool for each native user in your user pool, and each unique user ID from your third-party identity providers (IdPs). When you link users with the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html">AdminLinkProviderForUser</a> API operation, the output of <code>ListUsers</code> displays both the IdP user and the native user that you linked. You can identify IdP users in the <code>Users</code> object of this API response by the IdP prefix that Amazon Cognito appends to <code>Username</code>.</p> </note>',
        }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse', description: 'The response from the request to list users.' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const SearchedAttributeNamesListTypeSchema = Type.Array(AttributeNameTypeSchema, {
  ref: 'SearchedAttributeNamesListType',
})

export type SearchedAttributeNamesListType = Static<typeof SearchedAttributeNamesListTypeSchema>

export const UserFilterTypeSchema = Type.String({ ref: 'UserFilterType', maxLength: 256 })

export type UserFilterType = Static<typeof UserFilterTypeSchema>

export const ListUsersRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool on which the search should be performed.',
      }),
    ]),
    AttributesToGet: Type.Optional(
      Type.Intersect([
        SearchedAttributeNamesListTypeSchema,
        Type.Any({
          description:
            "A JSON array of user attribute names, for example <code>given_name</code>, that you want Amazon Cognito to include in the response for each user. When you don't provide an <code>AttributesToGet</code> parameter, Amazon Cognito returns all attributes for each user.",
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'Maximum number of users to be returned.' }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        SearchPaginationTokenTypeSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        UserFilterTypeSchema,
        Type.Any({
          description:
            '<p>A filter string of the form "<i>AttributeName</i> <i>Filter-Type</i> "<i>AttributeValue</i>"". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, "<code>family_name</code> = \\"Reddy\\"".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, "<code>given_name</code> = \\"Jon\\"". For a prefix ("starts with") match, use ^=, for example, "<code>given_name</code> ^= \\"Jon\\"". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren\'t searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">FilteringCLI output</a> in the <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api">Searching for Users Using the ListUsers API</a> and <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersRequest', description: 'Represents the request to list users.' },
)

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const ListUsersInGroupResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UsersListTypeSchema,
        Type.Any({ description: 'The users returned in the request to list users.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that you can use in a later request to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersInGroupResponse' },
)

export type ListUsersInGroupResponse = Static<typeof ListUsersInGroupResponseSchema>

export const ListUsersInGroupRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        QueryLimitTypeSchema,
        Type.Any({ description: 'The limit of the request to list users.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersInGroupRequest' },
)

export type ListUsersInGroupRequest = Static<typeof ListUsersInGroupRequestSchema>

export const ResendConfirmationCodeResponseSchema = Type.Object(
  {
    CodeDeliveryDetails: Type.Optional(
      Type.Intersect([
        CodeDeliveryDetailsTypeSchema,
        Type.Any({
          description:
            'The code delivery details returned by the server in response to the request to resend the confirmation code.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResendConfirmationCodeResponse',
    description:
      'The response from the server when Amazon Cognito makes the request to resend a confirmation code.',
  },
)

export type ResendConfirmationCodeResponse = Static<typeof ResendConfirmationCodeResponseSchema>

export const ResendConfirmationCodeRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The ID of the client associated with the user pool.' }),
    ]),
    SecretHash: Type.Optional(
      Type.Intersect([
        SecretHashTypeSchema,
        Type.Any({
          description:
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({
        description:
          'The <code>username</code> attribute of the user to whom you want to resend a confirmation code.',
      }),
    ]),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ResendConfirmationCode</code> calls.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ResendConfirmationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ResendConfirmationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ResendConfirmationCodeRequest',
    description: 'Represents the request to resend the confirmation code.',
  },
)

export type ResendConfirmationCodeRequest = Static<typeof ResendConfirmationCodeRequestSchema>

export const RespondToAuthChallengeResponseSchema = Type.Object(
  {
    ChallengeName: Type.Optional(
      Type.Intersect([
        ChallengeNameTypeSchema,
        Type.Any({
          description:
            'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    ChallengeParameters: Type.Optional(
      Type.Intersect([
        ChallengeParametersTypeSchema,
        Type.Any({
          description:
            'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
        }),
      ]),
    ),
    AuthenticationResult: Type.Optional(
      Type.Intersect([
        AuthenticationResultTypeSchema,
        Type.Any({
          description:
            'The result returned by the server in response to the request to respond to the authentication challenge.',
        }),
      ]),
    ),
  },
  {
    ref: 'RespondToAuthChallengeResponse',
    description: 'The response to respond to the authentication challenge.',
  },
)

export type RespondToAuthChallengeResponse = Static<typeof RespondToAuthChallengeResponseSchema>

export const RespondToAuthChallengeRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([ClientIdTypeSchema, Type.Any({ description: 'The app client ID.' })]),
    ChallengeName: Type.Intersect([
      ChallengeNameTypeSchema,
      Type.Any({
        description:
          '<p>The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.</p> <p> <code>ADMIN_NO_SRP_AUTH</code> isn\'t a valid value.</p>',
      }),
    ]),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. If <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
        }),
      ]),
    ),
    ChallengeResponses: Type.Optional(
      Type.Intersect([
        ChallengeResponsesTypeSchema,
        Type.Any({
          description:
            '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <note> <p> <code>SECRET_HASH</code> (if app client is configured with client secret) applies to all of the inputs that follow (including <code>SOFTWARE_TOKEN_MFA</code>).</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>.</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when you sign in with a remembered device.</p> </note> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>InitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>SOFTWARE_TOKEN_MFA</code>: <code>USERNAME</code> and <code>SOFTWARE_TOKEN_MFA_CODE</code> are required attributes.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code> requires <code>USERNAME</code>, <code>DEVICE_KEY</code>, <code>SRP_A</code> (and <code>SECRET_HASH</code>).</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code> requires everything that <code>PASSWORD_VERIFIER</code> requires, plus <code>DEVICE_KEY</code>.</p> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
        }),
      ]),
    ),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>RespondToAuthChallenge</code> calls.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the RespondToAuthChallenge API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>post authentication</i>, <i>pre token generation</i>, <i>define auth challenge</i>, <i>create auth challenge</i>, and <i>verify auth challenge</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your RespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'RespondToAuthChallengeRequest',
    description: 'The request to respond to an authentication challenge.',
  },
)

export type RespondToAuthChallengeRequest = Static<typeof RespondToAuthChallengeRequestSchema>

export const RevokeTokenResponseSchema = Type.Object({}, { ref: 'RevokeTokenResponse' })

export type RevokeTokenResponse = Static<typeof RevokeTokenResponseSchema>

export const RevokeTokenRequestSchema = Type.Object(
  {
    Token: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({ description: 'The refresh token that you want to revoke.' }),
    ]),
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The client ID for the token that you want to revoke.' }),
    ]),
    ClientSecret: Type.Optional(
      Type.Intersect([
        ClientSecretTypeSchema,
        Type.Any({
          description:
            'The secret for the client ID. This is required only if the client ID has a secret.',
        }),
      ]),
    ),
  },
  { ref: 'RevokeTokenRequest' },
)

export type RevokeTokenRequest = Static<typeof RevokeTokenRequestSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const UnsupportedTokenTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedTokenTypeException',
})

export type UnsupportedTokenTypeException = Static<typeof UnsupportedTokenTypeExceptionSchema>

export const SetLogDeliveryConfigurationResponseSchema = Type.Object(
  {
    LogDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        LogDeliveryConfigurationTypeSchema,
        Type.Any({
          description:
            'The detailed activity logging configuration that you applied to the requested user pool.',
        }),
      ]),
    ),
  },
  { ref: 'SetLogDeliveryConfigurationResponse' },
)

export type SetLogDeliveryConfigurationResponse = Static<
  typeof SetLogDeliveryConfigurationResponseSchema
>

export const SetLogDeliveryConfigurationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          'The ID of the user pool where you want to configure detailed activity logging .',
      }),
    ]),
    LogConfigurations: Type.Intersect([
      LogConfigurationListTypeSchema,
      Type.Any({
        description:
          'A collection of all of the detailed activity logging configurations for a user pool.',
      }),
    ]),
  },
  { ref: 'SetLogDeliveryConfigurationRequest' },
)

export type SetLogDeliveryConfigurationRequest = Static<
  typeof SetLogDeliveryConfigurationRequestSchema
>

export const SetRiskConfigurationResponseSchema = Type.Object(
  {
    RiskConfiguration: Type.Intersect([
      RiskConfigurationTypeSchema,
      Type.Any({ description: 'The risk configuration.' }),
    ]),
  },
  { ref: 'SetRiskConfigurationResponse' },
)

export type SetRiskConfigurationResponse = Static<typeof SetRiskConfigurationResponseSchema>

export const SetRiskConfigurationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID. ' }),
    ]),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({
          description:
            "<p>The app client ID. If <code>ClientId</code> is null, then the risk configuration is mapped to <code>userPoolId</code>. When the client ID is null, the same risk configuration is applied to all the clients in the userPool.</p> <p>Otherwise, <code>ClientId</code> is mapped to the client. When the client ID isn't null, the user pool configuration is overridden and the risk configuration for the client is used instead.</p>",
        }),
      ]),
    ),
    CompromisedCredentialsRiskConfiguration: Type.Optional(
      Type.Intersect([
        CompromisedCredentialsRiskConfigurationTypeSchema,
        Type.Any({ description: 'The compromised credentials risk configuration.' }),
      ]),
    ),
    AccountTakeoverRiskConfiguration: Type.Optional(
      Type.Intersect([
        AccountTakeoverRiskConfigurationTypeSchema,
        Type.Any({ description: 'The account takeover risk configuration.' }),
      ]),
    ),
    RiskExceptionConfiguration: Type.Optional(
      Type.Intersect([
        RiskExceptionConfigurationTypeSchema,
        Type.Any({ description: 'The configuration to override the risk decision.' }),
      ]),
    ),
  },
  { ref: 'SetRiskConfigurationRequest' },
)

export type SetRiskConfigurationRequest = Static<typeof SetRiskConfigurationRequestSchema>

export const SetUICustomizationResponseSchema = Type.Object(
  {
    UICustomization: Type.Intersect([
      UICustomizationTypeSchema,
      Type.Any({ description: 'The UI customization information.' }),
    ]),
  },
  { ref: 'SetUICustomizationResponse' },
)

export type SetUICustomizationResponse = Static<typeof SetUICustomizationResponseSchema>

export const ImageFileTypeSchema = Type.String({
  ref: 'ImageFileType',
  minLength: 0,
  maxLength: 131072,
})

export type ImageFileType = Static<typeof ImageFileTypeSchema>

export const SetUICustomizationRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdTypeSchema,
        Type.Any({ description: 'The client ID for the client app.' }),
      ]),
    ),
    CSS: Type.Optional(
      Type.Intersect([
        CSSTypeSchema,
        Type.Any({ description: 'The CSS values in the UI customization.' }),
      ]),
    ),
    ImageFile: Type.Optional(
      Type.Intersect([
        ImageFileTypeSchema,
        Type.Any({ description: 'The uploaded logo image for the UI customization.' }),
      ]),
    ),
  },
  { ref: 'SetUICustomizationRequest' },
)

export type SetUICustomizationRequest = Static<typeof SetUICustomizationRequestSchema>

export const SetUserMFAPreferenceResponseSchema = Type.Object(
  {},
  { ref: 'SetUserMFAPreferenceResponse' },
)

export type SetUserMFAPreferenceResponse = Static<typeof SetUserMFAPreferenceResponseSchema>

export const SetUserMFAPreferenceRequestSchema = Type.Object(
  {
    SMSMfaSettings: Type.Optional(
      Type.Intersect([
        SMSMfaSettingsTypeSchema,
        Type.Any({
          description: 'The SMS text message multi-factor authentication (MFA) settings.',
        }),
      ]),
    ),
    SoftwareTokenMfaSettings: Type.Optional(
      Type.Intersect([
        SoftwareTokenMfaSettingsTypeSchema,
        Type.Any({
          description: 'The time-based one-time password (TOTP) software token MFA settings.',
        }),
      ]),
    ),
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose MFA preference you want to set.',
      }),
    ]),
  },
  { ref: 'SetUserMFAPreferenceRequest' },
)

export type SetUserMFAPreferenceRequest = Static<typeof SetUserMFAPreferenceRequestSchema>

export const SetUserPoolMfaConfigResponseSchema = Type.Object(
  {
    SmsMfaConfiguration: Type.Optional(
      Type.Intersect([
        SmsMfaConfigTypeSchema,
        Type.Any({ description: 'The SMS text message MFA configuration.' }),
      ]),
    ),
    SoftwareTokenMfaConfiguration: Type.Optional(
      Type.Intersect([
        SoftwareTokenMfaConfigTypeSchema,
        Type.Any({ description: 'The software token MFA configuration.' }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({
          description:
            "<p>The MFA configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor enabled.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'SetUserPoolMfaConfigResponse' },
)

export type SetUserPoolMfaConfigResponse = Static<typeof SetUserPoolMfaConfigResponseSchema>

export const SetUserPoolMfaConfigRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    SmsMfaConfiguration: Type.Optional(
      Type.Intersect([
        SmsMfaConfigTypeSchema,
        Type.Any({ description: 'The SMS text message MFA configuration.' }),
      ]),
    ),
    SoftwareTokenMfaConfiguration: Type.Optional(
      Type.Intersect([
        SoftwareTokenMfaConfigTypeSchema,
        Type.Any({ description: 'The software token MFA configuration.' }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({
          description:
            '<p>The MFA configuration. If you set the MfaConfiguration value to ‘ON’, only users who have set up an MFA factor can sign in. To learn more, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html">Adding Multi-Factor Authentication (MFA) to a user pool</a>. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won\'t be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'SetUserPoolMfaConfigRequest' },
)

export type SetUserPoolMfaConfigRequest = Static<typeof SetUserPoolMfaConfigRequestSchema>

export const SetUserSettingsResponseSchema = Type.Object(
  {},
  {
    ref: 'SetUserSettingsResponse',
    description: 'The response from the server for a set user settings request.',
  },
)

export type SetUserSettingsResponse = Static<typeof SetUserSettingsResponseSchema>

export const SetUserSettingsRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose user settings you want to configure.',
      }),
    ]),
    MFAOptions: Type.Intersect([
      MFAOptionListTypeSchema,
      Type.Any({
        description:
          'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
      }),
    ]),
  },
  { ref: 'SetUserSettingsRequest', description: 'Represents the request to set user settings.' },
)

export type SetUserSettingsRequest = Static<typeof SetUserSettingsRequestSchema>

export const SignUpResponseSchema = Type.Object(
  {
    UserConfirmed: Type.Intersect([
      BooleanTypeSchema,
      Type.Any({
        description:
          'A response from the server indicating that a user registration has been confirmed.',
      }),
    ]),
    CodeDeliveryDetails: Type.Optional(
      Type.Intersect([
        CodeDeliveryDetailsTypeSchema,
        Type.Any({
          description:
            'The code delivery details returned by the server response to the user registration request.',
        }),
      ]),
    ),
    UserSub: Type.Intersect([
      StringTypeSchema,
      Type.Any({
        description:
          "The UUID of the authenticated user. This isn't the same as <code>username</code>.",
      }),
    ]),
  },
  {
    ref: 'SignUpResponse',
    description: 'The response from the server for a registration request.',
  },
)

export type SignUpResponse = Static<typeof SignUpResponseSchema>

export const SignUpRequestSchema = Type.Object(
  {
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The ID of the client associated with the user pool.' }),
    ]),
    SecretHash: Type.Optional(
      Type.Intersect([
        SecretHashTypeSchema,
        Type.Any({
          description:
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
        }),
      ]),
    ),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user name of the user you want to register.' }),
    ]),
    Password: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: 'The password of the user you want to register.' }),
    ]),
    UserAttributes: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({
          description:
            '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
        }),
      ]),
    ),
    ValidationData: Type.Optional(
      Type.Intersect([
        AttributeListTypeSchema,
        Type.Any({ description: 'The validation data in the request to register a user.' }),
      ]),
    ),
    AnalyticsMetadata: Type.Optional(
      Type.Intersect([
        AnalyticsMetadataTypeSchema,
        Type.Any({
          description:
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>SignUp</code> calls.',
        }),
      ]),
    ),
    UserContextData: Type.Optional(
      Type.Intersect([
        UserContextDataTypeSchema,
        Type.Any({
          description:
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
        }),
      ]),
    ),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the SignUp API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>post confirmation</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your SignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  { ref: 'SignUpRequest', description: 'Represents the request to register a user.' },
)

export type SignUpRequest = Static<typeof SignUpRequestSchema>

export const StartUserImportJobResponseSchema = Type.Object(
  {
    UserImportJob: Type.Optional(
      Type.Intersect([
        UserImportJobTypeSchema,
        Type.Any({ description: 'The job object that represents the user import job.' }),
      ]),
    ),
  },
  {
    ref: 'StartUserImportJobResponse',
    description:
      'Represents the response from the server to the request to start the user import job.',
  },
)

export type StartUserImportJobResponse = Static<typeof StartUserImportJobResponseSchema>

export const StartUserImportJobRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are being imported into.',
      }),
    ]),
    JobId: Type.Intersect([
      UserImportJobIdTypeSchema,
      Type.Any({ description: 'The job ID for the user import job.' }),
    ]),
  },
  {
    ref: 'StartUserImportJobRequest',
    description: 'Represents the request to start the user import job.',
  },
)

export type StartUserImportJobRequest = Static<typeof StartUserImportJobRequestSchema>

export const StopUserImportJobResponseSchema = Type.Object(
  {
    UserImportJob: Type.Optional(
      Type.Intersect([
        UserImportJobTypeSchema,
        Type.Any({ description: 'The job object that represents the user import job.' }),
      ]),
    ),
  },
  {
    ref: 'StopUserImportJobResponse',
    description:
      'Represents the response from the server to the request to stop the user import job.',
  },
)

export type StopUserImportJobResponse = Static<typeof StopUserImportJobResponseSchema>

export const StopUserImportJobRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description: 'The user pool ID for the user pool that the users are being imported into.',
      }),
    ]),
    JobId: Type.Intersect([
      UserImportJobIdTypeSchema,
      Type.Any({ description: 'The job ID for the user import job.' }),
    ]),
  },
  {
    ref: 'StopUserImportJobRequest',
    description: 'Represents the request to stop the user import job.',
  },
)

export type StopUserImportJobRequest = Static<typeof StopUserImportJobRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the user pool to assign the tags to.',
      }),
    ]),
    Tags: Type.Intersect([
      UserPoolTagsTypeSchema,
      Type.Any({ description: 'The tags to assign to the user pool.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = Type.String({ ref: 'TagKeysType', minLength: 1, maxLength: 128 })

export type TagKeysType = Static<typeof TagKeysTypeSchema>

export const UserPoolTagsListTypeSchema = Type.Array(TagKeysTypeSchema, {
  ref: 'UserPoolTagsListType',
})

export type UserPoolTagsListType = Static<typeof UserPoolTagsListTypeSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      }),
    ]),
    TagKeys: Type.Intersect([
      UserPoolTagsListTypeSchema,
      Type.Any({ description: 'The keys of the tags to remove from the user pool.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAuthEventFeedbackResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAuthEventFeedbackResponse' },
)

export type UpdateAuthEventFeedbackResponse = Static<typeof UpdateAuthEventFeedbackResponseSchema>

export const UpdateAuthEventFeedbackRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    Username: Type.Intersect([
      UsernameTypeSchema,
      Type.Any({ description: 'The user pool username.' }),
    ]),
    EventId: Type.Intersect([EventIdTypeSchema, Type.Any({ description: 'The event ID.' })]),
    FeedbackToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({ description: 'The feedback token.' }),
    ]),
    FeedbackValue: Type.Intersect([
      FeedbackValueTypeSchema,
      Type.Any({
        description:
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      }),
    ]),
  },
  { ref: 'UpdateAuthEventFeedbackRequest' },
)

export type UpdateAuthEventFeedbackRequest = Static<typeof UpdateAuthEventFeedbackRequestSchema>

export const UpdateDeviceStatusResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateDeviceStatusResponse',
    description: 'The response to the request to update the device status.',
  },
)

export type UpdateDeviceStatusResponse = Static<typeof UpdateDeviceStatusResponseSchema>

export const UpdateDeviceStatusRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose device status you want to update.',
      }),
    ]),
    DeviceKey: Type.Intersect([DeviceKeyTypeSchema, Type.Any({ description: 'The device key.' })]),
    DeviceRememberedStatus: Type.Optional(
      Type.Intersect([
        DeviceRememberedStatusTypeSchema,
        Type.Any({ description: 'The status of whether a device is remembered.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateDeviceStatusRequest',
    description: 'Represents the request to update the device status.',
  },
)

export type UpdateDeviceStatusRequest = Static<typeof UpdateDeviceStatusRequestSchema>

export const UpdateGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupTypeSchema,
        Type.Any({ description: 'The group object for the group.' }),
      ]),
    ),
  },
  { ref: 'UpdateGroupResponse' },
)

export type UpdateGroupResponse = Static<typeof UpdateGroupResponseSchema>

export const UpdateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The name of the group.' }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'A string containing the new description of the group.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The new role Amazon Resource Name (ARN) for the group. This is used for setting the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims in the token.',
        }),
      ]),
    ),
    Precedence: Type.Optional(
      Type.Intersect([
        PrecedenceTypeSchema,
        Type.Any({
          description:
            'The new precedence value for the group. For more information about this parameter, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_CreateGroup.html">CreateGroup</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupRequest' },
)

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateIdentityProviderResponseSchema = Type.Object(
  {
    IdentityProvider: Type.Intersect([
      IdentityProviderTypeSchema,
      Type.Any({ description: 'The identity provider details.' }),
    ]),
  },
  { ref: 'UpdateIdentityProviderResponse' },
)

export type UpdateIdentityProviderResponse = Static<typeof UpdateIdentityProviderResponseSchema>

export const UpdateIdentityProviderRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID.' }),
    ]),
    ProviderName: Type.Intersect([
      ProviderNameTypeSchema,
      Type.Any({ description: 'The IdP name.' }),
    ]),
    ProviderDetails: Type.Optional(
      Type.Intersect([
        ProviderDetailsTypeSchema,
        Type.Any({
          description:
            'The IdP details to be updated, such as <code>MetadataURL</code> and <code>MetadataFile</code>.',
        }),
      ]),
    ),
    AttributeMapping: Type.Optional(
      Type.Intersect([
        AttributeMappingTypeSchema,
        Type.Any({ description: 'The IdP attribute mapping to be changed.' }),
      ]),
    ),
    IdpIdentifiers: Type.Optional(
      Type.Intersect([
        IdpIdentifiersListTypeSchema,
        Type.Any({ description: 'A list of IdP identifiers.' }),
      ]),
    ),
  },
  { ref: 'UpdateIdentityProviderRequest' },
)

export type UpdateIdentityProviderRequest = Static<typeof UpdateIdentityProviderRequestSchema>

export const UpdateResourceServerResponseSchema = Type.Object(
  {
    ResourceServer: Type.Intersect([
      ResourceServerTypeSchema,
      Type.Any({ description: 'The resource server.' }),
    ]),
  },
  { ref: 'UpdateResourceServerResponse' },
)

export type UpdateResourceServerResponse = Static<typeof UpdateResourceServerResponseSchema>

export const UpdateResourceServerRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool.' }),
    ]),
    Identifier: Type.Intersect([
      ResourceServerIdentifierTypeSchema,
      Type.Any({ description: 'The identifier for the resource server.' }),
    ]),
    Name: Type.Intersect([
      ResourceServerNameTypeSchema,
      Type.Any({ description: 'The name of the resource server.' }),
    ]),
    Scopes: Type.Optional(
      Type.Intersect([
        ResourceServerScopeListTypeSchema,
        Type.Any({ description: 'The scope values to be set for the resource server.' }),
      ]),
    ),
  },
  { ref: 'UpdateResourceServerRequest' },
)

export type UpdateResourceServerRequest = Static<typeof UpdateResourceServerRequestSchema>

export const CodeDeliveryDetailsListTypeSchema = Type.Array(CodeDeliveryDetailsTypeSchema, {
  ref: 'CodeDeliveryDetailsListType',
})

export type CodeDeliveryDetailsListType = Static<typeof CodeDeliveryDetailsListTypeSchema>

export const UpdateUserAttributesResponseSchema = Type.Object(
  {
    CodeDeliveryDetailsList: Type.Optional(
      Type.Intersect([
        CodeDeliveryDetailsListTypeSchema,
        Type.Any({
          description:
            'The code delivery details list from the server for the request to update user attributes.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUserAttributesResponse',
    description:
      'Represents the response from the server for the request to update user attributes.',
  },
)

export type UpdateUserAttributesResponse = Static<typeof UpdateUserAttributesResponseSchema>

export const UpdateUserAttributesRequestSchema = Type.Object(
  {
    UserAttributes: Type.Intersect([
      AttributeListTypeSchema,
      Type.Any({
        description:
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If you have set an attribute to require verification before Amazon Cognito updates its value, this request doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p>',
      }),
    ]),
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose user attributes you want to update.',
      }),
    ]),
    ClientMetadata: Type.Optional(
      Type.Intersect([
        ClientMetadataTypeSchema,
        Type.Any({
          description:
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action initiates. </p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the UpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your UpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUserAttributesRequest',
    description: 'Represents the request to update user attributes.',
  },
)

export type UpdateUserAttributesRequest = Static<typeof UpdateUserAttributesRequestSchema>

export const UpdateUserPoolResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateUserPoolResponse',
    description:
      'Represents the response from the server when you make a request to update the user pool.',
  },
)

export type UpdateUserPoolResponse = Static<typeof UpdateUserPoolResponseSchema>

export const UpdateUserPoolRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({ description: 'The user pool ID for the user pool you want to update.' }),
    ]),
    Policies: Type.Optional(
      Type.Intersect([
        UserPoolPolicyTypeSchema,
        Type.Any({
          description: 'A container with the policies you want to update in a user pool.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionTypeSchema,
        Type.Any({
          description:
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
        }),
      ]),
    ),
    LambdaConfig: Type.Optional(
      Type.Intersect([
        LambdaConfigTypeSchema,
        Type.Any({
          description:
            'The Lambda configuration information from the request to update the user pool.',
        }),
      ]),
    ),
    AutoVerifiedAttributes: Type.Optional(
      Type.Intersect([
        VerifiedAttributesListTypeSchema,
        Type.Any({
          description:
            'The attributes that are automatically verified when Amazon Cognito requests to update user pools.',
        }),
      ]),
    ),
    SmsVerificationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationMessage: Type.Optional(
      Type.Intersect([
        EmailVerificationMessageTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    EmailVerificationSubject: Type.Optional(
      Type.Intersect([
        EmailVerificationSubjectTypeSchema,
        Type.Any({
          description:
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
        }),
      ]),
    ),
    VerificationMessageTemplate: Type.Optional(
      Type.Intersect([
        VerificationMessageTemplateTypeSchema,
        Type.Any({ description: 'The template for verification messages.' }),
      ]),
    ),
    SmsAuthenticationMessage: Type.Optional(
      Type.Intersect([
        SmsVerificationMessageTypeSchema,
        Type.Any({ description: 'The contents of the SMS authentication message.' }),
      ]),
    ),
    UserAttributeUpdateSettings: Type.Optional(
      Type.Intersect([
        UserAttributeUpdateSettingsTypeSchema,
        Type.Any({
          description:
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
        }),
      ]),
    ),
    MfaConfiguration: Type.Optional(
      Type.Intersect([
        UserPoolMfaTypeSchema,
        Type.Any({
          description:
            '<p>Possible values include:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren\'t required and can\'t be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify ON when you\'re initially creating a user pool. You can use the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserPoolMfaConfig.html">SetUserPoolMfaConfig</a> API operation to turn MFA "ON" for existing user pools. </p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>',
        }),
      ]),
    ),
    DeviceConfiguration: Type.Optional(
      Type.Intersect([
        DeviceConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
        }),
      ]),
    ),
    EmailConfiguration: Type.Optional(
      Type.Intersect([
        EmailConfigurationTypeSchema,
        Type.Any({
          description:
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for email invitation and verification messages from your user pool.',
        }),
      ]),
    ),
    SmsConfiguration: Type.Optional(
      Type.Intersect([
        SmsConfigurationTypeSchema,
        Type.Any({
          description:
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
        }),
      ]),
    ),
    UserPoolTags: Type.Optional(
      Type.Intersect([
        UserPoolTagsTypeSchema,
        Type.Any({
          description:
            'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
        }),
      ]),
    ),
    AdminCreateUserConfig: Type.Optional(
      Type.Intersect([
        AdminCreateUserConfigTypeSchema,
        Type.Any({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      ]),
    ),
    UserPoolAddOns: Type.Optional(
      Type.Intersect([
        UserPoolAddOnsTypeSchema,
        Type.Any({
          description:
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
        }),
      ]),
    ),
    AccountRecoverySetting: Type.Optional(
      Type.Intersect([
        AccountRecoverySettingTypeSchema,
        Type.Any({
          description:
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserPoolRequest', description: 'Represents the request to update the user pool.' },
)

export type UpdateUserPoolRequest = Static<typeof UpdateUserPoolRequestSchema>

export const UpdateUserPoolClientResponseSchema = Type.Object(
  {
    UserPoolClient: Type.Optional(
      Type.Intersect([
        UserPoolClientTypeSchema,
        Type.Any({
          description:
            'The user pool client value from the response from the server when you request to update the user pool client.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUserPoolClientResponse',
    description:
      'Represents the response from the server to the request to update the user pool client.',
  },
)

export type UpdateUserPoolClientResponse = Static<typeof UpdateUserPoolClientResponseSchema>

export const UpdateUserPoolClientRequestSchema = Type.Object(
  {
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          'The user pool ID for the user pool where you want to update the user pool client.',
      }),
    ]),
    ClientId: Type.Intersect([
      ClientIdTypeSchema,
      Type.Any({ description: 'The ID of the client associated with the user pool.' }),
    ]),
    ClientName: Type.Optional(
      Type.Intersect([
        ClientNameTypeSchema,
        Type.Any({ description: 'The client name from the update user pool client request.' }),
      ]),
    ),
    RefreshTokenValidity: Type.Optional(
      Type.Intersect([
        RefreshTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
        }),
      ]),
    ),
    AccessTokenValidity: Type.Optional(
      Type.Intersect([
        AccessTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    IdTokenValidity: Type.Optional(
      Type.Intersect([
        IdTokenValidityTypeSchema,
        Type.Any({
          description:
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
        }),
      ]),
    ),
    TokenValidityUnits: Type.Optional(
      Type.Intersect([
        TokenValidityUnitsTypeSchema,
        Type.Any({
          description:
            'The time units you use when you set the duration of ID, access, and refresh tokens. The default unit for RefreshToken is days, and the default for ID and access tokens is hours.',
        }),
      ]),
    ),
    ReadAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({ description: 'The read-only attributes of the user pool.' }),
      ]),
    ),
    WriteAttributes: Type.Optional(
      Type.Intersect([
        ClientPermissionListTypeSchema,
        Type.Any({ description: 'The writeable attributes of the user pool.' }),
      ]),
    ),
    ExplicitAuthFlows: Type.Optional(
      Type.Intersect([
        ExplicitAuthFlowsListTypeSchema,
        Type.Any({
          description:
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
        }),
      ]),
    ),
    SupportedIdentityProviders: Type.Optional(
      Type.Intersect([
        SupportedIdentityProvidersListTypeSchema,
        Type.Any({
          description:
            'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
        }),
      ]),
    ),
    CallbackURLs: Type.Optional(
      Type.Intersect([
        CallbackURLsListTypeSchema,
        Type.Any({
          description:
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
        }),
      ]),
    ),
    LogoutURLs: Type.Optional(
      Type.Intersect([
        LogoutURLsListTypeSchema,
        Type.Any({ description: 'A list of allowed logout URLs for the IdPs.' }),
      ]),
    ),
    DefaultRedirectURI: Type.Optional(
      Type.Intersect([
        RedirectUrlTypeSchema,
        Type.Any({
          description:
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for <code>http://localhost</code> for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
        }),
      ]),
    ),
    AllowedOAuthFlows: Type.Optional(
      Type.Intersect([
        OAuthFlowsTypeSchema,
        Type.Any({
          description:
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
        }),
      ]),
    ),
    AllowedOAuthScopes: Type.Optional(
      Type.Intersect([
        ScopeListTypeSchema,
        Type.Any({
          description:
            'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
        }),
      ]),
    ),
    AllowedOAuthFlowsUserPoolClient: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
        }),
      ]),
    ),
    AnalyticsConfiguration: Type.Optional(
      Type.Intersect([
        AnalyticsConfigurationTypeSchema,
        Type.Any({
          description:
            "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for this user pool.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
        }),
      ]),
    ),
    PreventUserExistenceErrors: Type.Optional(
      Type.Intersect([
        PreventUserExistenceErrorTypesSchema,
        Type.Any({
          description:
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
        }),
      ]),
    ),
    EnableTokenRevocation: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            'Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
        }),
      ]),
    ),
    EnablePropagateAdditionalUserContextData: Type.Optional(
      Type.Intersect([
        WrappedBooleanTypeSchema,
        Type.Any({
          description:
            'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
        }),
      ]),
    ),
    AuthSessionValidity: Type.Optional(
      Type.Intersect([
        AuthSessionValidityTypeSchema,
        Type.Any({
          description:
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUserPoolClientRequest',
    description: 'Represents the request to update the user pool client.',
  },
)

export type UpdateUserPoolClientRequest = Static<typeof UpdateUserPoolClientRequestSchema>

export const UpdateUserPoolDomainResponseSchema = Type.Object(
  {
    CloudFrontDomain: Type.Optional(
      Type.Intersect([
        DomainTypeSchema,
        Type.Any({
          description:
            'The Amazon CloudFront endpoint that Amazon Cognito set up when you added the custom domain to your user pool.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserPoolDomainResponse', description: 'The UpdateUserPoolDomain response output.' },
)

export type UpdateUserPoolDomainResponse = Static<typeof UpdateUserPoolDomainResponseSchema>

export const UpdateUserPoolDomainRequestSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainTypeSchema,
      Type.Any({
        description:
          "<p>The domain name for the custom domain that hosts the sign-up and sign-in pages for your application. One example might be <code>auth.example.com</code>. </p> <p>This string can include only lowercase letters, numbers, and hyphens. Don't use a hyphen for the first or last character. Use periods to separate subdomain names.</p>",
      }),
    ]),
    UserPoolId: Type.Intersect([
      UserPoolIdTypeSchema,
      Type.Any({
        description:
          "The ID of the user pool that is associated with the custom domain whose certificate you're updating.",
      }),
    ]),
    CustomDomainConfig: Type.Intersect([
      CustomDomainConfigTypeSchema,
      Type.Any({
        description:
          'The configuration for a custom domain that hosts the sign-up and sign-in pages for your application. Use this object to specify an SSL certificate that is managed by ACM.',
      }),
    ]),
  },
  { ref: 'UpdateUserPoolDomainRequest', description: 'The UpdateUserPoolDomain request input.' },
)

export type UpdateUserPoolDomainRequest = Static<typeof UpdateUserPoolDomainRequestSchema>

export const VerifySoftwareTokenResponseTypeSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('ERROR')],
  { ref: 'VerifySoftwareTokenResponseType' },
)

export type VerifySoftwareTokenResponseType = Static<typeof VerifySoftwareTokenResponseTypeSchema>

export const VerifySoftwareTokenResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        VerifySoftwareTokenResponseTypeSchema,
        Type.Any({ description: 'The status of the verify software token.' }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service.',
        }),
      ]),
    ),
  },
  { ref: 'VerifySoftwareTokenResponse' },
)

export type VerifySoftwareTokenResponse = Static<typeof VerifySoftwareTokenResponseSchema>

export const SoftwareTokenMFAUserCodeTypeSchema = Type.String({
  ref: 'SoftwareTokenMFAUserCodeType',
  pattern: '[0-9]+',
  minLength: 6,
  maxLength: 6,
})

export type SoftwareTokenMFAUserCodeType = Static<typeof SoftwareTokenMFAUserCodeTypeSchema>

export const VerifySoftwareTokenRequestSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        TokenModelTypeSchema,
        Type.Any({
          description:
            'A valid access token that Amazon Cognito issued to the user whose software token you want to verify.',
        }),
      ]),
    ),
    Session: Type.Optional(
      Type.Intersect([
        SessionTypeSchema,
        Type.Any({
          description:
            'The session that should be passed both ways in challenge-response calls to the service.',
        }),
      ]),
    ),
    UserCode: Type.Intersect([
      SoftwareTokenMFAUserCodeTypeSchema,
      Type.Any({
        description:
          'The one- time password computed using the secret code returned by <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AssociateSoftwareToken.html">AssociateSoftwareToken</a>.',
      }),
    ]),
    FriendlyDeviceName: Type.Optional(
      Type.Intersect([StringTypeSchema, Type.Any({ description: 'The friendly device name.' })]),
    ),
  },
  { ref: 'VerifySoftwareTokenRequest' },
)

export type VerifySoftwareTokenRequest = Static<typeof VerifySoftwareTokenRequestSchema>

export const EnableSoftwareTokenMFAExceptionSchema = Type.Any({
  ref: 'EnableSoftwareTokenMFAException',
})

export type EnableSoftwareTokenMFAException = Static<typeof EnableSoftwareTokenMFAExceptionSchema>

export const VerifyUserAttributeResponseSchema = Type.Object(
  {},
  {
    ref: 'VerifyUserAttributeResponse',
    description:
      'A container representing the response from the server from the request to verify user attributes.',
  },
)

export type VerifyUserAttributeResponse = Static<typeof VerifyUserAttributeResponseSchema>

export const VerifyUserAttributeRequestSchema = Type.Object(
  {
    AccessToken: Type.Intersect([
      TokenModelTypeSchema,
      Type.Any({
        description:
          'A valid access token that Amazon Cognito issued to the user whose user attributes you want to verify.',
      }),
    ]),
    AttributeName: Type.Intersect([
      AttributeNameTypeSchema,
      Type.Any({ description: 'The attribute name in the request to verify user attributes.' }),
    ]),
    Code: Type.Intersect([
      ConfirmationCodeTypeSchema,
      Type.Any({ description: 'The verification code in the request to verify user attributes.' }),
    ]),
  },
  {
    ref: 'VerifyUserAttributeRequest',
    description: 'Represents the request to verify user attributes.',
  },
)

export type VerifyUserAttributeRequest = Static<typeof VerifyUserAttributeRequestSchema>

export const AttributeMappingKeyTypeSchema = Type.String({
  ref: 'AttributeMappingKeyType',
  minLength: 1,
  maxLength: 32,
})

export type AttributeMappingKeyType = Static<typeof AttributeMappingKeyTypeSchema>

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
