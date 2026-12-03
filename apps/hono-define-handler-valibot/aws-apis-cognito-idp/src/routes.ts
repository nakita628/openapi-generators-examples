import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddCustomAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server for the request to add custom attributes.',
  ),
)

export type AddCustomAttributesResponse = v.InferOutput<typeof AddCustomAttributesResponseSchema>

export const UserPoolIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+_[0-9a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type UserPoolIdType = v.InferOutput<typeof UserPoolIdTypeSchema>

export const CustomAttributeNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type CustomAttributeNameType = v.InferOutput<typeof CustomAttributeNameTypeSchema>

export const AttributeDataTypeSchema = v.picklist(['String', 'Number', 'DateTime', 'Boolean'])

export type AttributeDataType = v.InferOutput<typeof AttributeDataTypeSchema>

export const BooleanTypeSchema = v.boolean()

export type BooleanType = v.InferOutput<typeof BooleanTypeSchema>

export const StringTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(131072))

export type StringType = v.InferOutput<typeof StringTypeSchema>

export const NumberAttributeConstraintsTypeSchema = v.pipe(
  v.partial(
    v.object({
      MinValue: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description('The minimum value of an attribute that is of the number data type.'),
        ),
      ]),
      MaxValue: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum value of an attribute that is of the number data type.'),
        ),
      ]),
    }),
  ),
  v.description('The minimum and maximum values of an attribute that is of the number data type.'),
)

export type NumberAttributeConstraintsType = v.InferOutput<
  typeof NumberAttributeConstraintsTypeSchema
>

export const StringAttributeConstraintsTypeSchema = v.pipe(
  v.partial(
    v.object({
      MinLength: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The minimum length.')),
      ]),
      MaxLength: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The maximum length.')),
      ]),
    }),
  ),
  v.description('The constraints associated with a string attribute.'),
)

export type StringAttributeConstraintsType = v.InferOutput<
  typeof StringAttributeConstraintsTypeSchema
>

export const SchemaAttributeTypeSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        CustomAttributeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of your user pool attribute, for example <code>username</code> or <code>custom:costcenter</code>.',
          ),
        ),
      ]),
      AttributeDataType: v.intersect([
        AttributeDataTypeSchema,
        v.pipe(v.any(), v.description('The data format of the values for your attribute.')),
      ]),
      DeveloperOnlyAttribute: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>You should use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserPoolClientType.html#CognitoUserPools-Type-UserPoolClientType-WriteAttributes">WriteAttributes</a> in the user pool client to control how attributes can be mutated for new use cases instead of using <code>DeveloperOnlyAttribute</code>.</p> </note> <p>Specifies whether the attribute type is developer only. This attribute can only be modified by an administrator. Users won\'t be able to modify this attribute using their access token. For example, <code>DeveloperOnlyAttribute</code> can be modified using AdminUpdateUserAttributes but can\'t be updated using UpdateUserAttributes.</p>',
          ),
        ),
      ]),
      Mutable: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the value of the attribute can be changed.</p> <p>Any user pool attribute whose value you map from an IdP attribute must be mutable, with a parameter value of <code>true</code>. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If an attribute is immutable, Amazon Cognito throws an error when it attempts to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying Identity Provider Attribute Mappings for Your User Pool</a>.</p>',
          ),
        ),
      ]),
      Required: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether a user pool attribute is required. If the attribute is required and the user doesn't provide a value, registration or sign-in will fail.",
          ),
        ),
      ]),
      NumberAttributeConstraints: v.intersect([
        NumberAttributeConstraintsTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the constraints for an attribute of the number type.'),
        ),
      ]),
      StringAttributeConstraints: v.intersect([
        StringAttributeConstraintsTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the constraints for an attribute of the string type.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
  ),
)

export type SchemaAttributeType = v.InferOutput<typeof SchemaAttributeTypeSchema>

export const CustomAttributesListTypeSchema = v.pipe(
  v.array(SchemaAttributeTypeSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type CustomAttributesListType = v.InferOutput<typeof CustomAttributesListTypeSchema>

export const AddCustomAttributesRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to add custom attributes.',
        ),
      ),
    ]),
    CustomAttributes: v.intersect([
      CustomAttributesListTypeSchema,
      v.pipe(v.any(), v.description('An array of custom attributes, such as Mutable and Name.')),
    ]),
  }),
  v.description('Represents the request to add custom attributes.'),
)

export type AddCustomAttributesRequest = v.InferOutput<typeof AddCustomAttributesRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const UserImportInProgressExceptionSchema = v.any()

export type UserImportInProgressException = v.InferOutput<
  typeof UserImportInProgressExceptionSchema
>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const UsernameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UsernameType = v.InferOutput<typeof UsernameTypeSchema>

export const GroupNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GroupNameType = v.InferOutput<typeof GroupNameTypeSchema>

export const AdminAddUserToGroupRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The username for the user.')),
  ]),
  GroupName: v.intersect([GroupNameTypeSchema, v.pipe(v.any(), v.description('The group name.'))]),
})

export type AdminAddUserToGroupRequest = v.InferOutput<typeof AdminAddUserToGroupRequestSchema>

export const UserNotFoundExceptionSchema = v.any()

export type UserNotFoundException = v.InferOutput<typeof UserNotFoundExceptionSchema>

export const AdminConfirmSignUpResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the response from the server for the request to confirm registration.'),
)

export type AdminConfirmSignUpResponse = v.InferOutput<typeof AdminConfirmSignUpResponseSchema>

export const ClientMetadataTypeSchema = v.record(v.string(), StringTypeSchema)

export type ClientMetadataType = v.InferOutput<typeof ClientMetadataTypeSchema>

export const AdminConfirmSignUpRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for which you want to confirm user registration.'),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user name for which you want to confirm user registration.'),
      ),
    ]),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>If your user pool configuration includes triggers, the AdminConfirmSignUp API action invokes the Lambda function that is specified for the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. In this payload, the <code>clientMetadata</code> attribute provides the data that you assigned to the ClientMetadata parameter in your AdminConfirmSignUp request. In your function code in Lambda, you can process the ClientMetadata value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description("Confirm a user's registration as a user pool administrator."),
)

export type AdminConfirmSignUpRequest = v.InferOutput<typeof AdminConfirmSignUpRequestSchema>

export const UnexpectedLambdaExceptionSchema = v.any()

export type UnexpectedLambdaException = v.InferOutput<typeof UnexpectedLambdaExceptionSchema>

export const UserLambdaValidationExceptionSchema = v.any()

export type UserLambdaValidationException = v.InferOutput<
  typeof UserLambdaValidationExceptionSchema
>

export const TooManyFailedAttemptsExceptionSchema = v.any()

export type TooManyFailedAttemptsException = v.InferOutput<
  typeof TooManyFailedAttemptsExceptionSchema
>

export const InvalidLambdaResponseExceptionSchema = v.any()

export type InvalidLambdaResponseException = v.InferOutput<
  typeof InvalidLambdaResponseExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AttributeNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type AttributeNameType = v.InferOutput<typeof AttributeNameTypeSchema>

export const AttributeValueTypeSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type AttributeValueType = v.InferOutput<typeof AttributeValueTypeSchema>

export const AttributeTypeSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AttributeNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the attribute.')),
    ]),
    Value: v.optional(
      v.intersect([
        AttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    ),
  }),
  v.description('Specifies whether the attribute is standard or custom.'),
)

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const AttributeListTypeSchema = v.array(AttributeTypeSchema)

export type AttributeListType = v.InferOutput<typeof AttributeListTypeSchema>

export const DateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateType = v.InferOutput<typeof DateTypeSchema>

export const UserStatusTypeSchema = v.picklist([
  'UNCONFIRMED',
  'CONFIRMED',
  'ARCHIVED',
  'COMPROMISED',
  'UNKNOWN',
  'RESET_REQUIRED',
  'FORCE_CHANGE_PASSWORD',
])

export type UserStatusType = v.InferOutput<typeof UserStatusTypeSchema>

export const DeliveryMediumTypeSchema = v.picklist(['SMS', 'EMAIL'])

export type DeliveryMediumType = v.InferOutput<typeof DeliveryMediumTypeSchema>

export const MFAOptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      DeliveryMedium: v.intersect([
        DeliveryMediumTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delivery medium to send the MFA code. You can use this parameter to set only the <code>SMS</code> delivery medium value.',
          ),
        ),
      ]),
      AttributeName: v.intersect([
        AttributeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attribute name of the MFA option type. The only valid value is <code>phone_number</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' <i>This data type is no longer supported.</i> Applies only to SMS multi-factor authentication (MFA) configurations. Does not apply to time-based one-time password (TOTP) software token MFA configurations.',
  ),
)

export type MFAOptionType = v.InferOutput<typeof MFAOptionTypeSchema>

export const MFAOptionListTypeSchema = v.array(MFAOptionTypeSchema)

export type MFAOptionListType = v.InferOutput<typeof MFAOptionListTypeSchema>

export const UserTypeSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        UsernameTypeSchema,
        v.pipe(v.any(), v.description('The user name of the user you want to describe.')),
      ]),
      Attributes: v.intersect([
        AttributeListTypeSchema,
        v.pipe(
          v.any(),
          v.description('A container with information about the user type attributes.'),
        ),
      ]),
      UserCreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The creation date of the user.')),
      ]),
      UserLastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanTypeSchema,
        v.pipe(v.any(), v.description('Specifies whether the user is enabled.')),
      ]),
      UserStatus: v.intersect([
        UserStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user status. This can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>EXTERNAL_PROVIDER - User signed in with a third-party IdP.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
          ),
        ),
      ]),
      MFAOptions: v.intersect([
        MFAOptionListTypeSchema,
        v.pipe(v.any(), v.description('The MFA options for the user.')),
      ]),
    }),
  ),
  v.description('A user profile in a Amazon Cognito user pool.'),
)

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const AdminCreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        UserTypeSchema,
        v.pipe(v.any(), v.description('The newly created user.')),
      ]),
    }),
  ),
  v.description('Represents the response from the server to the request to create the user.'),
)

export type AdminCreateUserResponse = v.InferOutput<typeof AdminCreateUserResponseSchema>

export const PasswordTypeSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(256))

export type PasswordType = v.InferOutput<typeof PasswordTypeSchema>

export const ForceAliasCreationSchema = v.boolean()

export type ForceAliasCreation = v.InferOutput<typeof ForceAliasCreationSchema>

export const MessageActionTypeSchema = v.picklist(['RESEND', 'SUPPRESS'])

export type MessageActionType = v.InferOutput<typeof MessageActionTypeSchema>

export const DeliveryMediumListTypeSchema = v.array(DeliveryMediumTypeSchema)

export type DeliveryMediumListType = v.InferOutput<typeof DeliveryMediumListTypeSchema>

export const AdminCreateUserRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool where the user will be created.'),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The username for the user. Must be unique within the user pool. Must be a UTF-8 string between 1 and 128 characters. After the user is created, the username can't be changed.",
        ),
      ),
    ]),
    UserAttributes: v.optional(
      v.intersect([
        AttributeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of name-value pairs that contain user attributes and attribute values to be set for the user to be created. You can create a user without specifying any attributes other than <code>Username</code>. However, any attributes that you specify as required (when creating a user pool or in the <b>Attributes</b> tab of the console) either you should supply (in your call to <code>AdminCreateUser</code>) or the user should supply (when they sign up in response to your welcome message).</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>To send a message inviting the user to sign up, you must specify the user\'s email address or phone number. You can do this in your call to AdminCreateUser or in the <b>Users</b> tab of the Amazon Cognito console for managing your user pools.</p> <p>In your call to <code>AdminCreateUser</code>, you can set the <code>email_verified</code> attribute to <code>True</code>, and you can set the <code>phone_number_verified</code> attribute to <code>True</code>. You can also do this by calling <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a>.</p> <ul> <li> <p> <b>email</b>: The email address of the user to whom the message that contains the code and username will be sent. Required if the <code>email_verified</code> attribute is set to <code>True</code>, or if <code>"EMAIL"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> <li> <p> <b>phone_number</b>: The phone number of the user to whom the message that contains the code and username will be sent. Required if the <code>phone_number_verified</code> attribute is set to <code>True</code>, or if <code>"SMS"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ValidationData: v.optional(
      v.intersect([
        AttributeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user's validation data. This is an array of name-value pairs that contain user attributes and attribute values that you can use for custom validation, such as restricting the types of user accounts that can be registered. For example, you might choose to allow or disallow user sign-up based on the user's domain.</p> <p>To configure custom validation, you must create a Pre Sign-up Lambda trigger for the user pool as described in the Amazon Cognito Developer Guide. The Lambda trigger receives the validation data and uses it in the validation process.</p> <p>The user's validation data isn't persisted.</p>",
          ),
        ),
      ]),
    ),
    TemporaryPassword: v.optional(
      v.intersect([
        PasswordTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user's temporary password. This password must conform to the password policy that you specified when you created the user pool.</p> <p>The temporary password is valid only once. To complete the Admin Create User flow, the user must enter the temporary password in the sign-in page, along with a new password to be used in all future sign-ins.</p> <p>This parameter isn't required. If you don't specify a value, Amazon Cognito generates one for you.</p> <p>The temporary password can only be used until the user account expiration limit that you set for your user pool. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again and specify <code>RESEND</code> for the <code>MessageAction</code> parameter.</p>",
          ),
        ),
      ]),
    ),
    ForceAliasCreation: v.optional(
      v.intersect([
        ForceAliasCreationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter is used only if the <code>phone_number_verified</code> or <code>email_verified</code> attribute is set to <code>True</code>. Otherwise, it is ignored.</p> <p>If this parameter is set to <code>True</code> and the phone number or email address specified in the UserAttributes parameter already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user. The previous user will no longer be able to log in using that alias.</p> <p>If this parameter is set to <code>False</code>, the API throws an <code>AliasExistsException</code> error if the alias already exists. The default value is <code>False</code>.</p>',
          ),
        ),
      ]),
    ),
    MessageAction: v.optional(
      v.intersect([
        MessageActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>RESEND</code> to resend the invitation message to a user that already exists and reset the expiration limit on the user's account. Set to <code>SUPPRESS</code> to suppress sending the message. You can specify only one value.",
          ),
        ),
      ]),
    ),
    DesiredDeliveryMediums: v.optional(
      v.intersect([
        DeliveryMediumListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify <code>"EMAIL"</code> if email will be used to send the welcome message. Specify <code>"SMS"</code> if the phone number will be used. The default value is <code>"SMS"</code>. You can specify more than one value.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminCreateUser API action, Amazon Cognito invokes the function that is assigned to the <i>pre sign-up</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminCreateUser request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to create a user in the specified user pool.'),
)

export type AdminCreateUserRequest = v.InferOutput<typeof AdminCreateUserRequestSchema>

export const UsernameExistsExceptionSchema = v.any()

export type UsernameExistsException = v.InferOutput<typeof UsernameExistsExceptionSchema>

export const InvalidPasswordExceptionSchema = v.any()

export type InvalidPasswordException = v.InferOutput<typeof InvalidPasswordExceptionSchema>

export const CodeDeliveryFailureExceptionSchema = v.any()

export type CodeDeliveryFailureException = v.InferOutput<typeof CodeDeliveryFailureExceptionSchema>

export const PreconditionNotMetExceptionSchema = v.any()

export type PreconditionNotMetException = v.InferOutput<typeof PreconditionNotMetExceptionSchema>

export const InvalidSmsRoleAccessPolicyExceptionSchema = v.any()

export type InvalidSmsRoleAccessPolicyException = v.InferOutput<
  typeof InvalidSmsRoleAccessPolicyExceptionSchema
>

export const InvalidSmsRoleTrustRelationshipExceptionSchema = v.any()

export type InvalidSmsRoleTrustRelationshipException = v.InferOutput<
  typeof InvalidSmsRoleTrustRelationshipExceptionSchema
>

export const UnsupportedUserStateExceptionSchema = v.any()

export type UnsupportedUserStateException = v.InferOutput<
  typeof UnsupportedUserStateExceptionSchema
>

export const AdminDeleteUserRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool where you want to delete the user.'),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user you want to delete.')),
    ]),
  }),
  v.description('Represents the request to delete a user as an administrator.'),
)

export type AdminDeleteUserRequest = v.InferOutput<typeof AdminDeleteUserRequestSchema>

export const AdminDeleteUserAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response received from the server for a request to delete user attributes.',
  ),
)

export type AdminDeleteUserAttributesResponse = v.InferOutput<
  typeof AdminDeleteUserAttributesResponseSchema
>

export const AttributeNameListTypeSchema = v.array(AttributeNameTypeSchema)

export type AttributeNameListType = v.InferOutput<typeof AttributeNameListTypeSchema>

export const AdminDeleteUserAttributesRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to delete user attributes.',
        ),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user name of the user from which you would like to delete attributes.'),
      ),
    ]),
    UserAttributeNames: v.intersect([
      AttributeNameListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to delete user attributes as an administrator.'),
)

export type AdminDeleteUserAttributesRequest = v.InferOutput<
  typeof AdminDeleteUserAttributesRequestSchema
>

export const AdminDisableProviderForUserResponseSchema = v.partial(v.object({}))

export type AdminDisableProviderForUserResponse = v.InferOutput<
  typeof AdminDisableProviderForUserResponseSchema
>

export const ProviderNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type ProviderNameType = v.InferOutput<typeof ProviderNameTypeSchema>

export const ProviderUserIdentifierTypeSchema = v.pipe(
  v.partial(
    v.object({
      ProviderName: v.intersect([
        ProviderNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provider, such as Facebook, Google, or Login with Amazon.',
          ),
        ),
      ]),
      ProviderAttributeName: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provider attribute to link to, such as <code>NameID</code>.',
          ),
        ),
      ]),
      ProviderAttributeValue: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the provider attribute to link to, such as <code>xxxxx_account</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for information about an IdP for a user pool.'),
)

export type ProviderUserIdentifierType = v.InferOutput<typeof ProviderUserIdentifierTypeSchema>

export const AdminDisableProviderForUserRequestSchema = v.object({
  UserPoolId: v.intersect([
    StringTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  User: v.intersect([
    ProviderUserIdentifierTypeSchema,
    v.pipe(v.any(), v.description('The user to be disabled.')),
  ]),
})

export type AdminDisableProviderForUserRequest = v.InferOutput<
  typeof AdminDisableProviderForUserRequestSchema
>

export const AliasExistsExceptionSchema = v.any()

export type AliasExistsException = v.InferOutput<typeof AliasExistsExceptionSchema>

export const AdminDisableUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response received from the server to disable the user as an administrator.',
  ),
)

export type AdminDisableUserResponse = v.InferOutput<typeof AdminDisableUserResponseSchema>

export const AdminDisableUserRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool where you want to disable the user.'),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user you want to disable.')),
    ]),
  }),
  v.description('Represents the request to disable the user as an administrator.'),
)

export type AdminDisableUserRequest = v.InferOutput<typeof AdminDisableUserRequestSchema>

export const AdminEnableUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server for the request to enable a user as an administrator.',
  ),
)

export type AdminEnableUserResponse = v.InferOutput<typeof AdminEnableUserResponseSchema>

export const AdminEnableUserRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool where you want to enable the user.'),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user you want to enable.')),
    ]),
  }),
  v.description('Represents the request that enables the user as an administrator.'),
)

export type AdminEnableUserRequest = v.InferOutput<typeof AdminEnableUserRequestSchema>

export const DeviceKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+_[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type DeviceKeyType = v.InferOutput<typeof DeviceKeyTypeSchema>

export const AdminForgetDeviceRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
    Username: v.intersect([UsernameTypeSchema, v.pipe(v.any(), v.description('The user name.'))]),
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
  }),
  v.description('Sends the forgot device request, as an administrator.'),
)

export type AdminForgetDeviceRequest = v.InferOutput<typeof AdminForgetDeviceRequestSchema>

export const InvalidUserPoolConfigurationExceptionSchema = v.any()

export type InvalidUserPoolConfigurationException = v.InferOutput<
  typeof InvalidUserPoolConfigurationExceptionSchema
>

export const DeviceTypeSchema = v.pipe(
  v.partial(
    v.object({
      DeviceKey: v.intersect([
        DeviceKeyTypeSchema,
        v.pipe(v.any(), v.description('The device key.')),
      ]),
      DeviceAttributes: v.intersect([
        AttributeListTypeSchema,
        v.pipe(v.any(), v.description('The device attributes.')),
      ]),
      DeviceCreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The creation date of the device.')),
      ]),
      DeviceLastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      DeviceLastAuthenticatedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the device was last authenticated.')),
      ]),
    }),
  ),
  v.description('The device type.'),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const AdminGetDeviceResponseSchema = v.pipe(
  v.object({
    Device: v.intersect([DeviceTypeSchema, v.pipe(v.any(), v.description('The device.'))]),
  }),
  v.description('Gets the device response, as an administrator.'),
)

export type AdminGetDeviceResponse = v.InferOutput<typeof AdminGetDeviceResponseSchema>

export const AdminGetDeviceRequestSchema = v.pipe(
  v.object({
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
    Username: v.intersect([UsernameTypeSchema, v.pipe(v.any(), v.description('The user name.'))]),
  }),
  v.description('Represents the request to get the device, as an administrator.'),
)

export type AdminGetDeviceRequest = v.InferOutput<typeof AdminGetDeviceRequestSchema>

export const UserMFASettingListTypeSchema = v.array(StringTypeSchema)

export type UserMFASettingListType = v.InferOutput<typeof UserMFASettingListTypeSchema>

export const AdminGetUserResponseSchema = v.pipe(
  v.object({
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The username of the user that you requested.')),
    ]),
    UserAttributes: v.optional(
      v.intersect([
        AttributeListTypeSchema,
        v.pipe(
          v.any(),
          v.description('An array of name-value pairs representing user attributes.'),
        ),
      ]),
    ),
    UserCreateDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the user was created.')),
      ]),
    ),
    UserLastModifiedDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(v.any(), v.description('Indicates that the status is <code>enabled</code>.')),
      ]),
    ),
    UserStatus: v.optional(
      v.intersect([
        UserStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user status. Can be one of the following:</p> <ul> <li> <p>UNCONFIRMED - User has been created but not confirmed.</p> </li> <li> <p>CONFIRMED - User has been confirmed.</p> </li> <li> <p>UNKNOWN - User status isn't known.</p> </li> <li> <p>RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password before they can sign in.</p> </li> <li> <p>FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary password, but on first sign-in, the user must change their password to a new value before doing anything else. </p> </li> </ul>",
          ),
        ),
      ]),
    ),
    MFAOptions: v.optional(
      v.intersect([
        MFAOptionListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
          ),
        ),
      ]),
    ),
    PreferredMfaSetting: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The user's preferred MFA setting.")),
      ]),
    ),
    UserMFASettingList: v.optional(
      v.intersect([
        UserMFASettingListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents the response from the server from the request to get the specified user as an administrator.',
  ),
)

export type AdminGetUserResponse = v.InferOutput<typeof AdminGetUserResponseSchema>

export const AdminGetUserRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to get information about the user.',
        ),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user you want to retrieve.')),
    ]),
  }),
  v.description('Represents the request to get the specified user as an administrator.'),
)

export type AdminGetUserRequest = v.InferOutput<typeof AdminGetUserRequestSchema>

export const ChallengeNameTypeSchema = v.picklist([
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

export type ChallengeNameType = v.InferOutput<typeof ChallengeNameTypeSchema>

export const SessionTypeSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type SessionType = v.InferOutput<typeof SessionTypeSchema>

export const ChallengeParametersTypeSchema = v.record(v.string(), StringTypeSchema)

export type ChallengeParametersType = v.InferOutput<typeof ChallengeParametersTypeSchema>

export const TokenModelTypeSchema = v.pipe(v.string(), v.regex(/[A-Za-z0-9-_=.]+/))

export type TokenModelType = v.InferOutput<typeof TokenModelTypeSchema>

export const IntegerTypeSchema = v.pipe(v.number(), v.integer())

export type IntegerType = v.InferOutput<typeof IntegerTypeSchema>

export const NewDeviceMetadataTypeSchema = v.pipe(
  v.partial(
    v.object({
      DeviceKey: v.intersect([
        DeviceKeyTypeSchema,
        v.pipe(v.any(), v.description('The device key.')),
      ]),
      DeviceGroupKey: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The device group key.')),
      ]),
    }),
  ),
  v.description('The new device metadata type.'),
)

export type NewDeviceMetadataType = v.InferOutput<typeof NewDeviceMetadataTypeSchema>

export const AuthenticationResultTypeSchema = v.pipe(
  v.partial(
    v.object({
      AccessToken: v.intersect([
        TokenModelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid access token that Amazon Cognito issued to the user who you want to authenticate.',
          ),
        ),
      ]),
      ExpiresIn: v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description('The expiration period of the authentication result in seconds.'),
        ),
      ]),
      TokenType: v.intersect([StringTypeSchema, v.pipe(v.any(), v.description('The token type.'))]),
      RefreshToken: v.intersect([
        TokenModelTypeSchema,
        v.pipe(v.any(), v.description('The refresh token.')),
      ]),
      IdToken: v.intersect([TokenModelTypeSchema, v.pipe(v.any(), v.description('The ID token.'))]),
      NewDeviceMetadata: v.intersect([
        NewDeviceMetadataTypeSchema,
        v.pipe(v.any(), v.description('The new device metadata from an authentication result.')),
      ]),
    }),
  ),
  v.description('The authentication result.'),
)

export type AuthenticationResultType = v.InferOutput<typeof AuthenticationResultTypeSchema>

export const AdminInitiateAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeName: v.intersect([
        ChallengeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the challenge that you're responding to with this call. This is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <ul> <li> <p> <code>MFA_SETUP</code>: If MFA is required, users who don't have at least one of the MFA methods set up are presented with an <code>MFA_SETUP</code> challenge. The user must set up at least one MFA type to continue to authenticate.</p> </li> <li> <p> <code>SELECT_MFA_TYPE</code>: Selects the MFA type. Valid MFA options are <code>SMS_MFA</code> for text SMS MFA, and <code>SOFTWARE_TOKEN_MFA</code> for time-based one-time password (TOTP) software token MFA.</p> </li> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated in your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: This is returned if you must authenticate with <code>USERNAME</code> and <code>PASSWORD</code> directly. An app client must be enabled to use this flow.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminRespondToAuthChallenge.html\">AdminRespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to set up an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>, and use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, users will need help from an administrator to add a phone number to their account and then call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
          ),
        ),
      ]),
      Session: v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should be passed both ways in challenge-response calls to the service. If <code>AdminInitiateAuth</code> or <code>AdminRespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>AdminRespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
      ChallengeParameters: v.intersect([
        ChallengeParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The challenge parameters. These are returned to you in the <code>AdminInitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>AdminRespondToAuthChallenge</code>).</p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p> <p>The value of the <code>USER_ID_FOR_SRP</code> attribute is the user's actual username, not an alias (such as email address or phone number), even if you specified an alias in your call to <code>AdminInitiateAuth</code>. This happens because, in the <code>AdminRespondToAuthChallenge</code> API <code>ChallengeResponses</code>, the <code>USERNAME</code> attribute can't be an alias.</p>",
          ),
        ),
      ]),
      AuthenticationResult: v.intersect([
        AuthenticationResultTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The result of the authentication response. This is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Initiates the authentication response, as an administrator.'),
)

export type AdminInitiateAuthResponse = v.InferOutput<typeof AdminInitiateAuthResponseSchema>

export const ClientIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientIdType = v.InferOutput<typeof ClientIdTypeSchema>

export const AuthFlowTypeSchema = v.picklist([
  'USER_SRP_AUTH',
  'REFRESH_TOKEN_AUTH',
  'REFRESH_TOKEN',
  'CUSTOM_AUTH',
  'ADMIN_NO_SRP_AUTH',
  'USER_PASSWORD_AUTH',
  'ADMIN_USER_PASSWORD_AUTH',
])

export type AuthFlowType = v.InferOutput<typeof AuthFlowTypeSchema>

export const AuthParametersTypeSchema = v.record(v.string(), StringTypeSchema)

export type AuthParametersType = v.InferOutput<typeof AuthParametersTypeSchema>

export const AnalyticsMetadataTypeSchema = v.pipe(
  v.partial(
    v.object({
      AnalyticsEndpointId: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The endpoint ID.')),
      ]),
    }),
  ),
  v.description(
    '<p>An Amazon Pinpoint analytics endpoint.</p> <p>An endpoint uniquely identifies a mobile device, email address, or phone number that can receive messages from Amazon Pinpoint analytics. For more information about Amazon Web Services Regions that can contain Amazon Pinpoint resources for use with Amazon Cognito user pools, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-pinpoint-integration.html">Using Amazon Pinpoint analytics with Amazon Cognito user pools</a>.</p>',
  ),
)

export type AnalyticsMetadataType = v.InferOutput<typeof AnalyticsMetadataTypeSchema>

export const HttpHeaderSchema = v.pipe(
  v.partial(
    v.object({
      headerName: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The header name.')),
      ]),
      headerValue: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The header value.')),
      ]),
    }),
  ),
  v.description('The HTTP header.'),
)

export type HttpHeader = v.InferOutput<typeof HttpHeaderSchema>

export const HttpHeaderListSchema = v.array(HttpHeaderSchema)

export type HttpHeaderList = v.InferOutput<typeof HttpHeaderListSchema>

export const ContextDataTypeSchema = v.pipe(
  v.object({
    IpAddress: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description("The source IP address of your user's device.")),
    ]),
    ServerName: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('Your server endpoint where this API is invoked.')),
    ]),
    ServerPath: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('Your server path where this API is invoked.')),
    ]),
    HttpHeaders: v.intersect([
      HttpHeaderListSchema,
      v.pipe(v.any(), v.description('HttpHeaders received on your server in same order.')),
    ]),
    EncodedData: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contextual user data type used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.',
  ),
)

export type ContextDataType = v.InferOutput<typeof ContextDataTypeSchema>

export const AdminInitiateAuthRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito user pool.')),
    ]),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID.')),
    ]),
    AuthFlow: v.intersect([
      AuthFlowTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> will take in a valid refresh token and return new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> will take in <code>USERNAME</code> and <code>SRP_A</code> and return the Secure Remote Password (SRP) protocol variables to be used for next challenge execution.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code> will take in <code>USERNAME</code> and <code>PASSWORD</code> and return the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: Non-SRP authentication flow; you can pass in the USERNAME and PASSWORD directly if the flow is enabled for calling the app client.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code>: Admin-based user password authentication. This replaces the <code>ADMIN_NO_SRP_AUTH</code> authentication flow. In this flow, Amazon Cognito receives the password in the request instead of using the SRP process to verify passwords.</p> </li> </ul>',
        ),
      ),
    ]),
    AuthParameters: v.optional(
      v.intersect([
        AuthParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>ADMIN_USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminInitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminInitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the AdminInitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminInitiateAuth</code> calls.',
          ),
        ),
      ]),
    ),
    ContextData: v.optional(
      v.intersect([
        ContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Initiates the authorization request, as an administrator.'),
)

export type AdminInitiateAuthRequest = v.InferOutput<typeof AdminInitiateAuthRequestSchema>

export const MFAMethodNotFoundExceptionSchema = v.any()

export type MFAMethodNotFoundException = v.InferOutput<typeof MFAMethodNotFoundExceptionSchema>

export const PasswordResetRequiredExceptionSchema = v.any()

export type PasswordResetRequiredException = v.InferOutput<
  typeof PasswordResetRequiredExceptionSchema
>

export const UserNotConfirmedExceptionSchema = v.any()

export type UserNotConfirmedException = v.InferOutput<typeof UserNotConfirmedExceptionSchema>

export const AdminLinkProviderForUserResponseSchema = v.partial(v.object({}))

export type AdminLinkProviderForUserResponse = v.InferOutput<
  typeof AdminLinkProviderForUserResponseSchema
>

export const AdminLinkProviderForUserRequestSchema = v.object({
  UserPoolId: v.intersect([
    StringTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  DestinationUser: v.intersect([
    ProviderUserIdentifierTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The existing user in the user pool that you want to assign to the external IdP user account. This user can be a local (Username + Password) Amazon Cognito user pools user or a federated user (for example, a SAML or Facebook user). If the user doesn't exist, Amazon Cognito generates an exception. Amazon Cognito returns this user when the new user (with the linked IdP attribute) signs in.</p> <p>For a native username + password user, the <code>ProviderAttributeValue</code> for the <code>DestinationUser</code> should be the username in the user pool. For a federated user, it should be the provider-specific <code>user_id</code>.</p> <p>The <code>ProviderAttributeName</code> of the <code>DestinationUser</code> is ignored.</p> <p>The <code>ProviderName</code> should be set to <code>Cognito</code> for users in Cognito user pools.</p> <important> <p>All attributes in the DestinationUser profile must be mutable. If you have assigned the user any immutable custom attributes, the operation won't succeed.</p> </important>",
      ),
    ),
  ]),
  SourceUser: v.intersect([
    ProviderUserIdentifierTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>An external IdP account for a user who doesn't exist yet in the user pool. This user must be a federated user (for example, a SAML or Facebook user), not another native user.</p> <p>If the <code>SourceUser</code> is using a federated social IdP, such as Facebook, Google, or Login with Amazon, you must set the <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>. For social IdPs, the <code>ProviderName</code> will be <code>Facebook</code>, <code>Google</code>, or <code>LoginWithAmazon</code>, and Amazon Cognito will automatically parse the Facebook, Google, and Login with Amazon tokens for <code>id</code>, <code>sub</code>, and <code>user_id</code>, respectively. The <code>ProviderAttributeValue</code> for the user must be the same value as the <code>id</code>, <code>sub</code>, or <code>user_id</code> value found in the social IdP token.</p> <p/> <p>For OIDC, the <code>ProviderAttributeName</code> can be any value that matches a claim in the ID token, or that your app retrieves from the <code>userInfo</code> endpoint. You must map the claim to a user pool attribute in your IdP configuration, and set the user pool attribute name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For SAML, the <code>ProviderAttributeName</code> can be any value that matches a claim in the SAML assertion. To link SAML users based on the subject of the SAML assertion, map the subject to a claim through the SAML IdP and set that claim name as the value of <code>ProviderAttributeName</code> in your <code>AdminLinkProviderForUser</code> request.</p> <p>For both OIDC and SAML users, when you set <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>, Amazon Cognito will automatically parse the default unique identifier found in the subject from the IdP token.</p>",
      ),
    ),
  ]),
})

export type AdminLinkProviderForUserRequest = v.InferOutput<
  typeof AdminLinkProviderForUserRequestSchema
>

export const DeviceListTypeSchema = v.array(DeviceTypeSchema)

export type DeviceListType = v.InferOutput<typeof DeviceListTypeSchema>

export const SearchPaginationTokenTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(1),
)

export type SearchPaginationTokenType = v.InferOutput<typeof SearchPaginationTokenTypeSchema>

export const AdminListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([
        DeviceListTypeSchema,
        v.pipe(v.any(), v.description('The devices in the list of devices response.')),
      ]),
      PaginationToken: v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    }),
  ),
  v.description("Lists the device's response, as an administrator."),
)

export type AdminListDevicesResponse = v.InferOutput<typeof AdminListDevicesResponseSchema>

export const QueryLimitTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60))

export type QueryLimitType = v.InferOutput<typeof QueryLimitTypeSchema>

export const AdminListDevicesRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
    Username: v.intersect([UsernameTypeSchema, v.pipe(v.any(), v.description('The user name.'))]),
    Limit: v.optional(
      v.intersect([
        QueryLimitTypeSchema,
        v.pipe(v.any(), v.description('The limit of the devices request.')),
      ]),
    ),
    PaginationToken: v.optional(
      v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(v.any(), v.description('The pagination token.')),
      ]),
    ),
  }),
  v.description('Represents the request to list devices, as an administrator.'),
)

export type AdminListDevicesRequest = v.InferOutput<typeof AdminListDevicesRequestSchema>

export const DescriptionTypeSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type DescriptionType = v.InferOutput<typeof DescriptionTypeSchema>

export const ArnTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:([\w+=\/,.@-]*)?:[0-9]+:[\w+=\/,.@-]+(:[\w+=\/,.@-]+)?(:[\w+=\/,.@-]+)?/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ArnType = v.InferOutput<typeof ArnTypeSchema>

export const PrecedenceTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PrecedenceType = v.InferOutput<typeof PrecedenceTypeSchema>

export const GroupTypeSchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        GroupNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
      ]),
      Description: v.intersect([
        DescriptionTypeSchema,
        v.pipe(v.any(), v.description('A string containing the description of the group.')),
      ]),
      RoleArn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The role Amazon Resource Name (ARN) for the group.')),
      ]),
      Precedence: v.intersect([
        PrecedenceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher ornull <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null.</p>",
          ),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The group type.'),
)

export type GroupType = v.InferOutput<typeof GroupTypeSchema>

export const GroupListTypeSchema = v.array(GroupTypeSchema)

export type GroupListType = v.InferOutput<typeof GroupListTypeSchema>

export const PaginationKeySchema = v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1))

export type PaginationKey = v.InferOutput<typeof PaginationKeySchema>

export const AdminListGroupsForUserResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupListTypeSchema,
      v.pipe(v.any(), v.description('The groups that the user belongs to.')),
    ]),
    NextToken: v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type AdminListGroupsForUserResponse = v.InferOutput<
  typeof AdminListGroupsForUserResponseSchema
>

export const AdminListGroupsForUserRequestSchema = v.object({
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The username for the user.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Limit: v.optional(
    v.intersect([
      QueryLimitTypeSchema,
      v.pipe(v.any(), v.description('The limit of the request to list groups.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  ),
})

export type AdminListGroupsForUserRequest = v.InferOutput<
  typeof AdminListGroupsForUserRequestSchema
>

export const EventTypeSchema = v.picklist([
  'SignIn',
  'SignUp',
  'ForgotPassword',
  'PasswordChange',
  'ResendCode',
])

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventResponseTypeSchema = v.picklist(['Pass', 'Fail', 'InProgress'])

export type EventResponseType = v.InferOutput<typeof EventResponseTypeSchema>

export const RiskDecisionTypeSchema = v.picklist(['NoRisk', 'AccountTakeover', 'Block'])

export type RiskDecisionType = v.InferOutput<typeof RiskDecisionTypeSchema>

export const RiskLevelTypeSchema = v.picklist(['Low', 'Medium', 'High'])

export type RiskLevelType = v.InferOutput<typeof RiskLevelTypeSchema>

export const WrappedBooleanTypeSchema = v.boolean()

export type WrappedBooleanType = v.InferOutput<typeof WrappedBooleanTypeSchema>

export const EventRiskTypeSchema = v.pipe(
  v.partial(
    v.object({
      RiskDecision: v.intersect([
        RiskDecisionTypeSchema,
        v.pipe(v.any(), v.description('The risk decision.')),
      ]),
      RiskLevel: v.intersect([
        RiskLevelTypeSchema,
        v.pipe(v.any(), v.description('The risk level.')),
      ]),
      CompromisedCredentialsDetected: v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether compromised credentials were detected during an authentication event.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The event risk type.'),
)

export type EventRiskType = v.InferOutput<typeof EventRiskTypeSchema>

export const ChallengeNameSchema = v.picklist(['Password', 'Mfa'])

export type ChallengeName = v.InferOutput<typeof ChallengeNameSchema>

export const ChallengeResponseSchema = v.picklist(['Success', 'Failure'])

export type ChallengeResponse = v.InferOutput<typeof ChallengeResponseSchema>

export const ChallengeResponseTypeSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeName: v.intersect([
        ChallengeNameSchema,
        v.pipe(v.any(), v.description('The challenge name.')),
      ]),
      ChallengeResponse: v.intersect([
        ChallengeResponseSchema,
        v.pipe(v.any(), v.description('The challenge response.')),
      ]),
    }),
  ),
  v.description('The challenge response type.'),
)

export type ChallengeResponseType = v.InferOutput<typeof ChallengeResponseTypeSchema>

export const ChallengeResponseListTypeSchema = v.array(ChallengeResponseTypeSchema)

export type ChallengeResponseListType = v.InferOutput<typeof ChallengeResponseListTypeSchema>

export const EventContextDataTypeSchema = v.pipe(
  v.partial(
    v.object({
      IpAddress: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The source IP address of your user's device.")),
      ]),
      DeviceName: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The user's device name.")),
      ]),
      Timezone: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The user's time zone.")),
      ]),
      City: v.intersect([StringTypeSchema, v.pipe(v.any(), v.description("The user's city."))]),
      Country: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The user's country.")),
      ]),
    }),
  ),
  v.description('Specifies the user context data captured at the time of an event request.'),
)

export type EventContextDataType = v.InferOutput<typeof EventContextDataTypeSchema>

export const FeedbackValueTypeSchema = v.picklist(['Valid', 'Invalid'])

export type FeedbackValueType = v.InferOutput<typeof FeedbackValueTypeSchema>

export const EventFeedbackTypeSchema = v.pipe(
  v.object({
    FeedbackValue: v.intersect([
      FeedbackValueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
        ),
      ),
    ]),
    Provider: v.intersect([StringTypeSchema, v.pipe(v.any(), v.description('The provider.'))]),
    FeedbackDate: v.optional(
      v.intersect([DateTypeSchema, v.pipe(v.any(), v.description('The event feedback date.'))]),
    ),
  }),
  v.description('Specifies the event feedback type.'),
)

export type EventFeedbackType = v.InferOutput<typeof EventFeedbackTypeSchema>

export const AuthEventTypeSchema = v.pipe(
  v.partial(
    v.object({
      EventId: v.intersect([StringTypeSchema, v.pipe(v.any(), v.description('The event ID.'))]),
      EventType: v.intersect([EventTypeSchema, v.pipe(v.any(), v.description('The event type.'))]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
      EventResponse: v.intersect([
        EventResponseTypeSchema,
        v.pipe(v.any(), v.description('The event response.')),
      ]),
      EventRisk: v.intersect([
        EventRiskTypeSchema,
        v.pipe(v.any(), v.description('The event risk.')),
      ]),
      ChallengeResponses: v.intersect([
        ChallengeResponseListTypeSchema,
        v.pipe(v.any(), v.description('The challenge responses.')),
      ]),
      EventContextData: v.intersect([
        EventContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user context data captured at the time of an event request. This value provides additional information about the client from which event the request is received.',
          ),
        ),
      ]),
      EventFeedback: v.intersect([
        EventFeedbackTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag specifying the user feedback captured at the time of an event request is good or bad. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The authentication event type.'),
)

export type AuthEventType = v.InferOutput<typeof AuthEventTypeSchema>

export const AuthEventsTypeSchema = v.array(AuthEventTypeSchema)

export type AuthEventsType = v.InferOutput<typeof AuthEventsTypeSchema>

export const AdminListUserAuthEventsResponseSchema = v.partial(
  v.object({
    AuthEvents: v.intersect([
      AuthEventsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The response object. It includes the <code>EventID</code>, <code>EventType</code>, <code>CreationDate</code>, <code>EventRisk</code>, and <code>EventResponse</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationKeySchema,
      v.pipe(v.any(), v.description('A pagination token.')),
    ]),
  }),
)

export type AdminListUserAuthEventsResponse = v.InferOutput<
  typeof AdminListUserAuthEventsResponseSchema
>

export const AdminListUserAuthEventsRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The user pool username or an alias.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      QueryLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The maximum number of authentication events to return. Returns 60 events if you set <code>MaxResults</code> to 0, or if you don't include a <code>MaxResults</code> parameter.",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([PaginationKeySchema, v.pipe(v.any(), v.description('A pagination token.'))]),
  ),
})

export type AdminListUserAuthEventsRequest = v.InferOutput<
  typeof AdminListUserAuthEventsRequestSchema
>

export const UserPoolAddOnNotEnabledExceptionSchema = v.any()

export type UserPoolAddOnNotEnabledException = v.InferOutput<
  typeof UserPoolAddOnNotEnabledExceptionSchema
>

export const AdminRemoveUserFromGroupRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The username for the user.')),
  ]),
  GroupName: v.intersect([GroupNameTypeSchema, v.pipe(v.any(), v.description('The group name.'))]),
})

export type AdminRemoveUserFromGroupRequest = v.InferOutput<
  typeof AdminRemoveUserFromGroupRequestSchema
>

export const AdminResetUserPasswordResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server to reset a user password as an administrator.',
  ),
)

export type AdminResetUserPasswordResponse = v.InferOutput<
  typeof AdminResetUserPasswordResponseSchema
>

export const AdminResetUserPasswordRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The user pool ID for the user pool where you want to reset the user's password.",
        ),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user whose password you want to reset.')),
    ]),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminResetUserPassword API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminResetUserPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description("Represents the request to reset a user's password as an administrator."),
)

export type AdminResetUserPasswordRequest = v.InferOutput<
  typeof AdminResetUserPasswordRequestSchema
>

export const InvalidEmailRoleAccessPolicyExceptionSchema = v.any()

export type InvalidEmailRoleAccessPolicyException = v.InferOutput<
  typeof InvalidEmailRoleAccessPolicyExceptionSchema
>

export const AdminRespondToAuthChallengeResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeName: v.intersect([
        ChallengeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the challenge. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
          ),
        ),
      ]),
      Session: v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
      ChallengeParameters: v.intersect([
        ChallengeParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
          ),
        ),
      ]),
      AuthenticationResult: v.intersect([
        AuthenticationResultTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result returned by the server in response to the authentication request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Responds to the authentication challenge, as an administrator.'),
)

export type AdminRespondToAuthChallengeResponse = v.InferOutput<
  typeof AdminRespondToAuthChallengeResponseSchema
>

export const ChallengeResponsesTypeSchema = v.record(v.string(), StringTypeSchema)

export type ChallengeResponsesType = v.InferOutput<typeof ChallengeResponsesTypeSchema>

export const AdminRespondToAuthChallengeRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito user pool.')),
    ]),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID.')),
    ]),
    ChallengeName: v.intersect([
      ChallengeNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html">AdminInitiateAuth</a>.',
        ),
      ),
    ]),
    ChallengeResponses: v.optional(
      v.intersect([
        ChallengeResponsesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when signing in with a remembered device.</p> </note> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: <code>PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). </p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>AdminInitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>The value of the <code>USERNAME</code> attribute must be the user\'s actual username, not an alias (such as an email address or phone number). To make this simpler, the <code>AdminInitiateAuth</code> response includes the actual username value in the <code>USERNAMEUSER_ID_FOR_SRP</code> attribute. This happens even if you specified an alias in your call to <code>AdminInitiateAuth</code>.</p> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    Session: v.optional(
      v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should be passed both ways in challenge-response calls to the service. If an <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, it returns a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
    ),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminRespondToAuthChallenge</code> calls.',
          ),
        ),
      ]),
    ),
    ContextData: v.optional(
      v.intersect([
        ContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminRespondToAuthChallenge API action, Amazon Cognito invokes any functions that you have assigned to the following triggers: </p> <ul> <li> <p>pre sign-up</p> </li> <li> <p>custom message</p> </li> <li> <p>post authentication</p> </li> <li> <p>user migration</p> </li> <li> <p>pre token generation</p> </li> <li> <p>define auth challenge</p> </li> <li> <p>create auth challenge</p> </li> <li> <p>verify auth challenge response</p> </li> </ul> <p>When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute that provides the data that you assigned to the ClientMetadata parameter in your AdminRespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('The request to respond to the authentication challenge, as an administrator.'),
)

export type AdminRespondToAuthChallengeRequest = v.InferOutput<
  typeof AdminRespondToAuthChallengeRequestSchema
>

export const CodeMismatchExceptionSchema = v.any()

export type CodeMismatchException = v.InferOutput<typeof CodeMismatchExceptionSchema>

export const ExpiredCodeExceptionSchema = v.any()

export type ExpiredCodeException = v.InferOutput<typeof ExpiredCodeExceptionSchema>

export const SoftwareTokenMFANotFoundExceptionSchema = v.any()

export type SoftwareTokenMFANotFoundException = v.InferOutput<
  typeof SoftwareTokenMFANotFoundExceptionSchema
>

export const AdminSetUserMFAPreferenceResponseSchema = v.partial(v.object({}))

export type AdminSetUserMFAPreferenceResponse = v.InferOutput<
  typeof AdminSetUserMFAPreferenceResponseSchema
>

export const SMSMfaSettingsTypeSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether SMS text message MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
          ),
        ),
      ]),
      PreferredMfa: v.intersect([
        BooleanTypeSchema,
        v.pipe(v.any(), v.description('Specifies whether SMS is the preferred MFA method.')),
      ]),
    }),
  ),
  v.description(
    "The type used for enabling SMS multi-factor authentication (MFA) at the user level. Phone numbers don't need to be verified to be used for SMS MFA. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you would like MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
  ),
)

export type SMSMfaSettingsType = v.InferOutput<typeof SMSMfaSettingsTypeSchema>

export const SoftwareTokenMfaSettingsTypeSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether software token MFA is activated. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted.',
          ),
        ),
      ]),
      PreferredMfa: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether software token MFA is the preferred MFA method.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The type used for enabling software token MFA at the user level. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.',
  ),
)

export type SoftwareTokenMfaSettingsType = v.InferOutput<typeof SoftwareTokenMfaSettingsTypeSchema>

export const AdminSetUserMFAPreferenceRequestSchema = v.object({
  SMSMfaSettings: v.optional(
    v.intersect([
      SMSMfaSettingsTypeSchema,
      v.pipe(v.any(), v.description('The SMS text message MFA settings.')),
    ]),
  ),
  SoftwareTokenMfaSettings: v.optional(
    v.intersect([
      SoftwareTokenMfaSettingsTypeSchema,
      v.pipe(
        v.any(),
        v.description('The time-based one-time password software token MFA settings.'),
      ),
    ]),
  ),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The user pool username or alias.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
})

export type AdminSetUserMFAPreferenceRequest = v.InferOutput<
  typeof AdminSetUserMFAPreferenceRequestSchema
>

export const AdminSetUserPasswordResponseSchema = v.partial(v.object({}))

export type AdminSetUserPasswordResponse = v.InferOutput<typeof AdminSetUserPasswordResponseSchema>

export const AdminSetUserPasswordRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "The user pool ID for the user pool where you want to set the user's password.",
      ),
    ),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The user name of the user whose password you want to set.')),
  ]),
  Password: v.intersect([
    PasswordTypeSchema,
    v.pipe(v.any(), v.description('The password for the user.')),
  ]),
  Permanent: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>True</code> if the password is permanent, <code>False</code> if it is temporary.',
        ),
      ),
    ]),
  ),
})

export type AdminSetUserPasswordRequest = v.InferOutput<typeof AdminSetUserPasswordRequestSchema>

export const AdminSetUserSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server to set user settings as an administrator.',
  ),
)

export type AdminSetUserSettingsResponse = v.InferOutput<typeof AdminSetUserSettingsResponseSchema>

export const AdminSetUserSettingsRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the user pool that contains the user whose options you're setting.",
        ),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description("The user name of the user whose options you're setting.")),
    ]),
    MFAOptions: v.intersect([
      MFAOptionListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
        ),
      ),
    ]),
  }),
  v.description(
    'You can use this parameter to set an MFA configuration that uses the SMS delivery medium.',
  ),
)

export type AdminSetUserSettingsRequest = v.InferOutput<typeof AdminSetUserSettingsRequestSchema>

export const AdminUpdateAuthEventFeedbackResponseSchema = v.partial(v.object({}))

export type AdminUpdateAuthEventFeedbackResponse = v.InferOutput<
  typeof AdminUpdateAuthEventFeedbackResponseSchema
>

export const EventIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type EventIdType = v.InferOutput<typeof EventIdTypeSchema>

export const AdminUpdateAuthEventFeedbackRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The user pool username.')),
  ]),
  EventId: v.intersect([
    EventIdTypeSchema,
    v.pipe(v.any(), v.description('The authentication event ID.')),
  ]),
  FeedbackValue: v.intersect([
    FeedbackValueTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      ),
    ),
  ]),
})

export type AdminUpdateAuthEventFeedbackRequest = v.InferOutput<
  typeof AdminUpdateAuthEventFeedbackRequestSchema
>

export const AdminUpdateDeviceStatusResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The status response to the request to update the device, as an administrator.'),
)

export type AdminUpdateDeviceStatusResponse = v.InferOutput<
  typeof AdminUpdateDeviceStatusResponseSchema
>

export const DeviceRememberedStatusTypeSchema = v.picklist(['remembered', 'not_remembered'])

export type DeviceRememberedStatusType = v.InferOutput<typeof DeviceRememberedStatusTypeSchema>

export const AdminUpdateDeviceStatusRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
    Username: v.intersect([UsernameTypeSchema, v.pipe(v.any(), v.description('The user name.'))]),
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
    DeviceRememberedStatus: v.optional(
      v.intersect([
        DeviceRememberedStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description('The status indicating whether a device has been remembered or not.'),
        ),
      ]),
    ),
  }),
  v.description('The request to update the device status, as an administrator.'),
)

export type AdminUpdateDeviceStatusRequest = v.InferOutput<
  typeof AdminUpdateDeviceStatusRequestSchema
>

export const AdminUpdateUserAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server for the request to update user attributes as an administrator.',
  ),
)

export type AdminUpdateUserAttributesResponse = v.InferOutput<
  typeof AdminUpdateUserAttributesResponseSchema
>

export const AdminUpdateUserAttributesRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to update user attributes.',
        ),
      ),
    ]),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user name of the user for whom you want to update user attributes.'),
      ),
    ]),
    UserAttributes: v.intersect([
      AttributeListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If your user pool requires verification before Amazon Cognito updates an attribute value that you specify in this request, Amazon Cognito doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p> <p>To update the value of an attribute that requires verification in the same API request, include the <code>email_verified</code> or <code>phone_number_verified</code> attribute, with a value of <code>true</code>. If you set the <code>email_verified</code> or <code>phone_number_verified</code> value for an <code>email</code> or <code>phone_number</code> attribute that requires verification to <code>true</code>, Amazon Cognito doesn’t send a verification message to your user.</p>',
        ),
      ),
    ]),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminUpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminUpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description("Represents the request to update the user's attributes as an administrator."),
)

export type AdminUpdateUserAttributesRequest = v.InferOutput<
  typeof AdminUpdateUserAttributesRequestSchema
>

export const AdminUserGlobalSignOutResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The global sign-out response, as an administrator.'),
)

export type AdminUserGlobalSignOutResponse = v.InferOutput<
  typeof AdminUserGlobalSignOutResponseSchema
>

export const AdminUserGlobalSignOutRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
    Username: v.intersect([UsernameTypeSchema, v.pipe(v.any(), v.description('The user name.'))]),
  }),
  v.description('The request to sign out of all devices, as an administrator.'),
)

export type AdminUserGlobalSignOutRequest = v.InferOutput<
  typeof AdminUserGlobalSignOutRequestSchema
>

export const SecretCodeTypeSchema = v.pipe(v.string(), v.regex(/[A-Za-z0-9]+/), v.minCodePoints(16))

export type SecretCodeType = v.InferOutput<typeof SecretCodeTypeSchema>

export const AssociateSoftwareTokenResponseSchema = v.partial(
  v.object({
    SecretCode: v.intersect([
      SecretCodeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique generated shared secret code that is used in the TOTP algorithm to generate a one-time code.',
        ),
      ),
    ]),
    Session: v.intersect([
      SessionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        ),
      ),
    ]),
  }),
)

export type AssociateSoftwareTokenResponse = v.InferOutput<
  typeof AssociateSoftwareTokenResponseSchema
>

export const AssociateSoftwareTokenRequestSchema = v.partial(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose software token you want to generate.',
        ),
      ),
    ]),
    Session: v.intersect([
      SessionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.',
        ),
      ),
    ]),
  }),
)

export type AssociateSoftwareTokenRequest = v.InferOutput<
  typeof AssociateSoftwareTokenRequestSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const ChangePasswordResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response from the server to the change password request.'),
)

export type ChangePasswordResponse = v.InferOutput<typeof ChangePasswordResponseSchema>

export const ChangePasswordRequestSchema = v.pipe(
  v.object({
    PreviousPassword: v.intersect([
      PasswordTypeSchema,
      v.pipe(v.any(), v.description('The old password.')),
    ]),
    ProposedPassword: v.intersect([
      PasswordTypeSchema,
      v.pipe(v.any(), v.description('The new password.')),
    ]),
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose password you want to change.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to change a user password.'),
)

export type ChangePasswordRequest = v.InferOutput<typeof ChangePasswordRequestSchema>

export const ConfirmDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserConfirmationNecessary: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the user confirmation must confirm the device response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Confirms the device response.'),
)

export type ConfirmDeviceResponse = v.InferOutput<typeof ConfirmDeviceResponseSchema>

export const DeviceSecretVerifierConfigTypeSchema = v.pipe(
  v.partial(
    v.object({
      PasswordVerifier: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The password verifier.')),
      ]),
      Salt: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://en.wikipedia.org/wiki/Salt_(cryptography)">salt</a> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The device verifier against which it is authenticated.'),
)

export type DeviceSecretVerifierConfigType = v.InferOutput<
  typeof DeviceSecretVerifierConfigTypeSchema
>

export const DeviceNameTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type DeviceNameType = v.InferOutput<typeof DeviceNameTypeSchema>

export const ConfirmDeviceRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose device you want to confirm.',
        ),
      ),
    ]),
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
    DeviceSecretVerifierConfig: v.optional(
      v.intersect([
        DeviceSecretVerifierConfigTypeSchema,
        v.pipe(v.any(), v.description('The configuration of the device secret verifier.')),
      ]),
    ),
    DeviceName: v.optional(
      v.intersect([DeviceNameTypeSchema, v.pipe(v.any(), v.description('The device name.'))]),
    ),
  }),
  v.description('Confirms the device request.'),
)

export type ConfirmDeviceRequest = v.InferOutput<typeof ConfirmDeviceRequestSchema>

export const ConfirmForgotPasswordResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "The response from the server that results from a user's request to retrieve a forgotten password.",
  ),
)

export type ConfirmForgotPasswordResponse = v.InferOutput<
  typeof ConfirmForgotPasswordResponseSchema
>

export const SecretHashTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type SecretHashType = v.InferOutput<typeof SecretHashTypeSchema>

export const ConfirmationCodeTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ConfirmationCodeType = v.InferOutput<typeof ConfirmationCodeTypeSchema>

export const UserContextDataTypeSchema = v.pipe(
  v.partial(
    v.object({
      IpAddress: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The source IP address of your user's device.")),
      ]),
      EncodedData: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Encoded device-fingerprint details that your app collected with the Amazon Cognito context data collection library. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint">Adding user device and session data to API requests</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Contextual data, such as the user's device fingerprint, IP address, or location, used for evaluating the risk of an unexpected event by Amazon Cognito advanced security.",
  ),
)

export type UserContextDataType = v.InferOutput<typeof UserContextDataTypeSchema>

export const ConfirmForgotPasswordRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID of the app associated with the user pool.')),
    ]),
    SecretHash: v.optional(
      v.intersect([
        SecretHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message. For more information about <code>SecretHash</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>.',
          ),
        ),
      ]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user name of the user for whom you want to enter a code to retrieve a forgotten password.',
        ),
      ),
    ]),
    ConfirmationCode: v.intersect([
      ConfirmationCodeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The confirmation code from your user\'s request to reset their password. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ForgotPassword.html">ForgotPassword</a>.',
        ),
      ),
    ]),
    Password: v.intersect([
      PasswordTypeSchema,
      v.pipe(v.any(), v.description('The new password that your user wants to set.')),
    ]),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmForgotPassword</code> calls.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmForgotPassword API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('The request representing the confirmation for a password reset.'),
)

export type ConfirmForgotPasswordRequest = v.InferOutput<typeof ConfirmForgotPasswordRequestSchema>

export const ConfirmSignUpResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the response from the server for the registration confirmation.'),
)

export type ConfirmSignUpResponse = v.InferOutput<typeof ConfirmSignUpResponseSchema>

export const ConfirmSignUpRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the app client associated with the user pool.')),
    ]),
    SecretHash: v.optional(
      v.intersect([
        SecretHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          ),
        ),
      ]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user name of the user whose registration you want to confirm.'),
      ),
    ]),
    ConfirmationCode: v.intersect([
      ConfirmationCodeTypeSchema,
      v.pipe(
        v.any(),
        v.description("The confirmation code sent by a user's request to confirm registration."),
      ),
    ]),
    ForceAliasCreation: v.optional(
      v.intersect([
        ForceAliasCreationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean to be specified to force user confirmation irrespective of existing alias. By default set to <code>False</code>. If this parameter is set to <code>True</code> and the phone number/email used for sign up confirmation already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user being confirmed. If set to <code>False</code>, the API will throw an <b>AliasExistsException</b> error.',
          ),
        ),
      ]),
    ),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmSignUp</code> calls.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmSignUp API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmSignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to confirm registration of a user.'),
)

export type ConfirmSignUpRequest = v.InferOutput<typeof ConfirmSignUpRequestSchema>

export const CreateGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupTypeSchema,
      v.pipe(v.any(), v.description('The group object for the group.')),
    ]),
  }),
)

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const CreateGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the group. Must be unique.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionTypeSchema,
      v.pipe(v.any(), v.description('A string containing the description of the group.')),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      ArnTypeSchema,
      v.pipe(v.any(), v.description('The role Amazon Resource Name (ARN) for the group.')),
    ]),
  ),
  Precedence: v.optional(
    v.intersect([
      PrecedenceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher or null <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null. The maximum <code>Precedence</code> value is <code>2^31-1</code>.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const GroupExistsExceptionSchema = v.any()

export type GroupExistsException = v.InferOutput<typeof GroupExistsExceptionSchema>

export const IdentityProviderTypeTypeSchema = v.picklist([
  'SAML',
  'Facebook',
  'Google',
  'LoginWithAmazon',
  'SignInWithApple',
  'OIDC',
])

export type IdentityProviderTypeType = v.InferOutput<typeof IdentityProviderTypeTypeSchema>

export const ProviderDetailsTypeSchema = v.record(v.string(), StringTypeSchema)

export type ProviderDetailsType = v.InferOutput<typeof ProviderDetailsTypeSchema>

export const AttributeMappingTypeSchema = v.record(v.string(), StringTypeSchema)

export type AttributeMappingType = v.InferOutput<typeof AttributeMappingTypeSchema>

export const IdpIdentifierTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type IdpIdentifierType = v.InferOutput<typeof IdpIdentifierTypeSchema>

export const IdpIdentifiersListTypeSchema = v.pipe(
  v.array(IdpIdentifierTypeSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type IdpIdentifiersListType = v.InferOutput<typeof IdpIdentifiersListTypeSchema>

export const IdentityProviderTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID.')),
      ]),
      ProviderName: v.intersect([
        ProviderNameTypeSchema,
        v.pipe(v.any(), v.description('The IdP name.')),
      ]),
      ProviderType: v.intersect([
        IdentityProviderTypeTypeSchema,
        v.pipe(v.any(), v.description('The IdP type.')),
      ]),
      ProviderDetails: v.intersect([
        ProviderDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> <p> <i>You can submit a private_key when you add or update an IdP. Describe operations don't return the private key.</i> </p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OIDC providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
      AttributeMapping: v.intersect([
        AttributeMappingTypeSchema,
        v.pipe(
          v.any(),
          v.description('A mapping of IdP attributes to standard and custom user pool attributes.'),
        ),
      ]),
      IdpIdentifiers: v.intersect([
        IdpIdentifiersListTypeSchema,
        v.pipe(v.any(), v.description('A list of IdP identifiers.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for information about an IdP.'),
)

export type IdentityProviderType = v.InferOutput<typeof IdentityProviderTypeSchema>

export const CreateIdentityProviderResponseSchema = v.object({
  IdentityProvider: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The newly created IdP object.')),
  ]),
})

export type CreateIdentityProviderResponse = v.InferOutput<
  typeof CreateIdentityProviderResponseSchema
>

export const ProviderNameTypeV1Schema = v.pipe(
  v.string(),
  v.regex(/[^_][\p{L}\p{M}\p{S}\p{N}\p{P}][^_]+/u),
  v.minCodePoints(3),
  v.maxCodePoints(32),
)

export type ProviderNameTypeV1 = v.InferOutput<typeof ProviderNameTypeV1Schema>

export const CreateIdentityProviderRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  ProviderName: v.intersect([
    ProviderNameTypeV1Schema,
    v.pipe(v.any(), v.description('The IdP name.')),
  ]),
  ProviderType: v.intersect([
    IdentityProviderTypeTypeSchema,
    v.pipe(v.any(), v.description('The IdP type.')),
  ]),
  ProviderDetails: v.intersect([
    ProviderDetailsTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OpenID Connect (OIDC) providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
      ),
    ),
  ]),
  AttributeMapping: v.optional(
    v.intersect([
      AttributeMappingTypeSchema,
      v.pipe(
        v.any(),
        v.description('A mapping of IdP attributes to standard and custom user pool attributes.'),
      ),
    ]),
  ),
  IdpIdentifiers: v.optional(
    v.intersect([
      IdpIdentifiersListTypeSchema,
      v.pipe(v.any(), v.description('A list of IdP identifiers.')),
    ]),
  ),
})

export type CreateIdentityProviderRequest = v.InferOutput<
  typeof CreateIdentityProviderRequestSchema
>

export const DuplicateProviderExceptionSchema = v.any()

export type DuplicateProviderException = v.InferOutput<typeof DuplicateProviderExceptionSchema>

export const ResourceServerIdentifierTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\x21\x23-\x5B\x5D-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceServerIdentifierType = v.InferOutput<typeof ResourceServerIdentifierTypeSchema>

export const ResourceServerNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceServerNameType = v.InferOutput<typeof ResourceServerNameTypeSchema>

export const ResourceServerScopeNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\x21\x23-\x2E\x30-\x5B\x5D-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceServerScopeNameType = v.InferOutput<typeof ResourceServerScopeNameTypeSchema>

export const ResourceServerScopeDescriptionTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceServerScopeDescriptionType = v.InferOutput<
  typeof ResourceServerScopeDescriptionTypeSchema
>

export const ResourceServerScopeTypeSchema = v.pipe(
  v.object({
    ScopeName: v.intersect([
      ResourceServerScopeNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the scope.')),
    ]),
    ScopeDescription: v.intersect([
      ResourceServerScopeDescriptionTypeSchema,
      v.pipe(v.any(), v.description('A description of the scope.')),
    ]),
  }),
  v.description('A resource server scope.'),
)

export type ResourceServerScopeType = v.InferOutput<typeof ResourceServerScopeTypeSchema>

export const ResourceServerScopeListTypeSchema = v.pipe(
  v.array(ResourceServerScopeTypeSchema),
  v.maxLength(100),
)

export type ResourceServerScopeListType = v.InferOutput<typeof ResourceServerScopeListTypeSchema>

export const ResourceServerTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The user pool ID for the user pool that hosts the resource server.'),
        ),
      ]),
      Identifier: v.intersect([
        ResourceServerIdentifierTypeSchema,
        v.pipe(v.any(), v.description('The identifier for the resource server.')),
      ]),
      Name: v.intersect([
        ResourceServerNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the resource server.')),
      ]),
      Scopes: v.intersect([
        ResourceServerScopeListTypeSchema,
        v.pipe(
          v.any(),
          v.description('A list of scopes that are defined for the resource server.'),
        ),
      ]),
    }),
  ),
  v.description('A container for information about a resource server for a user pool.'),
)

export type ResourceServerType = v.InferOutput<typeof ResourceServerTypeSchema>

export const CreateResourceServerResponseSchema = v.object({
  ResourceServer: v.intersect([
    ResourceServerTypeSchema,
    v.pipe(v.any(), v.description('The newly created resource server.')),
  ]),
})

export type CreateResourceServerResponse = v.InferOutput<typeof CreateResourceServerResponseSchema>

export const CreateResourceServerRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Identifier: v.intersect([
    ResourceServerIdentifierTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique resource server identifier for the resource server. This could be an HTTPS endpoint where the resource server is located, such as <code>https://my-weather-api.example.com</code>.',
      ),
    ),
  ]),
  Name: v.intersect([
    ResourceServerNameTypeSchema,
    v.pipe(v.any(), v.description('A friendly name for the resource server.')),
  ]),
  Scopes: v.optional(
    v.intersect([
      ResourceServerScopeListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of scopes. Each scope is a key-value map with the keys <code>name</code> and <code>description</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateResourceServerRequest = v.InferOutput<typeof CreateResourceServerRequestSchema>

export const UserImportJobNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UserImportJobNameType = v.InferOutput<typeof UserImportJobNameTypeSchema>

export const UserImportJobIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/import-[0-9a-zA-Z-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type UserImportJobIdType = v.InferOutput<typeof UserImportJobIdTypeSchema>

export const PreSignedUrlTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type PreSignedUrlType = v.InferOutput<typeof PreSignedUrlTypeSchema>

export const UserImportJobStatusTypeSchema = v.picklist([
  'Created',
  'Pending',
  'InProgress',
  'Stopping',
  'Expired',
  'Stopped',
  'Failed',
  'Succeeded',
])

export type UserImportJobStatusType = v.InferOutput<typeof UserImportJobStatusTypeSchema>

export const LongTypeSchema = v.pipe(v.number(), v.integer())

export type LongType = v.InferOutput<typeof LongTypeSchema>

export const CompletionMessageTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CompletionMessageType = v.InferOutput<typeof CompletionMessageTypeSchema>

export const UserImportJobTypeSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        UserImportJobNameTypeSchema,
        v.pipe(v.any(), v.description('The job name for the user import job.')),
      ]),
      JobId: v.intersect([
        UserImportJobIdTypeSchema,
        v.pipe(v.any(), v.description('The job ID for the user import job.')),
      ]),
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user pool ID for the user pool that the users are being imported into.',
          ),
        ),
      ]),
      PreSignedUrl: v.intersect([
        PreSignedUrlTypeSchema,
        v.pipe(
          v.any(),
          v.description('The pre-signed URL to be used to upload the <code>.csv</code> file.'),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
      StartDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the user import job was started.')),
      ]),
      CompletionDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the user import job was completed.')),
      ]),
      Status: v.intersect([
        UserImportJobStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the user import job. One of the following:</p> <ul> <li> <p> <code>Created</code> - The job was created but not started.</p> </li> <li> <p> <code>Pending</code> - A transition state. You have started the job, but it has not begun importing users yet.</p> </li> <li> <p> <code>InProgress</code> - The job has started, and users are being imported.</p> </li> <li> <p> <code>Stopping</code> - You have stopped the job, but the job has not stopped importing users yet.</p> </li> <li> <p> <code>Stopped</code> - You have stopped the job, and the job has stopped importing users.</p> </li> <li> <p> <code>Succeeded</code> - The job has completed successfully.</p> </li> <li> <p> <code>Failed</code> - The job has stopped due to an error.</p> </li> <li> <p> <code>Expired</code> - You created a job, but did not start the job within 24-48 hours. All data associated with the job was deleted, and the job can't be started.</p> </li> </ul>",
          ),
        ),
      ]),
      CloudWatchLogsRoleArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role Amazon Resource Name (ARN) for the Amazon CloudWatch Logging role for the user import job. For more information, see "Creating the CloudWatch Logs IAM Role" in the Amazon Cognito Developer Guide.',
          ),
        ),
      ]),
      ImportedUsers: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description('The number of users that were successfully imported.')),
      ]),
      SkippedUsers: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description('The number of users that were skipped.')),
      ]),
      FailedUsers: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description("The number of users that couldn't be imported.")),
      ]),
      CompletionMessage: v.intersect([
        CompletionMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description('The message returned when the user import job is completed.'),
        ),
      ]),
    }),
  ),
  v.description('The user import job type.'),
)

export type UserImportJobType = v.InferOutput<typeof UserImportJobTypeSchema>

export const CreateUserImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserImportJob: v.intersect([
        UserImportJobTypeSchema,
        v.pipe(v.any(), v.description('The job object that represents the user import job.')),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to create the user import job.',
  ),
)

export type CreateUserImportJobResponse = v.InferOutput<typeof CreateUserImportJobResponseSchema>

export const CreateUserImportJobRequestSchema = v.pipe(
  v.object({
    JobName: v.intersect([
      UserImportJobNameTypeSchema,
      v.pipe(v.any(), v.description('The job name for the user import job.')),
    ]),
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are being imported into.'),
      ),
    ]),
    CloudWatchLogsRoleArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role ARN for the Amazon CloudWatch Logs Logging role for the user import job.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to create the user import job.'),
)

export type CreateUserImportJobRequest = v.InferOutput<typeof CreateUserImportJobRequestSchema>

export const UserPoolNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UserPoolNameType = v.InferOutput<typeof UserPoolNameTypeSchema>

export const PasswordPolicyMinLengthTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(6),
  v.maxValue(99),
)

export type PasswordPolicyMinLengthType = v.InferOutput<typeof PasswordPolicyMinLengthTypeSchema>

export const TemporaryPasswordValidityDaysTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(365),
)

export type TemporaryPasswordValidityDaysType = v.InferOutput<
  typeof TemporaryPasswordValidityDaysTypeSchema
>

export const PasswordPolicyTypeSchema = v.pipe(
  v.partial(
    v.object({
      MinimumLength: v.intersect([
        PasswordPolicyMinLengthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The minimum length of the password in the policy that you have set. This value can't be less than 6.",
          ),
        ),
      ]),
      RequireUppercase: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the password policy that you have set, refers to whether you have required users to use at least one uppercase letter in their password.',
          ),
        ),
      ]),
      RequireLowercase: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the password policy that you have set, refers to whether you have required users to use at least one lowercase letter in their password.',
          ),
        ),
      ]),
      RequireNumbers: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the password policy that you have set, refers to whether you have required users to use at least one number in their password.',
          ),
        ),
      ]),
      RequireSymbols: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the password policy that you have set, refers to whether you have required users to use at least one symbol in their password.',
          ),
        ),
      ]),
      TemporaryPasswordValidityDays: v.intersect([
        TemporaryPasswordValidityDaysTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days a temporary password is valid in the password policy. If the user doesn't sign in during this time, an administrator must reset their password.</p> <note> <p>When you set <code>TemporaryPasswordValidityDays</code> for a user pool, you can no longer set a value for the legacy <code>UnusedAccountValidityDays</code> parameter in that user pool.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The password policy type.'),
)

export type PasswordPolicyType = v.InferOutput<typeof PasswordPolicyTypeSchema>

export const UserPoolPolicyTypeSchema = v.pipe(
  v.partial(
    v.object({
      PasswordPolicy: v.intersect([
        PasswordPolicyTypeSchema,
        v.pipe(v.any(), v.description('The password policy.')),
      ]),
    }),
  ),
  v.description('The policy associated with a user pool.'),
)

export type UserPoolPolicyType = v.InferOutput<typeof UserPoolPolicyTypeSchema>

export const DeletionProtectionTypeSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type DeletionProtectionType = v.InferOutput<typeof DeletionProtectionTypeSchema>

export const CustomSMSSenderLambdaVersionTypeSchema = v.literal('V1_0')

export type CustomSMSSenderLambdaVersionType = v.InferOutput<
  typeof CustomSMSSenderLambdaVersionTypeSchema
>

export const CustomSMSLambdaVersionConfigTypeSchema = v.pipe(
  v.object({
    LambdaVersion: v.intersect([
      CustomSMSSenderLambdaVersionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Signature of the "request" attribute in the "event" information that Amazon Cognito passes to your custom SMS Lambda function. The only supported value is <code>V1_0</code>.',
        ),
      ),
    ]),
    LambdaArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send SMS notifications to users.',
        ),
      ),
    ]),
  }),
  v.description('A custom SMS sender Lambda configuration type.'),
)

export type CustomSMSLambdaVersionConfigType = v.InferOutput<
  typeof CustomSMSLambdaVersionConfigTypeSchema
>

export const CustomEmailSenderLambdaVersionTypeSchema = v.literal('V1_0')

export type CustomEmailSenderLambdaVersionType = v.InferOutput<
  typeof CustomEmailSenderLambdaVersionTypeSchema
>

export const CustomEmailLambdaVersionConfigTypeSchema = v.pipe(
  v.object({
    LambdaVersion: v.intersect([
      CustomEmailSenderLambdaVersionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Signature of the "request" attribute in the "event" information Amazon Cognito passes to your custom email Lambda function. The only supported value is <code>V1_0</code>.',
        ),
      ),
    ]),
    LambdaArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Lambda function that Amazon Cognito activates to send email notifications to users.',
        ),
      ),
    ]),
  }),
  v.description('A custom email sender Lambda configuration type.'),
)

export type CustomEmailLambdaVersionConfigType = v.InferOutput<
  typeof CustomEmailLambdaVersionConfigTypeSchema
>

export const LambdaConfigTypeSchema = v.pipe(
  v.partial(
    v.object({
      PreSignUp: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A pre-registration Lambda trigger.')),
      ]),
      CustomMessage: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A custom Message Lambda trigger.')),
      ]),
      PostConfirmation: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A post-confirmation Lambda trigger.')),
      ]),
      PreAuthentication: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A pre-authentication Lambda trigger.')),
      ]),
      PostAuthentication: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A post-authentication Lambda trigger.')),
      ]),
      DefineAuthChallenge: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('Defines the authentication challenge.')),
      ]),
      CreateAuthChallenge: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('Creates an authentication challenge.')),
      ]),
      VerifyAuthChallengeResponse: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('Verifies the authentication challenge response.')),
      ]),
      PreTokenGeneration: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('A Lambda trigger that is invoked before token generation.')),
      ]),
      UserMigration: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The user migration Lambda config type.')),
      ]),
      CustomSMSSender: v.intersect([
        CustomSMSLambdaVersionConfigTypeSchema,
        v.pipe(v.any(), v.description('A custom SMS sender Lambda trigger.')),
      ]),
      CustomEmailSender: v.intersect([
        CustomEmailLambdaVersionConfigTypeSchema,
        v.pipe(v.any(), v.description('A custom email sender Lambda trigger.')),
      ]),
      KMSKeyID: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an <a href="/kms/latest/developerguide/concepts.html#master_keys">KMS key</a>. Amazon Cognito uses the key to encrypt codes and temporary passwords sent to <code>CustomEmailSender</code> and <code>CustomSMSSender</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the configuration for Lambda triggers.'),
)

export type LambdaConfigType = v.InferOutput<typeof LambdaConfigTypeSchema>

export const StatusTypeSchema = v.picklist(['Enabled', 'Disabled'])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const SchemaAttributesListTypeSchema = v.pipe(
  v.array(SchemaAttributeTypeSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type SchemaAttributesListType = v.InferOutput<typeof SchemaAttributesListTypeSchema>

export const VerifiedAttributeTypeSchema = v.picklist(['phone_number', 'email'])

export type VerifiedAttributeType = v.InferOutput<typeof VerifiedAttributeTypeSchema>

export const VerifiedAttributesListTypeSchema = v.array(VerifiedAttributeTypeSchema)

export type VerifiedAttributesListType = v.InferOutput<typeof VerifiedAttributesListTypeSchema>

export const AliasAttributeTypeSchema = v.picklist(['phone_number', 'email', 'preferred_username'])

export type AliasAttributeType = v.InferOutput<typeof AliasAttributeTypeSchema>

export const AliasAttributesListTypeSchema = v.array(AliasAttributeTypeSchema)

export type AliasAttributesListType = v.InferOutput<typeof AliasAttributesListTypeSchema>

export const UsernameAttributeTypeSchema = v.picklist(['phone_number', 'email'])

export type UsernameAttributeType = v.InferOutput<typeof UsernameAttributeTypeSchema>

export const UsernameAttributesListTypeSchema = v.array(UsernameAttributeTypeSchema)

export type UsernameAttributesListType = v.InferOutput<typeof UsernameAttributesListTypeSchema>

export const SmsVerificationMessageTypeSchema = v.pipe(
  v.string(),
  v.regex(/.*\{####\}.*/),
  v.minCodePoints(6),
  v.maxCodePoints(140),
)

export type SmsVerificationMessageType = v.InferOutput<typeof SmsVerificationMessageTypeSchema>

export const EmailVerificationMessageTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{####\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u),
  v.minCodePoints(6),
  v.maxCodePoints(20000),
)

export type EmailVerificationMessageType = v.InferOutput<typeof EmailVerificationMessageTypeSchema>

export const EmailVerificationSubjectTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type EmailVerificationSubjectType = v.InferOutput<typeof EmailVerificationSubjectTypeSchema>

export const EmailVerificationMessageByLinkTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*\{##[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*##\}[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]*/u,
  ),
  v.minCodePoints(6),
  v.maxCodePoints(20000),
)

export type EmailVerificationMessageByLinkType = v.InferOutput<
  typeof EmailVerificationMessageByLinkTypeSchema
>

export const EmailVerificationSubjectByLinkTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type EmailVerificationSubjectByLinkType = v.InferOutput<
  typeof EmailVerificationSubjectByLinkTypeSchema
>

export const DefaultEmailOptionTypeSchema = v.picklist(['CONFIRM_WITH_LINK', 'CONFIRM_WITH_CODE'])

export type DefaultEmailOptionType = v.InferOutput<typeof DefaultEmailOptionTypeSchema>

export const VerificationMessageTemplateTypeSchema = v.pipe(
  v.partial(
    v.object({
      SmsMessage: v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description('The template for SMS messages that Amazon Cognito sends to your users.'),
        ),
      ]),
      EmailMessage: v.intersect([
        EmailVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template for email messages that Amazon Cognito sends to your users. You can set an <code>EmailMessage</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          ),
        ),
      ]),
      EmailSubject: v.intersect([
        EmailVerificationSubjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line for the email message template. You can set an <code>EmailSubject</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          ),
        ),
      ]),
      EmailMessageByLink: v.intersect([
        EmailVerificationMessageByLinkTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email message template for sending a confirmation link to the user. You can set an <code>EmailMessageByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          ),
        ),
      ]),
      EmailSubjectByLink: v.intersect([
        EmailVerificationSubjectByLinkTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line for the email message template for sending a confirmation link to the user. You can set an <code>EmailSubjectByLink</code> template only if the value of <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount"> EmailSendingAccount</a> is <code>DEVELOPER</code>. When your <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is <code>DEVELOPER</code>, your user pool sends email messages with your own Amazon SES configuration.',
          ),
        ),
      ]),
      DefaultEmailOption: v.intersect([
        DefaultEmailOptionTypeSchema,
        v.pipe(v.any(), v.description('The default email option.')),
      ]),
    }),
  ),
  v.description('The template for verification messages.'),
)

export type VerificationMessageTemplateType = v.InferOutput<
  typeof VerificationMessageTemplateTypeSchema
>

export const AttributesRequireVerificationBeforeUpdateTypeSchema = v.array(
  VerifiedAttributeTypeSchema,
)

export type AttributesRequireVerificationBeforeUpdateType = v.InferOutput<
  typeof AttributesRequireVerificationBeforeUpdateTypeSchema
>

export const UserAttributeUpdateSettingsTypeSchema = v.pipe(
  v.partial(
    v.object({
      AttributesRequireVerificationBeforeUpdate: v.intersect([
        AttributesRequireVerificationBeforeUpdateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Requires that your user verifies their email address, phone number, or both before Amazon Cognito updates the value of that attribute. When you update a user attribute that has this option activated, Amazon Cognito sends a verification message to the new phone number or email address. Amazon Cognito doesn’t change the value of the attribute until your user responds to the verification message and confirms the new value.</p> <p>You can verify an updated email address or phone number with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifyUserAttribute.html">VerifyUserAttribute</a> API request. You can also call the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html">AdminUpdateUserAttributes</a> API and set <code>email_verified</code> or <code>phone_number_verified</code> to true.</p> <p>When <code>AttributesRequireVerificationBeforeUpdate</code> is false, your user pool doesn\'t require that your users verify attribute changes before Amazon Cognito updates them. In a user pool where <code>AttributesRequireVerificationBeforeUpdate</code> is false, API operations that change attribute values can immediately update a user’s <code>email</code> or <code>phone_number</code> attribute.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
  ),
)

export type UserAttributeUpdateSettingsType = v.InferOutput<
  typeof UserAttributeUpdateSettingsTypeSchema
>

export const UserPoolMfaTypeSchema = v.picklist(['OFF', 'ON', 'OPTIONAL'])

export type UserPoolMfaType = v.InferOutput<typeof UserPoolMfaTypeSchema>

export const DeviceConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeRequiredOnNewDevice: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When true, a remembered device can sign in with device authentication instead of SMS and time-based one-time password (TOTP) factors for multi-factor authentication (MFA).</p> <note> <p>Whether or not <code>ChallengeRequiredOnNewDevice</code> is true, users who sign in with devices that have not been confirmed or remembered must still provide a second factor in a user pool that requires MFA.</p> </note>',
          ),
        ),
      ]),
      DeviceOnlyRememberedOnUserPrompt: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When true, Amazon Cognito doesn\'t automatically remember a user\'s device when your app sends a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html"> ConfirmDevice</a> API request. In your app, create a prompt for your user to choose whether they want to remember their device. Return the user\'s choice in an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html"> UpdateDeviceStatus</a> API request.</p> <p>When <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>false</code>, Amazon Cognito immediately remembers devices that you register in a <code>ConfirmDevice</code> API request.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The device-remembering configuration for a user pool. A <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html"> DescribeUserPool</a> request returns a null value for this object when the user pool isn\'t configured to remember devices. When device remembering is active, you can remember a user\'s device with a <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmDevice.html">ConfirmDevice</a> API request. Additionally. when the property <code>DeviceOnlyRememberedOnUserPrompt</code> is <code>true</code>, you must follow <code>ConfirmDevice</code> with an <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UpdateDeviceStatus.html">UpdateDeviceStatus</a> API request that sets the user\'s device to <code>remembered</code> or <code>not_remembered</code>.</p> <p>To sign in with a remembered device, include <code>DEVICE_KEY</code> in the authentication parameters in your user\'s <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html"> InitiateAuth</a> request. If your app doesn\'t include a <code>DEVICE_KEY</code> parameter, the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html#API_InitiateAuth_ResponseSyntax">response</a> from Amazon Cognito includes newly-generated <code>DEVICE_KEY</code> and <code>DEVICE_GROUP_KEY</code> values under <code>NewDeviceMetadata</code>. Store these values to use in future device-authentication requests.</p> <note> <p>When you provide a value for any property of <code>DeviceConfiguration</code>, you activate the device remembering for the user pool.</p> </note>',
  ),
)

export type DeviceConfigurationType = v.InferOutput<typeof DeviceConfigurationTypeSchema>

export const EmailAddressTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+@[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
)

export type EmailAddressType = v.InferOutput<typeof EmailAddressTypeSchema>

export const EmailSendingAccountTypeSchema = v.picklist(['COGNITO_DEFAULT', 'DEVELOPER'])

export type EmailSendingAccountType = v.InferOutput<typeof EmailSendingAccountTypeSchema>

export const SESConfigurationSetSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type SESConfigurationSet = v.InferOutput<typeof SESConfigurationSetSchema>

export const EmailConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      SourceArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of a verified email address or an address from a verified domain in Amazon SES. You can set a <code>SourceArn</code> email from a verified domain only with an API request. You can set a verified email address, but not an address in a verified domain, in the Amazon Cognito console. Amazon Cognito uses the email address that you provide in one of the following ways, depending on the value that you specify for the <code>EmailSendingAccount</code> parameter:</p> <ul> <li> <p>If you specify <code>COGNITO_DEFAULT</code>, Amazon Cognito uses this address as the custom FROM address when it emails your users using its built-in email account.</p> </li> <li> <p>If you specify <code>DEVELOPER</code>, Amazon Cognito emails your users with this address by calling Amazon SES on your behalf.</p> </li> </ul> <p>The Region value of the <code>SourceArn</code> parameter must indicate a supported Amazon Web Services Region of your user pool. Typically, the Region in the <code>SourceArn</code> and the user pool Region are the same. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html#user-pool-email-developer-region-mapping">Amazon SES email configuration regions</a> in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html">Amazon Cognito Developer Guide</a>.</p>',
          ),
        ),
      ]),
      ReplyToEmailAddress: v.intersect([
        EmailAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description('The destination to which the receiver of the email should reply.'),
        ),
      ]),
      EmailSendingAccount: v.intersect([
        EmailSendingAccountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether Amazon Cognito uses its built-in functionality to send your users email messages, or uses your Amazon Simple Email Service email configuration. Specify one of the following values:</p> <dl> <dt>COGNITO_DEFAULT</dt> <dd> <p>When Amazon Cognito emails your users, it uses its built-in email functionality. When you use the default option, Amazon Cognito allows only a limited number of emails each day for your user pool. For typical production environments, the default email limit is less than the required delivery volume. To achieve a higher delivery volume, specify DEVELOPER to use your Amazon SES email configuration.</p> <p>To look up the email delivery limit for the default option, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/limits.html">Limits</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <p>The default FROM address is <code>no-reply@verificationemail.com</code>. To customize the FROM address, provide the Amazon Resource Name (ARN) of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> </dd> <dt>DEVELOPER</dt> <dd> <p>When Amazon Cognito emails your users, it uses your Amazon SES configuration. Amazon Cognito calls Amazon SES on your behalf to send email from your verified email address. When you use this option, the email delivery limits are the same limits that apply to your Amazon SES verified email address in your Amazon Web Services account.</p> <p>If you use this option, provide the ARN of an Amazon SES verified email address for the <code>SourceArn</code> parameter.</p> <p>Before Amazon Cognito can email your users, it requires additional permissions to call Amazon SES on your behalf. When you update your user pool with this option, Amazon Cognito creates a <i>service-linked role</i>, which is a type of role in your Amazon Web Services account. This role contains the permissions that allow you to access Amazon SES and send email messages from your email address. For more information about the service-linked role that Amazon Cognito creates, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/using-service-linked-roles.html">Using Service-Linked Roles for Amazon Cognito</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </dd> </dl>',
          ),
        ),
      ]),
      From: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Either the sender’s email address or the sender’s name with their email address. For example, <code>testuser@example.com</code> or <code>Test User &lt;testuser@example.com&gt;</code>. This address appears before the body of the email.',
          ),
        ),
      ]),
      ConfigurationSet: v.intersect([
        SESConfigurationSetSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The set of configuration rules that can be applied to emails sent using Amazon Simple Email Service. A configuration set is applied to an email by including a reference to the configuration set in the headers of the email. Once applied, all of the rules in that configuration set are applied to the email. Configuration sets can be used to apply the following types of rules to emails: </p> <dl> <dt>Event publishing</dt> <dd> <p>Amazon Simple Email Service can track the number of send, delivery, open, click, bounce, and complaint events for each email sent. Use event publishing to send information about these events to other Amazon Web Services services such as and Amazon CloudWatch</p> </dd> <dt>IP pool management</dt> <dd> <p>When leasing dedicated IP addresses with Amazon Simple Email Service, you can create groups of IP addresses, called dedicated IP pools. You can then associate the dedicated IP pools with configuration sets.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.</p> <note> <p>Amazon Cognito can send email messages with Amazon Simple Email Service resources in the Amazon Web Services Region where you created your user pool, and in alternate Regions in some cases. For more information on the supported Regions, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html">Email settings for Amazon Cognito user pools</a>.</p> </note>',
  ),
)

export type EmailConfigurationType = v.InferOutput<typeof EmailConfigurationTypeSchema>

export const RegionCodeTypeSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(32))

export type RegionCodeType = v.InferOutput<typeof RegionCodeTypeSchema>

export const SmsConfigurationTypeSchema = v.pipe(
  v.object({
    SnsCallerArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS caller. This is the ARN of the IAM role in your Amazon Web Services account that Amazon Cognito will use to send SMS messages. SMS messages are subject to a <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html">spending limit</a>. ',
        ),
      ),
    ]),
    ExternalId: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The external ID provides additional security for your IAM role. You can use an <code>ExternalId</code> with the IAM role that you use with Amazon SNS to send SMS messages for your user pool. If you provide an <code>ExternalId</code>, your Amazon Cognito user pool includes it in the request to assume your IAM role. You can configure the role trust policy to require that Amazon Cognito, and any principal, provide the <code>ExternalID</code>. If you use the Amazon Cognito Management Console to create a role for SMS multi-factor authentication (MFA), Amazon Cognito creates a role with the required permissions and a trust policy that demonstrates use of the <code>ExternalId</code>.</p> <p>For more information about the <code>ExternalId</code> of a role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html">How to use an external ID when granting access to your Amazon Web Services resources to a third party</a> </p>',
          ),
        ),
      ]),
    ),
    SnsRegion: v.optional(
      v.intersect([
        RegionCodeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services Region to use with Amazon SNS integration. You can choose the same Region as your user pool, or a supported <b>Legacy Amazon SNS alternate Region</b>. </p> <p> Amazon Cognito resources in the Asia Pacific (Seoul) Amazon Web Services Region must use your Amazon SNS configuration in the Asia Pacific (Tokyo) Region. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html">SMS message settings for Amazon Cognito user pools</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The SMS configuration type is the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
  ),
)

export type SmsConfigurationType = v.InferOutput<typeof SmsConfigurationTypeSchema>

export const TagValueTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueType = v.InferOutput<typeof TagValueTypeSchema>

export const UserPoolTagsTypeSchema = v.record(v.string(), TagValueTypeSchema)

export type UserPoolTagsType = v.InferOutput<typeof UserPoolTagsTypeSchema>

export const DomainTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,61}[a-z0-9])?$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type DomainType = v.InferOutput<typeof DomainTypeSchema>

export const AdminCreateUserUnusedAccountValidityDaysTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(365),
)

export type AdminCreateUserUnusedAccountValidityDaysType = v.InferOutput<
  typeof AdminCreateUserUnusedAccountValidityDaysTypeSchema
>

export const MessageTemplateTypeSchema = v.pipe(
  v.partial(
    v.object({
      SMSMessage: v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(v.any(), v.description('The message template for SMS messages.')),
      ]),
      EmailMessage: v.intersect([
        EmailVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message template for email messages. EmailMessage is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
          ),
        ),
      ]),
      EmailSubject: v.intersect([
        EmailVerificationSubjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject line for email messages. EmailSubject is allowed only if <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_EmailConfigurationType.html#CognitoUserPools-Type-EmailConfigurationType-EmailSendingAccount">EmailSendingAccount</a> is DEVELOPER. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The message template structure.'),
)

export type MessageTemplateType = v.InferOutput<typeof MessageTemplateTypeSchema>

export const AdminCreateUserConfigTypeSchema = v.pipe(
  v.partial(
    v.object({
      AllowAdminCreateUserOnly: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>True</code> if only the administrator is allowed to create user profiles. Set to <code>False</code> if users can sign themselves up via an app.',
          ),
        ),
      ]),
      UnusedAccountValidityDays: v.intersect([
        AdminCreateUserUnusedAccountValidityDaysTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user account expiration limit, in days, after which a new account that hasn\'t signed in is no longer usable. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again, specifying <code>"RESEND"</code> for the <code>MessageAction</code> parameter. The default value for this parameter is 7. </p> <note> <p>If you set a value for <code>TemporaryPasswordValidityDays</code> in <code>PasswordPolicy</code>, that value will be used, and <code>UnusedAccountValidityDays</code> will be no longer be an available parameter for that user pool.</p> </note>',
          ),
        ),
      ]),
      InviteMessageTemplate: v.intersect([
        MessageTemplateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The message template to be used for the welcome message to new users.</p> <p>See also <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-message-customizations.html#cognito-user-pool-settings-user-invitation-message-customization">Customizing User Invitation Messages</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for creating a new user profile.'),
)

export type AdminCreateUserConfigType = v.InferOutput<typeof AdminCreateUserConfigTypeSchema>

export const AdvancedSecurityModeTypeSchema = v.picklist(['OFF', 'AUDIT', 'ENFORCED'])

export type AdvancedSecurityModeType = v.InferOutput<typeof AdvancedSecurityModeTypeSchema>

export const UserPoolAddOnsTypeSchema = v.pipe(
  v.object({
    AdvancedSecurityMode: v.intersect([
      AdvancedSecurityModeTypeSchema,
      v.pipe(
        v.any(),
        v.description('The operating mode of advanced security features in your user pool.'),
      ),
    ]),
  }),
  v.description(
    '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
  ),
)

export type UserPoolAddOnsType = v.InferOutput<typeof UserPoolAddOnsTypeSchema>

export const UsernameConfigurationTypeSchema = v.pipe(
  v.object({
    CaseSensitive: v.intersect([
      WrappedBooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether user name case sensitivity will be applied for all users in the user pool through Amazon Cognito APIs. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, users can sign in as the same user when they enter a different capitalization of their user name.</p> <p>Valid values include:</p> <dl> <dt>True</dt> <dd> <p>Enables case sensitivity for all username input. When this option is set to <code>True</code>, users must sign in using the exact capitalization of their given username, such as “UserName”. This is the default value.</p> </dd> <dt>False</dt> <dd> <p>Enables case insensitivity for all username input. For example, when this option is set to <code>False</code>, users can sign in using <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>. This option also enables both <code>preferred_username</code> and <code>email</code> alias to be case insensitive, in addition to the <code>username</code> attribute.</p> </dd> </dl>',
        ),
      ),
    ]),
  }),
  v.description('The username configuration type. '),
)

export type UsernameConfigurationType = v.InferOutput<typeof UsernameConfigurationTypeSchema>

export const PriorityTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2))

export type PriorityType = v.InferOutput<typeof PriorityTypeSchema>

export const RecoveryOptionNameTypeSchema = v.picklist([
  'verified_email',
  'verified_phone_number',
  'admin_only',
])

export type RecoveryOptionNameType = v.InferOutput<typeof RecoveryOptionNameTypeSchema>

export const RecoveryOptionTypeSchema = v.pipe(
  v.object({
    Priority: v.intersect([
      PriorityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A positive integer specifying priority of a method with 1 being the highest priority.',
        ),
      ),
    ]),
    Name: v.intersect([
      RecoveryOptionNameTypeSchema,
      v.pipe(v.any(), v.description('The recovery method for a user.')),
    ]),
  }),
  v.description('A map containing a priority as a key, and recovery method name as a value.'),
)

export type RecoveryOptionType = v.InferOutput<typeof RecoveryOptionTypeSchema>

export const RecoveryMechanismsTypeSchema = v.pipe(
  v.array(RecoveryOptionTypeSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type RecoveryMechanismsType = v.InferOutput<typeof RecoveryMechanismsTypeSchema>

export const AccountRecoverySettingTypeSchema = v.pipe(
  v.partial(
    v.object({
      RecoveryMechanisms: v.intersect([
        RecoveryMechanismsTypeSchema,
        v.pipe(v.any(), v.description('The list of <code>RecoveryOptionTypes</code>.')),
      ]),
    }),
  ),
  v.description('The data type for <code>AccountRecoverySetting</code>.'),
)

export type AccountRecoverySettingType = v.InferOutput<typeof AccountRecoverySettingTypeSchema>

export const UserPoolTypeSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the user pool.')),
      ]),
      Name: v.intersect([
        UserPoolNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the user pool.')),
      ]),
      Policies: v.intersect([
        UserPoolPolicyTypeSchema,
        v.pipe(v.any(), v.description('The policies associated with the user pool.')),
      ]),
      DeletionProtection: v.intersect([
        DeletionProtectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          ),
        ),
      ]),
      LambdaConfig: v.intersect([
        LambdaConfigTypeSchema,
        v.pipe(v.any(), v.description('The Lambda triggers associated with the user pool.')),
      ]),
      Status: v.intersect([
        StatusTypeSchema,
        v.pipe(v.any(), v.description('The status of a user pool.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
      SchemaAttributes: v.intersect([
        SchemaAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the user attributes and their properties in your user pool. The attribute schema contains standard attributes, custom attributes with a <code>custom:</code> prefix, and developer attributes with a <code>dev:</code> prefix. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-attributes.html">User pool attributes</a>.</p> <p>Developer-only attributes are a legacy feature of user pools, are read-only to all app clients. You can create and update developer-only attributes only with IAM-authenticated API operations. Use app client read/write permissions instead.</p>',
          ),
        ),
      ]),
      AutoVerifiedAttributes: v.intersect([
        VerifiedAttributesListTypeSchema,
        v.pipe(v.any(), v.description('The attributes that are auto-verified in a user pool.')),
      ]),
      AliasAttributes: v.intersect([
        AliasAttributesListTypeSchema,
        v.pipe(v.any(), v.description('The attributes that are aliased in a user pool.')),
      ]),
      UsernameAttributes: v.intersect([
        UsernameAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a user can use an email address or phone number as a username when they sign up.',
          ),
        ),
      ]),
      SmsVerificationMessage: v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
      EmailVerificationMessage: v.intersect([
        EmailVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
      EmailVerificationSubject: v.intersect([
        EmailVerificationSubjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
      VerificationMessageTemplate: v.intersect([
        VerificationMessageTemplateTypeSchema,
        v.pipe(v.any(), v.description('The template for verification messages.')),
      ]),
      SmsAuthenticationMessage: v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(v.any(), v.description('The contents of the SMS authentication message.')),
      ]),
      UserAttributeUpdateSettings: v.intersect([
        UserAttributeUpdateSettingsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          ),
        ),
      ]),
      MfaConfiguration: v.intersect([
        UserPoolMfaTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Can be one of the following values:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren't required and can't be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify required when you're initially creating a user pool.</p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>",
          ),
        ),
      ]),
      DeviceConfiguration: v.intersect([
        DeviceConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          ),
        ),
      ]),
      EstimatedNumberOfUsers: v.intersect([
        IntegerTypeSchema,
        v.pipe(v.any(), v.description('A number estimating the size of the user pool.')),
      ]),
      EmailConfiguration: v.intersect([
        EmailConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
          ),
        ),
      ]),
      SmsConfiguration: v.intersect([
        SmsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          ),
        ),
      ]),
      UserPoolTags: v.intersect([
        UserPoolTagsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags that are assigned to the user pool. A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          ),
        ),
      ]),
      SmsConfigurationFailure: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reason why the SMS configuration can\'t send the messages to your users.</p> <p>This message might include comma-separated values to describe why your SMS configuration can\'t send messages to user pool end users.</p> <dl> <dt>InvalidSmsRoleAccessPolicyException</dt> <dd> <p>The Identity and Access Management role that Amazon Cognito uses to send SMS messages isn\'t properly configured. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SmsConfigurationType.html">SmsConfigurationType</a>.</p> </dd> <dt>SNSSandbox</dt> <dd> <p>The Amazon Web Services account is in the SNS SMS Sandbox and messages will only reach verified end users. This parameter won’t get populated with SNSSandbox if the user creating the user pool doesn’t have SNS permissions. To learn how to move your Amazon Web Services account out of the sandbox, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox-moving-to-production.html">Moving out of the SMS sandbox</a>.</p> </dd> </dl>',
          ),
        ),
      ]),
      EmailConfigurationFailure: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Deprecated. Review error codes from API requests with <code>EventSource:cognito-idp.amazonaws.com</code> in CloudTrail for information about problems with user pool email configuration.',
          ),
        ),
      ]),
      Domain: v.intersect([
        DomainTypeSchema,
        v.pipe(
          v.any(),
          v.description('The domain prefix, if the user pool has a domain associated with it.'),
        ),
      ]),
      CustomDomain: v.intersect([
        DomainTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A custom domain name that you provide to Amazon Cognito. This parameter applies only if you use a custom domain to host the sign-up and sign-in pages for your application. An example of a custom domain name might be <code>auth.example.com</code>.</p> <p>For more information about adding a custom domain to your user pool, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html">Using Your Own Domain for the Hosted UI</a>.</p>',
          ),
        ),
      ]),
      AdminCreateUserConfig: v.intersect([
        AdminCreateUserConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for <code>AdminCreateUser</code> requests.'),
        ),
      ]),
      UserPoolAddOns: v.intersect([
        UserPoolAddOnsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          ),
        ),
      ]),
      UsernameConfiguration: v.intersect([
        UsernameConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Case sensitivity of the username input for the selected sign-in option. For example, when case sensitivity is set to <code>False</code>, users can sign in using either "username" or "Username". This configuration is immutable once it has been set. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.',
          ),
        ),
      ]),
      Arn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the user pool.')),
      ]),
      AccountRecoverySetting: v.intersect([
        AccountRecoverySettingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for information about the user pool.'),
)

export type UserPoolType = v.InferOutput<typeof UserPoolTypeSchema>

export const CreateUserPoolResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPool: v.intersect([
        UserPoolTypeSchema,
        v.pipe(v.any(), v.description('A container for the user pool details.')),
      ]),
    }),
  ),
  v.description('Represents the response from the server for the request to create a user pool.'),
)

export type CreateUserPoolResponse = v.InferOutput<typeof CreateUserPoolResponseSchema>

export const CreateUserPoolRequestSchema = v.pipe(
  v.object({
    PoolName: v.intersect([
      UserPoolNameTypeSchema,
      v.pipe(v.any(), v.description('A string used to name the user pool.')),
    ]),
    Policies: v.optional(
      v.intersect([
        UserPoolPolicyTypeSchema,
        v.pipe(v.any(), v.description('The policies associated with the new user pool.')),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        DeletionProtectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          ),
        ),
      ]),
    ),
    LambdaConfig: v.optional(
      v.intersect([
        LambdaConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Lambda trigger configuration information for the new user pool.</p> <note> <p>In a push model, event sources (such as Amazon S3 and custom applications) need permission to invoke a function. So you must make an extra call to add permission for these event sources to invoke your Lambda function.</p> <p/> <p>For more information on using the Lambda API to add permission, see<a href="https://docs.aws.amazon.com/lambda/latest/dg/API_AddPermission.html"> AddPermission </a>. </p> <p>For adding permission using the CLI, see<a href="https://docs.aws.amazon.com/cli/latest/reference/lambda/add-permission.html"> add-permission </a>.</p> </note>',
          ),
        ),
      ]),
    ),
    AutoVerifiedAttributes: v.optional(
      v.intersect([
        VerifiedAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes to be auto-verified. Possible values: <b>email</b>, <b>phone_number</b>.',
          ),
        ),
      ]),
    ),
    AliasAttributes: v.optional(
      v.intersect([
        AliasAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Attributes supported as an alias for this user pool. Possible values: <b>phone_number</b>, <b>email</b>, or <b>preferred_username</b>.',
          ),
        ),
      ]),
    ),
    UsernameAttributes: v.optional(
      v.intersect([
        UsernameAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a user can use an email address or phone number as a username when they sign up.',
          ),
        ),
      ]),
    ),
    SmsVerificationMessage: v.optional(
      v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    EmailVerificationMessage: v.optional(
      v.intersect([
        EmailVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    EmailVerificationSubject: v.optional(
      v.intersect([
        EmailVerificationSubjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    VerificationMessageTemplate: v.optional(
      v.intersect([
        VerificationMessageTemplateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The template for the verification message that the user sees when the app requests permission to access the user's information.",
          ),
        ),
      ]),
    ),
    SmsAuthenticationMessage: v.optional(
      v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(v.any(), v.description('A string representing the SMS authentication message.')),
      ]),
    ),
    MfaConfiguration: v.optional(
      v.intersect([
        UserPoolMfaTypeSchema,
        v.pipe(v.any(), v.description('Specifies MFA configuration details.')),
      ]),
    ),
    UserAttributeUpdateSettings: v.optional(
      v.intersect([
        UserAttributeUpdateSettingsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          ),
        ),
      ]),
    ),
    DeviceConfiguration: v.optional(
      v.intersect([
        DeviceConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          ),
        ),
      ]),
    ),
    EmailConfiguration: v.optional(
      v.intersect([
        EmailConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.',
          ),
        ),
      ]),
    ),
    SmsConfiguration: v.optional(
      v.intersect([
        SmsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          ),
        ),
      ]),
    ),
    UserPoolTags: v.optional(
      v.intersect([
        UserPoolTagsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
          ),
        ),
      ]),
    ),
    AdminCreateUserConfig: v.optional(
      v.intersect([
        AdminCreateUserConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for <code>AdminCreateUser</code> requests.'),
        ),
      ]),
    ),
    Schema: v.optional(
      v.intersect([
        SchemaAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of schema attributes for the new user pool. These attributes can be standard or custom attributes.',
          ),
        ),
      ]),
    ),
    UserPoolAddOns: v.optional(
      v.intersect([
        UserPoolAddOnsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    UsernameConfiguration: v.optional(
      v.intersect([
        UsernameConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Case sensitivity on the username input for the selected sign-in option. When case sensitivity is set to <code>False</code> (case insensitive), users can sign in with any combination of capital and lowercase letters. For example, <code>username</code>, <code>USERNAME</code>, or <code>UserName</code>, or for email, <code>email@example.com</code> or <code>EMaiL@eXamplE.Com</code>. For most use cases, set case sensitivity to <code>False</code> (case insensitive) as a best practice. When usernames and email addresses are case insensitive, Amazon Cognito treats any variation in case as the same user, and prevents a case variation from being assigned to the same attribute for a different user.</p> <p>This configuration is immutable after you set it. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html">UsernameConfigurationType</a>.</p>',
          ),
        ),
      ]),
    ),
    AccountRecoverySetting: v.optional(
      v.intersect([
        AccountRecoverySettingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to create a user pool.'),
)

export type CreateUserPoolRequest = v.InferOutput<typeof CreateUserPoolRequestSchema>

export const UserPoolTaggingExceptionSchema = v.any()

export type UserPoolTaggingException = v.InferOutput<typeof UserPoolTaggingExceptionSchema>

export const ClientNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\s+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientNameType = v.InferOutput<typeof ClientNameTypeSchema>

export const ClientSecretTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientSecretType = v.InferOutput<typeof ClientSecretTypeSchema>

export const RefreshTokenValidityTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(315360000),
)

export type RefreshTokenValidityType = v.InferOutput<typeof RefreshTokenValidityTypeSchema>

export const AccessTokenValidityTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(86400),
)

export type AccessTokenValidityType = v.InferOutput<typeof AccessTokenValidityTypeSchema>

export const IdTokenValidityTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(86400),
)

export type IdTokenValidityType = v.InferOutput<typeof IdTokenValidityTypeSchema>

export const TimeUnitsTypeSchema = v.picklist(['seconds', 'minutes', 'hours', 'days'])

export type TimeUnitsType = v.InferOutput<typeof TimeUnitsTypeSchema>

export const TokenValidityUnitsTypeSchema = v.pipe(
  v.partial(
    v.object({
      AccessToken: v.intersect([
        TimeUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>AccessTokenValidity</code> parameter. The default <code>AccessTokenValidity</code> time unit is hours. <code>AccessTokenValidity</code> duration can range from five minutes to one day.',
          ),
        ),
      ]),
      IdToken: v.intersect([
        TimeUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>IdTokenValidity</code> parameter. The default <code>IdTokenValidity</code> time unit is hours. <code>IdTokenValidity</code> duration can range from five minutes to one day.',
          ),
        ),
      ]),
      RefreshToken: v.intersect([
        TimeUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time unit of <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code> for the value that you set in the <code>RefreshTokenValidity</code> parameter. The default <code>RefreshTokenValidity</code> time unit is days. <code>RefreshTokenValidity</code> duration can range from 60 minutes to 10 years.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The data type TokenValidityUnits specifies the time units you use when you set the duration of ID, access, and refresh tokens.',
  ),
)

export type TokenValidityUnitsType = v.InferOutput<typeof TokenValidityUnitsTypeSchema>

export const ClientPermissionTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ClientPermissionType = v.InferOutput<typeof ClientPermissionTypeSchema>

export const ClientPermissionListTypeSchema = v.array(ClientPermissionTypeSchema)

export type ClientPermissionListType = v.InferOutput<typeof ClientPermissionListTypeSchema>

export const ExplicitAuthFlowsTypeSchema = v.picklist([
  'ADMIN_NO_SRP_AUTH',
  'CUSTOM_AUTH_FLOW_ONLY',
  'USER_PASSWORD_AUTH',
  'ALLOW_ADMIN_USER_PASSWORD_AUTH',
  'ALLOW_CUSTOM_AUTH',
  'ALLOW_USER_PASSWORD_AUTH',
  'ALLOW_USER_SRP_AUTH',
  'ALLOW_REFRESH_TOKEN_AUTH',
])

export type ExplicitAuthFlowsType = v.InferOutput<typeof ExplicitAuthFlowsTypeSchema>

export const ExplicitAuthFlowsListTypeSchema = v.array(ExplicitAuthFlowsTypeSchema)

export type ExplicitAuthFlowsListType = v.InferOutput<typeof ExplicitAuthFlowsListTypeSchema>

export const SupportedIdentityProvidersListTypeSchema = v.array(ProviderNameTypeSchema)

export type SupportedIdentityProvidersListType = v.InferOutput<
  typeof SupportedIdentityProvidersListTypeSchema
>

export const RedirectUrlTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type RedirectUrlType = v.InferOutput<typeof RedirectUrlTypeSchema>

export const CallbackURLsListTypeSchema = v.pipe(
  v.array(RedirectUrlTypeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type CallbackURLsListType = v.InferOutput<typeof CallbackURLsListTypeSchema>

export const LogoutURLsListTypeSchema = v.pipe(
  v.array(RedirectUrlTypeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type LogoutURLsListType = v.InferOutput<typeof LogoutURLsListTypeSchema>

export const OAuthFlowTypeSchema = v.picklist(['code', 'implicit', 'client_credentials'])

export type OAuthFlowType = v.InferOutput<typeof OAuthFlowTypeSchema>

export const OAuthFlowsTypeSchema = v.pipe(
  v.array(OAuthFlowTypeSchema),
  v.minLength(0),
  v.maxLength(3),
)

export type OAuthFlowsType = v.InferOutput<typeof OAuthFlowsTypeSchema>

export const ScopeTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\x21\x23-\x5B\x5D-\x7E]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ScopeType = v.InferOutput<typeof ScopeTypeSchema>

export const ScopeListTypeSchema = v.pipe(v.array(ScopeTypeSchema), v.maxLength(50))

export type ScopeListType = v.InferOutput<typeof ScopeListTypeSchema>

export const HexStringTypeSchema = v.pipe(v.string(), v.regex(/^[0-9a-fA-F]+$/))

export type HexStringType = v.InferOutput<typeof HexStringTypeSchema>

export const AnalyticsConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        HexStringTypeSchema,
        v.pipe(v.any(), v.description('The application ID for an Amazon Pinpoint application.')),
      ]),
      ApplicationArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Amazon Pinpoint project. You can use the Amazon Pinpoint project to integrate with the chosen user pool Client. Amazon Cognito publishes events to the Amazon Pinpoint project that the app ARN declares.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an Identity and Access Management role that authorizes Amazon Cognito to publish events to Amazon Pinpoint analytics.',
          ),
        ),
      ]),
      ExternalId: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The external ID.')),
      ]),
      UserDataShared: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>UserDataShared</code> is <code>true</code>, Amazon Cognito includes user data in the events that it publishes to Amazon Pinpoint analytics.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for a user pool.</p> <note> <p>In Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
  ),
)

export type AnalyticsConfigurationType = v.InferOutput<typeof AnalyticsConfigurationTypeSchema>

export const PreventUserExistenceErrorTypesSchema = v.picklist(['LEGACY', 'ENABLED'])

export type PreventUserExistenceErrorTypes = v.InferOutput<
  typeof PreventUserExistenceErrorTypesSchema
>

export const AuthSessionValidityTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(3),
  v.maxValue(15),
)

export type AuthSessionValidityType = v.InferOutput<typeof AuthSessionValidityTypeSchema>

export const UserPoolClientTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID for the user pool client.')),
      ]),
      ClientName: v.intersect([
        ClientNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The client name from the user pool request of the client type.'),
        ),
      ]),
      ClientId: v.intersect([
        ClientIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
      ]),
      ClientSecret: v.intersect([
        ClientSecretTypeSchema,
        v.pipe(
          v.any(),
          v.description('The client secret from the user pool request of the client type.'),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
      RefreshTokenValidity: v.intersect([
        RefreshTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          ),
        ),
      ]),
      AccessTokenValidity: v.intersect([
        AccessTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          ),
        ),
      ]),
      IdTokenValidity: v.intersect([
        IdTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          ),
        ),
      ]),
      TokenValidityUnits: v.intersect([
        TokenValidityUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time units used to specify the token validity times of each token type: ID, access, and refresh.',
          ),
        ),
      ]),
      ReadAttributes: v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(v.any(), v.description('The Read-only attributes.')),
      ]),
      WriteAttributes: v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(v.any(), v.description('The writeable attributes.')),
      ]),
      ExplicitAuthFlows: v.intersect([
        ExplicitAuthFlowsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          ),
        ),
      ]),
      SupportedIdentityProviders: v.intersect([
        SupportedIdentityProvidersListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
          ),
        ),
      ]),
      CallbackURLs: v.intersect([
        CallbackURLsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          ),
        ),
      ]),
      LogoutURLs: v.intersect([
        LogoutURLsListTypeSchema,
        v.pipe(v.any(), v.description('A list of allowed logout URLs for the IdPs.')),
      ]),
      DefaultRedirectURI: v.intersect([
        RedirectUrlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          ),
        ),
      ]),
      AllowedOAuthFlows: v.intersect([
        OAuthFlowsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          ),
        ),
      ]),
      AllowedOAuthScopes: v.intersect([
        ScopeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OAuth scopes that your app client supports. Possible values that OAuth provides are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values that Amazon Web Services provides are <code>aws.cognito.signin.user.admin</code>. Amazon Cognito also supports custom scopes that you create in Resource Servers.',
          ),
        ),
      ]),
      AllowedOAuthFlowsUserPoolClient: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          ),
        ),
      ]),
      AnalyticsConfiguration: v.intersect([
        AnalyticsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Pinpoint analytics configuration for the user pool client.</p> <note> <p>Amazon Cognito user pools only support sending events to Amazon Pinpoint projects in the US East (N. Virginia) us-east-1 Region, regardless of the Region where the user pool resides.</p> </note>',
          ),
        ),
      ]),
      PreventUserExistenceErrors: v.intersect([
        PreventUserExistenceErrorTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the old behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          ),
        ),
      ]),
      EnableTokenRevocation: v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether token revocation is activated for the user pool client. When you create a new user pool client, token revocation is activated by default. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
          ),
        ),
      ]),
      EnablePropagateAdditionalUserContextData: v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When <code>EnablePropagateAdditionalUserContextData</code> is true, Amazon Cognito accepts an <code>IpAddress</code> value that you send in the <code>UserContextData</code> parameter. The <code>UserContextData</code> parameter sends information to Amazon Cognito advanced security for risk analysis. You can send <code>UserContextData</code> when you sign in Amazon Cognito native users with the <code>InitiateAuth</code> and <code>RespondToAuthChallenge</code> API operations.</p> <p>When <code>EnablePropagateAdditionalUserContextData</code> is false, you can't send your user's source IP address to Amazon Cognito advanced security with unauthenticated API operations. <code>EnablePropagateAdditionalUserContextData</code> doesn't affect whether you can send a source IP address in a <code>ContextData</code> parameter with the authenticated API operations <code>AdminInitiateAuth</code> and <code>AdminRespondToAuthChallenge</code>.</p> <p>You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-adaptive-authentication.html#user-pool-settings-adaptive-authentication-device-fingerprint\">Adding user device and session data to API requests</a>.</p>",
          ),
        ),
      ]),
      AuthSessionValidity: v.intersect([
        AuthSessionValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a user pool client.'),
)

export type UserPoolClientType = v.InferOutput<typeof UserPoolClientTypeSchema>

export const CreateUserPoolClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolClient: v.intersect([
        UserPoolClientTypeSchema,
        v.pipe(v.any(), v.description('The user pool client that was just created.')),
      ]),
    }),
  ),
  v.description('Represents the response from the server to create a user pool client.'),
)

export type CreateUserPoolClientResponse = v.InferOutput<typeof CreateUserPoolClientResponseSchema>

export const GenerateSecretSchema = v.boolean()

export type GenerateSecret = v.InferOutput<typeof GenerateSecretSchema>

export const CreateUserPoolClientRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to create a user pool client.',
        ),
      ),
    ]),
    ClientName: v.intersect([
      ClientNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The client name for the user pool client you would like to create.'),
      ),
    ]),
    GenerateSecret: v.optional(
      v.intersect([
        GenerateSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean to specify whether you want to generate a secret for the user pool client being created.',
          ),
        ),
      ]),
    ),
    RefreshTokenValidity: v.optional(
      v.intersect([
        RefreshTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          ),
        ),
      ]),
    ),
    AccessTokenValidity: v.optional(
      v.intersect([
        AccessTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          ),
        ),
      ]),
    ),
    IdTokenValidity: v.optional(
      v.intersect([
        IdTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          ),
        ),
      ]),
    ),
    TokenValidityUnits: v.optional(
      v.intersect([
        TokenValidityUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The units in which the validity times are represented. The default unit for RefreshToken is days, and default for ID and access tokens are hours.',
          ),
        ),
      ]),
    ),
    ReadAttributes: v.optional(
      v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(v.any(), v.description('The read attributes.')),
      ]),
    ),
    WriteAttributes: v.optional(
      v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user pool attributes that the app client can write to.</p> <p>If your app client allows users to sign in through an IdP, this array must include all attributes that you have mapped to IdP attributes. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If your app client does not have write access to a mapped attribute, Amazon Cognito throws an error when it tries to update the attribute. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html">Specifying IdP Attribute Mappings for Your user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    ExplicitAuthFlows: v.optional(
      v.intersect([
        ExplicitAuthFlowsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          ),
        ),
      ]),
    ),
    SupportedIdentityProviders: v.optional(
      v.intersect([
        SupportedIdentityProvidersListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of provider names for the identity providers (IdPs) that are supported on this client. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, and <code>LoginWithAmazon</code>. You can also specify the names that you configured for the SAML and OIDC IdPs in your user pool, for example <code>MySAMLIdP</code> or <code>MyOIDCIdP</code>.',
          ),
        ),
      ]),
    ),
    CallbackURLs: v.optional(
      v.intersect([
        CallbackURLsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          ),
        ),
      ]),
    ),
    LogoutURLs: v.optional(
      v.intersect([
        LogoutURLsListTypeSchema,
        v.pipe(v.any(), v.description('A list of allowed logout URLs for the IdPs.')),
      ]),
    ),
    DefaultRedirectURI: v.optional(
      v.intersect([
        RedirectUrlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>',
          ),
        ),
      ]),
    ),
    AllowedOAuthFlows: v.optional(
      v.intersect([
        OAuthFlowsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    AllowedOAuthScopes: v.optional(
      v.intersect([
        ScopeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
          ),
        ),
      ]),
    ),
    AllowedOAuthFlowsUserPoolClient: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          ),
        ),
      ]),
    ),
    AnalyticsConfiguration: v.optional(
      v.intersect([
        AnalyticsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user pool analytics configuration for collecting metrics and sending them to your Amazon Pinpoint campaign.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in Amazon Web Services Region us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
          ),
        ),
      ]),
    ),
    PreventUserExistenceErrors: v.optional(
      v.intersect([
        PreventUserExistenceErrorTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    EnableTokenRevocation: v.optional(
      v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.</p> <p>If you don\'t include this parameter, token revocation is automatically activated for the new user pool client.</p>',
          ),
        ),
      ]),
    ),
    EnablePropagateAdditionalUserContextData: v.optional(
      v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
          ),
        ),
      ]),
    ),
    AuthSessionValidity: v.optional(
      v.intersect([
        AuthSessionValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to create a user pool client.'),
)

export type CreateUserPoolClientRequest = v.InferOutput<typeof CreateUserPoolClientRequestSchema>

export const ScopeDoesNotExistExceptionSchema = v.any()

export type ScopeDoesNotExistException = v.InferOutput<typeof ScopeDoesNotExistExceptionSchema>

export const InvalidOAuthFlowExceptionSchema = v.any()

export type InvalidOAuthFlowException = v.InferOutput<typeof InvalidOAuthFlowExceptionSchema>

export const CreateUserPoolDomainResponseSchema = v.partial(
  v.object({
    CloudFrontDomain: v.intersect([
      DomainTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
        ),
      ),
    ]),
  }),
)

export type CreateUserPoolDomainResponse = v.InferOutput<typeof CreateUserPoolDomainResponseSchema>

export const CustomDomainConfigTypeSchema = v.pipe(
  v.object({
    CertificateArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an Certificate Manager SSL certificate. You use this certificate for the subdomain of your custom domain.',
        ),
      ),
    ]),
  }),
  v.description(
    'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
  ),
)

export type CustomDomainConfigType = v.InferOutput<typeof CustomDomainConfigTypeSchema>

export const CreateUserPoolDomainRequestSchema = v.object({
  Domain: v.intersect([
    DomainTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      ),
    ),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  CustomDomainConfig: v.optional(
    v.intersect([
      CustomDomainConfigTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.</p> <p>Provide this parameter only if you want to use a custom domain for your user pool. Otherwise, you can exclude this parameter and use the Amazon Cognito hosted domain instead.</p> <p>For more information about the hosted domain and custom domains, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html">Configuring a User Pool Domain</a>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateUserPoolDomainRequest = v.InferOutput<typeof CreateUserPoolDomainRequestSchema>

export const DeleteGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the group.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
})

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteIdentityProviderRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  ProviderName: v.intersect([
    ProviderNameTypeSchema,
    v.pipe(v.any(), v.description('The IdP name.')),
  ]),
})

export type DeleteIdentityProviderRequest = v.InferOutput<
  typeof DeleteIdentityProviderRequestSchema
>

export const UnsupportedIdentityProviderExceptionSchema = v.any()

export type UnsupportedIdentityProviderException = v.InferOutput<
  typeof UnsupportedIdentityProviderExceptionSchema
>

export const DeleteResourceServerRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(
      v.any(),
      v.description('The user pool ID for the user pool that hosts the resource server.'),
    ),
  ]),
  Identifier: v.intersect([
    ResourceServerIdentifierTypeSchema,
    v.pipe(v.any(), v.description('The identifier for the resource server.')),
  ]),
})

export type DeleteResourceServerRequest = v.InferOutput<typeof DeleteResourceServerRequestSchema>

export const DeleteUserRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose user profile you want to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to delete a user.'),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DeleteUserAttributesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the response from the server to delete user attributes.'),
)

export type DeleteUserAttributesResponse = v.InferOutput<typeof DeleteUserAttributesResponseSchema>

export const DeleteUserAttributesRequestSchema = v.pipe(
  v.object({
    UserAttributeNames: v.intersect([
      AttributeNameListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prependattach the <code>custom:</code> prefix to the front of the attribute name.</p>',
        ),
      ),
    ]),
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose attributes you want to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to delete user attributes.'),
)

export type DeleteUserAttributesRequest = v.InferOutput<typeof DeleteUserAttributesRequestSchema>

export const DeleteUserPoolRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID for the user pool you want to delete.')),
    ]),
  }),
  v.description('Represents the request to delete a user pool.'),
)

export type DeleteUserPoolRequest = v.InferOutput<typeof DeleteUserPoolRequestSchema>

export const DeleteUserPoolClientRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool where you want to delete the client.'),
      ),
    ]),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID of the app associated with the user pool.')),
    ]),
  }),
  v.description('Represents the request to delete a user pool client.'),
)

export type DeleteUserPoolClientRequest = v.InferOutput<typeof DeleteUserPoolClientRequestSchema>

export const DeleteUserPoolDomainResponseSchema = v.partial(v.object({}))

export type DeleteUserPoolDomainResponse = v.InferOutput<typeof DeleteUserPoolDomainResponseSchema>

export const DeleteUserPoolDomainRequestSchema = v.object({
  Domain: v.intersect([
    DomainTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      ),
    ),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
})

export type DeleteUserPoolDomainRequest = v.InferOutput<typeof DeleteUserPoolDomainRequestSchema>

export const DescribeIdentityProviderResponseSchema = v.object({
  IdentityProvider: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The identity provider details.')),
  ]),
})

export type DescribeIdentityProviderResponse = v.InferOutput<
  typeof DescribeIdentityProviderResponseSchema
>

export const DescribeIdentityProviderRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  ProviderName: v.intersect([
    ProviderNameTypeSchema,
    v.pipe(v.any(), v.description('The IdP name.')),
  ]),
})

export type DescribeIdentityProviderRequest = v.InferOutput<
  typeof DescribeIdentityProviderRequestSchema
>

export const DescribeResourceServerResponseSchema = v.object({
  ResourceServer: v.intersect([
    ResourceServerTypeSchema,
    v.pipe(v.any(), v.description('The resource server.')),
  ]),
})

export type DescribeResourceServerResponse = v.InferOutput<
  typeof DescribeResourceServerResponseSchema
>

export const DescribeResourceServerRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(
      v.any(),
      v.description('The user pool ID for the user pool that hosts the resource server.'),
    ),
  ]),
  Identifier: v.intersect([
    ResourceServerIdentifierTypeSchema,
    v.pipe(v.any(), v.description('The identifier for the resource server')),
  ]),
})

export type DescribeResourceServerRequest = v.InferOutput<
  typeof DescribeResourceServerRequestSchema
>

export const EventFilterTypeSchema = v.picklist(['SIGN_IN', 'PASSWORD_CHANGE', 'SIGN_UP'])

export type EventFilterType = v.InferOutput<typeof EventFilterTypeSchema>

export const EventFiltersTypeSchema = v.array(EventFilterTypeSchema)

export type EventFiltersType = v.InferOutput<typeof EventFiltersTypeSchema>

export const CompromisedCredentialsEventActionTypeSchema = v.picklist(['BLOCK', 'NO_ACTION'])

export type CompromisedCredentialsEventActionType = v.InferOutput<
  typeof CompromisedCredentialsEventActionTypeSchema
>

export const CompromisedCredentialsActionsTypeSchema = v.pipe(
  v.object({
    EventAction: v.intersect([
      CompromisedCredentialsEventActionTypeSchema,
      v.pipe(v.any(), v.description('The event action.')),
    ]),
  }),
  v.description('The compromised credentials actions type.'),
)

export type CompromisedCredentialsActionsType = v.InferOutput<
  typeof CompromisedCredentialsActionsTypeSchema
>

export const CompromisedCredentialsRiskConfigurationTypeSchema = v.pipe(
  v.object({
    EventFilter: v.optional(
      v.intersect([
        EventFiltersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Perform the action for these events. The default is to perform all events if no event filter is specified.',
          ),
        ),
      ]),
    ),
    Actions: v.intersect([
      CompromisedCredentialsActionsTypeSchema,
      v.pipe(v.any(), v.description('The compromised credentials risk configuration actions.')),
    ]),
  }),
  v.description('The compromised credentials risk configuration type.'),
)

export type CompromisedCredentialsRiskConfigurationType = v.InferOutput<
  typeof CompromisedCredentialsRiskConfigurationTypeSchema
>

export const EmailNotificationSubjectTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(140),
)

export type EmailNotificationSubjectType = v.InferOutput<typeof EmailNotificationSubjectTypeSchema>

export const EmailNotificationBodyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\s*]+/u),
  v.minCodePoints(6),
  v.maxCodePoints(20000),
)

export type EmailNotificationBodyType = v.InferOutput<typeof EmailNotificationBodyTypeSchema>

export const NotifyEmailTypeSchema = v.pipe(
  v.object({
    Subject: v.intersect([
      EmailNotificationSubjectTypeSchema,
      v.pipe(v.any(), v.description('The email subject.')),
    ]),
    HtmlBody: v.optional(
      v.intersect([
        EmailNotificationBodyTypeSchema,
        v.pipe(v.any(), v.description('The email HTML body.')),
      ]),
    ),
    TextBody: v.optional(
      v.intersect([
        EmailNotificationBodyTypeSchema,
        v.pipe(v.any(), v.description('The email text body.')),
      ]),
    ),
  }),
  v.description('The notify email type.'),
)

export type NotifyEmailType = v.InferOutput<typeof NotifyEmailTypeSchema>

export const NotifyConfigurationTypeSchema = v.pipe(
  v.object({
    From: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address that is sending the email. The address must be either individually verified with Amazon Simple Email Service, or from a domain that has been verified with Amazon SES.',
          ),
        ),
      ]),
    ),
    ReplyTo: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description('The destination to which the receiver of an email should reply to.'),
        ),
      ]),
    ),
    SourceArn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the identity that is associated with the sending authorization policy. This identity permits Amazon Cognito to send for the email address specified in the <code>From</code> parameter.',
        ),
      ),
    ]),
    BlockEmail: v.optional(
      v.intersect([
        NotifyEmailTypeSchema,
        v.pipe(
          v.any(),
          v.description('Email template used when a detected risk event is blocked.'),
        ),
      ]),
    ),
    NoActionEmail: v.optional(
      v.intersect([
        NotifyEmailTypeSchema,
        v.pipe(
          v.any(),
          v.description('The email template used when a detected risk event is allowed.'),
        ),
      ]),
    ),
    MfaEmail: v.optional(
      v.intersect([
        NotifyEmailTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The multi-factor authentication (MFA) email template used when MFA is challenged as part of a detected risk.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The notify configuration type.'),
)

export type NotifyConfigurationType = v.InferOutput<typeof NotifyConfigurationTypeSchema>

export const AccountTakeoverActionNotifyTypeSchema = v.boolean()

export type AccountTakeoverActionNotifyType = v.InferOutput<
  typeof AccountTakeoverActionNotifyTypeSchema
>

export const AccountTakeoverEventActionTypeSchema = v.picklist([
  'BLOCK',
  'MFA_IF_CONFIGURED',
  'MFA_REQUIRED',
  'NO_ACTION',
])

export type AccountTakeoverEventActionType = v.InferOutput<
  typeof AccountTakeoverEventActionTypeSchema
>

export const AccountTakeoverActionTypeSchema = v.pipe(
  v.object({
    Notify: v.intersect([
      AccountTakeoverActionNotifyTypeSchema,
      v.pipe(v.any(), v.description('Flag specifying whether to send a notification.')),
    ]),
    EventAction: v.intersect([
      AccountTakeoverEventActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The action to take in response to the account takeover action. Valid values are as follows:</p> <ul> <li> <p> <code>BLOCK</code> Choosing this action will block the request.</p> </li> <li> <p> <code>MFA_IF_CONFIGURED</code> Present an MFA challenge if user has configured it, else allow the request.</p> </li> <li> <p> <code>MFA_REQUIRED</code> Present an MFA challenge if user has configured it, else block the request.</p> </li> <li> <p> <code>NO_ACTION</code> Allow the user to sign in.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Account takeover action type.'),
)

export type AccountTakeoverActionType = v.InferOutput<typeof AccountTakeoverActionTypeSchema>

export const AccountTakeoverActionsTypeSchema = v.pipe(
  v.partial(
    v.object({
      LowAction: v.intersect([
        AccountTakeoverActionTypeSchema,
        v.pipe(v.any(), v.description('Action to take for a low risk.')),
      ]),
      MediumAction: v.intersect([
        AccountTakeoverActionTypeSchema,
        v.pipe(v.any(), v.description('Action to take for a medium risk.')),
      ]),
      HighAction: v.intersect([
        AccountTakeoverActionTypeSchema,
        v.pipe(v.any(), v.description('Action to take for a high risk.')),
      ]),
    }),
  ),
  v.description('Account takeover actions type.'),
)

export type AccountTakeoverActionsType = v.InferOutput<typeof AccountTakeoverActionsTypeSchema>

export const AccountTakeoverRiskConfigurationTypeSchema = v.pipe(
  v.object({
    NotifyConfiguration: v.optional(
      v.intersect([
        NotifyConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description('The notify configuration used to construct email notifications.'),
        ),
      ]),
    ),
    Actions: v.intersect([
      AccountTakeoverActionsTypeSchema,
      v.pipe(v.any(), v.description('Account takeover risk configuration actions.')),
    ]),
  }),
  v.description(
    'Configuration for mitigation actions and notification for different levels of risk detected for a potential account takeover.',
  ),
)

export type AccountTakeoverRiskConfigurationType = v.InferOutput<
  typeof AccountTakeoverRiskConfigurationTypeSchema
>

export const BlockedIPRangeListTypeSchema = v.pipe(v.array(StringTypeSchema), v.maxLength(200))

export type BlockedIPRangeListType = v.InferOutput<typeof BlockedIPRangeListTypeSchema>

export const SkippedIPRangeListTypeSchema = v.pipe(v.array(StringTypeSchema), v.maxLength(200))

export type SkippedIPRangeListType = v.InferOutput<typeof SkippedIPRangeListTypeSchema>

export const RiskExceptionConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      BlockedIPRangeList: v.intersect([
        BlockedIPRangeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Overrides the risk decision to always block the pre-authentication requests. The IP range is in CIDR notation, a compact representation of an IP address and its routing prefix.',
          ),
        ),
      ]),
      SkippedIPRangeList: v.intersect([
        SkippedIPRangeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Risk detection isn't performed on the IP addresses in this range list. The IP range is in CIDR notation.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The type of the configuration to override the risk decision.'),
)

export type RiskExceptionConfigurationType = v.InferOutput<
  typeof RiskExceptionConfigurationTypeSchema
>

export const RiskConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID.')),
      ]),
      ClientId: v.intersect([
        ClientIdTypeSchema,
        v.pipe(v.any(), v.description('The app client ID.')),
      ]),
      CompromisedCredentialsRiskConfiguration: v.intersect([
        CompromisedCredentialsRiskConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compromised credentials risk configuration object, including the <code>EventFilter</code> and the <code>EventAction</code>.',
          ),
        ),
      ]),
      AccountTakeoverRiskConfiguration: v.intersect([
        AccountTakeoverRiskConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The account takeover risk configuration object, including the <code>NotifyConfiguration</code> object and <code>Actions</code> to take if there is an account takeover.',
          ),
        ),
      ]),
      RiskExceptionConfiguration: v.intersect([
        RiskExceptionConfigurationTypeSchema,
        v.pipe(v.any(), v.description('The configuration to override the risk decision.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The risk configuration type.'),
)

export type RiskConfigurationType = v.InferOutput<typeof RiskConfigurationTypeSchema>

export const DescribeRiskConfigurationResponseSchema = v.object({
  RiskConfiguration: v.intersect([
    RiskConfigurationTypeSchema,
    v.pipe(v.any(), v.description('The risk configuration.')),
  ]),
})

export type DescribeRiskConfigurationResponse = v.InferOutput<
  typeof DescribeRiskConfigurationResponseSchema
>

export const DescribeRiskConfigurationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  ClientId: v.optional(
    v.intersect([ClientIdTypeSchema, v.pipe(v.any(), v.description('The app client ID.'))]),
  ),
})

export type DescribeRiskConfigurationRequest = v.InferOutput<
  typeof DescribeRiskConfigurationRequestSchema
>

export const DescribeUserImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserImportJob: v.intersect([
        UserImportJobTypeSchema,
        v.pipe(v.any(), v.description('The job object that represents the user import job.')),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to describe the user import job.',
  ),
)

export type DescribeUserImportJobResponse = v.InferOutput<
  typeof DescribeUserImportJobResponseSchema
>

export const DescribeUserImportJobRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are being imported into.'),
      ),
    ]),
    JobId: v.intersect([
      UserImportJobIdTypeSchema,
      v.pipe(v.any(), v.description('The job ID for the user import job.')),
    ]),
  }),
  v.description('Represents the request to describe the user import job.'),
)

export type DescribeUserImportJobRequest = v.InferOutput<typeof DescribeUserImportJobRequestSchema>

export const DescribeUserPoolResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPool: v.intersect([
        UserPoolTypeSchema,
        v.pipe(
          v.any(),
          v.description('The container of metadata returned by the server to describe the pool.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the response to describe the user pool.'),
)

export type DescribeUserPoolResponse = v.InferOutput<typeof DescribeUserPoolResponseSchema>

export const DescribeUserPoolRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID for the user pool you want to describe.')),
    ]),
  }),
  v.description('Represents the request to describe the user pool.'),
)

export type DescribeUserPoolRequest = v.InferOutput<typeof DescribeUserPoolRequestSchema>

export const DescribeUserPoolClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolClient: v.intersect([
        UserPoolClientTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user pool client from a server response to describe the user pool client.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server from a request to describe the user pool client.',
  ),
)

export type DescribeUserPoolClientResponse = v.InferOutput<
  typeof DescribeUserPoolClientResponseSchema
>

export const DescribeUserPoolClientRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID for the user pool you want to describe.')),
    ]),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID of the app associated with the user pool.')),
    ]),
  }),
  v.description('Represents the request to describe a user pool client.'),
)

export type DescribeUserPoolClientRequest = v.InferOutput<
  typeof DescribeUserPoolClientRequestSchema
>

export const AWSAccountIdTypeSchema = v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(12))

export type AWSAccountIdType = v.InferOutput<typeof AWSAccountIdTypeSchema>

export const S3BucketTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/),
  v.minCodePoints(3),
  v.maxCodePoints(1024),
)

export type S3BucketType = v.InferOutput<typeof S3BucketTypeSchema>

export const DomainVersionTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20))

export type DomainVersionType = v.InferOutput<typeof DomainVersionTypeSchema>

export const DomainStatusTypeSchema = v.picklist([
  'CREATING',
  'DELETING',
  'UPDATING',
  'ACTIVE',
  'FAILED',
])

export type DomainStatusType = v.InferOutput<typeof DomainStatusTypeSchema>

export const DomainDescriptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID.')),
      ]),
      AWSAccountId: v.intersect([
        AWSAccountIdTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services ID for the user pool owner.')),
      ]),
      Domain: v.intersect([
        DomainTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
          ),
        ),
      ]),
      S3Bucket: v.intersect([
        S3BucketTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 bucket where the static files for this domain are stored.'),
        ),
      ]),
      CloudFrontDistribution: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon CloudFront endpoint that you use as the target of the alias that you set up with your Domain Name Service (DNS) provider.',
          ),
        ),
      ]),
      Version: v.intersect([
        DomainVersionTypeSchema,
        v.pipe(v.any(), v.description('The app version.')),
      ]),
      Status: v.intersect([
        DomainStatusTypeSchema,
        v.pipe(v.any(), v.description('The domain status.')),
      ]),
      CustomDomainConfig: v.intersect([
        CustomDomainConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for information about a domain.'),
)

export type DomainDescriptionType = v.InferOutput<typeof DomainDescriptionTypeSchema>

export const DescribeUserPoolDomainResponseSchema = v.partial(
  v.object({
    DomainDescription: v.intersect([
      DomainDescriptionTypeSchema,
      v.pipe(
        v.any(),
        v.description('A domain description object containing information about the domain.'),
      ),
    ]),
  }),
)

export type DescribeUserPoolDomainResponse = v.InferOutput<
  typeof DescribeUserPoolDomainResponseSchema
>

export const DescribeUserPoolDomainRequestSchema = v.object({
  Domain: v.intersect([
    DomainTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.',
      ),
    ),
  ]),
})

export type DescribeUserPoolDomainRequest = v.InferOutput<
  typeof DescribeUserPoolDomainRequestSchema
>

export const ForgetDeviceRequestSchema = v.pipe(
  v.object({
    AccessToken: v.optional(
      v.intersect([
        TokenModelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid access token that Amazon Cognito issued to the user whose registered device you want to forget.',
          ),
        ),
      ]),
    ),
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
  }),
  v.description('Represents the request to forget the device.'),
)

export type ForgetDeviceRequest = v.InferOutput<typeof ForgetDeviceRequestSchema>

export const CodeDeliveryDetailsTypeSchema = v.pipe(
  v.partial(
    v.object({
      Destination: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address or phone number destination where Amazon Cognito sent the code.',
          ),
        ),
      ]),
      DeliveryMedium: v.intersect([
        DeliveryMediumTypeSchema,
        v.pipe(v.any(), v.description('The method that Amazon Cognito used to send the code.')),
      ]),
      AttributeName: v.intersect([
        AttributeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The name of the attribute that Amazon Cognito verifies with the code.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The delivery details for an email or SMS message that Amazon Cognito sent for authentication or verification.',
  ),
)

export type CodeDeliveryDetailsType = v.InferOutput<typeof CodeDeliveryDetailsTypeSchema>

export const ForgotPasswordResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeDeliveryDetails: v.intersect([
        CodeDeliveryDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code delivery details returned by the server in response to the request to reset a password.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from Amazon Cognito to a request to reset a password.'),
)

export type ForgotPasswordResponse = v.InferOutput<typeof ForgotPasswordResponseSchema>

export const ForgotPasswordRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
    ]),
    SecretHash: v.optional(
      v.intersect([
        SecretHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user name of the user for whom you want to enter a code to reset a forgotten password.',
        ),
      ),
    ]),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ForgotPassword</code> calls.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ForgotPassword API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>user migration</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description("Represents the request to reset a user's password."),
)

export type ForgotPasswordRequest = v.InferOutput<typeof ForgotPasswordRequestSchema>

export const ListOfStringTypesSchema = v.array(StringTypeSchema)

export type ListOfStringTypes = v.InferOutput<typeof ListOfStringTypesSchema>

export const GetCSVHeaderResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user pool ID for the user pool that the users are to be imported into.',
          ),
        ),
      ]),
      CSVHeader: v.intersect([
        ListOfStringTypesSchema,
        v.pipe(
          v.any(),
          v.description('The header information of the CSV file for the user import job.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to get the header information of the CSV file for the user import job.',
  ),
)

export type GetCSVHeaderResponse = v.InferOutput<typeof GetCSVHeaderResponseSchema>

export const GetCSVHeaderRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are to be imported into.'),
      ),
    ]),
  }),
  v.description(
    'Represents the request to get the header information of the CSV file for the user import job.',
  ),
)

export type GetCSVHeaderRequest = v.InferOutput<typeof GetCSVHeaderRequestSchema>

export const GetDeviceResponseSchema = v.pipe(
  v.object({
    Device: v.intersect([DeviceTypeSchema, v.pipe(v.any(), v.description('The device.'))]),
  }),
  v.description('Gets the device response.'),
)

export type GetDeviceResponse = v.InferOutput<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = v.pipe(
  v.object({
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
    AccessToken: v.optional(
      v.intersect([
        TokenModelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid access token that Amazon Cognito issued to the user whose device information you want to request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to get the device.'),
)

export type GetDeviceRequest = v.InferOutput<typeof GetDeviceRequestSchema>

export const GetGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupTypeSchema,
      v.pipe(v.any(), v.description('The group object for the group.')),
    ]),
  }),
)

export type GetGroupResponse = v.InferOutput<typeof GetGroupResponseSchema>

export const GetGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the group.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
})

export type GetGroupRequest = v.InferOutput<typeof GetGroupRequestSchema>

export const GetIdentityProviderByIdentifierResponseSchema = v.object({
  IdentityProvider: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The identity provider details.')),
  ]),
})

export type GetIdentityProviderByIdentifierResponse = v.InferOutput<
  typeof GetIdentityProviderByIdentifierResponseSchema
>

export const GetIdentityProviderByIdentifierRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  IdpIdentifier: v.intersect([
    IdpIdentifierTypeSchema,
    v.pipe(v.any(), v.description('The IdP identifier.')),
  ]),
})

export type GetIdentityProviderByIdentifierRequest = v.InferOutput<
  typeof GetIdentityProviderByIdentifierRequestSchema
>

export const LogLevelSchema = v.literal('ERROR')

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const EventSourceNameSchema = v.literal('userNotification')

export type EventSourceName = v.InferOutput<typeof EventSourceNameSchema>

export const CloudWatchLogsConfigurationTypeSchema = v.pipe(
  v.partial(
    v.object({
      LogGroupArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (arn) of a CloudWatch Logs log group where your user pool sends logs. The log group must not be encrypted with Key Management Service and must be in the same Amazon Web Services account as your user pool.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The CloudWatch logging destination of a user pool detailed activity logging configuration.',
  ),
)

export type CloudWatchLogsConfigurationType = v.InferOutput<
  typeof CloudWatchLogsConfigurationTypeSchema
>

export const LogConfigurationTypeSchema = v.pipe(
  v.object({
    LogLevel: v.intersect([
      LogLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>errorlevel</code> selection of logs that a user pool sends for detailed activity logging.',
        ),
      ),
    ]),
    EventSource: v.intersect([
      EventSourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source of events that your user pool sends for detailed activity logging.',
        ),
      ),
    ]),
    CloudWatchLogsConfiguration: v.optional(
      v.intersect([
        CloudWatchLogsConfigurationTypeSchema,
        v.pipe(v.any(), v.description('The CloudWatch logging destination of a user pool.')),
      ]),
    ),
  }),
  v.description('The logging parameters of a user pool.'),
)

export type LogConfigurationType = v.InferOutput<typeof LogConfigurationTypeSchema>

export const LogConfigurationListTypeSchema = v.pipe(
  v.array(LogConfigurationTypeSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type LogConfigurationListType = v.InferOutput<typeof LogConfigurationListTypeSchema>

export const LogDeliveryConfigurationTypeSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the user pool where you configured detailed activity logging.'),
      ),
    ]),
    LogConfigurations: v.intersect([
      LogConfigurationListTypeSchema,
      v.pipe(v.any(), v.description('The detailed activity logging destination of a user pool.')),
    ]),
  }),
  v.description('The logging parameters of a user pool.'),
)

export type LogDeliveryConfigurationType = v.InferOutput<typeof LogDeliveryConfigurationTypeSchema>

export const GetLogDeliveryConfigurationResponseSchema = v.partial(
  v.object({
    LogDeliveryConfiguration: v.intersect([
      LogDeliveryConfigurationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The detailed activity logging configuration of the requested user pool.'),
      ),
    ]),
  }),
)

export type GetLogDeliveryConfigurationResponse = v.InferOutput<
  typeof GetLogDeliveryConfigurationResponseSchema
>

export const GetLogDeliveryConfigurationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the user pool where you want to view detailed activity logging configuration.',
      ),
    ),
  ]),
})

export type GetLogDeliveryConfigurationRequest = v.InferOutput<
  typeof GetLogDeliveryConfigurationRequestSchema
>

export const GetSigningCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      Certificate: v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description('The signing certificate.')),
      ]),
    }),
  ),
  v.description('Response from Amazon Cognito for a signing certificate request.'),
)

export type GetSigningCertificateResponse = v.InferOutput<
  typeof GetSigningCertificateResponseSchema
>

export const GetSigningCertificateRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID.')),
    ]),
  }),
  v.description('Request to get a signing certificate from Amazon Cognito.'),
)

export type GetSigningCertificateRequest = v.InferOutput<typeof GetSigningCertificateRequestSchema>

export const ImageUrlTypeSchema = v.string()

export type ImageUrlType = v.InferOutput<typeof ImageUrlTypeSchema>

export const CSSTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(131072))

export type CSSType = v.InferOutput<typeof CSSTypeSchema>

export const CSSVersionTypeSchema = v.string()

export type CSSVersionType = v.InferOutput<typeof CSSVersionTypeSchema>

export const UICustomizationTypeSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
      ]),
      ClientId: v.intersect([
        ClientIdTypeSchema,
        v.pipe(v.any(), v.description('The client ID for the client app.')),
      ]),
      ImageUrl: v.intersect([
        ImageUrlTypeSchema,
        v.pipe(v.any(), v.description('The logo image for the UI customization.')),
      ]),
      CSS: v.intersect([
        CSSTypeSchema,
        v.pipe(v.any(), v.description('The CSS values in the UI customization.')),
      ]),
      CSSVersion: v.intersect([
        CSSVersionTypeSchema,
        v.pipe(v.any(), v.description('The CSS version number.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A container for the UI customization information for a user pool's built-in app UI.",
  ),
)

export type UICustomizationType = v.InferOutput<typeof UICustomizationTypeSchema>

export const GetUICustomizationResponseSchema = v.object({
  UICustomization: v.intersect([
    UICustomizationTypeSchema,
    v.pipe(v.any(), v.description('The UI customization information.')),
  ]),
})

export type GetUICustomizationResponse = v.InferOutput<typeof GetUICustomizationResponseSchema>

export const GetUICustomizationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  ClientId: v.optional(
    v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The client ID for the client app.')),
    ]),
  ),
})

export type GetUICustomizationRequest = v.InferOutput<typeof GetUICustomizationRequestSchema>

export const GetUserResponseSchema = v.pipe(
  v.object({
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The username of the user that you requested.')),
    ]),
    UserAttributes: v.intersect([
      AttributeListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
        ),
      ),
    ]),
    MFAOptions: v.optional(
      v.intersect([
        MFAOptionListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            " <i>This response parameter is no longer supported.</i> It provides information only about SMS MFA configurations. It doesn't provide information about time-based one-time password (TOTP) software token MFA configurations. To look up information about either type of MFA configuration, use UserMFASettingList instead.",
          ),
        ),
      ]),
    ),
    PreferredMfaSetting: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(v.any(), v.description("The user's preferred MFA setting.")),
      ]),
    ),
    UserMFASettingList: v.optional(
      v.intersect([
        UserMFASettingListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The MFA options that are activated for the user. The possible values in this list are <code>SMS_MFA</code> and <code>SOFTWARE_TOKEN_MFA</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents the response from the server from the request to get information about the user.',
  ),
)

export type GetUserResponse = v.InferOutput<typeof GetUserResponseSchema>

export const GetUserRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-expired access token for the user whose information you want to query.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to get information about the user.'),
)

export type GetUserRequest = v.InferOutput<typeof GetUserRequestSchema>

export const GetUserAttributeVerificationCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeDeliveryDetails: v.intersect([
        CodeDeliveryDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code delivery details returned by the server in response to the request to get the user attribute verification code.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The verification code response returned by the server response to get the user attribute verification code.',
  ),
)

export type GetUserAttributeVerificationCodeResponse = v.InferOutput<
  typeof GetUserAttributeVerificationCodeResponseSchema
>

export const GetUserAttributeVerificationCodeRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-expired access token for the user whose attribute verification code you want to generate.',
        ),
      ),
    ]),
    AttributeName: v.intersect([
      AttributeNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attribute name returned by the server response to get the user attribute verification code.',
        ),
      ),
    ]),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the GetUserAttributeVerificationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your GetUserAttributeVerificationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to get user attribute verification.'),
)

export type GetUserAttributeVerificationCodeRequest = v.InferOutput<
  typeof GetUserAttributeVerificationCodeRequestSchema
>

export const SmsMfaConfigTypeSchema = v.pipe(
  v.partial(
    v.object({
      SmsAuthenticationMessage: v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The SMS authentication message that will be sent to users with the code they must sign in. The message must contain the ‘{####}’ placeholder, which is replaced with the code. If the message isn't included, and default message will be used.",
          ),
        ),
      ]),
      SmsConfiguration: v.intersect([
        SmsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To request Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role that you provide for your Amazon Web Services account.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The SMS text message multi-factor authentication (MFA) configuration type.'),
)

export type SmsMfaConfigType = v.InferOutput<typeof SmsMfaConfigTypeSchema>

export const SoftwareTokenMfaConfigTypeSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanTypeSchema,
        v.pipe(v.any(), v.description('Specifies whether software token MFA is activated.')),
      ]),
    }),
  ),
  v.description('The type used for enabling software token MFA at the user pool level.'),
)

export type SoftwareTokenMfaConfigType = v.InferOutput<typeof SoftwareTokenMfaConfigTypeSchema>

export const GetUserPoolMfaConfigResponseSchema = v.partial(
  v.object({
    SmsMfaConfiguration: v.intersect([
      SmsMfaConfigTypeSchema,
      v.pipe(
        v.any(),
        v.description('The SMS text message multi-factor authentication (MFA) configuration.'),
      ),
    ]),
    SoftwareTokenMfaConfiguration: v.intersect([
      SoftwareTokenMfaConfigTypeSchema,
      v.pipe(
        v.any(),
        v.description('The software token multi-factor authentication (MFA) configuration.'),
      ),
    ]),
    MfaConfiguration: v.intersect([
      UserPoolMfaTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The multi-factor authentication (MFA) configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type GetUserPoolMfaConfigResponse = v.InferOutput<typeof GetUserPoolMfaConfigResponseSchema>

export const GetUserPoolMfaConfigRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
})

export type GetUserPoolMfaConfigRequest = v.InferOutput<typeof GetUserPoolMfaConfigRequestSchema>

export const GlobalSignOutResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response to the request to sign out all devices.'),
)

export type GlobalSignOutResponse = v.InferOutput<typeof GlobalSignOutResponseSchema>

export const GlobalSignOutRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user who you want to sign out.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to sign out all devices.'),
)

export type GlobalSignOutRequest = v.InferOutput<typeof GlobalSignOutRequestSchema>

export const InitiateAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeName: v.intersect([
        ChallengeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the challenge that you're responding to with this call. This name is returned in the <code>AdminInitiateAuth</code> response if you must pass another challenge.</p> <p>Valid values include the following:</p> <note> <p>All of the following challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable) in the parameters.</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: Next challenge is to supply an <code>SMS_MFA_CODE</code>, delivered via SMS.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: Next challenge is to supply <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, and <code>TIMESTAMP</code> after the client-side SRP calculations.</p> </li> <li> <p> <code>CUSTOM_CHALLENGE</code>: This is returned if your custom authentication flow determines that the user should pass another challenge before tokens are issued.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code>: If device tracking was activated on your user pool and the previous challenges were passed, this challenge is returned so that Amazon Cognito can start tracking this device.</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code>: Similar to <code>PASSWORD_VERIFIER</code>, but for devices only.</p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: For users who are required to change their passwords after successful first login. </p> <p>Respond to this challenge with <code>NEW_PASSWORD</code> and any required attributes that Amazon Cognito returned in the <code>requiredAttributes</code> parameter. You can also set values for attributes that aren't required by your user pool and that your app client can write. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RespondToAuthChallenge.html\">RespondToAuthChallenge</a>.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code>: For users who are required to setup an MFA factor before they can sign in. The MFA types activated for the user pool will be listed in the challenge parameters <code>MFA_CAN_SETUP</code> value. </p> <p> To set up software token MFA, use the session returned here from <code>InitiateAuth</code> as an input to <code>AssociateSoftwareToken</code>. Use the session returned by <code>VerifySoftwareToken</code> as an input to <code>RespondToAuthChallenge</code> with challenge name <code>MFA_SETUP</code> to complete sign-in. To set up SMS MFA, an administrator should help the user to add a phone number to their account, and then the user should call <code>InitiateAuth</code> again to restart sign-in.</p> </li> </ul>",
          ),
        ),
      ]),
      Session: v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should pass both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
      ChallengeParameters: v.intersect([
        ChallengeParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The challenge parameters. These are returned in the <code>InitiateAuth</code> response if you must pass another challenge. The responses in this parameter should be used to compute inputs to the next call (<code>RespondToAuthChallenge</code>). </p> <p>All challenges require <code>USERNAME</code> and <code>SECRET_HASH</code> (if applicable).</p>',
          ),
        ),
      ]),
      AuthenticationResult: v.intersect([
        AuthenticationResultTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The result of the authentication response. This result is only returned if the caller doesn't need to pass another challenge. If the caller does need to pass another challenge before it gets tokens, <code>ChallengeName</code>, <code>ChallengeParameters</code>, and <code>Session</code> are returned.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Initiates the authentication response.'),
)

export type InitiateAuthResponse = v.InferOutput<typeof InitiateAuthResponseSchema>

export const InitiateAuthRequestSchema = v.pipe(
  v.object({
    AuthFlow: v.intersect([
      AuthFlowTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> takes in a valid refresh token and returns new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> takes in <code>USERNAME</code> and <code>SRP_A</code> and returns the SRP variables to be used for next challenge execution.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code> takes in <code>USERNAME</code> and <code>PASSWORD</code> and returns the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code>: Non-SRP authentication flow; user name and password are passed directly. If a user migration Lambda trigger is set, this flow will invoke the user migration Lambda if it doesn't find the user name in the user pool. </p> </li> </ul> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
        ),
      ),
    ]),
    AuthParameters: v.optional(
      v.intersect([
        AuthParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you\'re invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>USER_PASSWORD_AUTH</code>: <code>USERNAME</code> (required), <code>PASSWORD</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the InitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your InitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the InitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID.')),
    ]),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>InitiateAuth</code> calls.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Initiates the authentication request.'),
)

export type InitiateAuthRequest = v.InferOutput<typeof InitiateAuthRequestSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([
        DeviceListTypeSchema,
        v.pipe(v.any(), v.description('The devices returned in the list devices response.')),
      ]),
      PaginationToken: v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(v.any(), v.description('The pagination token for the list device response.')),
      ]),
    }),
  ),
  v.description('Represents the response to list devices.'),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListDevicesRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose list of devices you want to view.',
        ),
      ),
    ]),
    Limit: v.optional(
      v.intersect([
        QueryLimitTypeSchema,
        v.pipe(v.any(), v.description('The limit of the device request.')),
      ]),
    ),
    PaginationToken: v.optional(
      v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(v.any(), v.description('The pagination token for the list request.')),
      ]),
    ),
  }),
  v.description('Represents the request to list the devices.'),
)

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListGroupsResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupListTypeSchema,
      v.pipe(v.any(), v.description('The group objects for the groups.')),
    ]),
    NextToken: v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Limit: v.optional(
    v.intersect([
      QueryLimitTypeSchema,
      v.pipe(v.any(), v.description('The limit of the request to list groups.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  ),
})

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const ProviderDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ProviderName: v.intersect([
        ProviderNameTypeSchema,
        v.pipe(v.any(), v.description('The IdP name.')),
      ]),
      ProviderType: v.intersect([
        IdentityProviderTypeTypeSchema,
        v.pipe(v.any(), v.description('The IdP type.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the provider was last modified.')),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for IdP details.'),
)

export type ProviderDescription = v.InferOutput<typeof ProviderDescriptionSchema>

export const ProvidersListTypeSchema = v.pipe(
  v.array(ProviderDescriptionSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type ProvidersListType = v.InferOutput<typeof ProvidersListTypeSchema>

export const PaginationKeyTypeSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1))

export type PaginationKeyType = v.InferOutput<typeof PaginationKeyTypeSchema>

export const ListIdentityProvidersResponseSchema = v.object({
  Providers: v.intersect([
    ProvidersListTypeSchema,
    v.pipe(v.any(), v.description('A list of IdP objects.')),
  ]),
  NextToken: v.optional(
    v.intersect([PaginationKeyTypeSchema, v.pipe(v.any(), v.description('A pagination token.'))]),
  ),
})

export type ListIdentityProvidersResponse = v.InferOutput<
  typeof ListIdentityProvidersResponseSchema
>

export const ListProvidersLimitTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(60),
)

export type ListProvidersLimitType = v.InferOutput<typeof ListProvidersLimitTypeSchema>

export const ListIdentityProvidersRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      ListProvidersLimitTypeSchema,
      v.pipe(v.any(), v.description('The maximum number of IdPs to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([PaginationKeyTypeSchema, v.pipe(v.any(), v.description('A pagination token.'))]),
  ),
})

export type ListIdentityProvidersRequest = v.InferOutput<typeof ListIdentityProvidersRequestSchema>

export const ResourceServersListTypeSchema = v.array(ResourceServerTypeSchema)

export type ResourceServersListType = v.InferOutput<typeof ResourceServersListTypeSchema>

export const ListResourceServersResponseSchema = v.object({
  ResourceServers: v.intersect([
    ResourceServersListTypeSchema,
    v.pipe(v.any(), v.description('The resource servers.')),
  ]),
  NextToken: v.optional(
    v.intersect([PaginationKeyTypeSchema, v.pipe(v.any(), v.description('A pagination token.'))]),
  ),
})

export type ListResourceServersResponse = v.InferOutput<typeof ListResourceServersResponseSchema>

export const ListResourceServersLimitTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListResourceServersLimitType = v.InferOutput<typeof ListResourceServersLimitTypeSchema>

export const ListResourceServersRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      ListResourceServersLimitTypeSchema,
      v.pipe(v.any(), v.description('The maximum number of resource servers to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([PaginationKeyTypeSchema, v.pipe(v.any(), v.description('A pagination token.'))]),
  ),
})

export type ListResourceServersRequest = v.InferOutput<typeof ListResourceServersRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      UserPoolTagsTypeSchema,
      v.pipe(v.any(), v.description('The tags that are assigned to the user pool.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const UserImportJobsListTypeSchema = v.pipe(
  v.array(UserImportJobTypeSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type UserImportJobsListType = v.InferOutput<typeof UserImportJobsListTypeSchema>

export const ListUserImportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserImportJobs: v.intersect([
        UserImportJobsListTypeSchema,
        v.pipe(v.any(), v.description('The user import jobs.')),
      ]),
      PaginationToken: v.intersect([
        PaginationKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that can be used to return the next set of user import jobs in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to list the user import jobs.',
  ),
)

export type ListUserImportJobsResponse = v.InferOutput<typeof ListUserImportJobsResponseSchema>

export const PoolQueryLimitTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(60),
)

export type PoolQueryLimitType = v.InferOutput<typeof PoolQueryLimitTypeSchema>

export const ListUserImportJobsRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are being imported into.'),
      ),
    ]),
    MaxResults: v.intersect([
      PoolQueryLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of import jobs you want the request to return.'),
      ),
    ]),
    PaginationToken: v.optional(
      v.intersect([
        PaginationKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to <code>ListUserImportJobs</code>, which can be used to return the next set of import jobs in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to list the user import jobs.'),
)

export type ListUserImportJobsRequest = v.InferOutput<typeof ListUserImportJobsRequestSchema>

export const UserPoolClientDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ClientId: v.intersect([
        ClientIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
      ]),
      UserPoolId: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user pool ID for the user pool where you want to describe the user pool client.',
          ),
        ),
      ]),
      ClientName: v.intersect([
        ClientNameTypeSchema,
        v.pipe(v.any(), v.description('The client name from the user pool client description.')),
      ]),
    }),
  ),
  v.description('The description of the user pool client.'),
)

export type UserPoolClientDescription = v.InferOutput<typeof UserPoolClientDescriptionSchema>

export const UserPoolClientListTypeSchema = v.array(UserPoolClientDescriptionSchema)

export type UserPoolClientListType = v.InferOutput<typeof UserPoolClientListTypeSchema>

export const ListUserPoolClientsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolClients: v.intersect([
        UserPoolClientListTypeSchema,
        v.pipe(
          v.any(),
          v.description('The user pool clients in the response that lists user pool clients.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the response from the server that lists user pool clients.'),
)

export type ListUserPoolClientsResponse = v.InferOutput<typeof ListUserPoolClientsResponseSchema>

export const QueryLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60))

export type QueryLimit = v.InferOutput<typeof QueryLimitSchema>

export const ListUserPoolClientsRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to list user pool clients.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        QueryLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results you want the request to return when listing the user pool clients.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to list the user pool clients.'),
)

export type ListUserPoolClientsRequest = v.InferOutput<typeof ListUserPoolClientsRequestSchema>

export const UserPoolDescriptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        UserPoolIdTypeSchema,
        v.pipe(v.any(), v.description('The ID in a user pool description.')),
      ]),
      Name: v.intersect([
        UserPoolNameTypeSchema,
        v.pipe(v.any(), v.description('The name in a user pool description.')),
      ]),
      LambdaConfig: v.intersect([
        LambdaConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lambda configuration information in a user pool description.'),
        ),
      ]),
      Status: v.intersect([
        StatusTypeSchema,
        v.pipe(v.any(), v.description('The user pool status in a user pool description.')),
      ]),
      LastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was modified.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601</a> format, when the item was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A user pool description.'),
)

export type UserPoolDescriptionType = v.InferOutput<typeof UserPoolDescriptionTypeSchema>

export const UserPoolListTypeSchema = v.array(UserPoolDescriptionTypeSchema)

export type UserPoolListType = v.InferOutput<typeof UserPoolListTypeSchema>

export const ListUserPoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPools: v.intersect([
        UserPoolListTypeSchema,
        v.pipe(v.any(), v.description('The user pools from the response to list users.')),
      ]),
      NextToken: v.intersect([
        PaginationKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the response to list user pools.'),
)

export type ListUserPoolsResponse = v.InferOutput<typeof ListUserPoolsResponseSchema>

export const ListUserPoolsRequestSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        PaginationKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
    MaxResults: v.intersect([
      PoolQueryLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results you want the request to return when listing the user pools.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to list user pools.'),
)

export type ListUserPoolsRequest = v.InferOutput<typeof ListUserPoolsRequestSchema>

export const UsersListTypeSchema = v.array(UserTypeSchema)

export type UsersListType = v.InferOutput<typeof UsersListTypeSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        UsersListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the user pool users, and their attributes, that match your query.</p> <note> <p>Amazon Cognito creates a profile in your user pool for each native user in your user pool, and each unique user ID from your third-party identity providers (IdPs). When you link users with the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html">AdminLinkProviderForUser</a> API operation, the output of <code>ListUsers</code> displays both the IdP user and the native user that you linked. You can identify IdP users in the <code>Users</code> object of this API response by the IdP prefix that Amazon Cognito appends to <code>Username</code>.</p> </note>',
          ),
        ),
      ]),
      PaginationToken: v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from the request to list users.'),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const SearchedAttributeNamesListTypeSchema = v.array(AttributeNameTypeSchema)

export type SearchedAttributeNamesListType = v.InferOutput<
  typeof SearchedAttributeNamesListTypeSchema
>

export const UserFilterTypeSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type UserFilterType = v.InferOutput<typeof UserFilterTypeSchema>

export const ListUsersRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool on which the search should be performed.',
        ),
      ),
    ]),
    AttributesToGet: v.optional(
      v.intersect([
        SearchedAttributeNamesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A JSON array of user attribute names, for example <code>given_name</code>, that you want Amazon Cognito to include in the response for each user. When you don't provide an <code>AttributesToGet</code> parameter, Amazon Cognito returns all attributes for each user.",
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        QueryLimitTypeSchema,
        v.pipe(v.any(), v.description('Maximum number of users to be returned.')),
      ]),
    ),
    PaginationToken: v.optional(
      v.intersect([
        SearchPaginationTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        UserFilterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter string of the form "<i>AttributeName</i> <i>Filter-Type</i> "<i>AttributeValue</i>"". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, "<code>family_name</code> = \\"Reddy\\"".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, "<code>given_name</code> = \\"Jon\\"". For a prefix ("starts with") match, use ^=, for example, "<code>given_name</code> ^= \\"Jon\\"". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren\'t searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">FilteringCLI output</a> in the <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api">Searching for Users Using the ListUsers API</a> and <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to list users.'),
)

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const ListUsersInGroupResponseSchema = v.partial(
  v.object({
    Users: v.intersect([
      UsersListTypeSchema,
      v.pipe(v.any(), v.description('The users returned in the request to list users.')),
    ]),
    NextToken: v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that you can use in a later request to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListUsersInGroupResponse = v.InferOutput<typeof ListUsersInGroupResponseSchema>

export const ListUsersInGroupRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the group.')),
  ]),
  Limit: v.optional(
    v.intersect([
      QueryLimitTypeSchema,
      v.pipe(v.any(), v.description('The limit of the request to list users.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  ),
})

export type ListUsersInGroupRequest = v.InferOutput<typeof ListUsersInGroupRequestSchema>

export const ResendConfirmationCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeDeliveryDetails: v.intersect([
        CodeDeliveryDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code delivery details returned by the server in response to the request to resend the confirmation code.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The response from the server when Amazon Cognito makes the request to resend a confirmation code.',
  ),
)

export type ResendConfirmationCodeResponse = v.InferOutput<
  typeof ResendConfirmationCodeResponseSchema
>

export const ResendConfirmationCodeRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
    ]),
    SecretHash: v.optional(
      v.intersect([
        SecretHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>username</code> attribute of the user to whom you want to resend a confirmation code.',
        ),
      ),
    ]),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ResendConfirmationCode</code> calls.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ResendConfirmationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ResendConfirmationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to resend the confirmation code.'),
)

export type ResendConfirmationCodeRequest = v.InferOutput<
  typeof ResendConfirmationCodeRequestSchema
>

export const RespondToAuthChallengeResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChallengeName: v.intersect([
        ChallengeNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
          ),
        ),
      ]),
      Session: v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should be passed both ways in challenge-response calls to the service. If the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
      ChallengeParameters: v.intersect([
        ChallengeParametersTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The challenge parameters. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.',
          ),
        ),
      ]),
      AuthenticationResult: v.intersect([
        AuthenticationResultTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result returned by the server in response to the request to respond to the authentication challenge.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response to respond to the authentication challenge.'),
)

export type RespondToAuthChallengeResponse = v.InferOutput<
  typeof RespondToAuthChallengeResponseSchema
>

export const RespondToAuthChallengeRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The app client ID.')),
    ]),
    ChallengeName: v.intersect([
      ChallengeNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The challenge name. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html">InitiateAuth</a>.</p> <p> <code>ADMIN_NO_SRP_AUTH</code> isn\'t a valid value.</p>',
        ),
      ),
    ]),
    Session: v.optional(
      v.intersect([
        SessionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session that should be passed both ways in challenge-response calls to the service. If <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.',
          ),
        ),
      ]),
    ),
    ChallengeResponses: v.optional(
      v.intersect([
        ChallengeResponsesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <note> <p> <code>SECRET_HASH</code> (if app client is configured with client secret) applies to all of the inputs that follow (including <code>SOFTWARE_TOKEN_MFA</code>).</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>.</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when you sign in with a remembered device.</p> </note> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>InitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren\'t required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can\'t modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>SOFTWARE_TOKEN_MFA</code>: <code>USERNAME</code> and <code>SOFTWARE_TOKEN_MFA_CODE</code> are required attributes.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code> requires <code>USERNAME</code>, <code>DEVICE_KEY</code>, <code>SRP_A</code> (and <code>SECRET_HASH</code>).</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code> requires everything that <code>PASSWORD_VERIFIER</code> requires, plus <code>DEVICE_KEY</code>.</p> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>For more information about <code>SECRET_HASH</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/signing-up-users-in-your-app.html#cognito-user-pools-computing-secret-hash">Computing secret hash values</a>. For information about <code>DEVICE_KEY</code>, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-device-tracking.html">Working with user devices in your user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>RespondToAuthChallenge</code> calls.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the RespondToAuthChallenge API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>post authentication</i>, <i>pre token generation</i>, <i>define auth challenge</i>, <i>create auth challenge</i>, and <i>verify auth challenge</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your RespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('The request to respond to an authentication challenge.'),
)

export type RespondToAuthChallengeRequest = v.InferOutput<
  typeof RespondToAuthChallengeRequestSchema
>

export const RevokeTokenResponseSchema = v.partial(v.object({}))

export type RevokeTokenResponse = v.InferOutput<typeof RevokeTokenResponseSchema>

export const RevokeTokenRequestSchema = v.object({
  Token: v.intersect([
    TokenModelTypeSchema,
    v.pipe(v.any(), v.description('The refresh token that you want to revoke.')),
  ]),
  ClientId: v.intersect([
    ClientIdTypeSchema,
    v.pipe(v.any(), v.description('The client ID for the token that you want to revoke.')),
  ]),
  ClientSecret: v.optional(
    v.intersect([
      ClientSecretTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The secret for the client ID. This is required only if the client ID has a secret.',
        ),
      ),
    ]),
  ),
})

export type RevokeTokenRequest = v.InferOutput<typeof RevokeTokenRequestSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const UnsupportedTokenTypeExceptionSchema = v.any()

export type UnsupportedTokenTypeException = v.InferOutput<
  typeof UnsupportedTokenTypeExceptionSchema
>

export const SetLogDeliveryConfigurationResponseSchema = v.partial(
  v.object({
    LogDeliveryConfiguration: v.intersect([
      LogDeliveryConfigurationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The detailed activity logging configuration that you applied to the requested user pool.',
        ),
      ),
    ]),
  }),
)

export type SetLogDeliveryConfigurationResponse = v.InferOutput<
  typeof SetLogDeliveryConfigurationResponseSchema
>

export const SetLogDeliveryConfigurationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the user pool where you want to configure detailed activity logging .',
      ),
    ),
  ]),
  LogConfigurations: v.intersect([
    LogConfigurationListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A collection of all of the detailed activity logging configurations for a user pool.',
      ),
    ),
  ]),
})

export type SetLogDeliveryConfigurationRequest = v.InferOutput<
  typeof SetLogDeliveryConfigurationRequestSchema
>

export const SetRiskConfigurationResponseSchema = v.object({
  RiskConfiguration: v.intersect([
    RiskConfigurationTypeSchema,
    v.pipe(v.any(), v.description('The risk configuration.')),
  ]),
})

export type SetRiskConfigurationResponse = v.InferOutput<typeof SetRiskConfigurationResponseSchema>

export const SetRiskConfigurationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID. ')),
  ]),
  ClientId: v.optional(
    v.intersect([
      ClientIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The app client ID. If <code>ClientId</code> is null, then the risk configuration is mapped to <code>userPoolId</code>. When the client ID is null, the same risk configuration is applied to all the clients in the userPool.</p> <p>Otherwise, <code>ClientId</code> is mapped to the client. When the client ID isn't null, the user pool configuration is overridden and the risk configuration for the client is used instead.</p>",
        ),
      ),
    ]),
  ),
  CompromisedCredentialsRiskConfiguration: v.optional(
    v.intersect([
      CompromisedCredentialsRiskConfigurationTypeSchema,
      v.pipe(v.any(), v.description('The compromised credentials risk configuration.')),
    ]),
  ),
  AccountTakeoverRiskConfiguration: v.optional(
    v.intersect([
      AccountTakeoverRiskConfigurationTypeSchema,
      v.pipe(v.any(), v.description('The account takeover risk configuration.')),
    ]),
  ),
  RiskExceptionConfiguration: v.optional(
    v.intersect([
      RiskExceptionConfigurationTypeSchema,
      v.pipe(v.any(), v.description('The configuration to override the risk decision.')),
    ]),
  ),
})

export type SetRiskConfigurationRequest = v.InferOutput<typeof SetRiskConfigurationRequestSchema>

export const SetUICustomizationResponseSchema = v.object({
  UICustomization: v.intersect([
    UICustomizationTypeSchema,
    v.pipe(v.any(), v.description('The UI customization information.')),
  ]),
})

export type SetUICustomizationResponse = v.InferOutput<typeof SetUICustomizationResponseSchema>

export const ImageFileTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(131072))

export type ImageFileType = v.InferOutput<typeof ImageFileTypeSchema>

export const SetUICustomizationRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  ClientId: v.optional(
    v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The client ID for the client app.')),
    ]),
  ),
  CSS: v.optional(
    v.intersect([
      CSSTypeSchema,
      v.pipe(v.any(), v.description('The CSS values in the UI customization.')),
    ]),
  ),
  ImageFile: v.optional(
    v.intersect([
      ImageFileTypeSchema,
      v.pipe(v.any(), v.description('The uploaded logo image for the UI customization.')),
    ]),
  ),
})

export type SetUICustomizationRequest = v.InferOutput<typeof SetUICustomizationRequestSchema>

export const SetUserMFAPreferenceResponseSchema = v.partial(v.object({}))

export type SetUserMFAPreferenceResponse = v.InferOutput<typeof SetUserMFAPreferenceResponseSchema>

export const SetUserMFAPreferenceRequestSchema = v.object({
  SMSMfaSettings: v.optional(
    v.intersect([
      SMSMfaSettingsTypeSchema,
      v.pipe(
        v.any(),
        v.description('The SMS text message multi-factor authentication (MFA) settings.'),
      ),
    ]),
  ),
  SoftwareTokenMfaSettings: v.optional(
    v.intersect([
      SoftwareTokenMfaSettingsTypeSchema,
      v.pipe(
        v.any(),
        v.description('The time-based one-time password (TOTP) software token MFA settings.'),
      ),
    ]),
  ),
  AccessToken: v.intersect([
    TokenModelTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A valid access token that Amazon Cognito issued to the user whose MFA preference you want to set.',
      ),
    ),
  ]),
})

export type SetUserMFAPreferenceRequest = v.InferOutput<typeof SetUserMFAPreferenceRequestSchema>

export const SetUserPoolMfaConfigResponseSchema = v.partial(
  v.object({
    SmsMfaConfiguration: v.intersect([
      SmsMfaConfigTypeSchema,
      v.pipe(v.any(), v.description('The SMS text message MFA configuration.')),
    ]),
    SoftwareTokenMfaConfiguration: v.intersect([
      SoftwareTokenMfaConfigTypeSchema,
      v.pipe(v.any(), v.description('The software token MFA configuration.')),
    ]),
    MfaConfiguration: v.intersect([
      UserPoolMfaTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The MFA configuration. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor enabled.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type SetUserPoolMfaConfigResponse = v.InferOutput<typeof SetUserPoolMfaConfigResponseSchema>

export const SetUserPoolMfaConfigRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  SmsMfaConfiguration: v.optional(
    v.intersect([
      SmsMfaConfigTypeSchema,
      v.pipe(v.any(), v.description('The SMS text message MFA configuration.')),
    ]),
  ),
  SoftwareTokenMfaConfiguration: v.optional(
    v.intersect([
      SoftwareTokenMfaConfigTypeSchema,
      v.pipe(v.any(), v.description('The software token MFA configuration.')),
    ]),
  ),
  MfaConfiguration: v.optional(
    v.intersect([
      UserPoolMfaTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The MFA configuration. If you set the MfaConfiguration value to ‘ON’, only users who have set up an MFA factor can sign in. To learn more, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html">Adding Multi-Factor Authentication (MFA) to a user pool</a>. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won\'t be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type SetUserPoolMfaConfigRequest = v.InferOutput<typeof SetUserPoolMfaConfigRequestSchema>

export const SetUserSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response from the server for a set user settings request.'),
)

export type SetUserSettingsResponse = v.InferOutput<typeof SetUserSettingsResponseSchema>

export const SetUserSettingsRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose user settings you want to configure.',
        ),
      ),
    ]),
    MFAOptions: v.intersect([
      MFAOptionListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter only to set an SMS configuration that uses SMS for delivery.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to set user settings.'),
)

export type SetUserSettingsRequest = v.InferOutput<typeof SetUserSettingsRequestSchema>

export const SignUpResponseSchema = v.pipe(
  v.object({
    UserConfirmed: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A response from the server indicating that a user registration has been confirmed.',
        ),
      ),
    ]),
    CodeDeliveryDetails: v.optional(
      v.intersect([
        CodeDeliveryDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code delivery details returned by the server response to the user registration request.',
          ),
        ),
      ]),
    ),
    UserSub: v.intersect([
      StringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The UUID of the authenticated user. This isn't the same as <code>username</code>.",
        ),
      ),
    ]),
  }),
  v.description('The response from the server for a registration request.'),
)

export type SignUpResponse = v.InferOutput<typeof SignUpResponseSchema>

export const SignUpRequestSchema = v.pipe(
  v.object({
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
    ]),
    SecretHash: v.optional(
      v.intersect([
        SecretHashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.',
          ),
        ),
      ]),
    ),
    Username: v.intersect([
      UsernameTypeSchema,
      v.pipe(v.any(), v.description('The user name of the user you want to register.')),
    ]),
    Password: v.intersect([
      PasswordTypeSchema,
      v.pipe(v.any(), v.description('The password of the user you want to register.')),
    ]),
    UserAttributes: v.optional(
      v.intersect([
        AttributeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>',
          ),
        ),
      ]),
    ),
    ValidationData: v.optional(
      v.intersect([
        AttributeListTypeSchema,
        v.pipe(v.any(), v.description('The validation data in the request to register a user.')),
      ]),
    ),
    AnalyticsMetadata: v.optional(
      v.intersect([
        AnalyticsMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>SignUp</code> calls.',
          ),
        ),
      ]),
    ),
    UserContextData: v.optional(
      v.intersect([
        UserContextDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.',
          ),
        ),
      ]),
    ),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the SignUp API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>post confirmation</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your SignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to register a user.'),
)

export type SignUpRequest = v.InferOutput<typeof SignUpRequestSchema>

export const StartUserImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserImportJob: v.intersect([
        UserImportJobTypeSchema,
        v.pipe(v.any(), v.description('The job object that represents the user import job.')),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to start the user import job.',
  ),
)

export type StartUserImportJobResponse = v.InferOutput<typeof StartUserImportJobResponseSchema>

export const StartUserImportJobRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are being imported into.'),
      ),
    ]),
    JobId: v.intersect([
      UserImportJobIdTypeSchema,
      v.pipe(v.any(), v.description('The job ID for the user import job.')),
    ]),
  }),
  v.description('Represents the request to start the user import job.'),
)

export type StartUserImportJobRequest = v.InferOutput<typeof StartUserImportJobRequestSchema>

export const StopUserImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserImportJob: v.intersect([
        UserImportJobTypeSchema,
        v.pipe(v.any(), v.description('The job object that represents the user import job.')),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to stop the user import job.',
  ),
)

export type StopUserImportJobResponse = v.InferOutput<typeof StopUserImportJobResponseSchema>

export const StopUserImportJobRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The user pool ID for the user pool that the users are being imported into.'),
      ),
    ]),
    JobId: v.intersect([
      UserImportJobIdTypeSchema,
      v.pipe(v.any(), v.description('The job ID for the user import job.')),
    ]),
  }),
  v.description('Represents the request to stop the user import job.'),
)

export type StopUserImportJobRequest = v.InferOutput<typeof StopUserImportJobRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the user pool to assign the tags to.'),
    ),
  ]),
  Tags: v.intersect([
    UserPoolTagsTypeSchema,
    v.pipe(v.any(), v.description('The tags to assign to the user pool.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeysType = v.InferOutput<typeof TagKeysTypeSchema>

export const UserPoolTagsListTypeSchema = v.array(TagKeysTypeSchema)

export type UserPoolTagsListType = v.InferOutput<typeof UserPoolTagsListTypeSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    UserPoolTagsListTypeSchema,
    v.pipe(v.any(), v.description('The keys of the tags to remove from the user pool.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAuthEventFeedbackResponseSchema = v.partial(v.object({}))

export type UpdateAuthEventFeedbackResponse = v.InferOutput<
  typeof UpdateAuthEventFeedbackResponseSchema
>

export const UpdateAuthEventFeedbackRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The user pool username.')),
  ]),
  EventId: v.intersect([EventIdTypeSchema, v.pipe(v.any(), v.description('The event ID.'))]),
  FeedbackToken: v.intersect([
    TokenModelTypeSchema,
    v.pipe(v.any(), v.description('The feedback token.')),
  ]),
  FeedbackValue: v.intersect([
    FeedbackValueTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "The authentication event feedback value. When you provide a <code>FeedbackValue</code> value of <code>valid</code>, you tell Amazon Cognito that you trust a user session where Amazon Cognito has evaluated some level of risk. When you provide a <code>FeedbackValue</code> value of <code>invalid</code>, you tell Amazon Cognito that you don't trust a user session, or you don't believe that Amazon Cognito evaluated a high-enough risk level.",
      ),
    ),
  ]),
})

export type UpdateAuthEventFeedbackRequest = v.InferOutput<
  typeof UpdateAuthEventFeedbackRequestSchema
>

export const UpdateDeviceStatusResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response to the request to update the device status.'),
)

export type UpdateDeviceStatusResponse = v.InferOutput<typeof UpdateDeviceStatusResponseSchema>

export const UpdateDeviceStatusRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose device status you want to update.',
        ),
      ),
    ]),
    DeviceKey: v.intersect([
      DeviceKeyTypeSchema,
      v.pipe(v.any(), v.description('The device key.')),
    ]),
    DeviceRememberedStatus: v.optional(
      v.intersect([
        DeviceRememberedStatusTypeSchema,
        v.pipe(v.any(), v.description('The status of whether a device is remembered.')),
      ]),
    ),
  }),
  v.description('Represents the request to update the device status.'),
)

export type UpdateDeviceStatusRequest = v.InferOutput<typeof UpdateDeviceStatusRequestSchema>

export const UpdateGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupTypeSchema,
      v.pipe(v.any(), v.description('The group object for the group.')),
    ]),
  }),
)

export type UpdateGroupResponse = v.InferOutput<typeof UpdateGroupResponseSchema>

export const UpdateGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the group.')),
  ]),
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionTypeSchema,
      v.pipe(v.any(), v.description('A string containing the new description of the group.')),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new role Amazon Resource Name (ARN) for the group. This is used for setting the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims in the token.',
        ),
      ),
    ]),
  ),
  Precedence: v.optional(
    v.intersect([
      PrecedenceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new precedence value for the group. For more information about this parameter, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_CreateGroup.html">CreateGroup</a>.',
        ),
      ),
    ]),
  ),
})

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateIdentityProviderResponseSchema = v.object({
  IdentityProvider: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The identity provider details.')),
  ]),
})

export type UpdateIdentityProviderResponse = v.InferOutput<
  typeof UpdateIdentityProviderResponseSchema
>

export const UpdateIdentityProviderRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID.')),
  ]),
  ProviderName: v.intersect([
    ProviderNameTypeSchema,
    v.pipe(v.any(), v.description('The IdP name.')),
  ]),
  ProviderDetails: v.optional(
    v.intersect([
      ProviderDetailsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IdP details to be updated, such as <code>MetadataURL</code> and <code>MetadataFile</code>.',
        ),
      ),
    ]),
  ),
  AttributeMapping: v.optional(
    v.intersect([
      AttributeMappingTypeSchema,
      v.pipe(v.any(), v.description('The IdP attribute mapping to be changed.')),
    ]),
  ),
  IdpIdentifiers: v.optional(
    v.intersect([
      IdpIdentifiersListTypeSchema,
      v.pipe(v.any(), v.description('A list of IdP identifiers.')),
    ]),
  ),
})

export type UpdateIdentityProviderRequest = v.InferOutput<
  typeof UpdateIdentityProviderRequestSchema
>

export const UpdateResourceServerResponseSchema = v.object({
  ResourceServer: v.intersect([
    ResourceServerTypeSchema,
    v.pipe(v.any(), v.description('The resource server.')),
  ]),
})

export type UpdateResourceServerResponse = v.InferOutput<typeof UpdateResourceServerResponseSchema>

export const UpdateResourceServerRequestSchema = v.object({
  UserPoolId: v.intersect([
    UserPoolIdTypeSchema,
    v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
  ]),
  Identifier: v.intersect([
    ResourceServerIdentifierTypeSchema,
    v.pipe(v.any(), v.description('The identifier for the resource server.')),
  ]),
  Name: v.intersect([
    ResourceServerNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the resource server.')),
  ]),
  Scopes: v.optional(
    v.intersect([
      ResourceServerScopeListTypeSchema,
      v.pipe(v.any(), v.description('The scope values to be set for the resource server.')),
    ]),
  ),
})

export type UpdateResourceServerRequest = v.InferOutput<typeof UpdateResourceServerRequestSchema>

export const CodeDeliveryDetailsListTypeSchema = v.array(CodeDeliveryDetailsTypeSchema)

export type CodeDeliveryDetailsListType = v.InferOutput<typeof CodeDeliveryDetailsListTypeSchema>

export const UpdateUserAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeDeliveryDetailsList: v.intersect([
        CodeDeliveryDetailsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code delivery details list from the server for the request to update user attributes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server for the request to update user attributes.',
  ),
)

export type UpdateUserAttributesResponse = v.InferOutput<typeof UpdateUserAttributesResponseSchema>

export const UpdateUserAttributesRequestSchema = v.pipe(
  v.object({
    UserAttributes: v.intersect([
      AttributeListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If you have set an attribute to require verification before Amazon Cognito updates its value, this request doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p>',
        ),
      ),
    ]),
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose user attributes you want to update.',
        ),
      ),
    ]),
    ClientMetadata: v.optional(
      v.intersect([
        ClientMetadataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action initiates. </p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the UpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your UpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to update user attributes.'),
)

export type UpdateUserAttributesRequest = v.InferOutput<typeof UpdateUserAttributesRequestSchema>

export const UpdateUserPoolResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Represents the response from the server when you make a request to update the user pool.',
  ),
)

export type UpdateUserPoolResponse = v.InferOutput<typeof UpdateUserPoolResponseSchema>

export const UpdateUserPoolRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(v.any(), v.description('The user pool ID for the user pool you want to update.')),
    ]),
    Policies: v.optional(
      v.intersect([
        UserPoolPolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description('A container with the policies you want to update in a user pool.'),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        DeletionProtectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>',
          ),
        ),
      ]),
    ),
    LambdaConfig: v.optional(
      v.intersect([
        LambdaConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lambda configuration information from the request to update the user pool.',
          ),
        ),
      ]),
    ),
    AutoVerifiedAttributes: v.optional(
      v.intersect([
        VerifiedAttributesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes that are automatically verified when Amazon Cognito requests to update user pools.',
          ),
        ),
      ]),
    ),
    SmsVerificationMessage: v.optional(
      v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    EmailVerificationMessage: v.optional(
      v.intersect([
        EmailVerificationMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    EmailVerificationSubject: v.optional(
      v.intersect([
        EmailVerificationSubjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is no longer used. See <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html">VerificationMessageTemplateType</a>.',
          ),
        ),
      ]),
    ),
    VerificationMessageTemplate: v.optional(
      v.intersect([
        VerificationMessageTemplateTypeSchema,
        v.pipe(v.any(), v.description('The template for verification messages.')),
      ]),
    ),
    SmsAuthenticationMessage: v.optional(
      v.intersect([
        SmsVerificationMessageTypeSchema,
        v.pipe(v.any(), v.description('The contents of the SMS authentication message.')),
      ]),
    ),
    UserAttributeUpdateSettings: v.optional(
      v.intersect([
        UserAttributeUpdateSettingsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users\' email address and phone number attributes. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates"> Verifying updates to email addresses and phone numbers</a>.',
          ),
        ),
      ]),
    ),
    MfaConfiguration: v.optional(
      v.intersect([
        UserPoolMfaTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Possible values include:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren\'t required and can\'t be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify ON when you\'re initially creating a user pool. You can use the <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserPoolMfaConfig.html">SetUserPoolMfaConfig</a> API operation to turn MFA "ON" for existing user pools. </p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DeviceConfiguration: v.optional(
      v.intersect([
        DeviceConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>',
          ),
        ),
      ]),
    ),
    EmailConfiguration: v.optional(
      v.intersect([
        EmailConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for email invitation and verification messages from your user pool.',
          ),
        ),
      ]),
    ),
    SmsConfiguration: v.optional(
      v.intersect([
        SmsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.',
          ),
        ),
      ]),
    ),
    UserPoolTags: v.optional(
      v.intersect([
        UserPoolTagsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.',
          ),
        ),
      ]),
    ),
    AdminCreateUserConfig: v.optional(
      v.intersect([
        AdminCreateUserConfigTypeSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for <code>AdminCreateUser</code> requests.'),
        ),
      ]),
    ),
    UserPoolAddOns: v.optional(
      v.intersect([
        UserPoolAddOnsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>User pool add-ons. Contains settings for activation of advanced security features. To log user security information but take no action, set to <code>AUDIT</code>. To configure automatic security responses to risky traffic to your user pool, set to <code>ENFORCED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html">Adding advanced security to a user pool</a>.</p>',
          ),
        ),
      ]),
    ),
    AccountRecoverySetting: v.optional(
      v.intersect([
        AccountRecoverySettingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to update the user pool.'),
)

export type UpdateUserPoolRequest = v.InferOutput<typeof UpdateUserPoolRequestSchema>

export const UpdateUserPoolClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserPoolClient: v.intersect([
        UserPoolClientTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user pool client value from the response from the server when you request to update the user pool client.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server to the request to update the user pool client.',
  ),
)

export type UpdateUserPoolClientResponse = v.InferOutput<typeof UpdateUserPoolClientResponseSchema>

export const UpdateUserPoolClientRequestSchema = v.pipe(
  v.object({
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user pool ID for the user pool where you want to update the user pool client.',
        ),
      ),
    ]),
    ClientId: v.intersect([
      ClientIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the client associated with the user pool.')),
    ]),
    ClientName: v.optional(
      v.intersect([
        ClientNameTypeSchema,
        v.pipe(v.any(), v.description('The client name from the update user pool client request.')),
      ]),
    ),
    RefreshTokenValidity: v.optional(
      v.intersect([
        RefreshTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
          ),
        ),
      ]),
    ),
    AccessTokenValidity: v.optional(
      v.intersect([
        AccessTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
          ),
        ),
      ]),
    ),
    IdTokenValidity: v.optional(
      v.intersect([
        IdTokenValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>IdTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
          ),
        ),
      ]),
    ),
    TokenValidityUnits: v.optional(
      v.intersect([
        TokenValidityUnitsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time units you use when you set the duration of ID, access, and refresh tokens. The default unit for RefreshToken is days, and the default for ID and access tokens is hours.',
          ),
        ),
      ]),
    ),
    ReadAttributes: v.optional(
      v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(v.any(), v.description('The read-only attributes of the user pool.')),
      ]),
    ),
    WriteAttributes: v.optional(
      v.intersect([
        ClientPermissionListTypeSchema,
        v.pipe(v.any(), v.description('The writeable attributes of the user pool.')),
      ]),
    ),
    ExplicitAuthFlows: v.optional(
      v.intersect([
        ExplicitAuthFlowsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
          ),
        ),
      ]),
    ),
    SupportedIdentityProviders: v.optional(
      v.intersect([
        SupportedIdentityProvidersListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.',
          ),
        ),
      ]),
    ),
    CallbackURLs: v.optional(
      v.intersect([
        CallbackURLsListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
          ),
        ),
      ]),
    ),
    LogoutURLs: v.optional(
      v.intersect([
        LogoutURLsListTypeSchema,
        v.pipe(v.any(), v.description('A list of allowed logout URLs for the IdPs.')),
      ]),
    ),
    DefaultRedirectURI: v.optional(
      v.intersect([
        RedirectUrlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href="https://tools.ietf.org/html/rfc6749#section-3.1.2">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for <code>http://localhost</code> for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>',
          ),
        ),
      ]),
    ),
    AllowedOAuthFlows: v.optional(
      v.intersect([
        OAuthFlowsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    AllowedOAuthScopes: v.optional(
      v.intersect([
        ScopeListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.',
          ),
        ),
      ]),
    ),
    AllowedOAuthFlowsUserPoolClient: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Set to <code>true</code> to use OAuth 2.0 features in your user pool app client.</p> <p> <code>AllowedOAuthFlowsUserPoolClient</code> must be <code>true</code> before you can configure the following features in your app client.</p> <ul> <li> <p> <code>CallBackURLs</code>: Callback URLs.</p> </li> <li> <p> <code>LogoutURLs</code>: Sign-out redirect URLs.</p> </li> <li> <p> <code>AllowedOAuthScopes</code>: OAuth 2.0 scopes.</p> </li> <li> <p> <code>AllowedOAuthFlows</code>: Support for authorization code, implicit, and client credentials OAuth 2.0 grants.</p> </li> </ul> <p>To use OAuth 2.0 features, configure one of these features in the Amazon Cognito console or set <code>AllowedOAuthFlowsUserPoolClient</code> to <code>true</code> in a <code>CreateUserPoolClient</code> or <code>UpdateUserPoolClient</code> API request. If you don't set a value for <code>AllowedOAuthFlowsUserPoolClient</code> in a request with the CLI or SDKs, it defaults to <code>false</code>.</p>",
          ),
        ),
      ]),
    ),
    AnalyticsConfiguration: v.optional(
      v.intersect([
        AnalyticsConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for this user pool.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
          ),
        ),
      ]),
    ),
    PreventUserExistenceErrors: v.optional(
      v.intersect([
        PreventUserExistenceErrorTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    EnableTokenRevocation: v.optional(
      v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Activates or deactivates token revocation. For more information about revoking tokens, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html">RevokeToken</a>.',
          ),
        ),
      ]),
    ),
    EnablePropagateAdditionalUserContextData: v.optional(
      v.intersect([
        WrappedBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can\'t send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.',
          ),
        ),
      ]),
    ),
    AuthSessionValidity: v.optional(
      v.intersect([
        AuthSessionValidityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to update the user pool client.'),
)

export type UpdateUserPoolClientRequest = v.InferOutput<typeof UpdateUserPoolClientRequestSchema>

export const UpdateUserPoolDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      CloudFrontDomain: v.intersect([
        DomainTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon CloudFront endpoint that Amazon Cognito set up when you added the custom domain to your user pool.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The UpdateUserPoolDomain response output.'),
)

export type UpdateUserPoolDomainResponse = v.InferOutput<typeof UpdateUserPoolDomainResponseSchema>

export const UpdateUserPoolDomainRequestSchema = v.pipe(
  v.object({
    Domain: v.intersect([
      DomainTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The domain name for the custom domain that hosts the sign-up and sign-in pages for your application. One example might be <code>auth.example.com</code>. </p> <p>This string can include only lowercase letters, numbers, and hyphens. Don't use a hyphen for the first or last character. Use periods to separate subdomain names.</p>",
        ),
      ),
    ]),
    UserPoolId: v.intersect([
      UserPoolIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the user pool that is associated with the custom domain whose certificate you're updating.",
        ),
      ),
    ]),
    CustomDomainConfig: v.intersect([
      CustomDomainConfigTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for a custom domain that hosts the sign-up and sign-in pages for your application. Use this object to specify an SSL certificate that is managed by ACM.',
        ),
      ),
    ]),
  }),
  v.description('The UpdateUserPoolDomain request input.'),
)

export type UpdateUserPoolDomainRequest = v.InferOutput<typeof UpdateUserPoolDomainRequestSchema>

export const VerifySoftwareTokenResponseTypeSchema = v.picklist(['SUCCESS', 'ERROR'])

export type VerifySoftwareTokenResponseType = v.InferOutput<
  typeof VerifySoftwareTokenResponseTypeSchema
>

export const VerifySoftwareTokenResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      VerifySoftwareTokenResponseTypeSchema,
      v.pipe(v.any(), v.description('The status of the verify software token.')),
    ]),
    Session: v.intersect([
      SessionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session that should be passed both ways in challenge-response calls to the service.',
        ),
      ),
    ]),
  }),
)

export type VerifySoftwareTokenResponse = v.InferOutput<typeof VerifySoftwareTokenResponseSchema>

export const SoftwareTokenMFAUserCodeTypeSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]+/),
  v.codePoints(6),
)

export type SoftwareTokenMFAUserCodeType = v.InferOutput<typeof SoftwareTokenMFAUserCodeTypeSchema>

export const VerifySoftwareTokenRequestSchema = v.object({
  AccessToken: v.optional(
    v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose software token you want to verify.',
        ),
      ),
    ]),
  ),
  Session: v.optional(
    v.intersect([
      SessionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session that should be passed both ways in challenge-response calls to the service.',
        ),
      ),
    ]),
  ),
  UserCode: v.intersect([
    SoftwareTokenMFAUserCodeTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The one- time password computed using the secret code returned by <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AssociateSoftwareToken.html">AssociateSoftwareToken</a>.',
      ),
    ),
  ]),
  FriendlyDeviceName: v.optional(
    v.intersect([StringTypeSchema, v.pipe(v.any(), v.description('The friendly device name.'))]),
  ),
})

export type VerifySoftwareTokenRequest = v.InferOutput<typeof VerifySoftwareTokenRequestSchema>

export const EnableSoftwareTokenMFAExceptionSchema = v.any()

export type EnableSoftwareTokenMFAException = v.InferOutput<
  typeof EnableSoftwareTokenMFAExceptionSchema
>

export const VerifyUserAttributeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A container representing the response from the server from the request to verify user attributes.',
  ),
)

export type VerifyUserAttributeResponse = v.InferOutput<typeof VerifyUserAttributeResponseSchema>

export const VerifyUserAttributeRequestSchema = v.pipe(
  v.object({
    AccessToken: v.intersect([
      TokenModelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A valid access token that Amazon Cognito issued to the user whose user attributes you want to verify.',
        ),
      ),
    ]),
    AttributeName: v.intersect([
      AttributeNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The attribute name in the request to verify user attributes.'),
      ),
    ]),
    Code: v.intersect([
      ConfirmationCodeTypeSchema,
      v.pipe(
        v.any(),
        v.description('The verification code in the request to verify user attributes.'),
      ),
    ]),
  }),
  v.description('Represents the request to verify user attributes.'),
)

export type VerifyUserAttributeRequest = v.InferOutput<typeof VerifyUserAttributeRequestSchema>

export const AttributeMappingKeyTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type AttributeMappingKeyType = v.InferOutput<typeof AttributeMappingKeyTypeSchema>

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

export const postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AddCustomAttributes'),
    }),
    json: AddCustomAttributesRequestSchema,
    response: AddCustomAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminAddUserToGroup'),
    }),
    json: AdminAddUserToGroupRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminConfirmSignUp'),
    }),
    json: AdminConfirmSignUpRequestSchema,
    response: AdminConfirmSignUpResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminCreateUser'),
  }),
  json: AdminCreateUserRequestSchema,
  response: AdminCreateUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminDeleteUser'),
  }),
  json: AdminDeleteUserRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminDeleteUserAttributes'),
    }),
    json: AdminDeleteUserAttributesRequestSchema,
    response: AdminDeleteUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminDisableProviderForUser'),
    }),
    json: AdminDisableProviderForUserRequestSchema,
    response: AdminDisableProviderForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminDisableUser'),
    }),
    json: AdminDisableUserRequestSchema,
    response: AdminDisableUserResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminEnableUser'),
  }),
  json: AdminEnableUserRequestSchema,
  response: AdminEnableUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminForgetDevice'),
    }),
    json: AdminForgetDeviceRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminGetDevice'),
  }),
  json: AdminGetDeviceRequestSchema,
  response: AdminGetDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminGetUser'),
  }),
  json: AdminGetUserRequestSchema,
  response: AdminGetUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminInitiateAuth'),
    }),
    json: AdminInitiateAuthRequestSchema,
    response: AdminInitiateAuthResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminLinkProviderForUser'),
    }),
    json: AdminLinkProviderForUserRequestSchema,
    response: AdminLinkProviderForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminListDevices'),
    }),
    json: AdminListDevicesRequestSchema,
    response: AdminListDevicesResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserHandler =
  defineHandler({
    query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminListGroupsForUser'),
    }),
    json: AdminListGroupsForUserRequestSchema,
    response: AdminListGroupsForUserResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminListUserAuthEvents'),
    }),
    json: AdminListUserAuthEventsRequestSchema,
    response: AdminListUserAuthEventsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'),
    }),
    json: AdminRemoveUserFromGroupRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminResetUserPassword'),
    }),
    json: AdminResetUserPasswordRequestSchema,
    response: AdminResetUserPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge'),
    }),
    json: AdminRespondToAuthChallengeRequestSchema,
    response: AdminRespondToAuthChallengeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminSetUserMFAPreference'),
    }),
    json: AdminSetUserMFAPreferenceRequestSchema,
    response: AdminSetUserMFAPreferenceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminSetUserPassword'),
    }),
    json: AdminSetUserPasswordRequestSchema,
    response: AdminSetUserPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminSetUserSettings'),
    }),
    json: AdminSetUserSettingsRequestSchema,
    response: AdminSetUserSettingsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback'),
    }),
    json: AdminUpdateAuthEventFeedbackRequestSchema,
    response: AdminUpdateAuthEventFeedbackResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus'),
    }),
    json: AdminUpdateDeviceStatusRequestSchema,
    response: AdminUpdateDeviceStatusResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminUpdateUserAttributes'),
    }),
    json: AdminUpdateUserAttributesRequestSchema,
    response: AdminUpdateUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AdminUserGlobalSignOut'),
    }),
    json: AdminUserGlobalSignOutRequestSchema,
    response: AdminUserGlobalSignOutResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.AssociateSoftwareToken'),
    }),
    json: AssociateSoftwareTokenRequestSchema,
    response: AssociateSoftwareTokenResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ChangePassword'),
  }),
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
  }),
  json: ConfirmDeviceRequestSchema,
  response: ConfirmDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ConfirmForgotPassword'),
    }),
    json: ConfirmForgotPasswordRequestSchema,
    response: ConfirmForgotPasswordResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ConfirmSignUp'),
  }),
  json: ConfirmSignUpRequestSchema,
  response: ConfirmSignUpResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateGroup'),
  }),
  json: CreateGroupRequestSchema,
  response: CreateGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateIdentityProvider'),
    }),
    json: CreateIdentityProviderRequestSchema,
    response: CreateIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateResourceServer'),
    }),
    json: CreateResourceServerRequestSchema,
    response: CreateResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateUserImportJob'),
    }),
    json: CreateUserImportJobRequestSchema,
    response: CreateUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateUserPool'),
  }),
  json: CreateUserPoolRequestSchema,
  response: CreateUserPoolResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateUserPoolClient'),
    }),
    json: CreateUserPoolClientRequestSchema,
    response: CreateUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.CreateUserPoolDomain'),
    }),
    json: CreateUserPoolDomainRequestSchema,
    response: CreateUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteGroup'),
  }),
  json: DeleteGroupRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteIdentityProvider'),
    }),
    json: DeleteIdentityProviderRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteResourceServer'),
    }),
    json: DeleteResourceServerRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUserAttributes'),
    }),
    json: DeleteUserAttributesRequestSchema,
    response: DeleteUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUserPool'),
  }),
  json: DeleteUserPoolRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUserPoolClient'),
    }),
    json: DeleteUserPoolClientRequestSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUserPoolDomain'),
    }),
    json: DeleteUserPoolDomainRequestSchema,
    response: DeleteUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeIdentityProvider'),
    }),
    json: DescribeIdentityProviderRequestSchema,
    response: DescribeIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeResourceServer'),
    }),
    json: DescribeResourceServerRequestSchema,
    response: DescribeResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeRiskConfiguration'),
    }),
    json: DescribeRiskConfigurationRequestSchema,
    response: DescribeRiskConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeUserImportJob'),
    }),
    json: DescribeUserImportJobRequestSchema,
    response: DescribeUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeUserPool'),
    }),
    json: DescribeUserPoolRequestSchema,
    response: DescribeUserPoolResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeUserPoolClient'),
    }),
    json: DescribeUserPoolClientRequestSchema,
    response: DescribeUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DescribeUserPoolDomain'),
    }),
    json: DescribeUserPoolDomainRequestSchema,
    response: DescribeUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ForgetDevice'),
  }),
  json: ForgetDeviceRequestSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ForgotPassword'),
  }),
  json: ForgotPasswordRequestSchema,
  response: ForgotPasswordResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetCSVHeader'),
  }),
  json: GetCSVHeaderRequestSchema,
  response: GetCSVHeaderResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetGroup'),
  }),
  json: GetGroupRequestSchema,
  response: GetGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
      ),
    }),
    json: GetIdentityProviderByIdentifierRequestSchema,
    response: GetIdentityProviderByIdentifierResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration'),
    }),
    json: GetLogDeliveryConfigurationRequestSchema,
    response: GetLogDeliveryConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetSigningCertificate'),
    }),
    json: GetSigningCertificateRequestSchema,
    response: GetSigningCertificateResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetUICustomization'),
    }),
    json: GetUICustomizationRequestSchema,
    response: GetUICustomizationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetUser'),
  }),
  json: GetUserRequestSchema,
  response: GetUserResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
      ),
    }),
    json: GetUserAttributeVerificationCodeRequestSchema,
    response: GetUserAttributeVerificationCodeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetUserPoolMfaConfig'),
    }),
    json: GetUserPoolMfaConfigRequestSchema,
    response: GetUserPoolMfaConfigResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GlobalSignOut'),
  }),
  json: GlobalSignOutRequestSchema,
  response: GlobalSignOutResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.InitiateAuth'),
  }),
  json: InitiateAuthRequestSchema,
  response: InitiateAuthResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListDevicesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListDevices'),
  }),
  json: ListDevicesRequestSchema,
  response: ListDevicesResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListGroupsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListGroups'),
  }),
  json: ListGroupsRequestSchema,
  response: ListGroupsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListIdentityProviders'),
    }),
    json: ListIdentityProvidersRequestSchema,
    response: ListIdentityProvidersResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListResourceServers'),
    }),
    json: ListResourceServersRequestSchema,
    response: ListResourceServersResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListUserImportJobs'),
    }),
    json: ListUserImportJobsRequestSchema,
    response: ListUserImportJobsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListUserPoolClients'),
    }),
    json: ListUserPoolClientsRequestSchema,
    response: ListUserPoolClientsResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListUserPools'),
  }),
  json: ListUserPoolsRequestSchema,
  response: ListUserPoolsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), PaginationToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupHandler = defineHandler(
  {
    query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ListUsersInGroup'),
    }),
    json: ListUsersInGroupRequestSchema,
    response: ListUsersInGroupResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.ResendConfirmationCode'),
    }),
    json: ResendConfirmationCodeRequestSchema,
    response: ResendConfirmationCodeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.RespondToAuthChallenge'),
    }),
    json: RespondToAuthChallengeRequestSchema,
    response: RespondToAuthChallengeResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.RevokeToken'),
  }),
  json: RevokeTokenRequestSchema,
  response: RevokeTokenResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'),
    }),
    json: SetLogDeliveryConfigurationRequestSchema,
    response: SetLogDeliveryConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetRiskConfiguration'),
    }),
    json: SetRiskConfigurationRequestSchema,
    response: SetRiskConfigurationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetUICustomization'),
    }),
    json: SetUICustomizationRequestSchema,
    response: SetUICustomizationResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetUserMFAPreference'),
    }),
    json: SetUserMFAPreferenceRequestSchema,
    response: SetUserMFAPreferenceResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetUserPoolMfaConfig'),
    }),
    json: SetUserPoolMfaConfigRequestSchema,
    response: SetUserPoolMfaConfigResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SetUserSettings'),
  }),
  json: SetUserSettingsRequestSchema,
  response: SetUserSettingsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceSignUpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.SignUp'),
  }),
  json: SignUpRequestSchema,
  response: SignUpResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.StartUserImportJob'),
    }),
    json: StartUserImportJobRequestSchema,
    response: StartUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.StopUserImportJob'),
    }),
    json: StopUserImportJobRequestSchema,
    response: StopUserImportJobResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateAuthEventFeedback'),
    }),
    json: UpdateAuthEventFeedbackRequestSchema,
    response: UpdateAuthEventFeedbackResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateDeviceStatus'),
    }),
    json: UpdateDeviceStatusRequestSchema,
    response: UpdateDeviceStatusResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateGroup'),
  }),
  json: UpdateGroupRequestSchema,
  response: UpdateGroupResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateIdentityProvider'),
    }),
    json: UpdateIdentityProviderRequestSchema,
    response: UpdateIdentityProviderResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateResourceServer'),
    }),
    json: UpdateResourceServerRequestSchema,
    response: UpdateResourceServerResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateUserAttributes'),
    }),
    json: UpdateUserAttributesRequestSchema,
    response: UpdateUserAttributesResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateUserPool'),
  }),
  json: UpdateUserPoolRequestSchema,
  response: UpdateUserPoolResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateUserPoolClient'),
    }),
    json: UpdateUserPoolClientRequestSchema,
    response: UpdateUserPoolClientResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateUserPoolDomain'),
    }),
    json: UpdateUserPoolDomainRequestSchema,
    response: UpdateUserPoolDomainResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.VerifySoftwareToken'),
    }),
    json: VerifySoftwareTokenRequestSchema,
    response: VerifySoftwareTokenResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.VerifyUserAttribute'),
    }),
    json: VerifyUserAttributeRequestSchema,
    response: VerifyUserAttributeResponseSchema,
  })
