import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddCustomAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server for the request to add custom attributes.',
  })

export type AddCustomAttributesResponse = z.infer<typeof AddCustomAttributesResponseSchema>

export const UserPoolIdTypeSchema = z
  .string()
  .regex(/[\w-]+_[0-9a-zA-Z]+/)
  .min(1)
  .max(55)

export type UserPoolIdType = z.infer<typeof UserPoolIdTypeSchema>

export const CustomAttributeNameTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(20)

export type CustomAttributeNameType = z.infer<typeof CustomAttributeNameTypeSchema>

export const AttributeDataTypeSchema = z.enum(['String', 'Number', 'DateTime', 'Boolean'])

export type AttributeDataType = z.infer<typeof AttributeDataTypeSchema>

export const BooleanTypeSchema = z.boolean()

export type BooleanType = z.infer<typeof BooleanTypeSchema>

export const StringTypeSchema = z.string().min(0).max(131072)

export type StringType = z.infer<typeof StringTypeSchema>

export const NumberAttributeConstraintsTypeSchema = z
  .object({
    MinValue: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description: 'The minimum value of an attribute that is of the number data type.',
          }),
      )
      .exactOptional(),
    MaxValue: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description: 'The maximum value of an attribute that is of the number data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The minimum and maximum values of an attribute that is of the number data type.',
  })

export type NumberAttributeConstraintsType = z.infer<typeof NumberAttributeConstraintsTypeSchema>

export const StringAttributeConstraintsTypeSchema = z
  .object({
    MinLength: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The minimum length.' }))
      .exactOptional(),
    MaxLength: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The maximum length.' }))
      .exactOptional(),
  })
  .meta({ description: 'The constraints associated with a string attribute.' })

export type StringAttributeConstraintsType = z.infer<typeof StringAttributeConstraintsTypeSchema>

export const SchemaAttributeTypeSchema = z
  .object({
    Name: z
      .intersection(
        CustomAttributeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of your user pool attribute, for example <code>username</code> or <code>custom:costcenter</code>.',
          }),
      )
      .exactOptional(),
    AttributeDataType: z
      .intersection(
        AttributeDataTypeSchema,
        z.any().meta({ description: 'The data format of the values for your attribute.' }),
      )
      .exactOptional(),
    DeveloperOnlyAttribute: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>You should use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserPoolClientType.html#CognitoUserPools-Type-UserPoolClientType-WriteAttributes">WriteAttributes</a> in the user pool client to control how attributes can be mutated for new use cases instead of using <code>DeveloperOnlyAttribute</code>.</p> </note> <p>Specifies whether the attribute type is developer only. This attribute can only be modified by an administrator. Users won\'t be able to modify this attribute using their access token. For example, <code>DeveloperOnlyAttribute</code> can be modified using AdminUpdateUserAttributes but can\'t be updated using UpdateUserAttributes.</p>',
          }),
      )
      .exactOptional(),
    Mutable: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the value of the attribute can be changed.</p> <p>Any user pool attribute whose value you map from an IdP attribute must be mutable, with a parameter value of <code>true</code>. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If an attribute is immutable, Amazon Cognito throws an error when it attempts to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying Identity Provider Attribute Mappings for Your User Pool</a>.</p>',
          }),
      )
      .exactOptional(),
    Required: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether a user pool attribute is required. If the attribute is required and the user doesn't provide a value, registration or sign-in will fail.",
          }),
      )
      .exactOptional(),
    NumberAttributeConstraints: z
      .intersection(
        NumberAttributeConstraintsTypeSchema,
        z
          .any()
          .meta({ description: 'Specifies the constraints for an attribute of the number type.' }),
      )
      .exactOptional(),
    StringAttributeConstraints: z
      .intersection(
        StringAttributeConstraintsTypeSchema,
        z
          .any()
          .meta({ description: 'Specifies the constraints for an attribute of the string type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
  })

export type SchemaAttributeType = z.infer<typeof SchemaAttributeTypeSchema>

export const CustomAttributesListTypeSchema = z.array(SchemaAttributeTypeSchema).min(1).max(25)

export type CustomAttributesListType = z.infer<typeof CustomAttributesListTypeSchema>

export const AddCustomAttributesRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to add custom attributes.',
        }),
    ),
    CustomAttributes: z.intersection(
      CustomAttributesListTypeSchema,
      z.any().meta({ description: 'An array of custom attributes, such as Mutable and Name.' }),
    ),
  })
  .meta({ description: 'Represents the request to add custom attributes.' })

export type AddCustomAttributesRequest = z.infer<typeof AddCustomAttributesRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const UserImportInProgressExceptionSchema = z.any()

export type UserImportInProgressException = z.infer<typeof UserImportInProgressExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const UsernameTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(128)

export type UsernameType = z.infer<typeof UsernameTypeSchema>

export const GroupNameTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(128)

export type GroupNameType = z.infer<typeof GroupNameTypeSchema>

export const AdminAddUserToGroupRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The username for the user.' }),
  ),
  GroupName: z.intersection(GroupNameTypeSchema, z.any().meta({ description: 'The group name.' })),
})

export type AdminAddUserToGroupRequest = z.infer<typeof AdminAddUserToGroupRequestSchema>

export const UserNotFoundExceptionSchema = z.any()

export type UserNotFoundException = z.infer<typeof UserNotFoundExceptionSchema>

export const AdminConfirmSignUpResponseSchema = z
  .object({})
  .meta({
    description: 'Represents the response from the server for the request to confirm registration.',
  })

export type AdminConfirmSignUpResponse = z.infer<typeof AdminConfirmSignUpResponseSchema>

export const ClientMetadataTypeSchema = z.record(z.string(), StringTypeSchema)

export type ClientMetadataType = z.infer<typeof ClientMetadataTypeSchema>

export const AdminConfirmSignUpRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({ description: 'The user pool ID for which you want to confirm user registration.' }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({ description: 'The user name for which you want to confirm user registration.' }),
    ),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>If your user pool configuration includes triggers, the AdminConfirmSignUp API action invokes the Lambda function that is specified for the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. In this payload, the <code>clientMetadata</code> attribute provides the data that you assigned to the ClientMetadata parameter in your AdminConfirmSignUp request. In your function code in Lambda, you can process the ClientMetadata value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Confirm a user's registration as a user pool administrator." })

export type AdminConfirmSignUpRequest = z.infer<typeof AdminConfirmSignUpRequestSchema>

export const UnexpectedLambdaExceptionSchema = z.any()

export type UnexpectedLambdaException = z.infer<typeof UnexpectedLambdaExceptionSchema>

export const UserLambdaValidationExceptionSchema = z.any()

export type UserLambdaValidationException = z.infer<typeof UserLambdaValidationExceptionSchema>

export const TooManyFailedAttemptsExceptionSchema = z.any()

export type TooManyFailedAttemptsException = z.infer<typeof TooManyFailedAttemptsExceptionSchema>

export const InvalidLambdaResponseExceptionSchema = z.any()

export type InvalidLambdaResponseException = z.infer<typeof InvalidLambdaResponseExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AttributeNameTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(32)

export type AttributeNameType = z.infer<typeof AttributeNameTypeSchema>

export const AttributeValueTypeSchema = z.string().max(2048)

export type AttributeValueType = z.infer<typeof AttributeValueTypeSchema>

export const AttributeTypeSchema = z
  .object({
    Name: z.intersection(
      AttributeNameTypeSchema,
      z.any().meta({ description: 'The name of the attribute.' }),
    ),
    Value: z
      .intersection(
        AttributeValueTypeSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies whether the attribute is standard or custom.' })

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const AttributeListTypeSchema = z.array(AttributeTypeSchema)

export type AttributeListType = z.infer<typeof AttributeListTypeSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true })

export type DateType = z.infer<typeof DateTypeSchema>

export const UserStatusTypeSchema = z.enum([
  'UNCONFIRMED',
  'CONFIRMED',
  'ARCHIVED',
  'COMPROMISED',
  'UNKNOWN',
  'RESET_REQUIRED',
  'FORCE_CHANGE_PASSWORD',
])

export type UserStatusType = z.infer<typeof UserStatusTypeSchema>

export const DeliveryMediumTypeSchema = z.enum(['SMS', 'EMAIL'])

export type DeliveryMediumType = z.infer<typeof DeliveryMediumTypeSchema>

export const MFAOptionTypeSchema = z
  .object({
    DeliveryMedium: z
      .intersection(
        DeliveryMediumTypeSchema,
        z
          .any()
          .meta({
            description:
              'The delivery medium to send the MFA code. You can use this parameter to set only the <code>SMS</code> delivery medium value.',
          }),
      )
      .exactOptional(),
    AttributeName: z
      .intersection(
        AttributeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The attribute name of the MFA option type. The only valid value is <code>phone_number</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <i>This data type is no longer supported.</i> Applies only to SMS multi-factor authentication (MFA) configurations. Does not apply to time-based one-time password (TOTP) software token MFA configurations.',
  })

export type MFAOptionType = z.infer<typeof MFAOptionTypeSchema>

export const MFAOptionListTypeSchema = z.array(MFAOptionTypeSchema)

export type MFAOptionListType = z.infer<typeof MFAOptionListTypeSchema>

export const UserTypeSchema = z
  .object({
    Username: z
      .intersection(
        UsernameTypeSchema,
        z.any().meta({ description: 'The user name of the user you want to describe.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributeListTypeSchema,
        z
          .any()
          .meta({ description: 'A container with information about the user type attributes.' }),
      )
      .exactOptional(),
    UserCreateDate: z
      .intersection(DateTypeSchema, z.any().meta({ description: 'The creation date of the user.' }))
      .exactOptional(),
    UserLastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanTypeSchema,
        z.any().meta({ description: 'Specifies whether the user is enabled.' }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user status. This can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>EXTERNAL_PROVIDER - User signed in with a third-party IdP.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    MFAOptions: z
      .intersection(
        MFAOptionListTypeSchema,
        z.any().meta({ description: 'The MFA options for the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A user profile in a Amazon Cognito user pool.' })

export type UserType = z.infer<typeof UserTypeSchema>

export const AdminCreateUserResponseSchema = z
  .object({
    User: z
      .intersection(UserTypeSchema, z.any().meta({ description: 'The newly created user.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the response from the server to the request to create the user.',
  })

export type AdminCreateUserResponse = z.infer<typeof AdminCreateUserResponseSchema>

export const PasswordTypeSchema = z.string().regex(/[\S]+/).max(256)

export type PasswordType = z.infer<typeof PasswordTypeSchema>

export const ForceAliasCreationSchema = z.boolean()

export type ForceAliasCreation = z.infer<typeof ForceAliasCreationSchema>

export const MessageActionTypeSchema = z.enum(['RESEND', 'SUPPRESS'])

export type MessageActionType = z.infer<typeof MessageActionTypeSchema>

export const DeliveryMediumListTypeSchema = z.array(DeliveryMediumTypeSchema)

export type DeliveryMediumListType = z.infer<typeof DeliveryMediumListTypeSchema>

export const AdminCreateUserRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool where the user will be created.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description:
            "The username for the user. Must be unique within the user pool. Must be a UTF-8 string between 1 and 128 characters. After the user is created, the username can't be changed.",
        }),
    ),
    UserAttributes: z
      .intersection(
        AttributeListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of name-value pairs that contain user attributes and attribute values to be set for the user to be created. You can create a user without specifying any attributes other than <code>Username</code>. However, any attributes that you specify as required (when creating a user pool or in the <b>Attributes</b> tab of the console) either you should supply (in your call to <code>AdminCreateUser</code>) or the user should supply (when they sign up in response to your welcome message).</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>To send a message inviting the user to sign up, you must specify the user\'s email address or phone number. You can do this in your call to AdminCreateUser or in the <b>Users</b> tab of the Amazon Cognito console for managing your user pools.</p> <p>In your call to <code>AdminCreateUser</code>, you can set the <code>email_verified</code> attribute to <code>True</code>, and you can set the <code>phone_number_verified</code> attribute to <code>True</code>. You can also do this by calling <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a>.</p> <ul> <li> <p> <b>email</b>: The email address of the user to whom the message that contains the code and username will be sent. Required if the <code>email_verified</code> attribute is set to <code>True</code>, or if <code>"EMAIL"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> <li> <p> <b>phone_number</b>: The phone number of the user to whom the message that contains the code and username will be sent. Required if the <code>phone_number_verified</code> attribute is set to <code>True</code>, or if <code>"SMS"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ValidationData: z
      .intersection(
        AttributeListTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user's validation data. This is an array of name-value pairs that contain user attributes and attribute values that you can use for custom validation, such as restricting the types of user accounts that can be registered. For example, you might choose to allow or disallow user sign-up based on the user's domain.</p> <p>To configure custom validation, you must create a Pre Sign-up Lambda trigger for the user pool as described in the Amazon Cognito Developer Guide. The Lambda trigger receives the validation data and uses it in the validation process.</p> <p>The user's validation data isn't persisted.</p>",
          }),
      )
      .exactOptional(),
    TemporaryPassword: z
      .intersection(
        PasswordTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user's temporary password. This password must conform to the password policy that you specified when you created the user pool.</p> <p>The temporary password is valid only once. To complete the Admin Create User flow, the user must enter the temporary password in the sign-in page, along with a new password to be used in all future sign-ins.</p> <p>This parameter isn't required. If you don't specify a value, Amazon Cognito generates one for you.</p> <p>The temporary password can only be used until the user account expiration limit that you set for your user pool. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again and specify <code>RESEND</code> for the <code>MessageAction</code> parameter.</p>",
          }),
      )
      .exactOptional(),
    ForceAliasCreation: z
      .intersection(
        ForceAliasCreationSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter is used only if the <code>phone_number_verified</code> or <code>email_verified</code> attribute is set to <code>True</code>. Otherwise, it is ignored.</p> <p>If this parameter is set to <code>True</code> and the phone number or email address specified in the UserAttributes parameter already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user. The previous user will no longer be able to log in using that alias.</p> <p>If this parameter is set to <code>False</code>, the API throws an <code>AliasExistsException</code> error if the alias already exists. The default value is <code>False</code>.</p>',
          }),
      )
      .exactOptional(),
    MessageAction: z
      .intersection(
        MessageActionTypeSchema,
        z
          .any()
          .meta({
            description:
              "Set to <code>RESEND</code> to resend the invitation message to a user that already exists and reset the expiration limit on the user's account. Set to <code>SUPPRESS</code> to suppress sending the message. You can specify only one value.",
          }),
      )
      .exactOptional(),
    DesiredDeliveryMediums: z
      .intersection(
        DeliveryMediumListTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify <code>"EMAIL"</code> if email will be used to send the welcome message. Specify <code>"SMS"</code> if the phone number will be used. The default value is <code>"SMS"</code>. You can specify more than one value.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminCreateUser API action, Amazon Cognito invokes the function that is assigned to the <i>pre sign-up</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminCreateUser request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to create a user in the specified user pool.' })

export type AdminCreateUserRequest = z.infer<typeof AdminCreateUserRequestSchema>

export const UsernameExistsExceptionSchema = z.any()

export type UsernameExistsException = z.infer<typeof UsernameExistsExceptionSchema>

export const InvalidPasswordExceptionSchema = z.any()

export type InvalidPasswordException = z.infer<typeof InvalidPasswordExceptionSchema>

export const CodeDeliveryFailureExceptionSchema = z.any()

export type CodeDeliveryFailureException = z.infer<typeof CodeDeliveryFailureExceptionSchema>

export const PreconditionNotMetExceptionSchema = z.any()

export type PreconditionNotMetException = z.infer<typeof PreconditionNotMetExceptionSchema>

export const InvalidSmsRoleAccessPolicyExceptionSchema = z.any()

export type InvalidSmsRoleAccessPolicyException = z.infer<
  typeof InvalidSmsRoleAccessPolicyExceptionSchema
>

export const InvalidSmsRoleTrustRelationshipExceptionSchema = z.any()

export type InvalidSmsRoleTrustRelationshipException = z.infer<
  typeof InvalidSmsRoleTrustRelationshipExceptionSchema
>

export const UnsupportedUserStateExceptionSchema = z.any()

export type UnsupportedUserStateException = z.infer<typeof UnsupportedUserStateExceptionSchema>

export const AdminDeleteUserRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool where you want to delete the user.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user you want to delete.' }),
    ),
  })
  .meta({ description: 'Represents the request to delete a user as an administrator.' })

export type AdminDeleteUserRequest = z.infer<typeof AdminDeleteUserRequestSchema>

export const AdminDeleteUserAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response received from the server for a request to delete user attributes.',
  })

export type AdminDeleteUserAttributesResponse = z.infer<
  typeof AdminDeleteUserAttributesResponseSchema
>

export const AttributeNameListTypeSchema = z.array(AttributeNameTypeSchema)

export type AttributeNameListType = z.infer<typeof AttributeNameListTypeSchema>

export const AdminDeleteUserAttributesRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to delete user attributes.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description: 'The user name of the user from which you would like to delete attributes.',
        }),
    ),
    UserAttributeNames: z.intersection(
      AttributeNameListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
        }),
    ),
  })
  .meta({ description: 'Represents the request to delete user attributes as an administrator.' })

export type AdminDeleteUserAttributesRequest = z.infer<
  typeof AdminDeleteUserAttributesRequestSchema
>

export const AdminDisableProviderForUserResponseSchema = z.object({})

export type AdminDisableProviderForUserResponse = z.infer<
  typeof AdminDisableProviderForUserResponseSchema
>

export const ProviderNameTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(32)

export type ProviderNameType = z.infer<typeof ProviderNameTypeSchema>

export const ProviderUserIdentifierTypeSchema = z
  .object({
    ProviderName: z
      .intersection(
        ProviderNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provider, such as Facebook, Google, or Login with Amazon.',
          }),
      )
      .exactOptional(),
    ProviderAttributeName: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provider attribute to link to, such as <code>NameID</code>.',
          }),
      )
      .exactOptional(),
    ProviderAttributeValue: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The value of the provider attribute to link to, such as <code>xxxxx_account</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for information about an IdP for a user pool.' })

export type ProviderUserIdentifierType = z.infer<typeof ProviderUserIdentifierTypeSchema>

export const AdminDisableProviderForUserRequestSchema = z.object({
  UserPoolId: z.intersection(
    StringTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  User: z.intersection(
    ProviderUserIdentifierTypeSchema,
    z.any().meta({ description: 'The user to be disabled.' }),
  ),
})

export type AdminDisableProviderForUserRequest = z.infer<
  typeof AdminDisableProviderForUserRequestSchema
>

export const AliasExistsExceptionSchema = z.any()

export type AliasExistsException = z.infer<typeof AliasExistsExceptionSchema>

export const AdminDisableUserResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response received from the server to disable the user as an administrator.',
  })

export type AdminDisableUserResponse = z.infer<typeof AdminDisableUserResponseSchema>

export const AdminDisableUserRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool where you want to disable the user.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user you want to disable.' }),
    ),
  })
  .meta({ description: 'Represents the request to disable the user as an administrator.' })

export type AdminDisableUserRequest = z.infer<typeof AdminDisableUserRequestSchema>

export const AdminEnableUserResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server for the request to enable a user as an administrator.',
  })

export type AdminEnableUserResponse = z.infer<typeof AdminEnableUserResponseSchema>

export const AdminEnableUserRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool where you want to enable the user.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user you want to enable.' }),
    ),
  })
  .meta({ description: 'Represents the request that enables the user as an administrator.' })

export type AdminEnableUserRequest = z.infer<typeof AdminEnableUserRequestSchema>

export const DeviceKeyTypeSchema = z
  .string()
  .regex(/[\w-]+_[0-9a-f-]+/)
  .min(1)
  .max(55)

export type DeviceKeyType = z.infer<typeof DeviceKeyTypeSchema>

export const AdminForgetDeviceRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
    Username: z.intersection(UsernameTypeSchema, z.any().meta({ description: 'The user name.' })),
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
  })
  .meta({ description: 'Sends the forgot device request, as an administrator.' })

export type AdminForgetDeviceRequest = z.infer<typeof AdminForgetDeviceRequestSchema>

export const InvalidUserPoolConfigurationExceptionSchema = z.any()

export type InvalidUserPoolConfigurationException = z.infer<
  typeof InvalidUserPoolConfigurationExceptionSchema
>

export const DeviceTypeSchema = z
  .object({
    DeviceKey: z
      .intersection(DeviceKeyTypeSchema, z.any().meta({ description: 'The device key.' }))
      .exactOptional(),
    DeviceAttributes: z
      .intersection(
        AttributeListTypeSchema,
        z.any().meta({ description: 'The device attributes.' }),
      )
      .exactOptional(),
    DeviceCreateDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The creation date of the device.' }),
      )
      .exactOptional(),
    DeviceLastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    DeviceLastAuthenticatedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the device was last authenticated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The device type.' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const AdminGetDeviceResponseSchema = z
  .object({
    Device: z.intersection(DeviceTypeSchema, z.any().meta({ description: 'The device.' })),
  })
  .meta({ description: 'Gets the device response, as an administrator.' })

export type AdminGetDeviceResponse = z.infer<typeof AdminGetDeviceResponseSchema>

export const AdminGetDeviceRequestSchema = z
  .object({
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
    Username: z.intersection(UsernameTypeSchema, z.any().meta({ description: 'The user name.' })),
  })
  .meta({ description: 'Represents the request to get the device, as an administrator.' })

export type AdminGetDeviceRequest = z.infer<typeof AdminGetDeviceRequestSchema>

export const UserMFASettingListTypeSchema = z.array(StringTypeSchema)

export type UserMFASettingListType = z.infer<typeof UserMFASettingListTypeSchema>

export const AdminGetUserResponseSchema = z
  .object({
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The username of the user that you requested.' }),
    ),
    UserAttributes: z
      .intersection(
        AttributeListTypeSchema,
        z.any().meta({ description: 'An array of name-value pairs representing user attributes.' }),
      )
      .exactOptional(),
    UserCreateDate: z
      .intersection(DateTypeSchema, z.any().meta({ description: 'The date the user was created.' }))
      .exactOptional(),
    UserLastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanTypeSchema,
        z.any().meta({ description: 'Indicates that the status is <code>enabled</code>.' }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user status. Can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    MFAOptions: z
      .intersection(
        MFAOptionListTypeSchema,
        z
          .any()
          .meta({
            description:
              " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
          }),
      )
      .exactOptional(),
    PreferredMfaSetting: z
      .intersection(
        StringTypeSchema,
        z.any().meta({ description: "The user's preferred MFA setting." }),
      )
      .exactOptional(),
    UserMFASettingList: z
      .intersection(
        UserMFASettingListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server from the request to get the specified user as an administrator.',
  })

export type AdminGetUserResponse = z.infer<typeof AdminGetUserResponseSchema>

export const AdminGetUserRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to get information about the user.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user you want to retrieve.' }),
    ),
  })
  .meta({ description: 'Represents the request to get the specified user as an administrator.' })

export type AdminGetUserRequest = z.infer<typeof AdminGetUserRequestSchema>

export const ChallengeNameTypeSchema = z.enum([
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
])

export type ChallengeNameType = z.infer<typeof ChallengeNameTypeSchema>

export const SessionTypeSchema = z.string().min(20).max(2048)

export type SessionType = z.infer<typeof SessionTypeSchema>

export const ChallengeParametersTypeSchema = z.record(z.string(), StringTypeSchema)

export type ChallengeParametersType = z.infer<typeof ChallengeParametersTypeSchema>

export const TokenModelTypeSchema = z.string().regex(/[A-Za-z0-9-_=.]+/)

export type TokenModelType = z.infer<typeof TokenModelTypeSchema>

export const IntegerTypeSchema = z.int()

export type IntegerType = z.infer<typeof IntegerTypeSchema>

export const NewDeviceMetadataTypeSchema = z
  .object({
    DeviceKey: z
      .intersection(DeviceKeyTypeSchema, z.any().meta({ description: 'The device key.' }))
      .exactOptional(),
    DeviceGroupKey: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The device group key.' }))
      .exactOptional(),
  })
  .meta({ description: 'The new device metadata type.' })

export type NewDeviceMetadataType = z.infer<typeof NewDeviceMetadataTypeSchema>

export const AuthenticationResultTypeSchema = z
  .object({
    AccessToken: z
      .intersection(
        TokenModelTypeSchema,
        z
          .any()
          .meta({
            description:
              'A valid access token that Amazon Cognito issued to the user who you want to authenticate.',
          }),
      )
      .exactOptional(),
    ExpiresIn: z
      .intersection(
        IntegerTypeSchema,
        z
          .any()
          .meta({ description: 'The expiration period of the authentication result in seconds.' }),
      )
      .exactOptional(),
    TokenType: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The token type.' }))
      .exactOptional(),
    RefreshToken: z
      .intersection(TokenModelTypeSchema, z.any().meta({ description: 'The refresh token.' }))
      .exactOptional(),
    IdToken: z
      .intersection(TokenModelTypeSchema, z.any().meta({ description: 'The ID token.' }))
      .exactOptional(),
    NewDeviceMetadata: z
      .intersection(
        NewDeviceMetadataTypeSchema,
        z.any().meta({ description: 'The new device metadata from an authentication result.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authentication result.' })

export type AuthenticationResultType = z.infer<typeof AuthenticationResultTypeSchema>

export const AdminInitiateAuthResponseSchema = z
  .object({
    ChallengeName: z
      .intersection(
        ChallengeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the challenge that you're responding to with this call. This is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <ul> <li> <p> <code>MFA_SETUP</code>: If MFA is required, users who don't have at least one of the MFA methods set up are presented with an <code>MFA_SETUP</code> challenge. The user must set up at least one MFA type to continue to authenticate.</p> </li> <li> <p> <code>SELECT_MFA_TYPE</code>: Selects the MFA type. Valid MFA options are <code>SMS_MFA</code> for text SMS MFA, and <code>SOFTWARE_TOKEN_MFA</code> for time-based one-time password (TOTP) software token MFA.</p> </li> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated in your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: This is returned if you must authenticate with <code>USERNAME</code> and <code>PASSWORD</code> directly. An app client must be enabled to use this flow.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminRespondToAuthChallenge.html\">AdminRespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to set up an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>, and use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, users will need help from an administrator to add a phone number to their account and then call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should be passed both ways in challenge-response calls to the service. If <code>AdminInitiateAuth</code> or <code>AdminRespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>AdminRespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    ChallengeParameters: z
      .intersection(
        ChallengeParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The challenge parameters. These are returned to you in the <code>AdminInitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>AdminRespondToAuthChallenge</code>).</p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p> <p>The value of the <code>USER_ID_FOR_SRP</code> attribute is the user's actual username, not an alias (such as email address or phone number), even if you specified an alias in your call to <code>AdminInitiateAuth</code>. This happens because, in the <code>AdminRespondToAuthChallenge</code> API <code>ChallengeResponses</code>, the <code>USERNAME</code> attribute can't be an alias.</p>",
          }),
      )
      .exactOptional(),
    AuthenticationResult: z
      .intersection(
        AuthenticationResultTypeSchema,
        z
          .any()
          .meta({
            description:
              "The result of the authentication response. This is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Initiates the authentication response, as an administrator.' })

export type AdminInitiateAuthResponse = z.infer<typeof AdminInitiateAuthResponseSchema>

export const ClientIdTypeSchema = z
  .string()
  .regex(/[\w+]+/)
  .min(1)
  .max(128)

export type ClientIdType = z.infer<typeof ClientIdTypeSchema>

export const AuthFlowTypeSchema = z.enum([
  'USER_SRP_AUTH',
  'REFRESH_TOKEN_AUTH',
  'REFRESH_TOKEN',
  'CUSTOM_AUTH',
  'ADMIN_NO_SRP_AUTH',
  'USER_PASSWORD_AUTH',
  'ADMIN_USER_PASSWORD_AUTH',
])

export type AuthFlowType = z.infer<typeof AuthFlowTypeSchema>

export const AuthParametersTypeSchema = z.record(z.string(), StringTypeSchema)

export type AuthParametersType = z.infer<typeof AuthParametersTypeSchema>

export const AnalyticsMetadataTypeSchema = z
  .object({
    AnalyticsEndpointId: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The endpoint ID.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An Amazon Pinpoint analytics endpoint.</p> <p>An endpoint uniquely identifies a mobile device, email address, or phone number that can receive messages from Amazon Pinpoint analytics. For more information about Amazon Web Services Regions that can contain Amazon Pinpoint resources for use with Amazon Cognito user pools, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-pinpoint-integration.html">Using Amazon Pinpoint analytics with Amazon Cognito user pools</a>.</p>',
  })

export type AnalyticsMetadataType = z.infer<typeof AnalyticsMetadataTypeSchema>

export const HttpHeaderSchema = z
  .object({
    headerName: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The header name.' }))
      .exactOptional(),
    headerValue: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The header value.' }))
      .exactOptional(),
  })
  .meta({ description: 'The HTTP header.' })

export type HttpHeader = z.infer<typeof HttpHeaderSchema>

export const HttpHeaderListSchema = z.array(HttpHeaderSchema)

export type HttpHeaderList = z.infer<typeof HttpHeaderListSchema>

export const ContextDataTypeSchema = z
  .object({
    IpAddress: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: "The source IP address of your user's device." }),
    ),
    ServerName: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: 'Your server endpoint where this API is invoked.' }),
    ),
    ServerPath: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: 'Your server path where this API is invoked.' }),
    ),
    HttpHeaders: z.intersection(
      HttpHeaderListSchema,
      z.any().meta({ description: 'HttpHeaders received on your server in same order.' }),
    ),
    EncodedData: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contextual user data type used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.',
  })

export type ContextDataType = z.infer<typeof ContextDataTypeSchema>

export const AdminInitiateAuthRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito user pool.' }),
    ),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID.' }),
    ),
    AuthFlow: z.intersection(
      AuthFlowTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> will take in a valid refresh token and return new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> will take in <code>USERNAME</code> and <code>SRP_A</code> and return the Secure Remote Password (SRP) protocol variables to be used for next challenge execution.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code> will take in <code>USERNAME</code> and <code>PASSWORD</code> and return the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: Non-SRP authentication flow; you can pass in the USERNAME and PASSWORD directly if the flow is enabled for calling the app client.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code>: Admin-based user password authentication. This replaces the <code>ADMIN_NO_SRP_AUTH</code> authentication flow. In this flow, Amazon Cognito receives the password in the request instead of using the SRP process to verify passwords.</p> </li> </ul>',
        }),
    ),
    AuthParameters: z
      .intersection(
        AuthParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>ADMIN_USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminInitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminInitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the AdminInitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminInitiateAuth</code> calls.',
          }),
      )
      .exactOptional(),
    ContextData: z
      .intersection(
        ContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Initiates the authorization request, as an administrator.' })

export type AdminInitiateAuthRequest = z.infer<typeof AdminInitiateAuthRequestSchema>

export const MFAMethodNotFoundExceptionSchema = z.any()

export type MFAMethodNotFoundException = z.infer<typeof MFAMethodNotFoundExceptionSchema>

export const PasswordResetRequiredExceptionSchema = z.any()

export type PasswordResetRequiredException = z.infer<typeof PasswordResetRequiredExceptionSchema>

export const UserNotConfirmedExceptionSchema = z.any()

export type UserNotConfirmedException = z.infer<typeof UserNotConfirmedExceptionSchema>

export const AdminLinkProviderForUserResponseSchema = z.object({})

export type AdminLinkProviderForUserResponse = z.infer<
  typeof AdminLinkProviderForUserResponseSchema
>

export const AdminLinkProviderForUserRequestSchema = z.object({
  UserPoolId: z.intersection(
    StringTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  DestinationUser: z.intersection(
    ProviderUserIdentifierTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The existing user in the user pool that you want to assign to the external IdP user account. This user can be a local (Username + Password) Amazon Cognito user pools user or a federated user (for example, a SAML or Facebook user). If the user doesn't exist, Amazon Cognito generates an exception. Amazon Cognito returns this user when the new user (with the linked IdP attribute) signs in.</p> <p>For a native username + password user, the <code>ProviderAttributeValue</code> for the <code>DestinationUser</code> should be the username in the user pool. For a federated user, it should be the provider-specific <code>user_id</code>.</p> <p>The <code>ProviderAttributeName</code> of the <code>DestinationUser</code> is ignored.</p> <p>The <code>ProviderName</code> should be set to <code>Cognito</code> for users in Cognito user pools.</p> <important> <p>All attributes in the DestinationUser profile must be mutable. If you have assigned the user any immutable custom attributes, the operation won't succeed.</p> </important>",
      }),
  ),
  SourceUser: z.intersection(
    ProviderUserIdentifierTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>An external IdP account for a user who doesn't exist yet in the user pool. This user must be a federated user (for example, a SAML or Facebook user), not another native user.</p> <p>If the <code>SourceUser</code> is using a federated social IdP, such as Facebook, Google, or Login with Amazon, you must set the <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>. For social IdPs, the <code>ProviderName</code> will be <code>Facebook</code>, <code>Google</code>, or <code>LoginWithAmazon</code>, and Amazon Cognito will automatically parse the Facebook, Google, and Login with Amazon tokens for <code>id</code>, <code>sub</code>, and <code>user_id</code>, respectively. The <code>ProviderAttributeValue</code> for the user must be the same value as the <code>id</code>, <code>sub</code>, or <code>user_id</code> value found in the social IdP token.</p> <p/> <p>For OIDC, the <code>ProviderAttributeName</code> can be any value that matches a claim in the ID token, or that your app retrieves from the <code>userInfo</code> endpoint. You must map the claim to a user pool attribute in your IdP configuration, and set the user pool attribute name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For SAML, the <code>ProviderAttributeName</code> can be any value that matches a claim in the SAML assertion. To link SAML users based on the subject of the SAML assertion, map the subject to a claim through the SAML IdP and set that claim name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For both OIDC and SAML users, when you set <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>, Amazon Cognito will automatically parse the default unique identifier found in the subject from the IdP token.</p>",
      }),
  ),
})

export type AdminLinkProviderForUserRequest = z.infer<typeof AdminLinkProviderForUserRequestSchema>

export const DeviceListTypeSchema = z.array(DeviceTypeSchema)

export type DeviceListType = z.infer<typeof DeviceListTypeSchema>

export const SearchPaginationTokenTypeSchema = z.string().regex(/[\S]+/).min(1)

export type SearchPaginationTokenType = z.infer<typeof SearchPaginationTokenTypeSchema>

export const AdminListDevicesResponseSchema = z
  .object({
    Devices: z
      .intersection(
        DeviceListTypeSchema,
        z.any().meta({ description: 'The devices in the list of devices response.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z.any().meta({ description: 'The pagination token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Lists the device's response, as an administrator." })

export type AdminListDevicesResponse = z.infer<typeof AdminListDevicesResponseSchema>

export const QueryLimitTypeSchema = z.int().min(0).max(60)

export type QueryLimitType = z.infer<typeof QueryLimitTypeSchema>

export const AdminListDevicesRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
    Username: z.intersection(UsernameTypeSchema, z.any().meta({ description: 'The user name.' })),
    Limit: z
      .intersection(
        QueryLimitTypeSchema,
        z.any().meta({ description: 'The limit of the devices request.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z.any().meta({ description: 'The pagination token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list devices, as an administrator.' })

export type AdminListDevicesRequest = z.infer<typeof AdminListDevicesRequestSchema>

export const DescriptionTypeSchema = z.string().max(2048)

export type DescriptionType = z.infer<typeof DescriptionTypeSchema>

export const ArnTypeSchema = z
  .string()
  .regex(
    /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:([\w+=\/,.@-]*)?:[0-9]+:[\w+=\/,.@-]+(:[\w+=\/,.@-]+)?(:[\w+=\/,.@-]+)?/,
  )
  .min(20)
  .max(2048)

export type ArnType = z.infer<typeof ArnTypeSchema>

export const PrecedenceTypeSchema = z.int().min(0)

export type PrecedenceType = z.infer<typeof PrecedenceTypeSchema>

export const GroupTypeSchema = z
  .object({
    GroupName: z
      .intersection(GroupNameTypeSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z.any().meta({ description: 'The user pool ID for the user pool.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionTypeSchema,
        z.any().meta({ description: 'A string containing the description of the group.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The role Amazon Resource Name (ARN) for the group.' }),
      )
      .exactOptional(),
    Precedence: z
      .intersection(
        PrecedenceTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher ornull <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null.</p>",
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The group type.' })

export type GroupType = z.infer<typeof GroupTypeSchema>

export const GroupListTypeSchema = z.array(GroupTypeSchema)

export type GroupListType = z.infer<typeof GroupListTypeSchema>

export const PaginationKeySchema = z.string().regex(/[\S]+/).min(1)

export type PaginationKey = z.infer<typeof PaginationKeySchema>

export const AdminListGroupsForUserResponseSchema = z.object({
  Groups: z
    .intersection(
      GroupListTypeSchema,
      z.any().meta({ description: 'The groups that the user belongs to.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type AdminListGroupsForUserResponse = z.infer<typeof AdminListGroupsForUserResponseSchema>

export const AdminListGroupsForUserRequestSchema = z.object({
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The username for the user.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Limit: z
    .intersection(
      QueryLimitTypeSchema,
      z.any().meta({ description: 'The limit of the request to list groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type AdminListGroupsForUserRequest = z.infer<typeof AdminListGroupsForUserRequestSchema>

export const EventTypeSchema = z.enum([
  'SignIn',
  'SignUp',
  'ForgotPassword',
  'PasswordChange',
  'ResendCode',
])

export type EventType = z.infer<typeof EventTypeSchema>

export const EventResponseTypeSchema = z.enum(['Pass', 'Fail', 'InProgress'])

export type EventResponseType = z.infer<typeof EventResponseTypeSchema>

export const RiskDecisionTypeSchema = z.enum(['NoRisk', 'AccountTakeover', 'Block'])

export type RiskDecisionType = z.infer<typeof RiskDecisionTypeSchema>

export const RiskLevelTypeSchema = z.enum(['Low', 'Medium', 'High'])

export type RiskLevelType = z.infer<typeof RiskLevelTypeSchema>

export const WrappedBooleanTypeSchema = z.boolean()

export type WrappedBooleanType = z.infer<typeof WrappedBooleanTypeSchema>

export const EventRiskTypeSchema = z
  .object({
    RiskDecision: z
      .intersection(RiskDecisionTypeSchema, z.any().meta({ description: 'The risk decision.' }))
      .exactOptional(),
    RiskLevel: z
      .intersection(RiskLevelTypeSchema, z.any().meta({ description: 'The risk level.' }))
      .exactOptional(),
    CompromisedCredentialsDetected: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether compromised credentials were detected during an authentication event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The event risk type.' })

export type EventRiskType = z.infer<typeof EventRiskTypeSchema>

export const ChallengeNameSchema = z.enum(['Password', 'Mfa'])

export type ChallengeName = z.infer<typeof ChallengeNameSchema>

export const ChallengeResponseSchema = z.enum(['Success', 'Failure'])

export type ChallengeResponse = z.infer<typeof ChallengeResponseSchema>

export const ChallengeResponseTypeSchema = z
  .object({
    ChallengeName: z
      .intersection(ChallengeNameSchema, z.any().meta({ description: 'The challenge name.' }))
      .exactOptional(),
    ChallengeResponse: z
      .intersection(
        ChallengeResponseSchema,
        z.any().meta({ description: 'The challenge response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The challenge response type.' })

export type ChallengeResponseType = z.infer<typeof ChallengeResponseTypeSchema>

export const ChallengeResponseListTypeSchema = z.array(ChallengeResponseTypeSchema)

export type ChallengeResponseListType = z.infer<typeof ChallengeResponseListTypeSchema>

export const EventContextDataTypeSchema = z
  .object({
    IpAddress: z
      .intersection(
        StringTypeSchema,
        z.any().meta({ description: "The source IP address of your user's device." }),
      )
      .exactOptional(),
    DeviceName: z
      .intersection(StringTypeSchema, z.any().meta({ description: "The user's device name." }))
      .exactOptional(),
    Timezone: z
      .intersection(StringTypeSchema, z.any().meta({ description: "The user's time zone." }))
      .exactOptional(),
    City: z
      .intersection(StringTypeSchema, z.any().meta({ description: "The user's city." }))
      .exactOptional(),
    Country: z
      .intersection(StringTypeSchema, z.any().meta({ description: "The user's country." }))
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the user context data captured at the time of an event request.',
  })

export type EventContextDataType = z.infer<typeof EventContextDataTypeSchema>

export const FeedbackValueTypeSchema = z.enum(['Valid', 'Invalid'])

export type FeedbackValueType = z.infer<typeof FeedbackValueTypeSchema>

export const EventFeedbackTypeSchema = z
  .object({
    FeedbackValue: z.intersection(
      FeedbackValueTypeSchema,
      z
        .any()
        .meta({
          description:
            "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
        }),
    ),
    Provider: z.intersection(StringTypeSchema, z.any().meta({ description: 'The provider.' })),
    FeedbackDate: z
      .intersection(DateTypeSchema, z.any().meta({ description: 'The event feedback date.' }))
      .exactOptional(),
  })
  .meta({ description: 'Specifies the event feedback type.' })

export type EventFeedbackType = z.infer<typeof EventFeedbackTypeSchema>

export const AuthEventTypeSchema = z
  .object({
    EventId: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The event ID.' }))
      .exactOptional(),
    EventType: z
      .intersection(EventTypeSchema, z.any().meta({ description: 'The event type.' }))
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
    EventResponse: z
      .intersection(EventResponseTypeSchema, z.any().meta({ description: 'The event response.' }))
      .exactOptional(),
    EventRisk: z
      .intersection(EventRiskTypeSchema, z.any().meta({ description: 'The event risk.' }))
      .exactOptional(),
    ChallengeResponses: z
      .intersection(
        ChallengeResponseListTypeSchema,
        z.any().meta({ description: 'The challenge responses.' }),
      )
      .exactOptional(),
    EventContextData: z
      .intersection(
        EventContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user context data captured at the time of an event request. This value provides additional information about the client from which event the request is received.',
          }),
      )
      .exactOptional(),
    EventFeedback: z
      .intersection(
        EventFeedbackTypeSchema,
        z
          .any()
          .meta({
            description:
              'A flag specifying the user feedback captured at the time of an event request is good or bad. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authentication event type.' })

export type AuthEventType = z.infer<typeof AuthEventTypeSchema>

export const AuthEventsTypeSchema = z.array(AuthEventTypeSchema)

export type AuthEventsType = z.infer<typeof AuthEventsTypeSchema>

export const AdminListUserAuthEventsResponseSchema = z.object({
  AuthEvents: z
    .intersection(
      AuthEventsTypeSchema,
      z
        .any()
        .meta({
          description:
            'The response object. It includes the <code>EventID</code>, <code>EventType</code>, <code>CreationDate</code>, <code>EventRisk</code>, and <code>EventResponse</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type AdminListUserAuthEventsResponse = z.infer<typeof AdminListUserAuthEventsResponseSchema>

export const AdminListUserAuthEventsRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The user pool username or an alias.' }),
  ),
  MaxResults: z
    .intersection(
      QueryLimitTypeSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of authentication events to return. Returns 60 events if you set <code>MaxResults</code> to 0, or if you don't include a <code>MaxResults</code> parameter.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type AdminListUserAuthEventsRequest = z.infer<typeof AdminListUserAuthEventsRequestSchema>

export const UserPoolAddOnNotEnabledExceptionSchema = z.any()

export type UserPoolAddOnNotEnabledException = z.infer<
  typeof UserPoolAddOnNotEnabledExceptionSchema
>

export const AdminRemoveUserFromGroupRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The username for the user.' }),
  ),
  GroupName: z.intersection(GroupNameTypeSchema, z.any().meta({ description: 'The group name.' })),
})

export type AdminRemoveUserFromGroupRequest = z.infer<typeof AdminRemoveUserFromGroupRequestSchema>

export const AdminResetUserPasswordResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server to reset a user password as an administrator.',
  })

export type AdminResetUserPasswordResponse = z.infer<typeof AdminResetUserPasswordResponseSchema>

export const AdminResetUserPasswordRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            "The user pool ID for the user pool where you want to reset the user's password.",
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user whose password you want to reset.' }),
    ),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminResetUserPassword API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminResetUserPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents the request to reset a user's password as an administrator." })

export type AdminResetUserPasswordRequest = z.infer<typeof AdminResetUserPasswordRequestSchema>

export const InvalidEmailRoleAccessPolicyExceptionSchema = z.any()

export type InvalidEmailRoleAccessPolicyException = z.infer<
  typeof InvalidEmailRoleAccessPolicyExceptionSchema
>

export const AdminRespondToAuthChallengeResponseSchema = z
  .object({
    ChallengeName: z
      .intersection(
        ChallengeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the challenge. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    ChallengeParameters: z
      .intersection(
        ChallengeParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
          }),
      )
      .exactOptional(),
    AuthenticationResult: z
      .intersection(
        AuthenticationResultTypeSchema,
        z
          .any()
          .meta({
            description:
              'The result returned by the server in response to the authentication request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Responds to the authentication challenge, as an administrator.' })

export type AdminRespondToAuthChallengeResponse = z.infer<
  typeof AdminRespondToAuthChallengeResponseSchema
>

export const ChallengeResponsesTypeSchema = z.record(z.string(), StringTypeSchema)

export type ChallengeResponsesType = z.infer<typeof ChallengeResponsesTypeSchema>

export const AdminRespondToAuthChallengeRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito user pool.' }),
    ),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID.' }),
    ),
    ChallengeName: z.intersection(
      ChallengeNameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
        }),
    ),
    ChallengeResponses: z
      .intersection(
        ChallengeResponsesTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when signing in with a remembered device.</p> </note> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: <code>PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). </p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>AdminInitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>The value of the <code>USERNAME</code> attribute must be the user\'s actual username, not an alias (such as an email address or phone number). To make this simpler, the <code>AdminInitiateAuth</code> response includes the actual username value in the <code>USERNAMEUSER_ID_FOR_SRP</code> attribute. This happens even if you specified an alias in your call to <code>AdminInitiateAuth</code>.</p> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should be passed both ways in challenge-response calls to the service. If an <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, it returns a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminRespondToAuthChallenge</code> calls.',
          }),
      )
      .exactOptional(),
    ContextData: z
      .intersection(
        ContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminRespondToAuthChallenge API action, Amazon Cognito invokes any functions that you have assigned to the following triggers: </p> <ul> <li> <p>pre sign-up</p> </li> <li> <p>custom message</p> </li> <li> <p>post authentication</p> </li> <li> <p>user migration</p> </li> <li> <p>pre token generation</p> </li> <li> <p>define auth challenge</p> </li> <li> <p>create auth challenge</p> </li> <li> <p>verify auth challenge response</p> </li> </ul> <p>When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute that provides the data that you assigned to the ClientMetadata parameter in your AdminRespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The request to respond to the authentication challenge, as an administrator.',
  })

export type AdminRespondToAuthChallengeRequest = z.infer<
  typeof AdminRespondToAuthChallengeRequestSchema
>

export const CodeMismatchExceptionSchema = z.any()

export type CodeMismatchException = z.infer<typeof CodeMismatchExceptionSchema>

export const ExpiredCodeExceptionSchema = z.any()

export type ExpiredCodeException = z.infer<typeof ExpiredCodeExceptionSchema>

export const SoftwareTokenMFANotFoundExceptionSchema = z.any()

export type SoftwareTokenMFANotFoundException = z.infer<
  typeof SoftwareTokenMFANotFoundExceptionSchema
>

export const AdminSetUserMFAPreferenceResponseSchema = z.object({})

export type AdminSetUserMFAPreferenceResponse = z.infer<
  typeof AdminSetUserMFAPreferenceResponseSchema
>

export const SMSMfaSettingsTypeSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether SMS text message MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
          }),
      )
      .exactOptional(),
    PreferredMfa: z
      .intersection(
        BooleanTypeSchema,
        z.any().meta({ description: 'Specifies whether SMS is the preferred MFA method.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The type used for enabling SMS multi-factor authentication (MFA) at the user level. Phone numbers don't need to be verified to be used for SMS MFA. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you would like MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
  })

export type SMSMfaSettingsType = z.infer<typeof SMSMfaSettingsTypeSchema>

export const SoftwareTokenMfaSettingsTypeSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether software token MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
          }),
      )
      .exactOptional(),
    PreferredMfa: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether software token MFA is the preferred MFA method.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The type used for enabling software token MFA at the user level. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.',
  })

export type SoftwareTokenMfaSettingsType = z.infer<typeof SoftwareTokenMfaSettingsTypeSchema>

export const AdminSetUserMFAPreferenceRequestSchema = z.object({
  SMSMfaSettings: z
    .intersection(
      SMSMfaSettingsTypeSchema,
      z.any().meta({ description: 'The SMS text message MFA settings.' }),
    )
    .exactOptional(),
  SoftwareTokenMfaSettings: z
    .intersection(
      SoftwareTokenMfaSettingsTypeSchema,
      z
        .any()
        .meta({ description: 'The time-based one-time password software token MFA settings.' }),
    )
    .exactOptional(),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The user pool username or alias.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
})

export type AdminSetUserMFAPreferenceRequest = z.infer<
  typeof AdminSetUserMFAPreferenceRequestSchema
>

export const AdminSetUserPasswordResponseSchema = z.object({})

export type AdminSetUserPasswordResponse = z.infer<typeof AdminSetUserPasswordResponseSchema>

export const AdminSetUserPasswordRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z
      .any()
      .meta({
        description:
          "The user pool ID for the user pool where you want to set the user's password.",
      }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The user name of the user whose password you want to set.' }),
  ),
  Password: z.intersection(
    PasswordTypeSchema,
    z.any().meta({ description: 'The password for the user.' }),
  ),
  Permanent: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            ' <code>True</code> if the password is permanent, <code>False</code> if it is temporary.',
        }),
    )
    .exactOptional(),
})

export type AdminSetUserPasswordRequest = z.infer<typeof AdminSetUserPasswordRequestSchema>

export const AdminSetUserSettingsResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server to set user settings as an administrator.',
  })

export type AdminSetUserSettingsResponse = z.infer<typeof AdminSetUserSettingsResponseSchema>

export const AdminSetUserSettingsRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the user pool that contains the user whose options you're setting.",
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: "The user name of the user whose options you're setting." }),
    ),
    MFAOptions: z.intersection(
      MFAOptionListTypeSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
        }),
    ),
  })
  .meta({
    description:
      'You can use this parameter to set an MFA configuration that uses the SMS delivery medium.',
  })

export type AdminSetUserSettingsRequest = z.infer<typeof AdminSetUserSettingsRequestSchema>

export const AdminUpdateAuthEventFeedbackResponseSchema = z.object({})

export type AdminUpdateAuthEventFeedbackResponse = z.infer<
  typeof AdminUpdateAuthEventFeedbackResponseSchema
>

export const EventIdTypeSchema = z
  .string()
  .regex(/[\w+-]+/)
  .min(1)
  .max(50)

export type EventIdType = z.infer<typeof EventIdTypeSchema>

export const AdminUpdateAuthEventFeedbackRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The user pool username.' }),
  ),
  EventId: z.intersection(
    EventIdTypeSchema,
    z.any().meta({ description: 'The authentication event ID.' }),
  ),
  FeedbackValue: z.intersection(
    FeedbackValueTypeSchema,
    z
      .any()
      .meta({
        description:
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      }),
  ),
})

export type AdminUpdateAuthEventFeedbackRequest = z.infer<
  typeof AdminUpdateAuthEventFeedbackRequestSchema
>

export const AdminUpdateDeviceStatusResponseSchema = z
  .object({})
  .meta({
    description: 'The status response to the request to update the device, as an administrator.',
  })

export type AdminUpdateDeviceStatusResponse = z.infer<typeof AdminUpdateDeviceStatusResponseSchema>

export const DeviceRememberedStatusTypeSchema = z.enum(['remembered', 'not_remembered'])

export type DeviceRememberedStatusType = z.infer<typeof DeviceRememberedStatusTypeSchema>

export const AdminUpdateDeviceStatusRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
    Username: z.intersection(UsernameTypeSchema, z.any().meta({ description: 'The user name.' })),
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
    DeviceRememberedStatus: z
      .intersection(
        DeviceRememberedStatusTypeSchema,
        z
          .any()
          .meta({
            description: 'The status indicating whether a device has been remembered or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request to update the device status, as an administrator.' })

export type AdminUpdateDeviceStatusRequest = z.infer<typeof AdminUpdateDeviceStatusRequestSchema>

export const AdminUpdateUserAttributesResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server for the request to update user attributes as an administrator.',
  })

export type AdminUpdateUserAttributesResponse = z.infer<
  typeof AdminUpdateUserAttributesResponseSchema
>

export const AdminUpdateUserAttributesRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to update user attributes.',
        }),
    ),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description: 'The user name of the user for whom you want to update user attributes.',
        }),
    ),
    UserAttributes: z.intersection(
      AttributeListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If your user pool requires verification before Amazon Cognito updates an attribute value that you specify in this request, Amazon Cognito doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p> <p>To update the value of an attribute that requires verification in the same API request, include the <code>email_verified</code> or <code>phone_number_verified</code> attribute, with a value of <code>true</code>. If you set the <code>email_verified</code> or <code>phone_number_verified</code> value for an <code>email</code> or <code>phone_number</code> attribute that requires verification to <code>true</code>, Amazon Cognito doesn’t send a verification message to your user.</p>',
        }),
    ),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminUpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminUpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Represents the request to update the user's attributes as an administrator.",
  })

export type AdminUpdateUserAttributesRequest = z.infer<
  typeof AdminUpdateUserAttributesRequestSchema
>

export const AdminUserGlobalSignOutResponseSchema = z
  .object({})
  .meta({ description: 'The global sign-out response, as an administrator.' })

export type AdminUserGlobalSignOutResponse = z.infer<typeof AdminUserGlobalSignOutResponseSchema>

export const AdminUserGlobalSignOutRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
    Username: z.intersection(UsernameTypeSchema, z.any().meta({ description: 'The user name.' })),
  })
  .meta({ description: 'The request to sign out of all devices, as an administrator.' })

export type AdminUserGlobalSignOutRequest = z.infer<typeof AdminUserGlobalSignOutRequestSchema>

export const SecretCodeTypeSchema = z
  .string()
  .regex(/[A-Za-z0-9]+/)
  .min(16)

export type SecretCodeType = z.infer<typeof SecretCodeTypeSchema>

export const AssociateSoftwareTokenResponseSchema = z.object({
  SecretCode: z
    .intersection(
      SecretCodeTypeSchema,
      z
        .any()
        .meta({
          description:
            'A unique generated shared secret code that is used in the TOTP algorithm to generate a one-time code.',
        }),
    )
    .exactOptional(),
  Session: z
    .intersection(
      SessionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        }),
    )
    .exactOptional(),
})

export type AssociateSoftwareTokenResponse = z.infer<typeof AssociateSoftwareTokenResponseSchema>

export const AssociateSoftwareTokenRequestSchema = z.object({
  AccessToken: z
    .intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose software token you want to generate.',
        }),
    )
    .exactOptional(),
  Session: z
    .intersection(
      SessionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        }),
    )
    .exactOptional(),
})

export type AssociateSoftwareTokenRequest = z.infer<typeof AssociateSoftwareTokenRequestSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const ChangePasswordResponseSchema = z
  .object({})
  .meta({ description: 'The response from the server to the change password request.' })

export type ChangePasswordResponse = z.infer<typeof ChangePasswordResponseSchema>

export const ChangePasswordRequestSchema = z
  .object({
    PreviousPassword: z.intersection(
      PasswordTypeSchema,
      z.any().meta({ description: 'The old password.' }),
    ),
    ProposedPassword: z.intersection(
      PasswordTypeSchema,
      z.any().meta({ description: 'The new password.' }),
    ),
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose password you want to change.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to change a user password.' })

export type ChangePasswordRequest = z.infer<typeof ChangePasswordRequestSchema>

export const ConfirmDeviceResponseSchema = z
  .object({
    UserConfirmationNecessary: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the user confirmation must confirm the device response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Confirms the device response.' })

export type ConfirmDeviceResponse = z.infer<typeof ConfirmDeviceResponseSchema>

export const DeviceSecretVerifierConfigTypeSchema = z
  .object({
    PasswordVerifier: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The password verifier.' }))
      .exactOptional(),
    Salt: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://en.wikipedia.org/wiki/Salt_(cryptography)">salt</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The device verifier against which it is authenticated.' })

export type DeviceSecretVerifierConfigType = z.infer<typeof DeviceSecretVerifierConfigTypeSchema>

export const DeviceNameTypeSchema = z.string().min(1).max(1024)

export type DeviceNameType = z.infer<typeof DeviceNameTypeSchema>

export const ConfirmDeviceRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose device you want to confirm.',
        }),
    ),
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
    DeviceSecretVerifierConfig: z
      .intersection(
        DeviceSecretVerifierConfigTypeSchema,
        z.any().meta({ description: 'The configuration of the device secret verifier.' }),
      )
      .exactOptional(),
    DeviceName: z
      .intersection(DeviceNameTypeSchema, z.any().meta({ description: 'The device name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Confirms the device request.' })

export type ConfirmDeviceRequest = z.infer<typeof ConfirmDeviceRequestSchema>

export const ConfirmForgotPasswordResponseSchema = z
  .object({})
  .meta({
    description:
      "The response from the server that results from a user's request to retrieve a forgotten password.",
  })

export type ConfirmForgotPasswordResponse = z.infer<typeof ConfirmForgotPasswordResponseSchema>

export const SecretHashTypeSchema = z
  .string()
  .regex(/[\w+=\/]+/)
  .min(1)
  .max(128)

export type SecretHashType = z.infer<typeof SecretHashTypeSchema>

export const ConfirmationCodeTypeSchema = z.string().regex(/[\S]+/).min(1).max(2048)

export type ConfirmationCodeType = z.infer<typeof ConfirmationCodeTypeSchema>

export const UserContextDataTypeSchema = z
  .object({
    IpAddress: z
      .intersection(
        StringTypeSchema,
        z.any().meta({ description: "The source IP address of your user's device." }),
      )
      .exactOptional(),
    EncodedData: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contextual data, such as the user's device fingerprint, IP address, or location, used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.",
  })

export type UserContextDataType = z.infer<typeof UserContextDataTypeSchema>

export const ConfirmForgotPasswordRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID of the app associated with the user pool.' }),
    ),
    SecretHash: z
      .intersection(
        SecretHashTypeSchema,
        z
          .any()
          .meta({
            description:
              'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message. For more information about <code>SecretHash</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>.',
          }),
      )
      .exactOptional(),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the user for whom you want to enter a code to retrieve a forgotten password.',
        }),
    ),
    ConfirmationCode: z.intersection(
      ConfirmationCodeTypeSchema,
      z
        .any()
        .meta({
          description:
            'The confirmation code from your user\'s request to reset their password. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ForgotPassword.html">ForgotPassword</a>.',
        }),
    ),
    Password: z.intersection(
      PasswordTypeSchema,
      z.any().meta({ description: 'The new password that your user wants to set.' }),
    ),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmForgotPassword</code> calls.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmForgotPassword API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request representing the confirmation for a password reset.' })

export type ConfirmForgotPasswordRequest = z.infer<typeof ConfirmForgotPasswordRequestSchema>

export const ConfirmSignUpResponseSchema = z
  .object({})
  .meta({
    description: 'Represents the response from the server for the registration confirmation.',
  })

export type ConfirmSignUpResponse = z.infer<typeof ConfirmSignUpResponseSchema>

export const ConfirmSignUpRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The ID of the app client associated with the user pool.' }),
    ),
    SecretHash: z
      .intersection(
        SecretHashTypeSchema,
        z
          .any()
          .meta({
            description:
              'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          }),
      )
      .exactOptional(),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({ description: 'The user name of the user whose registration you want to confirm.' }),
    ),
    ConfirmationCode: z.intersection(
      ConfirmationCodeTypeSchema,
      z
        .any()
        .meta({
          description: "The confirmation code sent by a user's request to confirm registration.",
        }),
    ),
    ForceAliasCreation: z
      .intersection(
        ForceAliasCreationSchema,
        z
          .any()
          .meta({
            description:
              'Boolean to be specified to force user confirmation irrespective of existing alias. By default set to <code>False</code>. If this parameter is set to <code>True</code> and the phone number/email used for sign up confirmation already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user being confirmed. If set to <code>False</code>, the API will throw an <b>AliasExistsException</b> error.',
          }),
      )
      .exactOptional(),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmSignUp</code> calls.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmSignUp API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmSignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to confirm registration of a user.' })

export type ConfirmSignUpRequest = z.infer<typeof ConfirmSignUpRequestSchema>

export const CreateGroupResponseSchema = z.object({
  Group: z
    .intersection(GroupTypeSchema, z.any().meta({ description: 'The group object for the group.' }))
    .exactOptional(),
})

export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>

export const CreateGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z.any().meta({ description: 'The name of the group. Must be unique.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Description: z
    .intersection(
      DescriptionTypeSchema,
      z.any().meta({ description: 'A string containing the description of the group.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      ArnTypeSchema,
      z.any().meta({ description: 'The role Amazon Resource Name (ARN) for the group.' }),
    )
    .exactOptional(),
  Precedence: z
    .intersection(
      PrecedenceTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher or null <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null. The maximum <code>Precedence</code> value is <code>2^31-1</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const GroupExistsExceptionSchema = z.any()

export type GroupExistsException = z.infer<typeof GroupExistsExceptionSchema>

export const IdentityProviderTypeTypeSchema = z.enum([
  'SAML',
  'Facebook',
  'Google',
  'LoginWithAmazon',
  'SignInWithApple',
  'OIDC',
])

export type IdentityProviderTypeType = z.infer<typeof IdentityProviderTypeTypeSchema>

export const ProviderDetailsTypeSchema = z.record(z.string(), StringTypeSchema)

export type ProviderDetailsType = z.infer<typeof ProviderDetailsTypeSchema>

export const AttributeMappingTypeSchema = z.record(z.string(), StringTypeSchema)

export type AttributeMappingType = z.infer<typeof AttributeMappingTypeSchema>

export const IdpIdentifierTypeSchema = z
  .string()
  .regex(/[\w\s+=.@-]+/)
  .min(1)
  .max(40)

export type IdpIdentifierType = z.infer<typeof IdpIdentifierTypeSchema>

export const IdpIdentifiersListTypeSchema = z.array(IdpIdentifierTypeSchema).min(0).max(50)

export type IdpIdentifiersListType = z.infer<typeof IdpIdentifiersListTypeSchema>

export const IdentityProviderTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(UserPoolIdTypeSchema, z.any().meta({ description: 'The user pool ID.' }))
      .exactOptional(),
    ProviderName: z
      .intersection(ProviderNameTypeSchema, z.any().meta({ description: 'The IdP name.' }))
      .exactOptional(),
    ProviderType: z
      .intersection(IdentityProviderTypeTypeSchema, z.any().meta({ description: 'The IdP type.' }))
      .exactOptional(),
    ProviderDetails: z
      .intersection(
        ProviderDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> <p> <i>You can submit a private_key when you add or update an IdP. Describe operations don't return the private key.</i> </p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OIDC providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
    AttributeMapping: z
      .intersection(
        AttributeMappingTypeSchema,
        z
          .any()
          .meta({
            description: 'A mapping of IdP attributes to standard and custom user pool attributes.',
          }),
      )
      .exactOptional(),
    IdpIdentifiers: z
      .intersection(
        IdpIdentifiersListTypeSchema,
        z.any().meta({ description: 'A list of IdP identifiers.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for information about an IdP.' })

export type IdentityProviderType = z.infer<typeof IdentityProviderTypeSchema>

export const CreateIdentityProviderResponseSchema = z.object({
  IdentityProvider: z.intersection(
    IdentityProviderTypeSchema,
    z.any().meta({ description: 'The newly created IdP object.' }),
  ),
})

export type CreateIdentityProviderResponse = z.infer<typeof CreateIdentityProviderResponseSchema>

export const ProviderNameTypeV1Schema = z
  .string()
  .regex(/[^_][\p{L}\p{M}\p{S}\p{N}\p{P}][^_]+/u)
  .min(3)
  .max(32)

export type ProviderNameTypeV1 = z.infer<typeof ProviderNameTypeV1Schema>

export const CreateIdentityProviderRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  ProviderName: z.intersection(
    ProviderNameTypeV1Schema,
    z.any().meta({ description: 'The IdP name.' }),
  ),
  ProviderType: z.intersection(
    IdentityProviderTypeTypeSchema,
    z.any().meta({ description: 'The IdP type.' }),
  ),
  ProviderDetails: z.intersection(
    ProviderDetailsTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OpenID Connect (OIDC) providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
      }),
  ),
  AttributeMapping: z
    .intersection(
      AttributeMappingTypeSchema,
      z
        .any()
        .meta({
          description: 'A mapping of IdP attributes to standard and custom user pool attributes.',
        }),
    )
    .exactOptional(),
  IdpIdentifiers: z
    .intersection(
      IdpIdentifiersListTypeSchema,
      z.any().meta({ description: 'A list of IdP identifiers.' }),
    )
    .exactOptional(),
})

export type CreateIdentityProviderRequest = z.infer<typeof CreateIdentityProviderRequestSchema>

export const DuplicateProviderExceptionSchema = z.any()

export type DuplicateProviderException = z.infer<typeof DuplicateProviderExceptionSchema>

export const ResourceServerIdentifierTypeSchema = z
  .string()
  .regex(/[\x21\x23-\x5B\x5D-\x7E]+/)
  .min(1)
  .max(256)

export type ResourceServerIdentifierType = z.infer<typeof ResourceServerIdentifierTypeSchema>

export const ResourceServerNameTypeSchema = z
  .string()
  .regex(/[\w\s+=,.@-]+/)
  .min(1)
  .max(256)

export type ResourceServerNameType = z.infer<typeof ResourceServerNameTypeSchema>

export const ResourceServerScopeNameTypeSchema = z
  .string()
  .regex(/[\x21\x23-\x2E\x30-\x5B\x5D-\x7E]+/)
  .min(1)
  .max(256)

export type ResourceServerScopeNameType = z.infer<typeof ResourceServerScopeNameTypeSchema>

export const ResourceServerScopeDescriptionTypeSchema = z.string().min(1).max(256)

export type ResourceServerScopeDescriptionType = z.infer<
  typeof ResourceServerScopeDescriptionTypeSchema
>

export const ResourceServerScopeTypeSchema = z
  .object({
    ScopeName: z.intersection(
      ResourceServerScopeNameTypeSchema,
      z.any().meta({ description: 'The name of the scope.' }),
    ),
    ScopeDescription: z.intersection(
      ResourceServerScopeDescriptionTypeSchema,
      z.any().meta({ description: 'A description of the scope.' }),
    ),
  })
  .meta({ description: 'A resource server scope.' })

export type ResourceServerScopeType = z.infer<typeof ResourceServerScopeTypeSchema>

export const ResourceServerScopeListTypeSchema = z.array(ResourceServerScopeTypeSchema).max(100)

export type ResourceServerScopeListType = z.infer<typeof ResourceServerScopeListTypeSchema>

export const ResourceServerTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z
          .any()
          .meta({
            description: 'The user pool ID for the user pool that hosts the resource server.',
          }),
      )
      .exactOptional(),
    Identifier: z
      .intersection(
        ResourceServerIdentifierTypeSchema,
        z.any().meta({ description: 'The identifier for the resource server.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceServerNameTypeSchema,
        z.any().meta({ description: 'The name of the resource server.' }),
      )
      .exactOptional(),
    Scopes: z
      .intersection(
        ResourceServerScopeListTypeSchema,
        z.any().meta({ description: 'A list of scopes that are defined for the resource server.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for information about a resource server for a user pool.' })

export type ResourceServerType = z.infer<typeof ResourceServerTypeSchema>

export const CreateResourceServerResponseSchema = z.object({
  ResourceServer: z.intersection(
    ResourceServerTypeSchema,
    z.any().meta({ description: 'The newly created resource server.' }),
  ),
})

export type CreateResourceServerResponse = z.infer<typeof CreateResourceServerResponseSchema>

export const CreateResourceServerRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Identifier: z.intersection(
    ResourceServerIdentifierTypeSchema,
    z
      .any()
      .meta({
        description:
          'A unique resource server identifier for the resource server. This could be an HTTPS endpoint where the resource server is located, such as <code>https://my-weather-api.example.com</code>.',
      }),
  ),
  Name: z.intersection(
    ResourceServerNameTypeSchema,
    z.any().meta({ description: 'A friendly name for the resource server.' }),
  ),
  Scopes: z
    .intersection(
      ResourceServerScopeListTypeSchema,
      z
        .any()
        .meta({
          description:
            'A list of scopes. Each scope is a key-value map with the keys <code>name</code> and <code>description</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateResourceServerRequest = z.infer<typeof CreateResourceServerRequestSchema>

export const UserImportJobNameTypeSchema = z
  .string()
  .regex(/[\w\s+=,.@-]+/)
  .min(1)
  .max(128)

export type UserImportJobNameType = z.infer<typeof UserImportJobNameTypeSchema>

export const UserImportJobIdTypeSchema = z
  .string()
  .regex(/import-[0-9a-zA-Z-]+/)
  .min(1)
  .max(55)

export type UserImportJobIdType = z.infer<typeof UserImportJobIdTypeSchema>

export const PreSignedUrlTypeSchema = z.string().min(0).max(2048)

export type PreSignedUrlType = z.infer<typeof PreSignedUrlTypeSchema>

export const UserImportJobStatusTypeSchema = z.enum([
  'Created',
  'Pending',
  'InProgress',
  'Stopping',
  'Expired',
  'Stopped',
  'Failed',
  'Succeeded',
])

export type UserImportJobStatusType = z.infer<typeof UserImportJobStatusTypeSchema>

export const LongTypeSchema = z.int()

export type LongType = z.infer<typeof LongTypeSchema>

export const CompletionMessageTypeSchema = z.string().regex(/[\w]+/).min(1).max(128)

export type CompletionMessageType = z.infer<typeof CompletionMessageTypeSchema>

export const UserImportJobTypeSchema = z
  .object({
    JobName: z
      .intersection(
        UserImportJobNameTypeSchema,
        z.any().meta({ description: 'The job name for the user import job.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(
        UserImportJobIdTypeSchema,
        z.any().meta({ description: 'The job ID for the user import job.' }),
      )
      .exactOptional(),
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool ID for the user pool that the users are being imported into.',
          }),
      )
      .exactOptional(),
    PreSignedUrl: z
      .intersection(
        PreSignedUrlTypeSchema,
        z
          .any()
          .meta({
            description: 'The pre-signed URL to be used to upload the <code>.csv</code> file.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the user import job was started.' }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the user import job was completed.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        UserImportJobStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the user import job. One of the following:</p> <ul> <li> <p> <code>Created</code> - The job was created but not started.</p> </li> <li> <p> <code>Pending</code> - A transition state. You have started the job, but it has not begun importing users yet.</p> </li> <li> <p> <code>InProgress</code> - The job has started, and users are being imported.</p> </li> <li> <p> <code>Stopping</code> - You have stopped the job, but the job has not stopped importing users yet.</p> </li> <li> <p> <code>Stopped</code> - You have stopped the job, and the job has stopped importing users.</p> </li> <li> <p> <code>Succeeded</code> - The job has completed successfully.</p> </li> <li> <p> <code>Failed</code> - The job has stopped due to an error.</p> </li> <li> <p> <code>Expired</code> - You created a job, but did not start the job within 24-48 hours. All data associated with the job was deleted, and the job can't be started.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The role Amazon Resource Name (ARN) for the Amazon CloudWatch Logging role for the user import job. For more information, see "Creating the CloudWatch Logs IAM Role" in the Amazon Cognito Developer Guide.',
          }),
      )
      .exactOptional(),
    ImportedUsers: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: 'The number of users that were successfully imported.' }),
      )
      .exactOptional(),
    SkippedUsers: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: 'The number of users that were skipped.' }),
      )
      .exactOptional(),
    FailedUsers: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: "The number of users that couldn't be imported." }),
      )
      .exactOptional(),
    CompletionMessage: z
      .intersection(
        CompletionMessageTypeSchema,
        z
          .any()
          .meta({ description: 'The message returned when the user import job is completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The user import job type.' })

export type UserImportJobType = z.infer<typeof UserImportJobTypeSchema>

export const CreateUserImportJobResponseSchema = z
  .object({
    UserImportJob: z
      .intersection(
        UserImportJobTypeSchema,
        z.any().meta({ description: 'The job object that represents the user import job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to create the user import job.',
  })

export type CreateUserImportJobResponse = z.infer<typeof CreateUserImportJobResponseSchema>

export const CreateUserImportJobRequestSchema = z
  .object({
    JobName: z.intersection(
      UserImportJobNameTypeSchema,
      z.any().meta({ description: 'The job name for the user import job.' }),
    ),
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
    ),
    CloudWatchLogsRoleArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The role ARN for the Amazon CloudWatch Logs Logging role for the user import job.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to create the user import job.' })

export type CreateUserImportJobRequest = z.infer<typeof CreateUserImportJobRequestSchema>

export const UserPoolNameTypeSchema = z
  .string()
  .regex(/[\w\s+=,.@-]+/)
  .min(1)
  .max(128)

export type UserPoolNameType = z.infer<typeof UserPoolNameTypeSchema>

export const PasswordPolicyMinLengthTypeSchema = z.int().min(6).max(99)

export type PasswordPolicyMinLengthType = z.infer<typeof PasswordPolicyMinLengthTypeSchema>

export const TemporaryPasswordValidityDaysTypeSchema = z.int().min(0).max(365)

export type TemporaryPasswordValidityDaysType = z.infer<
  typeof TemporaryPasswordValidityDaysTypeSchema
>

export const PasswordPolicyTypeSchema = z
  .object({
    MinimumLength: z
      .intersection(
        PasswordPolicyMinLengthTypeSchema,
        z
          .any()
          .meta({
            description:
              "The minimum length of the password in the policy that you have set. This value can't be less than 6.",
          }),
      )
      .exactOptional(),
    RequireUppercase: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'In the password policy that you have set, refers to whether you have required users to use at least one uppercase letter in their password.',
          }),
      )
      .exactOptional(),
    RequireLowercase: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'In the password policy that you have set, refers to whether you have required users to use at least one lowercase letter in their password.',
          }),
      )
      .exactOptional(),
    RequireNumbers: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'In the password policy that you have set, refers to whether you have required users to use at least one number in their password.',
          }),
      )
      .exactOptional(),
    RequireSymbols: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'In the password policy that you have set, refers to whether you have required users to use at least one symbol in their password.',
          }),
      )
      .exactOptional(),
    TemporaryPasswordValidityDays: z
      .intersection(
        TemporaryPasswordValidityDaysTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days a temporary password is valid in the password policy. If the user doesn't sign in during this time, an administrator must reset their password.</p> <note> <p>When you set <code>TemporaryPasswordValidityDays</code> for a user pool, you can no longer set a value for the legacy <code>UnusedAccountValidityDays</code> parameter in that user pool.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The password policy type.' })

export type PasswordPolicyType = z.infer<typeof PasswordPolicyTypeSchema>

export const UserPoolPolicyTypeSchema = z
  .object({
    PasswordPolicy: z
      .intersection(PasswordPolicyTypeSchema, z.any().meta({ description: 'The password policy.' }))
      .exactOptional(),
  })
  .meta({ description: 'The policy associated with a user pool.' })

export type UserPoolPolicyType = z.infer<typeof UserPoolPolicyTypeSchema>

export const DeletionProtectionTypeSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type DeletionProtectionType = z.infer<typeof DeletionProtectionTypeSchema>

export const CustomSMSSenderLambdaVersionTypeSchema = z.literal('V1_0')

export type CustomSMSSenderLambdaVersionType = z.infer<
  typeof CustomSMSSenderLambdaVersionTypeSchema
>

export const CustomSMSLambdaVersionConfigTypeSchema = z
  .object({
    LambdaVersion: z.intersection(
      CustomSMSSenderLambdaVersionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Signature of the "request" attribute in the "event" information that Amazon Cognito passes to your custom SMS Lambda function. The only supported value is <code>V1_0</code>.',
        }),
    ),
    LambdaArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send SMS notifications to users.',
        }),
    ),
  })
  .meta({ description: 'A custom SMS sender Lambda configuration type.' })

export type CustomSMSLambdaVersionConfigType = z.infer<
  typeof CustomSMSLambdaVersionConfigTypeSchema
>

export const CustomEmailSenderLambdaVersionTypeSchema = z.literal('V1_0')

export type CustomEmailSenderLambdaVersionType = z.infer<
  typeof CustomEmailSenderLambdaVersionTypeSchema
>

export const CustomEmailLambdaVersionConfigTypeSchema = z
  .object({
    LambdaVersion: z.intersection(
      CustomEmailSenderLambdaVersionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Signature of the "request" attribute in the "event" information Amazon Cognito passes to your custom email Lambda function. The only supported value is <code>V1_0</code>.',
        }),
    ),
    LambdaArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send email notifications to users.',
        }),
    ),
  })
  .meta({ description: 'A custom email sender Lambda configuration type.' })

export type CustomEmailLambdaVersionConfigType = z.infer<
  typeof CustomEmailLambdaVersionConfigTypeSchema
>

export const LambdaConfigTypeSchema = z
  .object({
    PreSignUp: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A pre-registration Lambda trigger.' }),
      )
      .exactOptional(),
    CustomMessage: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A custom Message Lambda trigger.' }),
      )
      .exactOptional(),
    PostConfirmation: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A post-confirmation Lambda trigger.' }),
      )
      .exactOptional(),
    PreAuthentication: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A pre-authentication Lambda trigger.' }),
      )
      .exactOptional(),
    PostAuthentication: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A post-authentication Lambda trigger.' }),
      )
      .exactOptional(),
    DefineAuthChallenge: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'Defines the authentication challenge.' }),
      )
      .exactOptional(),
    CreateAuthChallenge: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'Creates an authentication challenge.' }),
      )
      .exactOptional(),
    VerifyAuthChallengeResponse: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'Verifies the authentication challenge response.' }),
      )
      .exactOptional(),
    PreTokenGeneration: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'A Lambda trigger that is invoked before token generation.' }),
      )
      .exactOptional(),
    UserMigration: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The user migration Lambda config type.' }),
      )
      .exactOptional(),
    CustomSMSSender: z
      .intersection(
        CustomSMSLambdaVersionConfigTypeSchema,
        z.any().meta({ description: 'A custom SMS sender Lambda trigger.' }),
      )
      .exactOptional(),
    CustomEmailSender: z
      .intersection(
        CustomEmailLambdaVersionConfigTypeSchema,
        z.any().meta({ description: 'A custom email sender Lambda trigger.' }),
      )
      .exactOptional(),
    KMSKeyID: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an <a href="/kms/latest/developerguide/concepts.html#master_keys">KMS key</a>. Amazon Cognito uses the key to encrypt codes and temporary passwords sent to <code>CustomEmailSender</code> and <code>CustomSMSSender</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for Lambda triggers.' })

export type LambdaConfigType = z.infer<typeof LambdaConfigTypeSchema>

export const StatusTypeSchema = z.enum(['Enabled', 'Disabled'])

export type StatusType = z.infer<typeof StatusTypeSchema>

export const SchemaAttributesListTypeSchema = z.array(SchemaAttributeTypeSchema).min(1).max(50)

export type SchemaAttributesListType = z.infer<typeof SchemaAttributesListTypeSchema>

export const VerifiedAttributeTypeSchema = z.enum(['phone_number', 'email'])

export type VerifiedAttributeType = z.infer<typeof VerifiedAttributeTypeSchema>

export const VerifiedAttributesListTypeSchema = z.array(VerifiedAttributeTypeSchema)

export type VerifiedAttributesListType = z.infer<typeof VerifiedAttributesListTypeSchema>

export const AliasAttributeTypeSchema = z.enum(['phone_number', 'email', 'preferred_username'])

export type AliasAttributeType = z.infer<typeof AliasAttributeTypeSchema>

export const AliasAttributesListTypeSchema = z.array(AliasAttributeTypeSchema)

export type AliasAttributesListType = z.infer<typeof AliasAttributesListTypeSchema>

export const UsernameAttributeTypeSchema = z.enum(['phone_number', 'email'])

export type UsernameAttributeType = z.infer<typeof UsernameAttributeTypeSchema>

export const UsernameAttributesListTypeSchema = z.array(UsernameAttributeTypeSchema)

export type UsernameAttributesListType = z.infer<typeof UsernameAttributesListTypeSchema>

export const SmsVerificationMessageTypeSchema = z
  .string()
  .regex(/.*\{####\}.*/)
  .min(6)
  .max(140)

export type SmsVerificationMessageType = z.infer<typeof SmsVerificationMessageTypeSchema>

export const EmailVerificationMessageTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{####\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u)
  .min(6)
  .max(20000)

export type EmailVerificationMessageType = z.infer<typeof EmailVerificationMessageTypeSchema>

export const EmailVerificationSubjectTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .min(1)
  .max(140)

export type EmailVerificationSubjectType = z.infer<typeof EmailVerificationSubjectTypeSchema>

export const EmailVerificationMessageByLinkTypeSchema = z
  .string()
  .regex(
    /[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{##[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*##\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u,
  )
  .min(6)
  .max(20000)

export type EmailVerificationMessageByLinkType = z.infer<
  typeof EmailVerificationMessageByLinkTypeSchema
>

export const EmailVerificationSubjectByLinkTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .min(1)
  .max(140)

export type EmailVerificationSubjectByLinkType = z.infer<
  typeof EmailVerificationSubjectByLinkTypeSchema
>

export const DefaultEmailOptionTypeSchema = z.enum(['CONFIRM_WITH_LINK', 'CONFIRM_WITH_CODE'])

export type DefaultEmailOptionType = z.infer<typeof DefaultEmailOptionTypeSchema>

export const VerificationMessageTemplateTypeSchema = z
  .object({
    SmsMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description: 'The template for SMS messages that Amazon Cognito sends to your users.',
          }),
      )
      .exactOptional(),
    EmailMessage: z
      .intersection(
        EmailVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The template for email messages that Amazon Cognito sends to your users. You can set an <code>EmailMessage</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          }),
      )
      .exactOptional(),
    EmailSubject: z
      .intersection(
        EmailVerificationSubjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'The subject line for the email message template. You can set an <code>EmailSubject</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          }),
      )
      .exactOptional(),
    EmailMessageByLink: z
      .intersection(
        EmailVerificationMessageByLinkTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email message template for sending a confirmation link to the user. You can set an <code>EmailMessageByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          }),
      )
      .exactOptional(),
    EmailSubjectByLink: z
      .intersection(
        EmailVerificationSubjectByLinkTypeSchema,
        z
          .any()
          .meta({
            description:
              'The subject line for the email message template for sending a confirmation link to the user. You can set an <code>EmailSubjectByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          }),
      )
      .exactOptional(),
    DefaultEmailOption: z
      .intersection(
        DefaultEmailOptionTypeSchema,
        z.any().meta({ description: 'The default email option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The template for verification messages.' })

export type VerificationMessageTemplateType = z.infer<typeof VerificationMessageTemplateTypeSchema>

export const AttributesRequireVerificationBeforeUpdateTypeSchema = z.array(
  VerifiedAttributeTypeSchema,
)

export type AttributesRequireVerificationBeforeUpdateType = z.infer<
  typeof AttributesRequireVerificationBeforeUpdateTypeSchema
>

export const UserAttributeUpdateSettingsTypeSchema = z
  .object({
    AttributesRequireVerificationBeforeUpdate: z
      .intersection(
        AttributesRequireVerificationBeforeUpdateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Requires that your user verifies their email address, phone number, or both before Amazon Cognito updates the value of that attribute. When you update a user attribute that has this option activated, Amazon Cognito sends a verification message to the new phone number or email address. Amazon Cognito doesn’t change the value of the attribute until your user responds to the verification message and confirms the new value.</p> <p>You can verify an updated email address or phone number with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifyUserAttribute.html">VerifyUserAttribute</a> API request. You can also call the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a> API and set <code>email_verified</code> or <code>phone_number_verified</code> to true.</p> <p>When <code>AttributesRequireVerificationBeforeUpdate</code> is false, your user pool doesn\'t require that your users verify attribute changes before Amazon Cognito updates them. In a user pool where <code>AttributesRequireVerificationBeforeUpdate</code> is false, API operations that change attribute values can immediately update a user’s <code>email</code> or <code>phone_number</code> attribute.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
  })

export type UserAttributeUpdateSettingsType = z.infer<typeof UserAttributeUpdateSettingsTypeSchema>

export const UserPoolMfaTypeSchema = z.enum(['OFF', 'ON', 'OPTIONAL'])

export type UserPoolMfaType = z.infer<typeof UserPoolMfaTypeSchema>

export const DeviceConfigurationTypeSchema = z
  .object({
    ChallengeRequiredOnNewDevice: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>When true, a remembered device can sign in with device authentication instead of SMS and time-based one-time password (TOTP) factors for multi-factor authentication (MFA).</p> <note> <p>Whether or not <code>ChallengeRequiredOnNewDevice</code> is true, users who sign in with devices that have not been confirmed or remembered must still provide a second factor in a user pool that requires MFA.</p> </note>',
          }),
      )
      .exactOptional(),
    DeviceOnlyRememberedOnUserPrompt: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>When true, Amazon Cognito doesn\'t automatically remember a user\'s device when your app sends a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html"> ConfirmDevice</a> API request. In your app, create a prompt for your user to choose whether they want to remember their device. Return the user\'s choice in an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html"> UpdateDeviceStatus</a> API request.</p> <p>When <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>false</code>, Amazon Cognito immediately remembers devices that you register in a <code>ConfirmDevice</code> API request.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The device-remembering configuration for a user pool. A <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html"> DescribeUserPool</a> request returns a null value for this object when the user pool isn\'t configured to remember devices. When device remembering is active, you can remember a user\'s device with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html">ConfirmDevice</a> API request. Additionally. when the property <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>true</code>, you must follow <code>ConfirmDevice</code> with an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html">UpdateDeviceStatus</a> API request that sets the user\'s device to <code>remembered</code> or <code>not_remembered</code>.</p> <p>To sign in with a remembered device, include <code>DEVICE_KEY</code> in the authentication parameters in your user\'s <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html"> InitiateAuth</a> request. If your app doesn\'t include a <code>DEVICE_KEY</code> parameter, the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html#API_InitiateAuth_ResponseSyntax">response</a> from Amazon Cognito includes newly-generated <code>DEVICE_KEY</code> and <code>DEVICE_GROUP_KEY</code> values under <code>NewDeviceMetadata</code>. Store these values to use in future device-authentication requests.</p> <note> <p>When you provide a value for any property of <code>DeviceConfiguration</code>, you activate the device remembering for the user pool.</p> </note>',
  })

export type DeviceConfigurationType = z.infer<typeof DeviceConfigurationTypeSchema>

export const EmailAddressTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+@[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)

export type EmailAddressType = z.infer<typeof EmailAddressTypeSchema>

export const EmailSendingAccountTypeSchema = z.enum(['COGNITO_DEFAULT', 'DEVELOPER'])

export type EmailSendingAccountType = z.infer<typeof EmailSendingAccountTypeSchema>

export const SESConfigurationSetSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type SESConfigurationSet = z.infer<typeof SESConfigurationSetSchema>

export const EmailConfigurationTypeSchema = z
  .object({
    SourceArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of a verified email address or an address from a verified domain in Amazon SES. You can set a <code>SourceArn</code> email from a verified domain only with an API request. You can set a verified email address, but not an address in a verified domain, in the Amazon Cognito console. Amazon Cognito uses the email address that you provide in one of the following ways, depending on the value that you specify for the <code>EmailSendingAccount</code> parameter:</p> <ul> <li> <p>If you specify <code>COGNITO_DEFAULT</code>, Amazon Cognito uses this address as the custom FROM address when it emails your users using its built-in email account.</p> </li> <li> <p>If you specify <code>DEVELOPER</code>, Amazon Cognito emails your users with this address by calling Amazon SES on your behalf.</p> </li> </ul> <p>The Region value of the <code>SourceArn</code> parameter must indicate a supported Amazon Web Services Region of your user pool. Typically, the Region in the <code>SourceArn</code> and the user pool Region are the same. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html#user-pool-email-developer-region-mapping">Amazon SES email configuration regions</a> in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html">Amazon Cognito Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    ReplyToEmailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z
          .any()
          .meta({
            description: 'The destination to which the receiver of the email should reply.',
          }),
      )
      .exactOptional(),
    EmailSendingAccount: z
      .intersection(
        EmailSendingAccountTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Amazon Cognito uses its built-in functionality to send your users email messages, or uses your Amazon Simple Email Service email configuration. Specify one of the following values:</p> <dl> <dt>COGNITO_DEFAULT</dt> <dd> <p>When Amazon Cognito emails your users, it uses its built-in email functionality. When you use the default option, Amazon Cognito allows only a limited number of emails each day for your user pool. For typical production environments, the default email limit is less than the required delivery volume. To achieve a higher delivery volume, specify DEVELOPER to use your Amazon SES email configuration.</p> <p>To look up the email delivery limit for the default option, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/limits.html">Limits</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <p>The default FROM address is <code>no-reply@verificationemail.com</code>. To customize the FROM address, provide the Amazon Resource Name (ARN) of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> </dd> <dt>DEVELOPER</dt> <dd> <p>When Amazon Cognito emails your users, it uses your Amazon SES configuration. Amazon Cognito calls Amazon SES on your behalf to send email from your verified email address. When you use this option, the email delivery limits are the same limits that apply to your Amazon SES verified email address in your Amazon Web Services account.</p> <p>If you use this option, provide the ARN of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> <p>Before Amazon Cognito can email your users, it requires additional permissions to call Amazon SES on your behalf. When you update your user pool with this option, Amazon Cognito creates a <i>service-linked role</i>, which is a type of role in your Amazon Web Services account. This role contains the permissions that allow you to access Amazon SES and send email messages from your email address. For more information about the service-linked role that Amazon Cognito creates, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/using-service-linked-roles.html">Using Service-Linked Roles for Amazon Cognito</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    From: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'Either the sender’s email address or the sender’s name with their email address. For example, <code>testuser@example.com</code> or <code>Test User &lt;testuser@example.com&gt;</code>. This address appears before the body of the email.',
          }),
      )
      .exactOptional(),
    ConfigurationSet: z
      .intersection(
        SESConfigurationSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>The set of configuration rules that can be applied to emails sent using Amazon Simple Email Service. A configuration set is applied to an email by including a reference to the configuration set in the headers of the email. Once applied, all of the rules in that configuration set are applied to the email. Configuration sets can be used to apply the following types of rules to emails: </p> <dl> <dt>Event publishing</dt> <dd> <p>Amazon Simple Email Service can track the number of send, delivery, open, click, bounce, and complaint events for each email sent. Use event publishing to send information about these events to other Amazon Web Services services such as and Amazon CloudWatch</p> </dd> <dt>IP pool management</dt> <dd> <p>When leasing dedicated IP addresses with Amazon Simple Email Service, you can create groups of IP addresses, called dedicated IP pools. You can then associate the dedicated IP pools with configuration sets.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.</p> <note> <p>Amazon Cognito can send email messages with Amazon Simple Email Service resources in the Amazon Web Services Region where you created your user pool, and in alternate Regions in some cases. For more information on the supported Regions, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html">Email settings for Amazon Cognito user pools</a>.</p> </note>',
  })

export type EmailConfigurationType = z.infer<typeof EmailConfigurationTypeSchema>

export const RegionCodeTypeSchema = z.string().min(5).max(32)

export type RegionCodeType = z.infer<typeof RegionCodeTypeSchema>

export const SmsConfigurationTypeSchema = z
  .object({
    SnsCallerArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS caller. This is the ARN of the IAM role in your Amazon Web Services account that Amazon Cognito will use to send SMS messages. SMS messages are subject to a <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html">spending limit</a>. ',
        }),
    ),
    ExternalId: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The external ID provides additional security for your IAM role. You can use an <code>ExternalId</code> with the IAM role that you use with Amazon SNS to send SMS messages for your user pool. If you provide an <code>ExternalId</code>, your Amazon Cognito user pool includes it in the request to assume your IAM role. You can configure the role trust policy to require that Amazon Cognito, and any principal, provide the <code>ExternalID</code>. If you use the Amazon Cognito Management Console to create a role for SMS multi-factor authentication (MFA), Amazon Cognito creates a role with the required permissions and a trust policy that demonstrates use of the <code>ExternalId</code>.</p> <p>For more information about the <code>ExternalId</code> of a role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html">How to use an external ID when granting access to your Amazon Web Services resources to a third party</a> </p>',
          }),
      )
      .exactOptional(),
    SnsRegion: z
      .intersection(
        RegionCodeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services Region to use with Amazon SNS integration. You can choose the same Region as your user pool, or a supported <b>Legacy Amazon SNS alternate Region</b>. </p> <p> Amazon Cognito resources in the Asia Pacific (Seoul) Amazon Web Services Region must use your Amazon SNS configuration in the Asia Pacific (Tokyo) Region. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html">SMS message settings for Amazon Cognito user pools</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The SMS configuration type is the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
  })

export type SmsConfigurationType = z.infer<typeof SmsConfigurationTypeSchema>

export const TagValueTypeSchema = z.string().min(0).max(256)

export type TagValueType = z.infer<typeof TagValueTypeSchema>

export const UserPoolTagsTypeSchema = z.record(z.string(), TagValueTypeSchema)

export type UserPoolTagsType = z.infer<typeof UserPoolTagsTypeSchema>

export const DomainTypeSchema = z
  .string()
  .regex(/^[a-z0-9](?:[a-z0-9\-]{0,61}[a-z0-9])?$/)
  .min(1)
  .max(63)

export type DomainType = z.infer<typeof DomainTypeSchema>

export const AdminCreateUserUnusedAccountValidityDaysTypeSchema = z.int().min(0).max(365)

export type AdminCreateUserUnusedAccountValidityDaysType = z.infer<
  typeof AdminCreateUserUnusedAccountValidityDaysTypeSchema
>

export const MessageTemplateTypeSchema = z
  .object({
    SMSMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z.any().meta({ description: 'The message template for SMS messages.' }),
      )
      .exactOptional(),
    EmailMessage: z
      .intersection(
        EmailVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The message template for email messages. EmailMessage is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
          }),
      )
      .exactOptional(),
    EmailSubject: z
      .intersection(
        EmailVerificationSubjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'The subject line for email messages. EmailSubject is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The message template structure.' })

export type MessageTemplateType = z.infer<typeof MessageTemplateTypeSchema>

export const AdminCreateUserConfigTypeSchema = z
  .object({
    AllowAdminCreateUserOnly: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>True</code> if only the administrator is allowed to create user profiles. Set to <code>False</code> if users can sign themselves up via an app.',
          }),
      )
      .exactOptional(),
    UnusedAccountValidityDays: z
      .intersection(
        AdminCreateUserUnusedAccountValidityDaysTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user account expiration limit, in days, after which a new account that hasn\'t signed in is no longer usable. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again, specifying <code>"RESEND"</code> for the <code>MessageAction</code> parameter. The default value for this parameter is 7. </p> <note> <p>If you set a value for <code>TemporaryPasswordValidityDays</code> in <code>PasswordPolicy</code>, that value will be used, and <code>UnusedAccountValidityDays</code> will be no longer be an available parameter for that user pool.</p> </note>',
          }),
      )
      .exactOptional(),
    InviteMessageTemplate: z
      .intersection(
        MessageTemplateTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The message template to be used for the welcome message to new users.</p> <p>See also <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-message-customizations.html#cognito-user-pool-settings-user-invitation-message-customization">Customizing User Invitation Messages</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for creating a new user profile.' })

export type AdminCreateUserConfigType = z.infer<typeof AdminCreateUserConfigTypeSchema>

export const AdvancedSecurityModeTypeSchema = z.enum(['OFF', 'AUDIT', 'ENFORCED'])

export type AdvancedSecurityModeType = z.infer<typeof AdvancedSecurityModeTypeSchema>

export const UserPoolAddOnsTypeSchema = z
  .object({
    AdvancedSecurityMode: z.intersection(
      AdvancedSecurityModeTypeSchema,
      z
        .any()
        .meta({
          description: 'The operating mode of advanced security features in your user pool.',
        }),
    ),
  })
  .meta({
    description:
      '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
  })

export type UserPoolAddOnsType = z.infer<typeof UserPoolAddOnsTypeSchema>

export const UsernameConfigurationTypeSchema = z
  .object({
    CaseSensitive: z.intersection(
      WrappedBooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether user name case sensitivity will be applied for all users in the user pool through Amazon Cognito APIs. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, users can sign in as the same user when they enter a different capitalization of their user name.</p> <p>Valid values include:</p> <dl> <dt>True</dt> <dd> <p>Enables case sensitivity for all username input. When this option is set to <code>True</code>, users must sign in using the exact capitalization of their given username, such as “UserName”. This is the default value.</p> </dd> <dt>False</dt> <dd> <p>Enables case insensitivity for all username input. For example, when this option is set to <code>False</code>, users can sign in using <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>. This option also enables both <code>preferred_username</code> and <code>email</code> alias to be case insensitive, in addition to the <code>username</code> attribute.</p> </dd> </dl>',
        }),
    ),
  })
  .meta({ description: 'The username configuration type. ' })

export type UsernameConfigurationType = z.infer<typeof UsernameConfigurationTypeSchema>

export const PriorityTypeSchema = z.int().min(1).max(2)

export type PriorityType = z.infer<typeof PriorityTypeSchema>

export const RecoveryOptionNameTypeSchema = z.enum([
  'verified_email',
  'verified_phone_number',
  'admin_only',
])

export type RecoveryOptionNameType = z.infer<typeof RecoveryOptionNameTypeSchema>

export const RecoveryOptionTypeSchema = z
  .object({
    Priority: z.intersection(
      PriorityTypeSchema,
      z
        .any()
        .meta({
          description:
            'A positive integer specifying priority of a method with 1 being the highest priority.',
        }),
    ),
    Name: z.intersection(
      RecoveryOptionNameTypeSchema,
      z.any().meta({ description: 'The recovery method for a user.' }),
    ),
  })
  .meta({
    description: 'A map containing a priority as a key, and recovery method name as a value.',
  })

export type RecoveryOptionType = z.infer<typeof RecoveryOptionTypeSchema>

export const RecoveryMechanismsTypeSchema = z.array(RecoveryOptionTypeSchema).min(1).max(2)

export type RecoveryMechanismsType = z.infer<typeof RecoveryMechanismsTypeSchema>

export const AccountRecoverySettingTypeSchema = z
  .object({
    RecoveryMechanisms: z
      .intersection(
        RecoveryMechanismsTypeSchema,
        z.any().meta({ description: 'The list of <code>RecoveryOptionTypes</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data type for <code>AccountRecoverySetting</code>.' })

export type AccountRecoverySettingType = z.infer<typeof AccountRecoverySettingTypeSchema>

export const UserPoolTypeSchema = z
  .object({
    Id: z
      .intersection(UserPoolIdTypeSchema, z.any().meta({ description: 'The ID of the user pool.' }))
      .exactOptional(),
    Name: z
      .intersection(
        UserPoolNameTypeSchema,
        z.any().meta({ description: 'The name of the user pool.' }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        UserPoolPolicyTypeSchema,
        z.any().meta({ description: 'The policies associated with the user pool.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          }),
      )
      .exactOptional(),
    LambdaConfig: z
      .intersection(
        LambdaConfigTypeSchema,
        z.any().meta({ description: 'The Lambda triggers associated with the user pool.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(StatusTypeSchema, z.any().meta({ description: 'The status of a user pool.' }))
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
    SchemaAttributes: z
      .intersection(
        SchemaAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
          }),
      )
      .exactOptional(),
    AutoVerifiedAttributes: z
      .intersection(
        VerifiedAttributesListTypeSchema,
        z.any().meta({ description: 'The attributes that are auto-verified in a user pool.' }),
      )
      .exactOptional(),
    AliasAttributes: z
      .intersection(
        AliasAttributesListTypeSchema,
        z.any().meta({ description: 'The attributes that are aliased in a user pool.' }),
      )
      .exactOptional(),
    UsernameAttributes: z
      .intersection(
        UsernameAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a user can use an email address or phone number as a username when they sign up.',
          }),
      )
      .exactOptional(),
    SmsVerificationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationMessage: z
      .intersection(
        EmailVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationSubject: z
      .intersection(
        EmailVerificationSubjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    VerificationMessageTemplate: z
      .intersection(
        VerificationMessageTemplateTypeSchema,
        z.any().meta({ description: 'The template for verification messages.' }),
      )
      .exactOptional(),
    SmsAuthenticationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z.any().meta({ description: 'The contents of the SMS authentication message.' }),
      )
      .exactOptional(),
    UserAttributeUpdateSettings: z
      .intersection(
        UserAttributeUpdateSettingsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          }),
      )
      .exactOptional(),
    MfaConfiguration: z
      .intersection(
        UserPoolMfaTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Can be one of the following values:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren't required and can't be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify required when you're initially creating a user pool.</p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DeviceConfiguration: z
      .intersection(
        DeviceConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          }),
      )
      .exactOptional(),
    EstimatedNumberOfUsers: z
      .intersection(
        IntegerTypeSchema,
        z.any().meta({ description: 'A number estimating the size of the user pool.' }),
      )
      .exactOptional(),
    EmailConfiguration: z
      .intersection(
        EmailConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
          }),
      )
      .exactOptional(),
    SmsConfiguration: z
      .intersection(
        SmsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    UserPoolTags: z
      .intersection(
        UserPoolTagsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The tags that are assigned to the user pool. A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          }),
      )
      .exactOptional(),
    SmsConfigurationFailure: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason why the SMS configuration can\'t send the messages to your users.</p> <p>This message might include comma-separated values to describe why your SMS configuration can\'t send messages to user pool end users.</p> <dl> <dt>InvalidSmsRoleAccessPolicyException</dt> <dd> <p>The Identity and Access Management role that Amazon Cognito uses to send SMS messages isn\'t properly configured. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SmsConfigurationType.html">SmsConfigurationType</a>.</p> </dd> <dt>SNSSandbox</dt> <dd> <p>The Amazon Web Services account is in the SNS SMS Sandbox and messages will only reach verified end users. This parameter won’t get populated with SNSSandbox if the user creating the user pool doesn’t have SNS permissions. To learn how to move your Amazon Web Services account out of the sandbox, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox-moving-to-production.html">Moving out of the SMS sandbox</a>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    EmailConfigurationFailure: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'Deprecated. Review error codes from API requests with <code>EventSource:cognito-idp.amazonaws.com</code> in CloudTrail for information about problems with user pool email configuration.',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        DomainTypeSchema,
        z
          .any()
          .meta({
            description: 'The domain prefix, if the user pool has a domain associated with it.',
          }),
      )
      .exactOptional(),
    CustomDomain: z
      .intersection(
        DomainTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A custom domain name that you provide to Amazon Cognito. This parameter applies only if you use a custom domain to host the sign-up and sign-in pages for your application. An example of a custom domain name might be <code>auth.example.com</code>.</p> <p>For more information about adding a custom domain to your user pool, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html">Using Your Own Domain for the Hosted UI</a>.</p>',
          }),
      )
      .exactOptional(),
    AdminCreateUserConfig: z
      .intersection(
        AdminCreateUserConfigTypeSchema,
        z
          .any()
          .meta({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      )
      .exactOptional(),
    UserPoolAddOns: z
      .intersection(
        UserPoolAddOnsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    UsernameConfiguration: z
      .intersection(
        UsernameConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Case sensitivity of the username input for the selected sign-in option. For example, when case sensitivity is set to <code>False</code>, users can sign in using either "username" or "Username". This configuration is immutable once it has been set. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnTypeSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the user pool.' }),
      )
      .exactOptional(),
    AccountRecoverySetting: z
      .intersection(
        AccountRecoverySettingTypeSchema,
        z
          .any()
          .meta({
            description:
              "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for information about the user pool.' })

export type UserPoolType = z.infer<typeof UserPoolTypeSchema>

export const CreateUserPoolResponseSchema = z
  .object({
    UserPool: z
      .intersection(
        UserPoolTypeSchema,
        z.any().meta({ description: 'A container for the user pool details.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the response from the server for the request to create a user pool.',
  })

export type CreateUserPoolResponse = z.infer<typeof CreateUserPoolResponseSchema>

export const CreateUserPoolRequestSchema = z
  .object({
    PoolName: z.intersection(
      UserPoolNameTypeSchema,
      z.any().meta({ description: 'A string used to name the user pool.' }),
    ),
    Policies: z
      .intersection(
        UserPoolPolicyTypeSchema,
        z.any().meta({ description: 'The policies associated with the new user pool.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          }),
      )
      .exactOptional(),
    LambdaConfig: z
      .intersection(
        LambdaConfigTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Lambda trigger configuration information for the new user pool.</p> <note> <p>In a push model, event sources (such as Amazon S3 and custom applications) need permission to invoke a function. So you must make an extra call to add permission for these event sources to invoke your Lambda function.</p> <p/> <p>For more information on using the Lambda API to add permission, see<a href="https://docs.aws.amazon.com/lambda/latest/dg/API_AddPermission.html"> AddPermission </a>. </p> <p>For adding permission using the CLI, see<a href="https://docs.aws.amazon.com/cli/latest/reference/lambda/add-permission.html"> add-permission </a>.</p> </note>',
          }),
      )
      .exactOptional(),
    AutoVerifiedAttributes: z
      .intersection(
        VerifiedAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The attributes to be auto-verified. Possible values: <b>email</b>, <b>phone_number</b>.',
          }),
      )
      .exactOptional(),
    AliasAttributes: z
      .intersection(
        AliasAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'Attributes supported as an alias for this user pool. Possible values: <b>phone_number</b>, <b>email</b>, or <b>preferred_username</b>.',
          }),
      )
      .exactOptional(),
    UsernameAttributes: z
      .intersection(
        UsernameAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a user can use an email address or phone number as a username when they sign up.',
          }),
      )
      .exactOptional(),
    SmsVerificationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationMessage: z
      .intersection(
        EmailVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationSubject: z
      .intersection(
        EmailVerificationSubjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    VerificationMessageTemplate: z
      .intersection(
        VerificationMessageTemplateTypeSchema,
        z
          .any()
          .meta({
            description:
              "The template for the verification message that the user sees when the app requests permission to access the user's information.",
          }),
      )
      .exactOptional(),
    SmsAuthenticationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z.any().meta({ description: 'A string representing the SMS authentication message.' }),
      )
      .exactOptional(),
    MfaConfiguration: z
      .intersection(
        UserPoolMfaTypeSchema,
        z.any().meta({ description: 'Specifies MFA configuration details.' }),
      )
      .exactOptional(),
    UserAttributeUpdateSettings: z
      .intersection(
        UserAttributeUpdateSettingsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          }),
      )
      .exactOptional(),
    DeviceConfiguration: z
      .intersection(
        DeviceConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          }),
      )
      .exactOptional(),
    EmailConfiguration: z
      .intersection(
        EmailConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
          }),
      )
      .exactOptional(),
    SmsConfiguration: z
      .intersection(
        SmsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    UserPoolTags: z
      .intersection(
        UserPoolTagsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
          }),
      )
      .exactOptional(),
    AdminCreateUserConfig: z
      .intersection(
        AdminCreateUserConfigTypeSchema,
        z
          .any()
          .meta({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        SchemaAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'An array of schema attributes for the new user pool. These attributes can be standard or custom attributes.',
          }),
      )
      .exactOptional(),
    UserPoolAddOns: z
      .intersection(
        UserPoolAddOnsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    UsernameConfiguration: z
      .intersection(
        UsernameConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Case sensitivity on the username input for the selected sign-in option. When case sensitivity is set to <code>False</code> (case insensitive), users can sign in with any combination of capital and lowercase letters. For example, <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>, or for email, <code>email@example.com</code> or <code>EMaiL@eXamplE.Com</code>. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, Amazon Cognito treats any variation in case as the same user, and prevents a case variation from being assigned to the same attribute for a different user.</p> <p>This configuration is immutable after you set it. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.</p>',
          }),
      )
      .exactOptional(),
    AccountRecoverySetting: z
      .intersection(
        AccountRecoverySettingTypeSchema,
        z
          .any()
          .meta({
            description:
              "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to create a user pool.' })

export type CreateUserPoolRequest = z.infer<typeof CreateUserPoolRequestSchema>

export const UserPoolTaggingExceptionSchema = z.any()

export type UserPoolTaggingException = z.infer<typeof UserPoolTaggingExceptionSchema>

export const ClientNameTypeSchema = z
  .string()
  .regex(/[\w\s+=,.@-]+/)
  .min(1)
  .max(128)

export type ClientNameType = z.infer<typeof ClientNameTypeSchema>

export const ClientSecretTypeSchema = z
  .string()
  .regex(/[\w+]+/)
  .min(1)
  .max(64)

export type ClientSecretType = z.infer<typeof ClientSecretTypeSchema>

export const RefreshTokenValidityTypeSchema = z.int().min(0).max(315360000)

export type RefreshTokenValidityType = z.infer<typeof RefreshTokenValidityTypeSchema>

export const AccessTokenValidityTypeSchema = z.int().min(1).max(86400)

export type AccessTokenValidityType = z.infer<typeof AccessTokenValidityTypeSchema>

export const IdTokenValidityTypeSchema = z.int().min(1).max(86400)

export type IdTokenValidityType = z.infer<typeof IdTokenValidityTypeSchema>

export const TimeUnitsTypeSchema = z.enum(['seconds', 'minutes', 'hours', 'days'])

export type TimeUnitsType = z.infer<typeof TimeUnitsTypeSchema>

export const TokenValidityUnitsTypeSchema = z
  .object({
    AccessToken: z
      .intersection(
        TimeUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              ' A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>AccessTokenValidity</code> parameter. The default <code>AccessTokenValidity</code> time unit is hours. <code>AccessTokenValidity</code> duration can range from five minutes to one day.',
          }),
      )
      .exactOptional(),
    IdToken: z
      .intersection(
        TimeUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>IdTokenValidity</code> parameter. The default <code>IdTokenValidity</code> time unit is hours. <code>IdTokenValidity</code> duration can range from five minutes to one day.',
          }),
      )
      .exactOptional(),
    RefreshToken: z
      .intersection(
        TimeUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>RefreshTokenValidity</code> parameter. The default <code>RefreshTokenValidity</code> time unit is days. <code>RefreshTokenValidity</code> duration can range from 60 minutes to 10 years.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The data type TokenValidityUnits specifies the time units you use when you set the duration of ID, access, and refresh tokens.',
  })

export type TokenValidityUnitsType = z.infer<typeof TokenValidityUnitsTypeSchema>

export const ClientPermissionTypeSchema = z.string().min(1).max(2048)

export type ClientPermissionType = z.infer<typeof ClientPermissionTypeSchema>

export const ClientPermissionListTypeSchema = z.array(ClientPermissionTypeSchema)

export type ClientPermissionListType = z.infer<typeof ClientPermissionListTypeSchema>

export const ExplicitAuthFlowsTypeSchema = z.enum([
  'ADMIN_NO_SRP_AUTH',
  'CUSTOM_AUTH_FLOW_ONLY',
  'USER_PASSWORD_AUTH',
  'ALLOW_ADMIN_USER_PASSWORD_AUTH',
  'ALLOW_CUSTOM_AUTH',
  'ALLOW_USER_PASSWORD_AUTH',
  'ALLOW_USER_SRP_AUTH',
  'ALLOW_REFRESH_TOKEN_AUTH',
])

export type ExplicitAuthFlowsType = z.infer<typeof ExplicitAuthFlowsTypeSchema>

export const ExplicitAuthFlowsListTypeSchema = z.array(ExplicitAuthFlowsTypeSchema)

export type ExplicitAuthFlowsListType = z.infer<typeof ExplicitAuthFlowsListTypeSchema>

export const SupportedIdentityProvidersListTypeSchema = z.array(ProviderNameTypeSchema)

export type SupportedIdentityProvidersListType = z.infer<
  typeof SupportedIdentityProvidersListTypeSchema
>

export const RedirectUrlTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(1024)

export type RedirectUrlType = z.infer<typeof RedirectUrlTypeSchema>

export const CallbackURLsListTypeSchema = z.array(RedirectUrlTypeSchema).min(0).max(100)

export type CallbackURLsListType = z.infer<typeof CallbackURLsListTypeSchema>

export const LogoutURLsListTypeSchema = z.array(RedirectUrlTypeSchema).min(0).max(100)

export type LogoutURLsListType = z.infer<typeof LogoutURLsListTypeSchema>

export const OAuthFlowTypeSchema = z.enum(['code', 'implicit', 'client_credentials'])

export type OAuthFlowType = z.infer<typeof OAuthFlowTypeSchema>

export const OAuthFlowsTypeSchema = z.array(OAuthFlowTypeSchema).min(0).max(3)

export type OAuthFlowsType = z.infer<typeof OAuthFlowsTypeSchema>

export const ScopeTypeSchema = z
  .string()
  .regex(/[\x21\x23-\x5B\x5D-\x7E]+/)
  .min(1)
  .max(256)

export type ScopeType = z.infer<typeof ScopeTypeSchema>

export const ScopeListTypeSchema = z.array(ScopeTypeSchema).max(50)

export type ScopeListType = z.infer<typeof ScopeListTypeSchema>

export const HexStringTypeSchema = z.string().regex(/^[0-9a-fA-F]+$/)

export type HexStringType = z.infer<typeof HexStringTypeSchema>

export const AnalyticsConfigurationTypeSchema = z
  .object({
    ApplicationId: z
      .intersection(
        HexStringTypeSchema,
        z.any().meta({ description: 'The application ID for an Amazon Pinpoint application.' }),
      )
      .exactOptional(),
    ApplicationArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Pinpoint project. You can use the Amazon Pinpoint project to integrate with the chosen user pool Client. Amazon Cognito publishes events to the Amazon Pinpoint project that the app ARN declares.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an Identity and Access Management role that authorizes Amazon Cognito to publish events to Amazon Pinpoint analytics.',
          }),
      )
      .exactOptional(),
    ExternalId: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The external ID.' }))
      .exactOptional(),
    UserDataShared: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>UserDataShared</code> is <code>true</code>, Amazon Cognito includes user data in the events that it publishes to Amazon Pinpoint analytics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for a user pool.</p> <note> <p>In Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
  })

export type AnalyticsConfigurationType = z.infer<typeof AnalyticsConfigurationTypeSchema>

export const PreventUserExistenceErrorTypesSchema = z.enum(['LEGACY', 'ENABLED'])

export type PreventUserExistenceErrorTypes = z.infer<typeof PreventUserExistenceErrorTypesSchema>

export const AuthSessionValidityTypeSchema = z.int().min(3).max(15)

export type AuthSessionValidityType = z.infer<typeof AuthSessionValidityTypeSchema>

export const UserPoolClientTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z.any().meta({ description: 'The user pool ID for the user pool client.' }),
      )
      .exactOptional(),
    ClientName: z
      .intersection(
        ClientNameTypeSchema,
        z
          .any()
          .meta({ description: 'The client name from the user pool request of the client type.' }),
      )
      .exactOptional(),
    ClientId: z
      .intersection(
        ClientIdTypeSchema,
        z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
      )
      .exactOptional(),
    ClientSecret: z
      .intersection(
        ClientSecretTypeSchema,
        z
          .any()
          .meta({
            description: 'The client secret from the user pool request of the client type.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
    RefreshTokenValidity: z
      .intersection(
        RefreshTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          }),
      )
      .exactOptional(),
    AccessTokenValidity: z
      .intersection(
        AccessTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    IdTokenValidity: z
      .intersection(
        IdTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    TokenValidityUnits: z
      .intersection(
        TokenValidityUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The time units used to specify the token validity times of each token type: ID, access, and refresh.',
          }),
      )
      .exactOptional(),
    ReadAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z.any().meta({ description: 'The Read-only attributes.' }),
      )
      .exactOptional(),
    WriteAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z.any().meta({ description: 'The writeable attributes.' }),
      )
      .exactOptional(),
    ExplicitAuthFlows: z
      .intersection(
        ExplicitAuthFlowsListTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          }),
      )
      .exactOptional(),
    SupportedIdentityProviders: z
      .intersection(
        SupportedIdentityProvidersListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
          }),
      )
      .exactOptional(),
    CallbackURLs: z
      .intersection(
        CallbackURLsListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          }),
      )
      .exactOptional(),
    LogoutURLs: z
      .intersection(
        LogoutURLsListTypeSchema,
        z.any().meta({ description: 'A list of allowed logout URLs for the IdPs.' }),
      )
      .exactOptional(),
    DefaultRedirectURI: z
      .intersection(
        RedirectUrlTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlows: z
      .intersection(
        OAuthFlowsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    AllowedOAuthScopes: z
      .intersection(
        ScopeListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The OAuth scopes that your app client supports. Possible values that OAuth provides are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values that Amazon Web Services provides are <code>aws.cognito.signin.user.admin</code>. Amazon Cognito also supports custom scopes that you create in Resource Servers.',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlowsUserPoolClient: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          }),
      )
      .exactOptional(),
    AnalyticsConfiguration: z
      .intersection(
        AnalyticsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Pinpoint analytics configuration for the user pool client.</p> <note> <p>Amazon Cognito user pools only support sending events to Amazon Pinpoint projects in the US East (N. Virginia) us-east-1 Region, regardless of the Region where the user pool resides.</p> </note>',
          }),
      )
      .exactOptional(),
    PreventUserExistenceErrors: z
      .intersection(
        PreventUserExistenceErrorTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the old behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    EnableTokenRevocation: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether token revocation is activated for the user pool client. When you create a new user pool client, token revocation is activated by default. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
          }),
      )
      .exactOptional(),
    EnablePropagateAdditionalUserContextData: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>When <code>EnablePropagateAdditionalUserContextData</code> is true, Amazon Cognito accepts an <code>IpAddress</code> value that you send in the <code>UserContextData</code> parameter. The <code>UserContextData</code> parameter sends information to Amazon Cognito advanced security for risk analysis. You can send <code>UserContextData</code> when you sign in Amazon Cognito native users with the <code>InitiateAuth</code> and <code>RespondToAuthChallenge</code> API operations.</p> <p>When <code>EnablePropagateAdditionalUserContextData</code> is false, you can't send your user's source IP address to Amazon Cognito advanced security with unauthenticated API operations. <code>EnablePropagateAdditionalUserContextData</code> doesn't affect whether you can send a source IP address in a <code>ContextData</code> parameter with the authenticated API operations <code>AdminInitiateAuth</code> and <code>AdminRespondToAuthChallenge</code>.</p> <p>You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint\">Adding user device and session data to API requests</a>.</p>",
          }),
      )
      .exactOptional(),
    AuthSessionValidity: z
      .intersection(
        AuthSessionValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a user pool client.' })

export type UserPoolClientType = z.infer<typeof UserPoolClientTypeSchema>

export const CreateUserPoolClientResponseSchema = z
  .object({
    UserPoolClient: z
      .intersection(
        UserPoolClientTypeSchema,
        z.any().meta({ description: 'The user pool client that was just created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response from the server to create a user pool client.' })

export type CreateUserPoolClientResponse = z.infer<typeof CreateUserPoolClientResponseSchema>

export const GenerateSecretSchema = z.boolean()

export type GenerateSecret = z.infer<typeof GenerateSecretSchema>

export const CreateUserPoolClientRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to create a user pool client.',
        }),
    ),
    ClientName: z.intersection(
      ClientNameTypeSchema,
      z
        .any()
        .meta({
          description: 'The client name for the user pool client you would like to create.',
        }),
    ),
    GenerateSecret: z
      .intersection(
        GenerateSecretSchema,
        z
          .any()
          .meta({
            description:
              'Boolean to specify whether you want to generate a secret for the user pool client being created.',
          }),
      )
      .exactOptional(),
    RefreshTokenValidity: z
      .intersection(
        RefreshTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          }),
      )
      .exactOptional(),
    AccessTokenValidity: z
      .intersection(
        AccessTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    IdTokenValidity: z
      .intersection(
        IdTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    TokenValidityUnits: z
      .intersection(
        TokenValidityUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The units in which the validity times are represented. The default unit for RefreshToken is days, and default for ID and access tokens are hours.',
          }),
      )
      .exactOptional(),
    ReadAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z.any().meta({ description: 'The read attributes.' }),
      )
      .exactOptional(),
    WriteAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user pool attributes that the app client can write to.</p> <p>If your app client allows users to sign in through an IdP, this array must include all attributes that you have mapped to IdP attributes. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If your app client does not have write access to a mapped attribute, Amazon Cognito throws an error when it tries to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying IdP Attribute Mappings for Your user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    ExplicitAuthFlows: z
      .intersection(
        ExplicitAuthFlowsListTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          }),
      )
      .exactOptional(),
    SupportedIdentityProviders: z
      .intersection(
        SupportedIdentityProvidersListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of provider names for the identity providers (IdPs) that are supported on this client. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, and <code>LoginWithAmazon</code>. You can also specify the names that you configured for the SAML and OIDC IdPs in your user pool, for example <code>MySAMLIdP</code> or <code>MyOIDCIdP</code>.',
          }),
      )
      .exactOptional(),
    CallbackURLs: z
      .intersection(
        CallbackURLsListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          }),
      )
      .exactOptional(),
    LogoutURLs: z
      .intersection(
        LogoutURLsListTypeSchema,
        z.any().meta({ description: 'A list of allowed logout URLs for the IdPs.' }),
      )
      .exactOptional(),
    DefaultRedirectURI: z
      .intersection(
        RedirectUrlTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlows: z
      .intersection(
        OAuthFlowsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    AllowedOAuthScopes: z
      .intersection(
        ScopeListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlowsUserPoolClient: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          }),
      )
      .exactOptional(),
    AnalyticsConfiguration: z
      .intersection(
        AnalyticsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user pool analytics configuration for collecting metrics and sending them to your Amazon Pinpoint campaign.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in Amazon Web Services Region us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
          }),
      )
      .exactOptional(),
    PreventUserExistenceErrors: z
      .intersection(
        PreventUserExistenceErrorTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    EnableTokenRevocation: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <p>If you don\'t include this parameter, token revocation is automatically activated for the new user pool client.</p>',
          }),
      )
      .exactOptional(),
    EnablePropagateAdditionalUserContextData: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
          }),
      )
      .exactOptional(),
    AuthSessionValidity: z
      .intersection(
        AuthSessionValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to create a user pool client.' })

export type CreateUserPoolClientRequest = z.infer<typeof CreateUserPoolClientRequestSchema>

export const ScopeDoesNotExistExceptionSchema = z.any()

export type ScopeDoesNotExistException = z.infer<typeof ScopeDoesNotExistExceptionSchema>

export const InvalidOAuthFlowExceptionSchema = z.any()

export type InvalidOAuthFlowException = z.infer<typeof InvalidOAuthFlowExceptionSchema>

export const CreateUserPoolDomainResponseSchema = z.object({
  CloudFrontDomain: z
    .intersection(
      DomainTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
        }),
    )
    .exactOptional(),
})

export type CreateUserPoolDomainResponse = z.infer<typeof CreateUserPoolDomainResponseSchema>

export const CustomDomainConfigTypeSchema = z
  .object({
    CertificateArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Certificate Manager SSL certificate. You use this certificate for the subdomain of your custom domain.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
  })

export type CustomDomainConfigType = z.infer<typeof CustomDomainConfigTypeSchema>

export const CreateUserPoolDomainRequestSchema = z.object({
  Domain: z.intersection(
    DomainTypeSchema,
    z
      .any()
      .meta({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  CustomDomainConfig: z
    .intersection(
      CustomDomainConfigTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.</p> <p>Provide this parameter only if you want to use a custom domain for your user pool. Otherwise, you can exclude this parameter and use the Amazon Cognito hosted domain instead.</p> <p>For more information about the hosted domain and custom domains, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html">Configuring a User Pool Domain</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateUserPoolDomainRequest = z.infer<typeof CreateUserPoolDomainRequestSchema>

export const DeleteGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
})

export type DeleteGroupRequest = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteIdentityProviderRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  ProviderName: z.intersection(
    ProviderNameTypeSchema,
    z.any().meta({ description: 'The IdP name.' }),
  ),
})

export type DeleteIdentityProviderRequest = z.infer<typeof DeleteIdentityProviderRequestSchema>

export const UnsupportedIdentityProviderExceptionSchema = z.any()

export type UnsupportedIdentityProviderException = z.infer<
  typeof UnsupportedIdentityProviderExceptionSchema
>

export const DeleteResourceServerRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z
      .any()
      .meta({ description: 'The user pool ID for the user pool that hosts the resource server.' }),
  ),
  Identifier: z.intersection(
    ResourceServerIdentifierTypeSchema,
    z.any().meta({ description: 'The identifier for the resource server.' }),
  ),
})

export type DeleteResourceServerRequest = z.infer<typeof DeleteResourceServerRequestSchema>

export const DeleteUserRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose user profile you want to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to delete a user.' })

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const DeleteUserAttributesResponseSchema = z
  .object({})
  .meta({ description: 'Represents the response from the server to delete user attributes.' })

export type DeleteUserAttributesResponse = z.infer<typeof DeleteUserAttributesResponseSchema>

export const DeleteUserAttributesRequestSchema = z
  .object({
    UserAttributeNames: z.intersection(
      AttributeNameListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prependattach the <code>custom:</code> prefix to the front of the attribute name.</p>',
        }),
    ),
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose attributes you want to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to delete user attributes.' })

export type DeleteUserAttributesRequest = z.infer<typeof DeleteUserAttributesRequestSchema>

export const DeleteUserPoolRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID for the user pool you want to delete.' }),
    ),
  })
  .meta({ description: 'Represents the request to delete a user pool.' })

export type DeleteUserPoolRequest = z.infer<typeof DeleteUserPoolRequestSchema>

export const DeleteUserPoolClientRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool where you want to delete the client.',
        }),
    ),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID of the app associated with the user pool.' }),
    ),
  })
  .meta({ description: 'Represents the request to delete a user pool client.' })

export type DeleteUserPoolClientRequest = z.infer<typeof DeleteUserPoolClientRequestSchema>

export const DeleteUserPoolDomainResponseSchema = z.object({})

export type DeleteUserPoolDomainResponse = z.infer<typeof DeleteUserPoolDomainResponseSchema>

export const DeleteUserPoolDomainRequestSchema = z.object({
  Domain: z.intersection(
    DomainTypeSchema,
    z
      .any()
      .meta({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
})

export type DeleteUserPoolDomainRequest = z.infer<typeof DeleteUserPoolDomainRequestSchema>

export const DescribeIdentityProviderResponseSchema = z.object({
  IdentityProvider: z.intersection(
    IdentityProviderTypeSchema,
    z.any().meta({ description: 'The identity provider details.' }),
  ),
})

export type DescribeIdentityProviderResponse = z.infer<
  typeof DescribeIdentityProviderResponseSchema
>

export const DescribeIdentityProviderRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  ProviderName: z.intersection(
    ProviderNameTypeSchema,
    z.any().meta({ description: 'The IdP name.' }),
  ),
})

export type DescribeIdentityProviderRequest = z.infer<typeof DescribeIdentityProviderRequestSchema>

export const DescribeResourceServerResponseSchema = z.object({
  ResourceServer: z.intersection(
    ResourceServerTypeSchema,
    z.any().meta({ description: 'The resource server.' }),
  ),
})

export type DescribeResourceServerResponse = z.infer<typeof DescribeResourceServerResponseSchema>

export const DescribeResourceServerRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z
      .any()
      .meta({ description: 'The user pool ID for the user pool that hosts the resource server.' }),
  ),
  Identifier: z.intersection(
    ResourceServerIdentifierTypeSchema,
    z.any().meta({ description: 'The identifier for the resource server' }),
  ),
})

export type DescribeResourceServerRequest = z.infer<typeof DescribeResourceServerRequestSchema>

export const EventFilterTypeSchema = z.enum(['SIGN_IN', 'PASSWORD_CHANGE', 'SIGN_UP'])

export type EventFilterType = z.infer<typeof EventFilterTypeSchema>

export const EventFiltersTypeSchema = z.array(EventFilterTypeSchema)

export type EventFiltersType = z.infer<typeof EventFiltersTypeSchema>

export const CompromisedCredentialsEventActionTypeSchema = z.enum(['BLOCK', 'NO_ACTION'])

export type CompromisedCredentialsEventActionType = z.infer<
  typeof CompromisedCredentialsEventActionTypeSchema
>

export const CompromisedCredentialsActionsTypeSchema = z
  .object({
    EventAction: z.intersection(
      CompromisedCredentialsEventActionTypeSchema,
      z.any().meta({ description: 'The event action.' }),
    ),
  })
  .meta({ description: 'The compromised credentials actions type.' })

export type CompromisedCredentialsActionsType = z.infer<
  typeof CompromisedCredentialsActionsTypeSchema
>

export const CompromisedCredentialsRiskConfigurationTypeSchema = z
  .object({
    EventFilter: z
      .intersection(
        EventFiltersTypeSchema,
        z
          .any()
          .meta({
            description:
              'Perform the action for these events. The default is to perform all events if no event filter is specified.',
          }),
      )
      .exactOptional(),
    Actions: z.intersection(
      CompromisedCredentialsActionsTypeSchema,
      z.any().meta({ description: 'The compromised credentials risk configuration actions.' }),
    ),
  })
  .meta({ description: 'The compromised credentials risk configuration type.' })

export type CompromisedCredentialsRiskConfigurationType = z.infer<
  typeof CompromisedCredentialsRiskConfigurationTypeSchema
>

export const EmailNotificationSubjectTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u)
  .min(1)
  .max(140)

export type EmailNotificationSubjectType = z.infer<typeof EmailNotificationSubjectTypeSchema>

export const EmailNotificationBodyTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]+/u)
  .min(6)
  .max(20000)

export type EmailNotificationBodyType = z.infer<typeof EmailNotificationBodyTypeSchema>

export const NotifyEmailTypeSchema = z
  .object({
    Subject: z.intersection(
      EmailNotificationSubjectTypeSchema,
      z.any().meta({ description: 'The email subject.' }),
    ),
    HtmlBody: z
      .intersection(
        EmailNotificationBodyTypeSchema,
        z.any().meta({ description: 'The email HTML body.' }),
      )
      .exactOptional(),
    TextBody: z
      .intersection(
        EmailNotificationBodyTypeSchema,
        z.any().meta({ description: 'The email text body.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The notify email type.' })

export type NotifyEmailType = z.infer<typeof NotifyEmailTypeSchema>

export const NotifyConfigurationTypeSchema = z
  .object({
    From: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email address that is sending the email. The address must be either individually verified with Amazon Simple Email Service, or from a domain that has been verified with Amazon SES.',
          }),
      )
      .exactOptional(),
    ReplyTo: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description: 'The destination to which the receiver of an email should reply to.',
          }),
      )
      .exactOptional(),
    SourceArn: z.intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the identity that is associated with the sending authorization policy. This identity permits Amazon Cognito to send for the email address specified in the <code>From</code> parameter.',
        }),
    ),
    BlockEmail: z
      .intersection(
        NotifyEmailTypeSchema,
        z.any().meta({ description: 'Email template used when a detected risk event is blocked.' }),
      )
      .exactOptional(),
    NoActionEmail: z
      .intersection(
        NotifyEmailTypeSchema,
        z
          .any()
          .meta({ description: 'The email template used when a detected risk event is allowed.' }),
      )
      .exactOptional(),
    MfaEmail: z
      .intersection(
        NotifyEmailTypeSchema,
        z
          .any()
          .meta({
            description:
              'The multi-factor authentication (MFA) email template used when MFA is challenged as part of a detected risk.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The notify configuration type.' })

export type NotifyConfigurationType = z.infer<typeof NotifyConfigurationTypeSchema>

export const AccountTakeoverActionNotifyTypeSchema = z.boolean()

export type AccountTakeoverActionNotifyType = z.infer<typeof AccountTakeoverActionNotifyTypeSchema>

export const AccountTakeoverEventActionTypeSchema = z.enum([
  'BLOCK',
  'MFA_IF_CONFIGURED',
  'MFA_REQUIRED',
  'NO_ACTION',
])

export type AccountTakeoverEventActionType = z.infer<typeof AccountTakeoverEventActionTypeSchema>

export const AccountTakeoverActionTypeSchema = z
  .object({
    Notify: z.intersection(
      AccountTakeoverActionNotifyTypeSchema,
      z.any().meta({ description: 'Flag specifying whether to send a notification.' }),
    ),
    EventAction: z.intersection(
      AccountTakeoverEventActionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The action to take in response to the account takeover action. Valid values are as follows:</p> <ul> <li> <p> <code>BLOCK</code> Choosing this action will block the request.</p> </li> <li> <p> <code>MFA_IF_CONFIGURED</code> Present an MFA challenge if user has configured it, else allow the request.</p> </li> <li> <p> <code>MFA_REQUIRED</code> Present an MFA challenge if user has configured it, else block the request.</p> </li> <li> <p> <code>NO_ACTION</code> Allow the user to sign in.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Account takeover action type.' })

export type AccountTakeoverActionType = z.infer<typeof AccountTakeoverActionTypeSchema>

export const AccountTakeoverActionsTypeSchema = z
  .object({
    LowAction: z
      .intersection(
        AccountTakeoverActionTypeSchema,
        z.any().meta({ description: 'Action to take for a low risk.' }),
      )
      .exactOptional(),
    MediumAction: z
      .intersection(
        AccountTakeoverActionTypeSchema,
        z.any().meta({ description: 'Action to take for a medium risk.' }),
      )
      .exactOptional(),
    HighAction: z
      .intersection(
        AccountTakeoverActionTypeSchema,
        z.any().meta({ description: 'Action to take for a high risk.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Account takeover actions type.' })

export type AccountTakeoverActionsType = z.infer<typeof AccountTakeoverActionsTypeSchema>

export const AccountTakeoverRiskConfigurationTypeSchema = z
  .object({
    NotifyConfiguration: z
      .intersection(
        NotifyConfigurationTypeSchema,
        z
          .any()
          .meta({ description: 'The notify configuration used to construct email notifications.' }),
      )
      .exactOptional(),
    Actions: z.intersection(
      AccountTakeoverActionsTypeSchema,
      z.any().meta({ description: 'Account takeover risk configuration actions.' }),
    ),
  })
  .meta({
    description:
      'Configuration for mitigation actions and notification for different levels of risk detected for a potential account takeover.',
  })

export type AccountTakeoverRiskConfigurationType = z.infer<
  typeof AccountTakeoverRiskConfigurationTypeSchema
>

export const BlockedIPRangeListTypeSchema = z.array(StringTypeSchema).max(200)

export type BlockedIPRangeListType = z.infer<typeof BlockedIPRangeListTypeSchema>

export const SkippedIPRangeListTypeSchema = z.array(StringTypeSchema).max(200)

export type SkippedIPRangeListType = z.infer<typeof SkippedIPRangeListTypeSchema>

export const RiskExceptionConfigurationTypeSchema = z
  .object({
    BlockedIPRangeList: z
      .intersection(
        BlockedIPRangeListTypeSchema,
        z
          .any()
          .meta({
            description:
              'Overrides the risk decision to always block the pre-authentication requests. The IP range is in CIDR notation, a compact representation of an IP address and its routing prefix.',
          }),
      )
      .exactOptional(),
    SkippedIPRangeList: z
      .intersection(
        SkippedIPRangeListTypeSchema,
        z
          .any()
          .meta({
            description:
              "Risk detection isn't performed on the IP addresses in this range list. The IP range is in CIDR notation.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The type of the configuration to override the risk decision.' })

export type RiskExceptionConfigurationType = z.infer<typeof RiskExceptionConfigurationTypeSchema>

export const RiskConfigurationTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(UserPoolIdTypeSchema, z.any().meta({ description: 'The user pool ID.' }))
      .exactOptional(),
    ClientId: z
      .intersection(ClientIdTypeSchema, z.any().meta({ description: 'The app client ID.' }))
      .exactOptional(),
    CompromisedCredentialsRiskConfiguration: z
      .intersection(
        CompromisedCredentialsRiskConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The compromised credentials risk configuration object, including the <code>EventFilter</code> and the <code>EventAction</code>.',
          }),
      )
      .exactOptional(),
    AccountTakeoverRiskConfiguration: z
      .intersection(
        AccountTakeoverRiskConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The account takeover risk configuration object, including the <code>NotifyConfiguration</code> object and <code>Actions</code> to take if there is an account takeover.',
          }),
      )
      .exactOptional(),
    RiskExceptionConfiguration: z
      .intersection(
        RiskExceptionConfigurationTypeSchema,
        z.any().meta({ description: 'The configuration to override the risk decision.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The risk configuration type.' })

export type RiskConfigurationType = z.infer<typeof RiskConfigurationTypeSchema>

export const DescribeRiskConfigurationResponseSchema = z.object({
  RiskConfiguration: z.intersection(
    RiskConfigurationTypeSchema,
    z.any().meta({ description: 'The risk configuration.' }),
  ),
})

export type DescribeRiskConfigurationResponse = z.infer<
  typeof DescribeRiskConfigurationResponseSchema
>

export const DescribeRiskConfigurationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  ClientId: z
    .intersection(ClientIdTypeSchema, z.any().meta({ description: 'The app client ID.' }))
    .exactOptional(),
})

export type DescribeRiskConfigurationRequest = z.infer<
  typeof DescribeRiskConfigurationRequestSchema
>

export const DescribeUserImportJobResponseSchema = z
  .object({
    UserImportJob: z
      .intersection(
        UserImportJobTypeSchema,
        z.any().meta({ description: 'The job object that represents the user import job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to describe the user import job.',
  })

export type DescribeUserImportJobResponse = z.infer<typeof DescribeUserImportJobResponseSchema>

export const DescribeUserImportJobRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
    ),
    JobId: z.intersection(
      UserImportJobIdTypeSchema,
      z.any().meta({ description: 'The job ID for the user import job.' }),
    ),
  })
  .meta({ description: 'Represents the request to describe the user import job.' })

export type DescribeUserImportJobRequest = z.infer<typeof DescribeUserImportJobRequestSchema>

export const DescribeUserPoolResponseSchema = z
  .object({
    UserPool: z
      .intersection(
        UserPoolTypeSchema,
        z
          .any()
          .meta({
            description: 'The container of metadata returned by the server to describe the pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response to describe the user pool.' })

export type DescribeUserPoolResponse = z.infer<typeof DescribeUserPoolResponseSchema>

export const DescribeUserPoolRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID for the user pool you want to describe.' }),
    ),
  })
  .meta({ description: 'Represents the request to describe the user pool.' })

export type DescribeUserPoolRequest = z.infer<typeof DescribeUserPoolRequestSchema>

export const DescribeUserPoolClientResponseSchema = z
  .object({
    UserPoolClient: z
      .intersection(
        UserPoolClientTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool client from a server response to describe the user pool client.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server from a request to describe the user pool client.',
  })

export type DescribeUserPoolClientResponse = z.infer<typeof DescribeUserPoolClientResponseSchema>

export const DescribeUserPoolClientRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID for the user pool you want to describe.' }),
    ),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID of the app associated with the user pool.' }),
    ),
  })
  .meta({ description: 'Represents the request to describe a user pool client.' })

export type DescribeUserPoolClientRequest = z.infer<typeof DescribeUserPoolClientRequestSchema>

export const AWSAccountIdTypeSchema = z
  .string()
  .regex(/[0-9]+/)
  .max(12)

export type AWSAccountIdType = z.infer<typeof AWSAccountIdTypeSchema>

export const S3BucketTypeSchema = z
  .string()
  .regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
  .min(3)
  .max(1024)

export type S3BucketType = z.infer<typeof S3BucketTypeSchema>

export const DomainVersionTypeSchema = z.string().min(1).max(20)

export type DomainVersionType = z.infer<typeof DomainVersionTypeSchema>

export const DomainStatusTypeSchema = z.enum([
  'CREATING',
  'DELETING',
  'UPDATING',
  'ACTIVE',
  'FAILED',
])

export type DomainStatusType = z.infer<typeof DomainStatusTypeSchema>

export const DomainDescriptionTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(UserPoolIdTypeSchema, z.any().meta({ description: 'The user pool ID.' }))
      .exactOptional(),
    AWSAccountId: z
      .intersection(
        AWSAccountIdTypeSchema,
        z.any().meta({ description: 'The Amazon Web Services ID for the user pool owner.' }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        DomainTypeSchema,
        z
          .any()
          .meta({
            description:
              'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
          }),
      )
      .exactOptional(),
    S3Bucket: z
      .intersection(
        S3BucketTypeSchema,
        z
          .any()
          .meta({
            description: 'The Amazon S3 bucket where the static files for this domain are stored.',
          }),
      )
      .exactOptional(),
    CloudFrontDistribution: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(DomainVersionTypeSchema, z.any().meta({ description: 'The app version.' }))
      .exactOptional(),
    Status: z
      .intersection(DomainStatusTypeSchema, z.any().meta({ description: 'The domain status.' }))
      .exactOptional(),
    CustomDomainConfig: z
      .intersection(
        CustomDomainConfigTypeSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for information about a domain.' })

export type DomainDescriptionType = z.infer<typeof DomainDescriptionTypeSchema>

export const DescribeUserPoolDomainResponseSchema = z.object({
  DomainDescription: z
    .intersection(
      DomainDescriptionTypeSchema,
      z
        .any()
        .meta({
          description: 'A domain description object containing information about the domain.',
        }),
    )
    .exactOptional(),
})

export type DescribeUserPoolDomainResponse = z.infer<typeof DescribeUserPoolDomainResponseSchema>

export const DescribeUserPoolDomainRequestSchema = z.object({
  Domain: z.intersection(
    DomainTypeSchema,
    z
      .any()
      .meta({
        description:
          'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      }),
  ),
})

export type DescribeUserPoolDomainRequest = z.infer<typeof DescribeUserPoolDomainRequestSchema>

export const ForgetDeviceRequestSchema = z
  .object({
    AccessToken: z
      .intersection(
        TokenModelTypeSchema,
        z
          .any()
          .meta({
            description:
              'A valid access token that Amazon Cognito issued to the user whose registered device you want to forget.',
          }),
      )
      .exactOptional(),
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
  })
  .meta({ description: 'Represents the request to forget the device.' })

export type ForgetDeviceRequest = z.infer<typeof ForgetDeviceRequestSchema>

export const CodeDeliveryDetailsTypeSchema = z
  .object({
    Destination: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email address or phone number destination where Amazon Cognito sent the code.',
          }),
      )
      .exactOptional(),
    DeliveryMedium: z
      .intersection(
        DeliveryMediumTypeSchema,
        z.any().meta({ description: 'The method that Amazon Cognito used to send the code.' }),
      )
      .exactOptional(),
    AttributeName: z
      .intersection(
        AttributeNameTypeSchema,
        z
          .any()
          .meta({
            description: 'The name of the attribute that Amazon Cognito verifies with the code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The delivery details for an email or SMS message that Amazon Cognito sent for authentication or verification.',
  })

export type CodeDeliveryDetailsType = z.infer<typeof CodeDeliveryDetailsTypeSchema>

export const ForgotPasswordResponseSchema = z
  .object({
    CodeDeliveryDetails: z
      .intersection(
        CodeDeliveryDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The code delivery details returned by the server in response to the request to reset a password.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from Amazon Cognito to a request to reset a password.' })

export type ForgotPasswordResponse = z.infer<typeof ForgotPasswordResponseSchema>

export const ForgotPasswordRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
    ),
    SecretHash: z
      .intersection(
        SecretHashTypeSchema,
        z
          .any()
          .meta({
            description:
              'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the user for whom you want to enter a code to reset a forgotten password.',
        }),
    ),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ForgotPassword</code> calls.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ForgotPassword API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>user migration</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents the request to reset a user's password." })

export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordRequestSchema>

export const ListOfStringTypesSchema = z.array(StringTypeSchema)

export type ListOfStringTypes = z.infer<typeof ListOfStringTypesSchema>

export const GetCSVHeaderResponseSchema = z
  .object({
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool ID for the user pool that the users are to be imported into.',
          }),
      )
      .exactOptional(),
    CSVHeader: z
      .intersection(
        ListOfStringTypesSchema,
        z
          .any()
          .meta({ description: 'The header information of the CSV file for the user import job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to get the header information of the CSV file for the user import job.',
  })

export type GetCSVHeaderResponse = z.infer<typeof GetCSVHeaderResponseSchema>

export const GetCSVHeaderRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are to be imported into.',
        }),
    ),
  })
  .meta({
    description:
      'Represents the request to get the header information of the CSV file for the user import job.',
  })

export type GetCSVHeaderRequest = z.infer<typeof GetCSVHeaderRequestSchema>

export const GetDeviceResponseSchema = z
  .object({
    Device: z.intersection(DeviceTypeSchema, z.any().meta({ description: 'The device.' })),
  })
  .meta({ description: 'Gets the device response.' })

export type GetDeviceResponse = z.infer<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = z
  .object({
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
    AccessToken: z
      .intersection(
        TokenModelTypeSchema,
        z
          .any()
          .meta({
            description:
              'A valid access token that Amazon Cognito issued to the user whose device information you want to request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to get the device.' })

export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>

export const GetGroupResponseSchema = z.object({
  Group: z
    .intersection(GroupTypeSchema, z.any().meta({ description: 'The group object for the group.' }))
    .exactOptional(),
})

export type GetGroupResponse = z.infer<typeof GetGroupResponseSchema>

export const GetGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
})

export type GetGroupRequest = z.infer<typeof GetGroupRequestSchema>

export const GetIdentityProviderByIdentifierResponseSchema = z.object({
  IdentityProvider: z.intersection(
    IdentityProviderTypeSchema,
    z.any().meta({ description: 'The identity provider details.' }),
  ),
})

export type GetIdentityProviderByIdentifierResponse = z.infer<
  typeof GetIdentityProviderByIdentifierResponseSchema
>

export const GetIdentityProviderByIdentifierRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  IdpIdentifier: z.intersection(
    IdpIdentifierTypeSchema,
    z.any().meta({ description: 'The IdP identifier.' }),
  ),
})

export type GetIdentityProviderByIdentifierRequest = z.infer<
  typeof GetIdentityProviderByIdentifierRequestSchema
>

export const LogLevelSchema = z.literal('ERROR')

export type LogLevel = z.infer<typeof LogLevelSchema>

export const EventSourceNameSchema = z.literal('userNotification')

export type EventSourceName = z.infer<typeof EventSourceNameSchema>

export const CloudWatchLogsConfigurationTypeSchema = z
  .object({
    LogGroupArn: z
      .intersection(
        ArnTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (arn) of a CloudWatch Logs log group where your user pool sends logs. The log group must not be encrypted with Key Management Service and must be in the same Amazon Web Services account as your user pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The CloudWatch logging destination of a user pool detailed activity logging configuration.',
  })

export type CloudWatchLogsConfigurationType = z.infer<typeof CloudWatchLogsConfigurationTypeSchema>

export const LogConfigurationTypeSchema = z
  .object({
    LogLevel: z.intersection(
      LogLevelSchema,
      z
        .any()
        .meta({
          description:
            'The <code>errorlevel</code> selection of logs that a user pool sends for detailed activity logging.',
        }),
    ),
    EventSource: z.intersection(
      EventSourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The source of events that your user pool sends for detailed activity logging.',
        }),
    ),
    CloudWatchLogsConfiguration: z
      .intersection(
        CloudWatchLogsConfigurationTypeSchema,
        z.any().meta({ description: 'The CloudWatch logging destination of a user pool.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The logging parameters of a user pool.' })

export type LogConfigurationType = z.infer<typeof LogConfigurationTypeSchema>

export const LogConfigurationListTypeSchema = z.array(LogConfigurationTypeSchema).min(0).max(1)

export type LogConfigurationListType = z.infer<typeof LogConfigurationListTypeSchema>

export const LogDeliveryConfigurationTypeSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The ID of the user pool where you configured detailed activity logging.',
        }),
    ),
    LogConfigurations: z.intersection(
      LogConfigurationListTypeSchema,
      z.any().meta({ description: 'The detailed activity logging destination of a user pool.' }),
    ),
  })
  .meta({ description: 'The logging parameters of a user pool.' })

export type LogDeliveryConfigurationType = z.infer<typeof LogDeliveryConfigurationTypeSchema>

export const GetLogDeliveryConfigurationResponseSchema = z.object({
  LogDeliveryConfiguration: z
    .intersection(
      LogDeliveryConfigurationTypeSchema,
      z
        .any()
        .meta({
          description: 'The detailed activity logging configuration of the requested user pool.',
        }),
    )
    .exactOptional(),
})

export type GetLogDeliveryConfigurationResponse = z.infer<
  typeof GetLogDeliveryConfigurationResponseSchema
>

export const GetLogDeliveryConfigurationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the user pool where you want to view detailed activity logging configuration.',
      }),
  ),
})

export type GetLogDeliveryConfigurationRequest = z.infer<
  typeof GetLogDeliveryConfigurationRequestSchema
>

export const GetSigningCertificateResponseSchema = z
  .object({
    Certificate: z
      .intersection(StringTypeSchema, z.any().meta({ description: 'The signing certificate.' }))
      .exactOptional(),
  })
  .meta({ description: 'Response from Amazon Cognito for a signing certificate request.' })

export type GetSigningCertificateResponse = z.infer<typeof GetSigningCertificateResponseSchema>

export const GetSigningCertificateRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID.' }),
    ),
  })
  .meta({ description: 'Request to get a signing certificate from Amazon Cognito.' })

export type GetSigningCertificateRequest = z.infer<typeof GetSigningCertificateRequestSchema>

export const ImageUrlTypeSchema = z.string()

export type ImageUrlType = z.infer<typeof ImageUrlTypeSchema>

export const CSSTypeSchema = z.string().min(0).max(131072)

export type CSSType = z.infer<typeof CSSTypeSchema>

export const CSSVersionTypeSchema = z.string()

export type CSSVersionType = z.infer<typeof CSSVersionTypeSchema>

export const UICustomizationTypeSchema = z
  .object({
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z.any().meta({ description: 'The user pool ID for the user pool.' }),
      )
      .exactOptional(),
    ClientId: z
      .intersection(
        ClientIdTypeSchema,
        z.any().meta({ description: 'The client ID for the client app.' }),
      )
      .exactOptional(),
    ImageUrl: z
      .intersection(
        ImageUrlTypeSchema,
        z.any().meta({ description: 'The logo image for the UI customization.' }),
      )
      .exactOptional(),
    CSS: z
      .intersection(
        CSSTypeSchema,
        z.any().meta({ description: 'The CSS values in the UI customization.' }),
      )
      .exactOptional(),
    CSSVersion: z
      .intersection(CSSVersionTypeSchema, z.any().meta({ description: 'The CSS version number.' }))
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A container for the UI customization information for a user pool's built-in app UI.",
  })

export type UICustomizationType = z.infer<typeof UICustomizationTypeSchema>

export const GetUICustomizationResponseSchema = z.object({
  UICustomization: z.intersection(
    UICustomizationTypeSchema,
    z.any().meta({ description: 'The UI customization information.' }),
  ),
})

export type GetUICustomizationResponse = z.infer<typeof GetUICustomizationResponseSchema>

export const GetUICustomizationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  ClientId: z
    .intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The client ID for the client app.' }),
    )
    .exactOptional(),
})

export type GetUICustomizationRequest = z.infer<typeof GetUICustomizationRequestSchema>

export const GetUserResponseSchema = z
  .object({
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The username of the user that you requested.' }),
    ),
    UserAttributes: z.intersection(
      AttributeListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
        }),
    ),
    MFAOptions: z
      .intersection(
        MFAOptionListTypeSchema,
        z
          .any()
          .meta({
            description:
              " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
          }),
      )
      .exactOptional(),
    PreferredMfaSetting: z
      .intersection(
        StringTypeSchema,
        z.any().meta({ description: "The user's preferred MFA setting." }),
      )
      .exactOptional(),
    UserMFASettingList: z
      .intersection(
        UserMFASettingListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server from the request to get information about the user.',
  })

export type GetUserResponse = z.infer<typeof GetUserResponseSchema>

export const GetUserRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A non-expired access token for the user whose information you want to query.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to get information about the user.' })

export type GetUserRequest = z.infer<typeof GetUserRequestSchema>

export const GetUserAttributeVerificationCodeResponseSchema = z
  .object({
    CodeDeliveryDetails: z
      .intersection(
        CodeDeliveryDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The code delivery details returned by the server in response to the request to get the user attribute verification code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The verification code response returned by the server response to get the user attribute verification code.',
  })

export type GetUserAttributeVerificationCodeResponse = z.infer<
  typeof GetUserAttributeVerificationCodeResponseSchema
>

export const GetUserAttributeVerificationCodeRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A non-expired access token for the user whose attribute verification code you want to generate.',
        }),
    ),
    AttributeName: z.intersection(
      AttributeNameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The attribute name returned by the server response to get the user attribute verification code.',
        }),
    ),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the GetUserAttributeVerificationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your GetUserAttributeVerificationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to get user attribute verification.' })

export type GetUserAttributeVerificationCodeRequest = z.infer<
  typeof GetUserAttributeVerificationCodeRequestSchema
>

export const SmsMfaConfigTypeSchema = z
  .object({
    SmsAuthenticationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              "The SMS authentication message that will be sent to users with the code they must sign in. The message must contain the ‘{####}’ placeholder, which is replaced with the code. If the message isn't included, and default message will be used.",
          }),
      )
      .exactOptional(),
    SmsConfiguration: z
      .intersection(
        SmsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To request Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role that you provide for your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The SMS text message multi-factor authentication (MFA) configuration type.',
  })

export type SmsMfaConfigType = z.infer<typeof SmsMfaConfigTypeSchema>

export const SoftwareTokenMfaConfigTypeSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanTypeSchema,
        z.any().meta({ description: 'Specifies whether software token MFA is activated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The type used for enabling software token MFA at the user pool level.' })

export type SoftwareTokenMfaConfigType = z.infer<typeof SoftwareTokenMfaConfigTypeSchema>

export const GetUserPoolMfaConfigResponseSchema = z.object({
  SmsMfaConfiguration: z
    .intersection(
      SmsMfaConfigTypeSchema,
      z
        .any()
        .meta({
          description: 'The SMS text message multi-factor authentication (MFA) configuration.',
        }),
    )
    .exactOptional(),
  SoftwareTokenMfaConfiguration: z
    .intersection(
      SoftwareTokenMfaConfigTypeSchema,
      z
        .any()
        .meta({
          description: 'The software token multi-factor authentication (MFA) configuration.',
        }),
    )
    .exactOptional(),
  MfaConfiguration: z
    .intersection(
      UserPoolMfaTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The multi-factor authentication (MFA) configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type GetUserPoolMfaConfigResponse = z.infer<typeof GetUserPoolMfaConfigResponseSchema>

export const GetUserPoolMfaConfigRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
})

export type GetUserPoolMfaConfigRequest = z.infer<typeof GetUserPoolMfaConfigRequestSchema>

export const GlobalSignOutResponseSchema = z
  .object({})
  .meta({ description: 'The response to the request to sign out all devices.' })

export type GlobalSignOutResponse = z.infer<typeof GlobalSignOutResponseSchema>

export const GlobalSignOutRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user who you want to sign out.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to sign out all devices.' })

export type GlobalSignOutRequest = z.infer<typeof GlobalSignOutRequestSchema>

export const InitiateAuthResponseSchema = z
  .object({
    ChallengeName: z
      .intersection(
        ChallengeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the challenge that you're responding to with this call. This name is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <p>Valid values include the following:</p> <note> <p>All of the following challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable) in the parameters.</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated on your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. </p> <p>Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RespondToAuthChallenge.html\">RespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to setup an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>. Use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, an administrator should help the user to add a phone number to their account, and then the user should call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should pass both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    ChallengeParameters: z
      .intersection(
        ChallengeParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The challenge parameters. These are returned in the <code>InitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>RespondToAuthChallenge</code>). </p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p>',
          }),
      )
      .exactOptional(),
    AuthenticationResult: z
      .intersection(
        AuthenticationResultTypeSchema,
        z
          .any()
          .meta({
            description:
              "The result of the authentication response. This result is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Initiates the authentication response.' })

export type InitiateAuthResponse = z.infer<typeof InitiateAuthResponseSchema>

export const InitiateAuthRequestSchema = z
  .object({
    AuthFlow: z.intersection(
      AuthFlowTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> takes in a valid refresh token and returns new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> takes in <code>USERNAME</code> and <code>SRP_A</code> and returns the SRP variables to be used for next challenge execution.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code> takes in <code>USERNAME</code> and <code>PASSWORD</code> and returns the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code>: Non-SRP authentication flow; user name and password are passed directly. If a user migration Lambda trigger is set, this flow will invoke the user migration Lambda if it doesn't find the user name in the user pool. </p> </li> </ul> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
        }),
    ),
    AuthParameters: z
      .intersection(
        AuthParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the InitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your InitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the InitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID.' }),
    ),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>InitiateAuth</code> calls.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Initiates the authentication request.' })

export type InitiateAuthRequest = z.infer<typeof InitiateAuthRequestSchema>

export const ListDevicesResponseSchema = z
  .object({
    Devices: z
      .intersection(
        DeviceListTypeSchema,
        z.any().meta({ description: 'The devices returned in the list devices response.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z.any().meta({ description: 'The pagination token for the list device response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response to list devices.' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ListDevicesRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose list of devices you want to view.',
        }),
    ),
    Limit: z
      .intersection(
        QueryLimitTypeSchema,
        z.any().meta({ description: 'The limit of the device request.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z.any().meta({ description: 'The pagination token for the list request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list the devices.' })

export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>

export const ListGroupsResponseSchema = z.object({
  Groups: z
    .intersection(
      GroupListTypeSchema,
      z.any().meta({ description: 'The group objects for the groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Limit: z
    .intersection(
      QueryLimitTypeSchema,
      z.any().meta({ description: 'The limit of the request to list groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsRequest = z.infer<typeof ListGroupsRequestSchema>

export const ProviderDescriptionSchema = z
  .object({
    ProviderName: z
      .intersection(ProviderNameTypeSchema, z.any().meta({ description: 'The IdP name.' }))
      .exactOptional(),
    ProviderType: z
      .intersection(IdentityProviderTypeTypeSchema, z.any().meta({ description: 'The IdP type.' }))
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the provider was last modified.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for IdP details.' })

export type ProviderDescription = z.infer<typeof ProviderDescriptionSchema>

export const ProvidersListTypeSchema = z.array(ProviderDescriptionSchema).min(0).max(50)

export type ProvidersListType = z.infer<typeof ProvidersListTypeSchema>

export const PaginationKeyTypeSchema = z.string().regex(/[\S]+/).min(1)

export type PaginationKeyType = z.infer<typeof PaginationKeyTypeSchema>

export const ListIdentityProvidersResponseSchema = z.object({
  Providers: z.intersection(
    ProvidersListTypeSchema,
    z.any().meta({ description: 'A list of IdP objects.' }),
  ),
  NextToken: z
    .intersection(PaginationKeyTypeSchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type ListIdentityProvidersResponse = z.infer<typeof ListIdentityProvidersResponseSchema>

export const ListProvidersLimitTypeSchema = z.int().min(0).max(60)

export type ListProvidersLimitType = z.infer<typeof ListProvidersLimitTypeSchema>

export const ListIdentityProvidersRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  MaxResults: z
    .intersection(
      ListProvidersLimitTypeSchema,
      z.any().meta({ description: 'The maximum number of IdPs to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationKeyTypeSchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type ListIdentityProvidersRequest = z.infer<typeof ListIdentityProvidersRequestSchema>

export const ResourceServersListTypeSchema = z.array(ResourceServerTypeSchema)

export type ResourceServersListType = z.infer<typeof ResourceServersListTypeSchema>

export const ListResourceServersResponseSchema = z.object({
  ResourceServers: z.intersection(
    ResourceServersListTypeSchema,
    z.any().meta({ description: 'The resource servers.' }),
  ),
  NextToken: z
    .intersection(PaginationKeyTypeSchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type ListResourceServersResponse = z.infer<typeof ListResourceServersResponseSchema>

export const ListResourceServersLimitTypeSchema = z.int().min(1).max(50)

export type ListResourceServersLimitType = z.infer<typeof ListResourceServersLimitTypeSchema>

export const ListResourceServersRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  MaxResults: z
    .intersection(
      ListResourceServersLimitTypeSchema,
      z.any().meta({ description: 'The maximum number of resource servers to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationKeyTypeSchema, z.any().meta({ description: 'A pagination token.' }))
    .exactOptional(),
})

export type ListResourceServersRequest = z.infer<typeof ListResourceServersRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      UserPoolTagsTypeSchema,
      z.any().meta({ description: 'The tags that are assigned to the user pool.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const UserImportJobsListTypeSchema = z.array(UserImportJobTypeSchema).min(1).max(50)

export type UserImportJobsListType = z.infer<typeof UserImportJobsListTypeSchema>

export const ListUserImportJobsResponseSchema = z
  .object({
    UserImportJobs: z
      .intersection(
        UserImportJobsListTypeSchema,
        z.any().meta({ description: 'The user import jobs.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        PaginationKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that can be used to return the next set of user import jobs in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to list the user import jobs.',
  })

export type ListUserImportJobsResponse = z.infer<typeof ListUserImportJobsResponseSchema>

export const PoolQueryLimitTypeSchema = z.int().min(1).max(60)

export type PoolQueryLimitType = z.infer<typeof PoolQueryLimitTypeSchema>

export const ListUserImportJobsRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
    ),
    MaxResults: z.intersection(
      PoolQueryLimitTypeSchema,
      z
        .any()
        .meta({ description: 'The maximum number of import jobs you want the request to return.' }),
    ),
    PaginationToken: z
      .intersection(
        PaginationKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to <code>ListUserImportJobs</code>, which can be used to return the next set of import jobs in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list the user import jobs.' })

export type ListUserImportJobsRequest = z.infer<typeof ListUserImportJobsRequestSchema>

export const UserPoolClientDescriptionSchema = z
  .object({
    ClientId: z
      .intersection(
        ClientIdTypeSchema,
        z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
      )
      .exactOptional(),
    UserPoolId: z
      .intersection(
        UserPoolIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool ID for the user pool where you want to describe the user pool client.',
          }),
      )
      .exactOptional(),
    ClientName: z
      .intersection(
        ClientNameTypeSchema,
        z.any().meta({ description: 'The client name from the user pool client description.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The description of the user pool client.' })

export type UserPoolClientDescription = z.infer<typeof UserPoolClientDescriptionSchema>

export const UserPoolClientListTypeSchema = z.array(UserPoolClientDescriptionSchema)

export type UserPoolClientListType = z.infer<typeof UserPoolClientListTypeSchema>

export const ListUserPoolClientsResponseSchema = z
  .object({
    UserPoolClients: z
      .intersection(
        UserPoolClientListTypeSchema,
        z
          .any()
          .meta({
            description: 'The user pool clients in the response that lists user pool clients.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationKeySchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response from the server that lists user pool clients.' })

export type ListUserPoolClientsResponse = z.infer<typeof ListUserPoolClientsResponseSchema>

export const QueryLimitSchema = z.int().min(1).max(60)

export type QueryLimit = z.infer<typeof QueryLimitSchema>

export const ListUserPoolClientsRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to list user pool clients.',
        }),
    ),
    MaxResults: z
      .intersection(
        QueryLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results you want the request to return when listing the user pool clients.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationKeySchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list the user pool clients.' })

export type ListUserPoolClientsRequest = z.infer<typeof ListUserPoolClientsRequestSchema>

export const UserPoolDescriptionTypeSchema = z
  .object({
    Id: z
      .intersection(
        UserPoolIdTypeSchema,
        z.any().meta({ description: 'The ID in a user pool description.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        UserPoolNameTypeSchema,
        z.any().meta({ description: 'The name in a user pool description.' }),
      )
      .exactOptional(),
    LambdaConfig: z
      .intersection(
        LambdaConfigTypeSchema,
        z
          .any()
          .meta({
            description: 'The Lambda configuration information in a user pool description.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusTypeSchema,
        z.any().meta({ description: 'The user pool status in a user pool description.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A user pool description.' })

export type UserPoolDescriptionType = z.infer<typeof UserPoolDescriptionTypeSchema>

export const UserPoolListTypeSchema = z.array(UserPoolDescriptionTypeSchema)

export type UserPoolListType = z.infer<typeof UserPoolListTypeSchema>

export const ListUserPoolsResponseSchema = z
  .object({
    UserPools: z
      .intersection(
        UserPoolListTypeSchema,
        z.any().meta({ description: 'The user pools from the response to list users.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response to list user pools.' })

export type ListUserPoolsResponse = z.infer<typeof ListUserPoolsResponseSchema>

export const ListUserPoolsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
    MaxResults: z.intersection(
      PoolQueryLimitTypeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results you want the request to return when listing the user pools.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to list user pools.' })

export type ListUserPoolsRequest = z.infer<typeof ListUserPoolsRequestSchema>

export const UsersListTypeSchema = z.array(UserTypeSchema)

export type UsersListType = z.infer<typeof UsersListTypeSchema>

export const ListUsersResponseSchema = z
  .object({
    Users: z
      .intersection(
        UsersListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the user pool users, and their attributes, that match your query.</p> <note> <p>Amazon Cognito creates a profile in your user pool for each native user in your user pool, and each unique user ID from your third-party identity providers (IdPs). When you link users with the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html">AdminLinkProviderForUser</a> API operation, the output of <code>ListUsers</code> displays both the IdP user and the native user that you linked. You can identify IdP users in the <code>Users</code> object of this API response by the IdP prefix that Amazon Cognito appends to <code>Username</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from the request to list users.' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const SearchedAttributeNamesListTypeSchema = z.array(AttributeNameTypeSchema)

export type SearchedAttributeNamesListType = z.infer<typeof SearchedAttributeNamesListTypeSchema>

export const UserFilterTypeSchema = z.string().max(256)

export type UserFilterType = z.infer<typeof UserFilterTypeSchema>

export const ListUsersRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool on which the search should be performed.',
        }),
    ),
    AttributesToGet: z
      .intersection(
        SearchedAttributeNamesListTypeSchema,
        z
          .any()
          .meta({
            description:
              "A JSON array of user attribute names, for example <code>given_name</code>, that you want Amazon Cognito to include in the response for each user. When you don't provide an <code>AttributesToGet</code> parameter, Amazon Cognito returns all attributes for each user.",
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        QueryLimitTypeSchema,
        z.any().meta({ description: 'Maximum number of users to be returned.' }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        SearchPaginationTokenTypeSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        UserFilterTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter string of the form "<i>AttributeName</i> <i>Filter-Type</i> "<i>AttributeValue</i>"". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, "<code>family_name</code> = \\"Reddy\\"".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, "<code>given_name</code> = \\"Jon\\"". For a prefix ("starts with") match, use ^=, for example, "<code>given_name</code> ^= \\"Jon\\"". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren\'t searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">FilteringCLI output</a> in the <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api">Searching for Users Using the ListUsers API</a> and <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list users.' })

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const ListUsersInGroupResponseSchema = z.object({
  Users: z
    .intersection(
      UsersListTypeSchema,
      z.any().meta({ description: 'The users returned in the request to list users.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that you can use in a later request to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListUsersInGroupResponse = z.infer<typeof ListUsersInGroupResponseSchema>

export const ListUsersInGroupRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  Limit: z
    .intersection(
      QueryLimitTypeSchema,
      z.any().meta({ description: 'The limit of the request to list users.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationKeySchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListUsersInGroupRequest = z.infer<typeof ListUsersInGroupRequestSchema>

export const ResendConfirmationCodeResponseSchema = z
  .object({
    CodeDeliveryDetails: z
      .intersection(
        CodeDeliveryDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The code delivery details returned by the server in response to the request to resend the confirmation code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response from the server when Amazon Cognito makes the request to resend a confirmation code.',
  })

export type ResendConfirmationCodeResponse = z.infer<typeof ResendConfirmationCodeResponseSchema>

export const ResendConfirmationCodeRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
    ),
    SecretHash: z
      .intersection(
        SecretHashTypeSchema,
        z
          .any()
          .meta({
            description:
              'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    Username: z.intersection(
      UsernameTypeSchema,
      z
        .any()
        .meta({
          description:
            'The <code>username</code> attribute of the user to whom you want to resend a confirmation code.',
        }),
    ),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ResendConfirmationCode</code> calls.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ResendConfirmationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ResendConfirmationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to resend the confirmation code.' })

export type ResendConfirmationCodeRequest = z.infer<typeof ResendConfirmationCodeRequestSchema>

export const RespondToAuthChallengeResponseSchema = z
  .object({
    ChallengeName: z
      .intersection(
        ChallengeNameTypeSchema,
        z
          .any()
          .meta({
            description:
              'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
          }),
      )
      .exactOptional(),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    ChallengeParameters: z
      .intersection(
        ChallengeParametersTypeSchema,
        z
          .any()
          .meta({
            description:
              'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
          }),
      )
      .exactOptional(),
    AuthenticationResult: z
      .intersection(
        AuthenticationResultTypeSchema,
        z
          .any()
          .meta({
            description:
              'The result returned by the server in response to the request to respond to the authentication challenge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to respond to the authentication challenge.' })

export type RespondToAuthChallengeResponse = z.infer<typeof RespondToAuthChallengeResponseSchema>

export const RespondToAuthChallengeRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The app client ID.' }),
    ),
    ChallengeName: z.intersection(
      ChallengeNameTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.</p> <p> <code>ADMIN_NO_SRP_AUTH</code> isn\'t a valid value.</p>',
        }),
    ),
    Session: z
      .intersection(
        SessionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The session that should be passed both ways in challenge-response calls to the service. If <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          }),
      )
      .exactOptional(),
    ChallengeResponses: z
      .intersection(
        ChallengeResponsesTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <note> <p> <code>SECRET_HASH</code> (if app client is configured with client secret) applies to all of the inputs that follow (including <code>SOFTWARE_TOKEN_MFA</code>).</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>.</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when you sign in with a remembered device.</p> </note> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>InitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>SOFTWARE_TOKEN_MFA</code>: <code>USERNAME</code> and <code>SOFTWARE_TOKEN_MFA_CODE</code> are required attributes.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code> requires <code>USERNAME</code>, <code>DEVICE_KEY</code>, <code>SRP_A</code> (and <code>SECRET_HASH</code>).</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code> requires everything that <code>PASSWORD_VERIFIER</code> requires, plus <code>DEVICE_KEY</code>.</p> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>RespondToAuthChallenge</code> calls.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the RespondToAuthChallenge API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>post authentication</i>, <i>pre token generation</i>, <i>define auth challenge</i>, <i>create auth challenge</i>, and <i>verify auth challenge</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your RespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request to respond to an authentication challenge.' })

export type RespondToAuthChallengeRequest = z.infer<typeof RespondToAuthChallengeRequestSchema>

export const RevokeTokenResponseSchema = z.object({})

export type RevokeTokenResponse = z.infer<typeof RevokeTokenResponseSchema>

export const RevokeTokenRequestSchema = z.object({
  Token: z.intersection(
    TokenModelTypeSchema,
    z.any().meta({ description: 'The refresh token that you want to revoke.' }),
  ),
  ClientId: z.intersection(
    ClientIdTypeSchema,
    z.any().meta({ description: 'The client ID for the token that you want to revoke.' }),
  ),
  ClientSecret: z
    .intersection(
      ClientSecretTypeSchema,
      z
        .any()
        .meta({
          description:
            'The secret for the client ID. This is required only if the client ID has a secret.',
        }),
    )
    .exactOptional(),
})

export type RevokeTokenRequest = z.infer<typeof RevokeTokenRequestSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const UnsupportedTokenTypeExceptionSchema = z.any()

export type UnsupportedTokenTypeException = z.infer<typeof UnsupportedTokenTypeExceptionSchema>

export const SetLogDeliveryConfigurationResponseSchema = z.object({
  LogDeliveryConfiguration: z
    .intersection(
      LogDeliveryConfigurationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The detailed activity logging configuration that you applied to the requested user pool.',
        }),
    )
    .exactOptional(),
})

export type SetLogDeliveryConfigurationResponse = z.infer<
  typeof SetLogDeliveryConfigurationResponseSchema
>

export const SetLogDeliveryConfigurationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the user pool where you want to configure detailed activity logging .',
      }),
  ),
  LogConfigurations: z.intersection(
    LogConfigurationListTypeSchema,
    z
      .any()
      .meta({
        description:
          'A collection of all of the detailed activity logging configurations for a user pool.',
      }),
  ),
})

export type SetLogDeliveryConfigurationRequest = z.infer<
  typeof SetLogDeliveryConfigurationRequestSchema
>

export const SetRiskConfigurationResponseSchema = z.object({
  RiskConfiguration: z.intersection(
    RiskConfigurationTypeSchema,
    z.any().meta({ description: 'The risk configuration.' }),
  ),
})

export type SetRiskConfigurationResponse = z.infer<typeof SetRiskConfigurationResponseSchema>

export const SetRiskConfigurationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID. ' }),
  ),
  ClientId: z
    .intersection(
      ClientIdTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The app client ID. If <code>ClientId</code> is null, then the risk configuration is mapped to <code>userPoolId</code>. When the client ID is null, the same risk configuration is applied to all the clients in the userPool.</p> <p>Otherwise, <code>ClientId</code> is mapped to the client. When the client ID isn't null, the user pool configuration is overridden and the risk configuration for the client is used instead.</p>",
        }),
    )
    .exactOptional(),
  CompromisedCredentialsRiskConfiguration: z
    .intersection(
      CompromisedCredentialsRiskConfigurationTypeSchema,
      z.any().meta({ description: 'The compromised credentials risk configuration.' }),
    )
    .exactOptional(),
  AccountTakeoverRiskConfiguration: z
    .intersection(
      AccountTakeoverRiskConfigurationTypeSchema,
      z.any().meta({ description: 'The account takeover risk configuration.' }),
    )
    .exactOptional(),
  RiskExceptionConfiguration: z
    .intersection(
      RiskExceptionConfigurationTypeSchema,
      z.any().meta({ description: 'The configuration to override the risk decision.' }),
    )
    .exactOptional(),
})

export type SetRiskConfigurationRequest = z.infer<typeof SetRiskConfigurationRequestSchema>

export const SetUICustomizationResponseSchema = z.object({
  UICustomization: z.intersection(
    UICustomizationTypeSchema,
    z.any().meta({ description: 'The UI customization information.' }),
  ),
})

export type SetUICustomizationResponse = z.infer<typeof SetUICustomizationResponseSchema>

export const ImageFileTypeSchema = z.string().min(0).max(131072)

export type ImageFileType = z.infer<typeof ImageFileTypeSchema>

export const SetUICustomizationRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  ClientId: z
    .intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The client ID for the client app.' }),
    )
    .exactOptional(),
  CSS: z
    .intersection(
      CSSTypeSchema,
      z.any().meta({ description: 'The CSS values in the UI customization.' }),
    )
    .exactOptional(),
  ImageFile: z
    .intersection(
      ImageFileTypeSchema,
      z.any().meta({ description: 'The uploaded logo image for the UI customization.' }),
    )
    .exactOptional(),
})

export type SetUICustomizationRequest = z.infer<typeof SetUICustomizationRequestSchema>

export const SetUserMFAPreferenceResponseSchema = z.object({})

export type SetUserMFAPreferenceResponse = z.infer<typeof SetUserMFAPreferenceResponseSchema>

export const SetUserMFAPreferenceRequestSchema = z.object({
  SMSMfaSettings: z
    .intersection(
      SMSMfaSettingsTypeSchema,
      z
        .any()
        .meta({ description: 'The SMS text message multi-factor authentication (MFA) settings.' }),
    )
    .exactOptional(),
  SoftwareTokenMfaSettings: z
    .intersection(
      SoftwareTokenMfaSettingsTypeSchema,
      z
        .any()
        .meta({
          description: 'The time-based one-time password (TOTP) software token MFA settings.',
        }),
    )
    .exactOptional(),
  AccessToken: z.intersection(
    TokenModelTypeSchema,
    z
      .any()
      .meta({
        description:
          'A valid access token that Amazon Cognito issued to the user whose MFA preference you want to set.',
      }),
  ),
})

export type SetUserMFAPreferenceRequest = z.infer<typeof SetUserMFAPreferenceRequestSchema>

export const SetUserPoolMfaConfigResponseSchema = z.object({
  SmsMfaConfiguration: z
    .intersection(
      SmsMfaConfigTypeSchema,
      z.any().meta({ description: 'The SMS text message MFA configuration.' }),
    )
    .exactOptional(),
  SoftwareTokenMfaConfiguration: z
    .intersection(
      SoftwareTokenMfaConfigTypeSchema,
      z.any().meta({ description: 'The software token MFA configuration.' }),
    )
    .exactOptional(),
  MfaConfiguration: z
    .intersection(
      UserPoolMfaTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The MFA configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor enabled.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type SetUserPoolMfaConfigResponse = z.infer<typeof SetUserPoolMfaConfigResponseSchema>

export const SetUserPoolMfaConfigRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  SmsMfaConfiguration: z
    .intersection(
      SmsMfaConfigTypeSchema,
      z.any().meta({ description: 'The SMS text message MFA configuration.' }),
    )
    .exactOptional(),
  SoftwareTokenMfaConfiguration: z
    .intersection(
      SoftwareTokenMfaConfigTypeSchema,
      z.any().meta({ description: 'The software token MFA configuration.' }),
    )
    .exactOptional(),
  MfaConfiguration: z
    .intersection(
      UserPoolMfaTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MFA configuration. If you set the MfaConfiguration value to ‘ON’, only users who have set up an MFA factor can sign in. To learn more, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html">Adding Multi-Factor Authentication (MFA) to a user pool</a>. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won\'t be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type SetUserPoolMfaConfigRequest = z.infer<typeof SetUserPoolMfaConfigRequestSchema>

export const SetUserSettingsResponseSchema = z
  .object({})
  .meta({ description: 'The response from the server for a set user settings request.' })

export type SetUserSettingsResponse = z.infer<typeof SetUserSettingsResponseSchema>

export const SetUserSettingsRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose user settings you want to configure.',
        }),
    ),
    MFAOptions: z.intersection(
      MFAOptionListTypeSchema,
      z
        .any()
        .meta({
          description:
            'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to set user settings.' })

export type SetUserSettingsRequest = z.infer<typeof SetUserSettingsRequestSchema>

export const SignUpResponseSchema = z
  .object({
    UserConfirmed: z.intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'A response from the server indicating that a user registration has been confirmed.',
        }),
    ),
    CodeDeliveryDetails: z
      .intersection(
        CodeDeliveryDetailsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The code delivery details returned by the server response to the user registration request.',
          }),
      )
      .exactOptional(),
    UserSub: z.intersection(
      StringTypeSchema,
      z
        .any()
        .meta({
          description:
            "The UUID of the authenticated user. This isn't the same as <code>username</code>.",
        }),
    ),
  })
  .meta({ description: 'The response from the server for a registration request.' })

export type SignUpResponse = z.infer<typeof SignUpResponseSchema>

export const SignUpRequestSchema = z
  .object({
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
    ),
    SecretHash: z
      .intersection(
        SecretHashTypeSchema,
        z
          .any()
          .meta({
            description:
              'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          }),
      )
      .exactOptional(),
    Username: z.intersection(
      UsernameTypeSchema,
      z.any().meta({ description: 'The user name of the user you want to register.' }),
    ),
    Password: z.intersection(
      PasswordTypeSchema,
      z.any().meta({ description: 'The password of the user you want to register.' }),
    ),
    UserAttributes: z
      .intersection(
        AttributeListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
          }),
      )
      .exactOptional(),
    ValidationData: z
      .intersection(
        AttributeListTypeSchema,
        z.any().meta({ description: 'The validation data in the request to register a user.' }),
      )
      .exactOptional(),
    AnalyticsMetadata: z
      .intersection(
        AnalyticsMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>SignUp</code> calls.',
          }),
      )
      .exactOptional(),
    UserContextData: z
      .intersection(
        UserContextDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          }),
      )
      .exactOptional(),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the SignUp API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>post confirmation</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your SignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to register a user.' })

export type SignUpRequest = z.infer<typeof SignUpRequestSchema>

export const StartUserImportJobResponseSchema = z
  .object({
    UserImportJob: z
      .intersection(
        UserImportJobTypeSchema,
        z.any().meta({ description: 'The job object that represents the user import job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to start the user import job.',
  })

export type StartUserImportJobResponse = z.infer<typeof StartUserImportJobResponseSchema>

export const StartUserImportJobRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
    ),
    JobId: z.intersection(
      UserImportJobIdTypeSchema,
      z.any().meta({ description: 'The job ID for the user import job.' }),
    ),
  })
  .meta({ description: 'Represents the request to start the user import job.' })

export type StartUserImportJobRequest = z.infer<typeof StartUserImportJobRequestSchema>

export const StopUserImportJobResponseSchema = z
  .object({
    UserImportJob: z
      .intersection(
        UserImportJobTypeSchema,
        z.any().meta({ description: 'The job object that represents the user import job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to stop the user import job.',
  })

export type StopUserImportJobResponse = z.infer<typeof StopUserImportJobResponseSchema>

export const StopUserImportJobRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description: 'The user pool ID for the user pool that the users are being imported into.',
        }),
    ),
    JobId: z.intersection(
      UserImportJobIdTypeSchema,
      z.any().meta({ description: 'The job ID for the user import job.' }),
    ),
  })
  .meta({ description: 'Represents the request to stop the user import job.' })

export type StopUserImportJobRequest = z.infer<typeof StopUserImportJobRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the user pool to assign the tags to.',
      }),
  ),
  Tags: z.intersection(
    UserPoolTagsTypeSchema,
    z.any().meta({ description: 'The tags to assign to the user pool.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = z.string().min(1).max(128)

export type TagKeysType = z.infer<typeof TagKeysTypeSchema>

export const UserPoolTagsListTypeSchema = z.array(TagKeysTypeSchema)

export type UserPoolTagsListType = z.infer<typeof UserPoolTagsListTypeSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      }),
  ),
  TagKeys: z.intersection(
    UserPoolTagsListTypeSchema,
    z.any().meta({ description: 'The keys of the tags to remove from the user pool.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAuthEventFeedbackResponseSchema = z.object({})

export type UpdateAuthEventFeedbackResponse = z.infer<typeof UpdateAuthEventFeedbackResponseSchema>

export const UpdateAuthEventFeedbackRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The user pool username.' }),
  ),
  EventId: z.intersection(EventIdTypeSchema, z.any().meta({ description: 'The event ID.' })),
  FeedbackToken: z.intersection(
    TokenModelTypeSchema,
    z.any().meta({ description: 'The feedback token.' }),
  ),
  FeedbackValue: z.intersection(
    FeedbackValueTypeSchema,
    z
      .any()
      .meta({
        description:
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      }),
  ),
})

export type UpdateAuthEventFeedbackRequest = z.infer<typeof UpdateAuthEventFeedbackRequestSchema>

export const UpdateDeviceStatusResponseSchema = z
  .object({})
  .meta({ description: 'The response to the request to update the device status.' })

export type UpdateDeviceStatusResponse = z.infer<typeof UpdateDeviceStatusResponseSchema>

export const UpdateDeviceStatusRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose device status you want to update.',
        }),
    ),
    DeviceKey: z.intersection(
      DeviceKeyTypeSchema,
      z.any().meta({ description: 'The device key.' }),
    ),
    DeviceRememberedStatus: z
      .intersection(
        DeviceRememberedStatusTypeSchema,
        z.any().meta({ description: 'The status of whether a device is remembered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to update the device status.' })

export type UpdateDeviceStatusRequest = z.infer<typeof UpdateDeviceStatusRequestSchema>

export const UpdateGroupResponseSchema = z.object({
  Group: z
    .intersection(GroupTypeSchema, z.any().meta({ description: 'The group object for the group.' }))
    .exactOptional(),
})

export type UpdateGroupResponse = z.infer<typeof UpdateGroupResponseSchema>

export const UpdateGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameTypeSchema,
    z.any().meta({ description: 'The name of the group.' }),
  ),
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Description: z
    .intersection(
      DescriptionTypeSchema,
      z.any().meta({ description: 'A string containing the new description of the group.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      ArnTypeSchema,
      z
        .any()
        .meta({
          description:
            'The new role Amazon Resource Name (ARN) for the group. This is used for setting the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims in the token.',
        }),
    )
    .exactOptional(),
  Precedence: z
    .intersection(
      PrecedenceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The new precedence value for the group. For more information about this parameter, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_CreateGroup.html">CreateGroup</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupRequest = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateIdentityProviderResponseSchema = z.object({
  IdentityProvider: z.intersection(
    IdentityProviderTypeSchema,
    z.any().meta({ description: 'The identity provider details.' }),
  ),
})

export type UpdateIdentityProviderResponse = z.infer<typeof UpdateIdentityProviderResponseSchema>

export const UpdateIdentityProviderRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID.' }),
  ),
  ProviderName: z.intersection(
    ProviderNameTypeSchema,
    z.any().meta({ description: 'The IdP name.' }),
  ),
  ProviderDetails: z
    .intersection(
      ProviderDetailsTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IdP details to be updated, such as <code>MetadataURL</code> and <code>MetadataFile</code>.',
        }),
    )
    .exactOptional(),
  AttributeMapping: z
    .intersection(
      AttributeMappingTypeSchema,
      z.any().meta({ description: 'The IdP attribute mapping to be changed.' }),
    )
    .exactOptional(),
  IdpIdentifiers: z
    .intersection(
      IdpIdentifiersListTypeSchema,
      z.any().meta({ description: 'A list of IdP identifiers.' }),
    )
    .exactOptional(),
})

export type UpdateIdentityProviderRequest = z.infer<typeof UpdateIdentityProviderRequestSchema>

export const UpdateResourceServerResponseSchema = z.object({
  ResourceServer: z.intersection(
    ResourceServerTypeSchema,
    z.any().meta({ description: 'The resource server.' }),
  ),
})

export type UpdateResourceServerResponse = z.infer<typeof UpdateResourceServerResponseSchema>

export const UpdateResourceServerRequestSchema = z.object({
  UserPoolId: z.intersection(
    UserPoolIdTypeSchema,
    z.any().meta({ description: 'The user pool ID for the user pool.' }),
  ),
  Identifier: z.intersection(
    ResourceServerIdentifierTypeSchema,
    z.any().meta({ description: 'The identifier for the resource server.' }),
  ),
  Name: z.intersection(
    ResourceServerNameTypeSchema,
    z.any().meta({ description: 'The name of the resource server.' }),
  ),
  Scopes: z
    .intersection(
      ResourceServerScopeListTypeSchema,
      z.any().meta({ description: 'The scope values to be set for the resource server.' }),
    )
    .exactOptional(),
})

export type UpdateResourceServerRequest = z.infer<typeof UpdateResourceServerRequestSchema>

export const CodeDeliveryDetailsListTypeSchema = z.array(CodeDeliveryDetailsTypeSchema)

export type CodeDeliveryDetailsListType = z.infer<typeof CodeDeliveryDetailsListTypeSchema>

export const UpdateUserAttributesResponseSchema = z
  .object({
    CodeDeliveryDetailsList: z
      .intersection(
        CodeDeliveryDetailsListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The code delivery details list from the server for the request to update user attributes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server for the request to update user attributes.',
  })

export type UpdateUserAttributesResponse = z.infer<typeof UpdateUserAttributesResponseSchema>

export const UpdateUserAttributesRequestSchema = z
  .object({
    UserAttributes: z.intersection(
      AttributeListTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If you have set an attribute to require verification before Amazon Cognito updates its value, this request doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p>',
        }),
    ),
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose user attributes you want to update.',
        }),
    ),
    ClientMetadata: z
      .intersection(
        ClientMetadataTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action initiates. </p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the UpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your UpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to update user attributes.' })

export type UpdateUserAttributesRequest = z.infer<typeof UpdateUserAttributesRequestSchema>

export const UpdateUserPoolResponseSchema = z
  .object({})
  .meta({
    description:
      'Represents the response from the server when you make a request to update the user pool.',
  })

export type UpdateUserPoolResponse = z.infer<typeof UpdateUserPoolResponseSchema>

export const UpdateUserPoolRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z.any().meta({ description: 'The user pool ID for the user pool you want to update.' }),
    ),
    Policies: z
      .intersection(
        UserPoolPolicyTypeSchema,
        z
          .any()
          .meta({
            description: 'A container with the policies you want to update in a user pool.',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          }),
      )
      .exactOptional(),
    LambdaConfig: z
      .intersection(
        LambdaConfigTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Lambda configuration information from the request to update the user pool.',
          }),
      )
      .exactOptional(),
    AutoVerifiedAttributes: z
      .intersection(
        VerifiedAttributesListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The attributes that are automatically verified when Amazon Cognito requests to update user pools.',
          }),
      )
      .exactOptional(),
    SmsVerificationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationMessage: z
      .intersection(
        EmailVerificationMessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    EmailVerificationSubject: z
      .intersection(
        EmailVerificationSubjectTypeSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          }),
      )
      .exactOptional(),
    VerificationMessageTemplate: z
      .intersection(
        VerificationMessageTemplateTypeSchema,
        z.any().meta({ description: 'The template for verification messages.' }),
      )
      .exactOptional(),
    SmsAuthenticationMessage: z
      .intersection(
        SmsVerificationMessageTypeSchema,
        z.any().meta({ description: 'The contents of the SMS authentication message.' }),
      )
      .exactOptional(),
    UserAttributeUpdateSettings: z
      .intersection(
        UserAttributeUpdateSettingsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          }),
      )
      .exactOptional(),
    MfaConfiguration: z
      .intersection(
        UserPoolMfaTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Possible values include:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren\'t required and can\'t be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify ON when you\'re initially creating a user pool. You can use the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserPoolMfaConfig.html">SetUserPoolMfaConfig</a> API operation to turn MFA "ON" for existing user pools. </p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DeviceConfiguration: z
      .intersection(
        DeviceConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          }),
      )
      .exactOptional(),
    EmailConfiguration: z
      .intersection(
        EmailConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for email invitation and verification messages from your user pool.',
          }),
      )
      .exactOptional(),
    SmsConfiguration: z
      .intersection(
        SmsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    UserPoolTags: z
      .intersection(
        UserPoolTagsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
          }),
      )
      .exactOptional(),
    AdminCreateUserConfig: z
      .intersection(
        AdminCreateUserConfigTypeSchema,
        z
          .any()
          .meta({ description: 'The configuration for <code>AdminCreateUser</code> requests.' }),
      )
      .exactOptional(),
    UserPoolAddOns: z
      .intersection(
        UserPoolAddOnsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          }),
      )
      .exactOptional(),
    AccountRecoverySetting: z
      .intersection(
        AccountRecoverySettingTypeSchema,
        z
          .any()
          .meta({
            description:
              "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to update the user pool.' })

export type UpdateUserPoolRequest = z.infer<typeof UpdateUserPoolRequestSchema>

export const UpdateUserPoolClientResponseSchema = z
  .object({
    UserPoolClient: z
      .intersection(
        UserPoolClientTypeSchema,
        z
          .any()
          .meta({
            description:
              'The user pool client value from the response from the server when you request to update the user pool client.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server to the request to update the user pool client.',
  })

export type UpdateUserPoolClientResponse = z.infer<typeof UpdateUserPoolClientResponseSchema>

export const UpdateUserPoolClientRequestSchema = z
  .object({
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The user pool ID for the user pool where you want to update the user pool client.',
        }),
    ),
    ClientId: z.intersection(
      ClientIdTypeSchema,
      z.any().meta({ description: 'The ID of the client associated with the user pool.' }),
    ),
    ClientName: z
      .intersection(
        ClientNameTypeSchema,
        z.any().meta({ description: 'The client name from the update user pool client request.' }),
      )
      .exactOptional(),
    RefreshTokenValidity: z
      .intersection(
        RefreshTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          }),
      )
      .exactOptional(),
    AccessTokenValidity: z
      .intersection(
        AccessTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    IdTokenValidity: z
      .intersection(
        IdTokenValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          }),
      )
      .exactOptional(),
    TokenValidityUnits: z
      .intersection(
        TokenValidityUnitsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The time units you use when you set the duration of ID, access, and refresh tokens. The default unit for RefreshToken is days, and the default for ID and access tokens is hours.',
          }),
      )
      .exactOptional(),
    ReadAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z.any().meta({ description: 'The read-only attributes of the user pool.' }),
      )
      .exactOptional(),
    WriteAttributes: z
      .intersection(
        ClientPermissionListTypeSchema,
        z.any().meta({ description: 'The writeable attributes of the user pool.' }),
      )
      .exactOptional(),
    ExplicitAuthFlows: z
      .intersection(
        ExplicitAuthFlowsListTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          }),
      )
      .exactOptional(),
    SupportedIdentityProviders: z
      .intersection(
        SupportedIdentityProvidersListTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
          }),
      )
      .exactOptional(),
    CallbackURLs: z
      .intersection(
        CallbackURLsListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
          }),
      )
      .exactOptional(),
    LogoutURLs: z
      .intersection(
        LogoutURLsListTypeSchema,
        z.any().meta({ description: 'A list of allowed logout URLs for the IdPs.' }),
      )
      .exactOptional(),
    DefaultRedirectURI: z
      .intersection(
        RedirectUrlTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for <code>http://localhost</code> for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlows: z
      .intersection(
        OAuthFlowsTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    AllowedOAuthScopes: z
      .intersection(
        ScopeListTypeSchema,
        z
          .any()
          .meta({
            description:
              'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
          }),
      )
      .exactOptional(),
    AllowedOAuthFlowsUserPoolClient: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          }),
      )
      .exactOptional(),
    AnalyticsConfiguration: z
      .intersection(
        AnalyticsConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for this user pool.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
          }),
      )
      .exactOptional(),
    PreventUserExistenceErrors: z
      .intersection(
        PreventUserExistenceErrorTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    EnableTokenRevocation: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
          }),
      )
      .exactOptional(),
    EnablePropagateAdditionalUserContextData: z
      .intersection(
        WrappedBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
          }),
      )
      .exactOptional(),
    AuthSessionValidity: z
      .intersection(
        AuthSessionValidityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to update the user pool client.' })

export type UpdateUserPoolClientRequest = z.infer<typeof UpdateUserPoolClientRequestSchema>

export const UpdateUserPoolDomainResponseSchema = z
  .object({
    CloudFrontDomain: z
      .intersection(
        DomainTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon CloudFront endpoint that Amazon Cognito set up when you added the custom domain to your user pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateUserPoolDomain response output.' })

export type UpdateUserPoolDomainResponse = z.infer<typeof UpdateUserPoolDomainResponseSchema>

export const UpdateUserPoolDomainRequestSchema = z
  .object({
    Domain: z.intersection(
      DomainTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The domain name for the custom domain that hosts the sign-up and sign-in pages for your application. One example might be <code>auth.example.com</code>. </p> <p>This string can include only lowercase letters, numbers, and hyphens. Don't use a hyphen for the first or last character. Use periods to separate subdomain names.</p>",
        }),
    ),
    UserPoolId: z.intersection(
      UserPoolIdTypeSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the user pool that is associated with the custom domain whose certificate you're updating.",
        }),
    ),
    CustomDomainConfig: z.intersection(
      CustomDomainConfigTypeSchema,
      z
        .any()
        .meta({
          description:
            'The configuration for a custom domain that hosts the sign-up and sign-in pages for your application. Use this object to specify an SSL certificate that is managed by ACM.',
        }),
    ),
  })
  .meta({ description: 'The UpdateUserPoolDomain request input.' })

export type UpdateUserPoolDomainRequest = z.infer<typeof UpdateUserPoolDomainRequestSchema>

export const VerifySoftwareTokenResponseTypeSchema = z.enum(['SUCCESS', 'ERROR'])

export type VerifySoftwareTokenResponseType = z.infer<typeof VerifySoftwareTokenResponseTypeSchema>

export const VerifySoftwareTokenResponseSchema = z.object({
  Status: z
    .intersection(
      VerifySoftwareTokenResponseTypeSchema,
      z.any().meta({ description: 'The status of the verify software token.' }),
    )
    .exactOptional(),
  Session: z
    .intersection(
      SessionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The session that should be passed both ways in challenge-response calls to the service.',
        }),
    )
    .exactOptional(),
})

export type VerifySoftwareTokenResponse = z.infer<typeof VerifySoftwareTokenResponseSchema>

export const SoftwareTokenMFAUserCodeTypeSchema = z
  .string()
  .regex(/[0-9]+/)
  .length(6)

export type SoftwareTokenMFAUserCodeType = z.infer<typeof SoftwareTokenMFAUserCodeTypeSchema>

export const VerifySoftwareTokenRequestSchema = z.object({
  AccessToken: z
    .intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose software token you want to verify.',
        }),
    )
    .exactOptional(),
  Session: z
    .intersection(
      SessionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The session that should be passed both ways in challenge-response calls to the service.',
        }),
    )
    .exactOptional(),
  UserCode: z.intersection(
    SoftwareTokenMFAUserCodeTypeSchema,
    z
      .any()
      .meta({
        description:
          'The one- time password computed using the secret code returned by <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AssociateSoftwareToken.html">AssociateSoftwareToken</a>.',
      }),
  ),
  FriendlyDeviceName: z
    .intersection(StringTypeSchema, z.any().meta({ description: 'The friendly device name.' }))
    .exactOptional(),
})

export type VerifySoftwareTokenRequest = z.infer<typeof VerifySoftwareTokenRequestSchema>

export const EnableSoftwareTokenMFAExceptionSchema = z.any()

export type EnableSoftwareTokenMFAException = z.infer<typeof EnableSoftwareTokenMFAExceptionSchema>

export const VerifyUserAttributeResponseSchema = z
  .object({})
  .meta({
    description:
      'A container representing the response from the server from the request to verify user attributes.',
  })

export type VerifyUserAttributeResponse = z.infer<typeof VerifyUserAttributeResponseSchema>

export const VerifyUserAttributeRequestSchema = z
  .object({
    AccessToken: z.intersection(
      TokenModelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A valid access token that Amazon Cognito issued to the user whose user attributes you want to verify.',
        }),
    ),
    AttributeName: z.intersection(
      AttributeNameTypeSchema,
      z.any().meta({ description: 'The attribute name in the request to verify user attributes.' }),
    ),
    Code: z.intersection(
      ConfirmationCodeTypeSchema,
      z
        .any()
        .meta({ description: 'The verification code in the request to verify user attributes.' }),
    ),
  })
  .meta({ description: 'Represents the request to verify user attributes.' })

export type VerifyUserAttributeRequest = z.infer<typeof VerifyUserAttributeRequestSchema>

export const AttributeMappingKeyTypeSchema = z.string().min(1).max(32)

export type AttributeMappingKeyType = z.infer<typeof AttributeMappingKeyTypeSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AddCustomAttributes'),
    }),
    json: AddCustomAttributesRequestSchema,
    response: AddCustomAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminAddUserToGroup'),
    }),
    json: AdminAddUserToGroupRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminConfirmSignUp'),
    }),
    json: AdminConfirmSignUpRequestSchema,
    response: AdminConfirmSignUpResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminCreateUser'),
  }),
  json: AdminCreateUserRequestSchema,
  response: AdminCreateUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminDeleteUser'),
  }),
  json: AdminDeleteUserRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'),
    }),
    json: AdminDeleteUserAttributesRequestSchema,
    response: AdminDeleteUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminDisableProviderForUser'),
    }),
    json: AdminDisableProviderForUserRequestSchema,
    response: AdminDisableProviderForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminDisableUser'),
    }),
    json: AdminDisableUserRequestSchema,
    response: AdminDisableUserResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminEnableUser'),
  }),
  json: AdminEnableUserRequestSchema,
  response: AdminEnableUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminForgetDevice'),
    }),
    json: AdminForgetDeviceRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminGetDevice'),
  }),
  json: AdminGetDeviceRequestSchema,
  response: AdminGetDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminGetUser'),
  }),
  json: AdminGetUserRequestSchema,
  response: AdminGetUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminInitiateAuth'),
    }),
    json: AdminInitiateAuthRequestSchema,
    response: AdminInitiateAuthResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminLinkProviderForUser'),
    }),
    json: AdminLinkProviderForUserRequestSchema,
    response: AdminLinkProviderForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminListDevices'),
    }),
    json: AdminListDevicesRequestSchema,
    response: AdminListDevicesResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminListGroupsForUser'),
    }),
    json: AdminListGroupsForUserRequestSchema,
    response: AdminListGroupsForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminListUserAuthEvents'),
    }),
    json: AdminListUserAuthEventsRequestSchema,
    response: AdminListUserAuthEventsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'),
    }),
    json: AdminRemoveUserFromGroupRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminResetUserPassword'),
    }),
    json: AdminResetUserPasswordRequestSchema,
    response: AdminResetUserPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'),
    }),
    json: AdminRespondToAuthChallengeRequestSchema,
    response: AdminRespondToAuthChallengeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'),
    }),
    json: AdminSetUserMFAPreferenceRequestSchema,
    response: AdminSetUserMFAPreferenceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminSetUserPassword'),
    }),
    json: AdminSetUserPasswordRequestSchema,
    response: AdminSetUserPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminSetUserSettings'),
    }),
    json: AdminSetUserSettingsRequestSchema,
    response: AdminSetUserSettingsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'),
    }),
    json: AdminUpdateAuthEventFeedbackRequestSchema,
    response: AdminUpdateAuthEventFeedbackResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'),
    }),
    json: AdminUpdateDeviceStatusRequestSchema,
    response: AdminUpdateDeviceStatusResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'),
    }),
    json: AdminUpdateUserAttributesRequestSchema,
    response: AdminUpdateUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'),
    }),
    json: AdminUserGlobalSignOutRequestSchema,
    response: AdminUserGlobalSignOutResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.AssociateSoftwareToken'),
    }),
    json: AssociateSoftwareTokenRequestSchema,
    response: AssociateSoftwareTokenResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ChangePassword'),
  }),
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
  }),
  json: ConfirmDeviceRequestSchema,
  response: ConfirmDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ConfirmForgotPassword'),
    }),
    json: ConfirmForgotPasswordRequestSchema,
    response: ConfirmForgotPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ConfirmSignUp'),
  }),
  json: ConfirmSignUpRequestSchema,
  response: ConfirmSignUpResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateGroup'),
  }),
  json: CreateGroupRequestSchema,
  response: CreateGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateIdentityProvider'),
    }),
    json: CreateIdentityProviderRequestSchema,
    response: CreateIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateResourceServer'),
    }),
    json: CreateResourceServerRequestSchema,
    response: CreateResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateUserImportJob'),
    }),
    json: CreateUserImportJobRequestSchema,
    response: CreateUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateUserPool'),
  }),
  json: CreateUserPoolRequestSchema,
  response: CreateUserPoolResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateUserPoolClient'),
    }),
    json: CreateUserPoolClientRequestSchema,
    response: CreateUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateUserPoolDomain'),
    }),
    json: CreateUserPoolDomainRequestSchema,
    response: CreateUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteGroup'),
  }),
  json: DeleteGroupRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteIdentityProvider'),
    }),
    json: DeleteIdentityProviderRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteResourceServer'),
    }),
    json: DeleteResourceServerRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteUserAttributes'),
    }),
    json: DeleteUserAttributesRequestSchema,
    response: DeleteUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteUserPool'),
  }),
  json: DeleteUserPoolRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteUserPoolClient'),
    }),
    json: DeleteUserPoolClientRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DeleteUserPoolDomain'),
    }),
    json: DeleteUserPoolDomainRequestSchema,
    response: DeleteUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeIdentityProvider'),
    }),
    json: DescribeIdentityProviderRequestSchema,
    response: DescribeIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeResourceServer'),
    }),
    json: DescribeResourceServerRequestSchema,
    response: DescribeResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeRiskConfiguration'),
    }),
    json: DescribeRiskConfigurationRequestSchema,
    response: DescribeRiskConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeUserImportJob'),
    }),
    json: DescribeUserImportJobRequestSchema,
    response: DescribeUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeUserPool'),
    }),
    json: DescribeUserPoolRequestSchema,
    response: DescribeUserPoolResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeUserPoolClient'),
    }),
    json: DescribeUserPoolClientRequestSchema,
    response: DescribeUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.DescribeUserPoolDomain'),
    }),
    json: DescribeUserPoolDomainRequestSchema,
    response: DescribeUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ForgetDevice'),
  }),
  json: ForgetDeviceRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ForgotPassword'),
  }),
  json: ForgotPasswordRequestSchema,
  response: ForgotPasswordResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetCSVHeader'),
  }),
  json: GetCSVHeaderRequestSchema,
  response: GetCSVHeaderResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetGroup'),
  }),
  json: GetGroupRequestSchema,
  response: GetGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
      ),
    }),
    json: GetIdentityProviderByIdentifierRequestSchema,
    response: GetIdentityProviderByIdentifierResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'),
    }),
    json: GetLogDeliveryConfigurationRequestSchema,
    response: GetLogDeliveryConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetSigningCertificate'),
    }),
    json: GetSigningCertificateRequestSchema,
    response: GetSigningCertificateResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetUICustomization'),
    }),
    json: GetUICustomizationRequestSchema,
    response: GetUICustomizationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetUser'),
  }),
  json: GetUserRequestSchema,
  response: GetUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
      ),
    }),
    json: GetUserAttributeVerificationCodeRequestSchema,
    response: GetUserAttributeVerificationCodeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'),
    }),
    json: GetUserPoolMfaConfigRequestSchema,
    response: GetUserPoolMfaConfigResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.GlobalSignOut'),
  }),
  json: GlobalSignOutRequestSchema,
  response: GlobalSignOutResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.InitiateAuth'),
  }),
  json: InitiateAuthRequestSchema,
  response: InitiateAuthResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListDevicesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListDevices'),
  }),
  json: ListDevicesRequestSchema,
  response: ListDevicesResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListGroupsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListGroups'),
  }),
  json: ListGroupsRequestSchema,
  response: ListGroupsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListIdentityProviders'),
    }),
    json: ListIdentityProvidersRequestSchema,
    response: ListIdentityProvidersResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListResourceServers'),
    }),
    json: ListResourceServersRequestSchema,
    response: ListResourceServersResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListUserImportJobs'),
    }),
    json: ListUserImportJobsRequestSchema,
    response: ListUserImportJobsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListUserPoolClients'),
    }),
    json: ListUserPoolClientsRequestSchema,
    response: ListUserPoolClientsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListUserPools'),
  }),
  json: ListUserPoolsRequestSchema,
  response: ListUserPoolsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersHandler = defineHandler({
  query: z.object({
    Limit: z.string().exactOptional(),
    PaginationToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupHandler = defineHandler(
  {
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListUsersInGroup'),
    }),
    json: ListUsersInGroupRequestSchema,
    response: ListUsersInGroupResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ResendConfirmationCode'),
    }),
    json: ResendConfirmationCodeRequestSchema,
    response: ResendConfirmationCodeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.RespondToAuthChallenge'),
    }),
    json: RespondToAuthChallengeRequestSchema,
    response: RespondToAuthChallengeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.RevokeToken'),
  }),
  json: RevokeTokenRequestSchema,
  response: RevokeTokenResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'),
    }),
    json: SetLogDeliveryConfigurationRequestSchema,
    response: SetLogDeliveryConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetRiskConfiguration'),
    }),
    json: SetRiskConfigurationRequestSchema,
    response: SetRiskConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetUICustomization'),
    }),
    json: SetUICustomizationRequestSchema,
    response: SetUICustomizationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetUserMFAPreference'),
    }),
    json: SetUserMFAPreferenceRequestSchema,
    response: SetUserMFAPreferenceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'),
    }),
    json: SetUserPoolMfaConfigRequestSchema,
    response: SetUserPoolMfaConfigResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetUserSettings'),
  }),
  json: SetUserSettingsRequestSchema,
  response: SetUserSettingsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSignUpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SignUp'),
  }),
  json: SignUpRequestSchema,
  response: SignUpResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.StartUserImportJob'),
    }),
    json: StartUserImportJobRequestSchema,
    response: StartUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.StopUserImportJob'),
    }),
    json: StopUserImportJobRequestSchema,
    response: StopUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'),
    }),
    json: UpdateAuthEventFeedbackRequestSchema,
    response: UpdateAuthEventFeedbackResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateDeviceStatus'),
    }),
    json: UpdateDeviceStatusRequestSchema,
    response: UpdateDeviceStatusResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateGroup'),
  }),
  json: UpdateGroupRequestSchema,
  response: UpdateGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateIdentityProvider'),
    }),
    json: UpdateIdentityProviderRequestSchema,
    response: UpdateIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateResourceServer'),
    }),
    json: UpdateResourceServerRequestSchema,
    response: UpdateResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateUserAttributes'),
    }),
    json: UpdateUserAttributesRequestSchema,
    response: UpdateUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateUserPool'),
  }),
  json: UpdateUserPoolRequestSchema,
  response: UpdateUserPoolResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateUserPoolClient'),
    }),
    json: UpdateUserPoolClientRequestSchema,
    response: UpdateUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.UpdateUserPoolDomain'),
    }),
    json: UpdateUserPoolDomainRequestSchema,
    response: UpdateUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.VerifySoftwareToken'),
    }),
    json: VerifySoftwareTokenRequestSchema,
    response: VerifySoftwareTokenResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.VerifyUserAttribute'),
    }),
    json: VerifyUserAttributeRequestSchema,
    response: VerifyUserAttributeResponseSchema,
  })
