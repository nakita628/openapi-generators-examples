import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociatePhoneNumberWithUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociatePhoneNumberWithUserResponse' }),
)

export type AssociatePhoneNumberWithUserResponse = v.InferOutput<
  typeof AssociatePhoneNumberWithUserResponseSchema
>

export const UnauthorizedClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedClientException' }),
)

export type UnauthorizedClientException = v.InferOutput<typeof UnauthorizedClientExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottledClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ThrottledClientException' }),
)

export type ThrottledClientException = v.InferOutput<typeof ThrottledClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ServiceFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceFailureException' }),
)

export type ServiceFailureException = v.InferOutput<typeof ServiceFailureExceptionSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
    'BadRequest',
    'Conflict',
    'Forbidden',
    'NotFound',
    'PreconditionFailed',
    'ResourceLimitExceeded',
    'ServiceFailure',
    'AccessDenied',
    'ServiceUnavailable',
    'Throttled',
    'Throttling',
    'Unauthorized',
    'Unprocessable',
    'VoiceConnectorGroupAssociationsExist',
    'PhoneNumberAssociationsExist',
  ]),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const PhoneNumberErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumberId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The phone number ID for which the action failed.')),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description(
      'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumberError' }),
)

export type PhoneNumberError = v.InferOutput<typeof PhoneNumberErrorSchema>

export const PhoneNumberErrorListSchema = v.pipe(
  v.array(PhoneNumberErrorSchema),
  v.metadata({ ref: 'PhoneNumberErrorList' }),
)

export type PhoneNumberErrorList = v.InferOutput<typeof PhoneNumberErrorListSchema>

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociatePhoneNumbersWithVoiceConnectorResponse' }),
)

export type AssociatePhoneNumbersWithVoiceConnectorResponse = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema
>

export const E164PhoneNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
  v.metadata({ ref: 'E164PhoneNumber' }),
)

export type E164PhoneNumber = v.InferOutput<typeof E164PhoneNumberSchema>

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupResponse' }),
)

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponse = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema
>

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateSigninDelegateGroupsWithAccountResponse' }),
)

export type AssociateSigninDelegateGroupsWithAccountResponse = v.InferOutput<
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema
>

export const SigninDelegateGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The group name.')),
        ]),
      }),
    ),
    v.description(
      'An Active Directory (AD) group whose members are granted permission to act as delegates.',
    ),
  ),
  v.metadata({ ref: 'SigninDelegateGroup' }),
)

export type SigninDelegateGroup = v.InferOutput<typeof SigninDelegateGroupSchema>

export const ExternalUserIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExternalUserIdType' }),
)

export type ExternalUserIdType = v.InferOutput<typeof ExternalUserIdTypeSchema>

export const GuidStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/)),
  v.metadata({ ref: 'GuidString' }),
)

export type GuidString = v.InferOutput<typeof GuidStringSchema>

export const JoinTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/]+$/), v.minCodePoints(2), v.maxCodePoints(2048)),
  v.metadata({ ref: 'JoinTokenString' }),
)

export type JoinTokenString = v.InferOutput<typeof JoinTokenStringSchema>

export const AttendeeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExternalUserId: v.intersect([
          ExternalUserIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
            ),
          ),
        ]),
        AttendeeId: v.intersect([
          GuidStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime SDK attendee ID.')),
        ]),
        JoinToken: v.intersect([
          JoinTokenStringSchema,
          v.pipe(v.any(), v.description('The join token used by the Amazon Chime SDK attendee.')),
        ]),
      }),
    ),
    v.description(
      '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
    ),
  ),
  v.metadata({ ref: 'Attendee' }),
)

export type Attendee = v.InferOutput<typeof AttendeeSchema>

export const AttendeeListSchema = v.pipe(
  v.array(AttendeeSchema),
  v.metadata({ ref: 'AttendeeList' }),
)

export type AttendeeList = v.InferOutput<typeof AttendeeListSchema>

export const CreateAttendeeErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExternalUserId: v.intersect([
          ExternalUserIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description(
      'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
    ),
  ),
  v.metadata({ ref: 'CreateAttendeeError' }),
)

export type CreateAttendeeError = v.InferOutput<typeof CreateAttendeeErrorSchema>

export const BatchCreateAttendeeErrorListSchema = v.pipe(
  v.array(CreateAttendeeErrorSchema),
  v.metadata({ ref: 'BatchCreateAttendeeErrorList' }),
)

export type BatchCreateAttendeeErrorList = v.InferOutput<typeof BatchCreateAttendeeErrorListSchema>

export const BatchCreateAttendeeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attendees: v.intersect([
        AttendeeListSchema,
        v.pipe(
          v.any(),
          v.description('The attendee information, including attendees IDs and join tokens.'),
        ),
      ]),
      Errors: v.intersect([
        BatchCreateAttendeeErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreateAttendeeResponse' }),
)

export type BatchCreateAttendeeResponse = v.InferOutput<typeof BatchCreateAttendeeResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
    v.description('Describes a tag applied to a resource.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const AttendeeTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AttendeeTagList' }),
)

export type AttendeeTagList = v.InferOutput<typeof AttendeeTagListSchema>

export const CreateAttendeeRequestItemSchema = v.pipe(
  v.pipe(
    v.object({
      ExternalUserId: v.intersect([
        ExternalUserIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
      ]),
      Tags: v.optional(
        v.intersect([
          AttendeeTagListSchema,
          v.pipe(v.any(), v.description('The tag key-value pairs.')),
        ]),
      ),
    }),
    v.description(
      'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
    ),
  ),
  v.metadata({ ref: 'CreateAttendeeRequestItem' }),
)

export type CreateAttendeeRequestItem = v.InferOutput<typeof CreateAttendeeRequestItemSchema>

export const ResourceLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceLimitExceededException' }),
)

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const ChimeArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(5),
    v.maxCodePoints(1600),
  ),
  v.metadata({ ref: 'ChimeArn' }),
)

export type ChimeArn = v.InferOutput<typeof ChimeArnSchema>

export const ResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ResourceName' }),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN in an Identity.')),
        ]),
        Name: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name in an Identity.')),
        ]),
      }),
    ),
    v.description('The details of a user.'),
  ),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ChannelMembershipTypeSchema = v.pipe(
  v.picklist(['DEFAULT', 'HIDDEN']),
  v.metadata({ ref: 'ChannelMembershipType' }),
)

export type ChannelMembershipType = v.InferOutput<typeof ChannelMembershipTypeSchema>

export const MembersSchema = v.pipe(v.array(IdentitySchema), v.metadata({ ref: 'Members' }))

export type Members = v.InferOutput<typeof MembersSchema>

export const BatchChannelMembershipsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvitedBy: v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the member who invited another member.'),
          ),
        ]),
        Type: v.intersect([
          ChannelMembershipTypeSchema,
          v.pipe(v.any(), v.description('The membership types set for the channel users.')),
        ]),
        Members: v.intersect([
          MembersSchema,
          v.pipe(v.any(), v.description('The users successfully added to the request.')),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description("The ARN of the channel to which you're adding users.")),
        ]),
      }),
    ),
    v.description(
      'The membership information, including member ARNs, the channel ARN, and membership types.',
    ),
  ),
  v.metadata({ ref: 'BatchChannelMemberships' }),
)

export type BatchChannelMemberships = v.InferOutput<typeof BatchChannelMembershipsSchema>

export const BatchCreateChannelMembershipErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MemberArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description("The ARN of the member that the service couldn't add.")),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description('A list of failed member ARNs, error codes, and error messages.'),
  ),
  v.metadata({ ref: 'BatchCreateChannelMembershipError' }),
)

export type BatchCreateChannelMembershipError = v.InferOutput<
  typeof BatchCreateChannelMembershipErrorSchema
>

export const BatchCreateChannelMembershipErrorsSchema = v.pipe(
  v.array(BatchCreateChannelMembershipErrorSchema),
  v.metadata({ ref: 'BatchCreateChannelMembershipErrors' }),
)

export type BatchCreateChannelMembershipErrors = v.InferOutput<
  typeof BatchCreateChannelMembershipErrorsSchema
>

export const BatchCreateChannelMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      BatchChannelMemberships: v.intersect([
        BatchChannelMembershipsSchema,
        v.pipe(v.any(), v.description('The list of channel memberships in the response.')),
      ]),
      Errors: v.intersect([
        BatchCreateChannelMembershipErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the memberships in the request, a list of the memberships is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreateChannelMembershipResponse' }),
)

export type BatchCreateChannelMembershipResponse = v.InferOutput<
  typeof BatchCreateChannelMembershipResponseSchema
>

export const MemberErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MemberId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The member ID.')),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description('The list of errors returned when a member action results in an error.'),
  ),
  v.metadata({ ref: 'MemberError' }),
)

export type MemberError = v.InferOutput<typeof MemberErrorSchema>

export const MemberErrorListSchema = v.pipe(
  v.array(MemberErrorSchema),
  v.metadata({ ref: 'MemberErrorList' }),
)

export type MemberErrorList = v.InferOutput<typeof MemberErrorListSchema>

export const BatchCreateRoomMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        MemberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreateRoomMembershipResponse' }),
)

export type BatchCreateRoomMembershipResponse = v.InferOutput<
  typeof BatchCreateRoomMembershipResponseSchema
>

export const RoomMembershipRoleSchema = v.pipe(
  v.picklist(['Administrator', 'Member']),
  v.metadata({ ref: 'RoomMembershipRole' }),
)

export type RoomMembershipRole = v.InferOutput<typeof RoomMembershipRoleSchema>

export const MembershipItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MemberId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The member ID.')),
        ]),
        Role: v.intersect([
          RoomMembershipRoleSchema,
          v.pipe(v.any(), v.description('The member role.')),
        ]),
      }),
    ),
    v.description('Membership details, such as member ID and member role.'),
  ),
  v.metadata({ ref: 'MembershipItem' }),
)

export type MembershipItem = v.InferOutput<typeof MembershipItemSchema>

export const BatchDeletePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeletePhoneNumberResponse' }),
)

export type BatchDeletePhoneNumberResponse = v.InferOutput<
  typeof BatchDeletePhoneNumberResponseSchema
>

export const UserErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The user ID for which the action failed.')),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description(
      'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
    ),
  ),
  v.metadata({ ref: 'UserError' }),
)

export type UserError = v.InferOutput<typeof UserErrorSchema>

export const UserErrorListSchema = v.pipe(
  v.array(UserErrorSchema),
  v.metadata({ ref: 'UserErrorList' }),
)

export type UserErrorList = v.InferOutput<typeof UserErrorListSchema>

export const BatchSuspendUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserErrors: v.intersect([
        UserErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchSuspendUserResponse' }),
)

export type BatchSuspendUserResponse = v.InferOutput<typeof BatchSuspendUserResponseSchema>

export const BatchUnsuspendUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserErrors: v.intersect([
        UserErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchUnsuspendUserResponse' }),
)

export type BatchUnsuspendUserResponse = v.InferOutput<typeof BatchUnsuspendUserResponseSchema>

export const BatchUpdatePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchUpdatePhoneNumberResponse' }),
)

export type BatchUpdatePhoneNumberResponse = v.InferOutput<
  typeof BatchUpdatePhoneNumberResponseSchema
>

export const PhoneNumberProductTypeSchema = v.pipe(
  v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
  v.metadata({ ref: 'PhoneNumberProductType' }),
)

export type PhoneNumberProductType = v.InferOutput<typeof PhoneNumberProductTypeSchema>

export const CallingNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
  v.metadata({ ref: 'CallingName' }),
)

export type CallingName = v.InferOutput<typeof CallingNameSchema>

export const UpdatePhoneNumberRequestItemSchema = v.pipe(
  v.pipe(
    v.object({
      PhoneNumberId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The phone number ID to update.')),
      ]),
      ProductType: v.optional(
        v.intersect([
          PhoneNumberProductTypeSchema,
          v.pipe(v.any(), v.description('The product type to update.')),
        ]),
      ),
      CallingName: v.optional(
        v.intersect([
          CallingNameSchema,
          v.pipe(v.any(), v.description('The outbound calling name to update.')),
        ]),
      ),
    }),
    v.description(
      'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
    ),
  ),
  v.metadata({ ref: 'UpdatePhoneNumberRequestItem' }),
)

export type UpdatePhoneNumberRequestItem = v.InferOutput<typeof UpdatePhoneNumberRequestItemSchema>

export const BatchUpdateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserErrors: v.intersect([
        UserErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchUpdateUserResponse' }),
)

export type BatchUpdateUserResponse = v.InferOutput<typeof BatchUpdateUserResponseSchema>

export const LicenseSchema = v.pipe(
  v.picklist(['Basic', 'Plus', 'Pro', 'ProTrial']),
  v.metadata({ ref: 'License' }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const UserTypeSchema = v.pipe(
  v.picklist(['PrivateUser', 'SharedDevice']),
  v.metadata({ ref: 'UserType' }),
)

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const SensitiveStringSchema = v.pipe(v.string(), v.metadata({ ref: 'SensitiveString' }))

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const AlexaForBusinessMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IsAlexaForBusinessEnabled: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Starts or stops Alexa for Business.')),
        ]),
        AlexaForBusinessRoomArn: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The ARN of the room resource.')),
        ]),
      }),
    ),
    v.description(
      'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
    ),
  ),
  v.metadata({ ref: 'AlexaForBusinessMetadata' }),
)

export type AlexaForBusinessMetadata = v.InferOutput<typeof AlexaForBusinessMetadataSchema>

export const UpdateUserRequestItemSchema = v.pipe(
  v.pipe(
    v.object({
      UserId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The user ID.'))]),
      LicenseType: v.optional(
        v.intersect([LicenseSchema, v.pipe(v.any(), v.description('The user license type.'))]),
      ),
      UserType: v.optional(
        v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
      ),
      AlexaForBusinessMetadata: v.optional(
        v.intersect([
          AlexaForBusinessMetadataSchema,
          v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
        ]),
      ),
    }),
    v.description(
      'The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.',
    ),
  ),
  v.metadata({ ref: 'UpdateUserRequestItem' }),
)

export type UpdateUserRequestItem = v.InferOutput<typeof UpdateUserRequestItemSchema>

export const AccountTypeSchema = v.pipe(
  v.picklist(['Team', 'EnterpriseDirectory', 'EnterpriseLWA', 'EnterpriseOIDC']),
  v.metadata({ ref: 'AccountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const Iso8601TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Iso8601Timestamp' }),
)

export type Iso8601Timestamp = v.InferOutput<typeof Iso8601TimestampSchema>

export const LicenseListSchema = v.pipe(v.array(LicenseSchema), v.metadata({ ref: 'LicenseList' }))

export type LicenseList = v.InferOutput<typeof LicenseListSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['Suspended', 'Active']),
  v.metadata({ ref: 'AccountStatus' }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const SigninDelegateGroupListSchema = v.pipe(
  v.array(SigninDelegateGroupSchema),
  v.metadata({ ref: 'SigninDelegateGroupList' }),
)

export type SigninDelegateGroupList = v.InferOutput<typeof SigninDelegateGroupListSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.object({
      AwsAccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The AWS account ID.')),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account name.')),
      ]),
      AccountType: v.optional(
        v.intersect([
          AccountTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Chime account type. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
            ),
          ),
        ]),
      ),
      CreatedTimestamp: v.optional(
        v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Chime account creation timestamp, in ISO 8601 format.'),
          ),
        ]),
      ),
      DefaultLicense: v.optional(
        v.intersect([
          LicenseSchema,
          v.pipe(v.any(), v.description('The default license for the Amazon Chime account.')),
        ]),
      ),
      SupportedLicenses: v.optional(
        v.intersect([
          LicenseListSchema,
          v.pipe(v.any(), v.description('Supported licenses for the Amazon Chime account.')),
        ]),
      ),
      AccountStatus: v.optional(
        v.intersect([
          AccountStatusSchema,
          v.pipe(v.any(), v.description('The status of the account.')),
        ]),
      ),
      SigninDelegateGroups: v.optional(
        v.intersect([
          SigninDelegateGroupListSchema,
          v.pipe(
            v.any(),
            v.description('The sign-in delegate groups associated with the account.'),
          ),
        ]),
      ),
    }),
    v.description(
      'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
    ),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const CreateAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      Account: v.intersect([
        AccountSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAccountResponse' }),
)

export type CreateAccountResponse = v.InferOutput<typeof CreateAccountResponseSchema>

export const CreateAppInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Number (ARN) of the <code>AppInstance</code>.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAppInstanceResponse' }),
)

export type CreateAppInstanceResponse = v.InferOutput<typeof CreateAppInstanceResponseSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateAppInstanceAdminResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceAdmin: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description('The name and ARN of the admin for the <code>AppInstance</code>.'),
        ),
      ]),
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the of the admin for the <code>AppInstance</code>.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAppInstanceAdminResponse' }),
)

export type CreateAppInstanceAdminResponse = v.InferOutput<
  typeof CreateAppInstanceAdminResponseSchema
>

export const CreateAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceUserArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description("The user's ARN.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAppInstanceUserResponse' }),
)

export type CreateAppInstanceUserResponse = v.InferOutput<
  typeof CreateAppInstanceUserResponseSchema
>

export const CreateAttendeeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attendee: v.intersect([
        AttendeeSchema,
        v.pipe(
          v.any(),
          v.description('The attendee information, including attendee ID and join token.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAttendeeResponse' }),
)

export type CreateAttendeeResponse = v.InferOutput<typeof CreateAttendeeResponseSchema>

export const BotTypeSchema = v.pipe(v.literal('ChatBot'), v.metadata({ ref: 'BotType' }))

export type BotType = v.InferOutput<typeof BotTypeSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const BotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BotId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The bot ID.'))]),
        UserId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID for the bot user.')),
        ]),
        DisplayName: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The bot display name.')),
        ]),
        BotType: v.intersect([BotTypeSchema, v.pipe(v.any(), v.description('The bot type.'))]),
        Disabled: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('When true, the bot is stopped from running in your account.'),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The bot creation timestamp, in ISO 8601 format.')),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The updated bot timestamp, in ISO 8601 format.')),
        ]),
        BotEmail: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The bot email address.')),
        ]),
        SecurityToken: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The security token used to authenticate Amazon Chime with the outgoing event endpoint.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
    ),
  ),
  v.metadata({ ref: 'Bot' }),
)

export type Bot = v.InferOutput<typeof BotSchema>

export const CreateBotResponseSchema = v.pipe(
  v.partial(
    v.object({ Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The bot details.'))]) }),
  ),
  v.metadata({ ref: 'CreateBotResponse' }),
)

export type CreateBotResponse = v.InferOutput<typeof CreateBotResponseSchema>

export const CreateChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateChannelResponse' }),
)

export type CreateChannelResponse = v.InferOutput<typeof CreateChannelResponseSchema>

export const CreateChannelBanResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the response to the ban request.')),
      ]),
      Member: v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateChannelBanResponse' }),
)

export type CreateChannelBanResponse = v.InferOutput<typeof CreateChannelBanResponseSchema>

export const CreateChannelMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      Member: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The ARN and metadata of the member being added.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateChannelMembershipResponse' }),
)

export type CreateChannelMembershipResponse = v.InferOutput<
  typeof CreateChannelMembershipResponseSchema
>

export const CreateChannelModeratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      ChannelModerator: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The ARNs of the channel and the moderator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateChannelModeratorResponse' }),
)

export type CreateChannelModeratorResponse = v.InferOutput<
  typeof CreateChannelModeratorResponseSchema
>

export const MediaPipelineSourceTypeSchema = v.pipe(
  v.literal('ChimeSdkMeeting'),
  v.metadata({ ref: 'MediaPipelineSourceType' }),
)

export type MediaPipelineSourceType = v.InferOutput<typeof MediaPipelineSourceTypeSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const MediaPipelineStatusSchema = v.pipe(
  v.picklist(['Initializing', 'InProgress', 'Failed', 'Stopping', 'Stopped']),
  v.metadata({ ref: 'MediaPipelineStatus' }),
)

export type MediaPipelineStatus = v.InferOutput<typeof MediaPipelineStatusSchema>

export const MediaPipelineSinkTypeSchema = v.pipe(
  v.literal('S3Bucket'),
  v.metadata({ ref: 'MediaPipelineSinkType' }),
)

export type MediaPipelineSinkType = v.InferOutput<typeof MediaPipelineSinkTypeSchema>

export const AttendeeIdListSchema = v.pipe(
  v.pipe(v.array(GuidStringSchema), v.minLength(1)),
  v.metadata({ ref: 'AttendeeIdList' }),
)

export type AttendeeIdList = v.InferOutput<typeof AttendeeIdListSchema>

export const ExternalUserIdListSchema = v.pipe(
  v.pipe(v.array(ExternalUserIdTypeSchema), v.minLength(1)),
  v.metadata({ ref: 'ExternalUserIdList' }),
)

export type ExternalUserIdList = v.InferOutput<typeof ExternalUserIdListSchema>

export const SelectedVideoStreamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttendeeIds: v.intersect([
          AttendeeIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The attendee IDs of the streams selected for a media capture pipeline. ',
            ),
          ),
        ]),
        ExternalUserIds: v.intersect([
          ExternalUserIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The external user IDs of the streams selected for a media capture pipeline.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
    ),
  ),
  v.metadata({ ref: 'SelectedVideoStreams' }),
)

export type SelectedVideoStreams = v.InferOutput<typeof SelectedVideoStreamsSchema>

export const SourceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SelectedVideoStreams: v.intersect([
          SelectedVideoStreamsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Source configuration for a specified media capture pipeline.'),
  ),
  v.metadata({ ref: 'SourceConfiguration' }),
)

export type SourceConfiguration = v.InferOutput<typeof SourceConfigurationSchema>

export const AudioMuxTypeSchema = v.pipe(
  v.picklist(['AudioOnly', 'AudioWithActiveSpeakerVideo']),
  v.metadata({ ref: 'AudioMuxType' }),
)

export type AudioMuxType = v.InferOutput<typeof AudioMuxTypeSchema>

export const AudioArtifactsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      MuxType: v.intersect([
        AudioMuxTypeSchema,
        v.pipe(v.any(), v.description('The MUX type of the audio artifact configuration object.')),
      ]),
    }),
    v.description('The audio artifact configuration object.'),
  ),
  v.metadata({ ref: 'AudioArtifactsConfiguration' }),
)

export type AudioArtifactsConfiguration = v.InferOutput<typeof AudioArtifactsConfigurationSchema>

export const ArtifactsStateSchema = v.pipe(
  v.picklist(['Enabled', 'Disabled']),
  v.metadata({ ref: 'ArtifactsState' }),
)

export type ArtifactsState = v.InferOutput<typeof ArtifactsStateSchema>

export const VideoMuxTypeSchema = v.pipe(
  v.literal('VideoOnly'),
  v.metadata({ ref: 'VideoMuxType' }),
)

export type VideoMuxType = v.InferOutput<typeof VideoMuxTypeSchema>

export const VideoArtifactsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      State: v.intersect([
        ArtifactsStateSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the video artifact is enabled or disabled.'),
        ),
      ]),
      MuxType: v.optional(
        v.intersect([
          VideoMuxTypeSchema,
          v.pipe(
            v.any(),
            v.description('The MUX type of the video artifact configuration object.'),
          ),
        ]),
      ),
    }),
    v.description('The video artifact configuration object.'),
  ),
  v.metadata({ ref: 'VideoArtifactsConfiguration' }),
)

export type VideoArtifactsConfiguration = v.InferOutput<typeof VideoArtifactsConfigurationSchema>

export const ContentMuxTypeSchema = v.pipe(
  v.literal('ContentOnly'),
  v.metadata({ ref: 'ContentMuxType' }),
)

export type ContentMuxType = v.InferOutput<typeof ContentMuxTypeSchema>

export const ContentArtifactsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      State: v.intersect([
        ArtifactsStateSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the content artifact is enabled or disabled.'),
        ),
      ]),
      MuxType: v.optional(
        v.intersect([
          ContentMuxTypeSchema,
          v.pipe(v.any(), v.description('The MUX type of the artifact configuration.')),
        ]),
      ),
    }),
    v.description('The content artifact object.'),
  ),
  v.metadata({ ref: 'ContentArtifactsConfiguration' }),
)

export type ContentArtifactsConfiguration = v.InferOutput<
  typeof ContentArtifactsConfigurationSchema
>

export const ArtifactsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Audio: v.intersect([
        AudioArtifactsConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the audio artifacts.')),
      ]),
      Video: v.intersect([
        VideoArtifactsConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the video artifacts.')),
      ]),
      Content: v.intersect([
        ContentArtifactsConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the content artifacts.')),
      ]),
    }),
    v.description('The configuration for the artifacts.'),
  ),
  v.metadata({ ref: 'ArtifactsConfiguration' }),
)

export type ArtifactsConfiguration = v.InferOutput<typeof ArtifactsConfigurationSchema>

export const ChimeSdkMeetingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceConfiguration: v.intersect([
          SourceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The source configuration for a specified media capture pipeline.'),
          ),
        ]),
        ArtifactsConfiguration: v.intersect([
          ArtifactsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for the artifacts in an Amazon Chime SDK meeting.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
    ),
  ),
  v.metadata({ ref: 'ChimeSdkMeetingConfiguration' }),
)

export type ChimeSdkMeetingConfiguration = v.InferOutput<typeof ChimeSdkMeetingConfigurationSchema>

export const MediaCapturePipelineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MediaPipelineId: v.intersect([
          GuidStringSchema,
          v.pipe(v.any(), v.description('The ID of a media capture pipeline.')),
        ]),
        SourceType: v.intersect([
          MediaPipelineSourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Source type from which media artifacts are saved. You must use <code>ChimeMeeting</code>.',
            ),
          ),
        ]),
        SourceArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('ARN of the source from which the media artifacts will be saved.'),
          ),
        ]),
        Status: v.intersect([
          MediaPipelineStatusSchema,
          v.pipe(v.any(), v.description('The status of the media capture pipeline.')),
        ]),
        SinkType: v.intersect([
          MediaPipelineSinkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Destination type to which the media artifacts are saved. You must use an S3 Bucket.',
            ),
          ),
        ]),
        SinkArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('ARN of the destination to which the media artifacts are saved.'),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which the capture pipeline was created, in ISO 8601 format.',
            ),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which the capture pipeline was updated, in ISO 8601 format.',
            ),
          ),
        ]),
        ChimeSdkMeetingConfiguration: v.intersect([
          ChimeSdkMeetingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
    ),
  ),
  v.metadata({ ref: 'MediaCapturePipeline' }),
)

export type MediaCapturePipeline = v.InferOutput<typeof MediaCapturePipelineSchema>

export const CreateMediaCapturePipelineResponseSchema = v.pipe(
  v.partial(
    v.object({
      MediaCapturePipeline: v.intersect([
        MediaCapturePipelineSchema,
        v.pipe(
          v.any(),
          v.description(
            'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMediaCapturePipelineResponse' }),
)

export type CreateMediaCapturePipelineResponse = v.InferOutput<
  typeof CreateMediaCapturePipelineResponseSchema
>

export const ExternalMeetingIdTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExternalMeetingIdType' }),
)

export type ExternalMeetingIdType = v.InferOutput<typeof ExternalMeetingIdTypeSchema>

export const UriTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'UriType' }),
)

export type UriType = v.InferOutput<typeof UriTypeSchema>

export const MediaPlacementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AudioHostUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The audio host URL.')),
        ]),
        AudioFallbackUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The audio fallback URL.')),
        ]),
        ScreenDataUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The screen data URL.')),
        ]),
        ScreenSharingUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The screen sharing URL.')),
        ]),
        ScreenViewingUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The screen viewing URL.')),
        ]),
        SignalingUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The signaling URL.')),
        ]),
        TurnControlUrl: v.intersect([
          UriTypeSchema,
          v.pipe(v.any(), v.description('The turn control URL.')),
        ]),
        EventIngestionUrl: v.intersect([
          UriTypeSchema,
          v.pipe(
            v.any(),
            v.description('The event ingestion URL to which you send client meeting events.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
    ),
  ),
  v.metadata({ ref: 'MediaPlacement' }),
)

export type MediaPlacement = v.InferOutput<typeof MediaPlacementSchema>

export const MeetingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MeetingId: v.intersect([
          GuidStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime SDK meeting ID.')),
        ]),
        ExternalMeetingId: v.intersect([
          ExternalMeetingIdTypeSchema,
          v.pipe(v.any(), v.description('The external meeting ID.')),
        ]),
        MediaPlacement: v.intersect([
          MediaPlacementSchema,
          v.pipe(v.any(), v.description('The media placement for the meeting.')),
        ]),
        MediaRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Region in which you create the meeting. Available values: <code>af-south-1</code>, <code>ap-northeast-1</code>, <code>ap-northeast-2</code>, <code>ap-south-1</code>, <code>ap-southeast-1</code>, <code>ap-southeast-2</code>, <code>ca-central-1</code>, <code>eu-central-1</code>, <code>eu-north-1</code>, <code>eu-south-1</code>, <code>eu-west-1</code>, <code>eu-west-2</code>, <code>eu-west-3</code>, <code>sa-east-1</code>, <code>us-east-1</code>, <code>us-east-2</code>, <code>us-west-1</code>, <code>us-west-2</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A meeting created using the Amazon Chime SDK.'),
  ),
  v.metadata({ ref: 'Meeting' }),
)

export type Meeting = v.InferOutput<typeof MeetingSchema>

export const CreateMeetingResponseSchema = v.pipe(
  v.partial(
    v.object({
      Meeting: v.intersect([
        MeetingSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMeetingResponse' }),
)

export type CreateMeetingResponse = v.InferOutput<typeof CreateMeetingResponseSchema>

export const CreateMeetingDialOutResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        GuidStringSchema,
        v.pipe(v.any(), v.description('Unique ID that tracks API calls.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMeetingDialOutResponse' }),
)

export type CreateMeetingDialOutResponse = v.InferOutput<typeof CreateMeetingDialOutResponseSchema>

export const CreateMeetingWithAttendeesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Meeting: v.intersect([
        MeetingSchema,
        v.pipe(v.any(), v.description('A meeting created using the Amazon Chime SDK.')),
      ]),
      Attendees: v.intersect([
        AttendeeListSchema,
        v.pipe(
          v.any(),
          v.description('The attendee information, including attendees IDs and join tokens.'),
        ),
      ]),
      Errors: v.intersect([
        BatchCreateAttendeeErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMeetingWithAttendeesResponse' }),
)

export type CreateMeetingWithAttendeesResponse = v.InferOutput<
  typeof CreateMeetingWithAttendeesResponseSchema
>

export const PhoneNumberOrderStatusSchema = v.pipe(
  v.picklist(['Processing', 'Successful', 'Failed', 'Partial']),
  v.metadata({ ref: 'PhoneNumberOrderStatus' }),
)

export type PhoneNumberOrderStatus = v.InferOutput<typeof PhoneNumberOrderStatusSchema>

export const OrderedPhoneNumberStatusSchema = v.pipe(
  v.picklist(['Processing', 'Acquired', 'Failed']),
  v.metadata({ ref: 'OrderedPhoneNumberStatus' }),
)

export type OrderedPhoneNumberStatus = v.InferOutput<typeof OrderedPhoneNumberStatusSchema>

export const OrderedPhoneNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        E164PhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
        ]),
        Status: v.intersect([
          OrderedPhoneNumberStatusSchema,
          v.pipe(v.any(), v.description('The phone number status.')),
        ]),
      }),
    ),
    v.description('A phone number for which an order has been placed.'),
  ),
  v.metadata({ ref: 'OrderedPhoneNumber' }),
)

export type OrderedPhoneNumber = v.InferOutput<typeof OrderedPhoneNumberSchema>

export const OrderedPhoneNumberListSchema = v.pipe(
  v.array(OrderedPhoneNumberSchema),
  v.metadata({ ref: 'OrderedPhoneNumberList' }),
)

export type OrderedPhoneNumberList = v.InferOutput<typeof OrderedPhoneNumberListSchema>

export const PhoneNumberOrderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumberOrderId: v.intersect([
          GuidStringSchema,
          v.pipe(v.any(), v.description('The phone number order ID.')),
        ]),
        ProductType: v.intersect([
          PhoneNumberProductTypeSchema,
          v.pipe(v.any(), v.description('The phone number order product type.')),
        ]),
        Status: v.intersect([
          PhoneNumberOrderStatusSchema,
          v.pipe(v.any(), v.description('The status of the phone number order.')),
        ]),
        OrderedPhoneNumbers: v.intersect([
          OrderedPhoneNumberListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ordered phone number details, such as the phone number in E.164 format and the phone number status.',
            ),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The phone number order creation time stamp, in ISO 8601 format.'),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The updated phone number order time stamp, in ISO 8601 format.'),
          ),
        ]),
      }),
    ),
    v.description('The details of a phone number order created for Amazon Chime.'),
  ),
  v.metadata({ ref: 'PhoneNumberOrder' }),
)

export type PhoneNumberOrder = v.InferOutput<typeof PhoneNumberOrderSchema>

export const CreatePhoneNumberOrderResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberOrder: v.intersect([
        PhoneNumberOrderSchema,
        v.pipe(v.any(), v.description('The phone number order details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePhoneNumberOrderResponse' }),
)

export type CreatePhoneNumberOrderResponse = v.InferOutput<
  typeof CreatePhoneNumberOrderResponseSchema
>

export const NonEmptyString128Schema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'NonEmptyString128' }),
)

export type NonEmptyString128 = v.InferOutput<typeof NonEmptyString128Schema>

export const String128Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'String128' }),
)

export type String128 = v.InferOutput<typeof String128Schema>

export const ProxySessionStatusSchema = v.pipe(
  v.picklist(['Open', 'InProgress', 'Closed']),
  v.metadata({ ref: 'ProxySessionStatus' }),
)

export type ProxySessionStatus = v.InferOutput<typeof ProxySessionStatusSchema>

export const PositiveIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveInteger' }),
)

export type PositiveInteger = v.InferOutput<typeof PositiveIntegerSchema>

export const CapabilitySchema = v.pipe(
  v.picklist(['Voice', 'SMS']),
  v.metadata({ ref: 'Capability' }),
)

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const CapabilityListSchema = v.pipe(
  v.array(CapabilitySchema),
  v.metadata({ ref: 'CapabilityList' }),
)

export type CapabilityList = v.InferOutput<typeof CapabilityListSchema>

export const ParticipantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(v.any(), v.description("The participant's phone number.")),
        ]),
        ProxyPhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(v.any(), v.description("The participant's proxy phone number.")),
        ]),
      }),
    ),
    v.description(
      'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
    ),
  ),
  v.metadata({ ref: 'Participant' }),
)

export type Participant = v.InferOutput<typeof ParticipantSchema>

export const ParticipantsSchema = v.pipe(
  v.array(ParticipantSchema),
  v.metadata({ ref: 'Participants' }),
)

export type Participants = v.InferOutput<typeof ParticipantsSchema>

export const NumberSelectionBehaviorSchema = v.pipe(
  v.picklist(['PreferSticky', 'AvoidSticky']),
  v.metadata({ ref: 'NumberSelectionBehavior' }),
)

export type NumberSelectionBehavior = v.InferOutput<typeof NumberSelectionBehaviorSchema>

export const GeoMatchLevelSchema = v.pipe(
  v.picklist(['Country', 'AreaCode']),
  v.metadata({ ref: 'GeoMatchLevel' }),
)

export type GeoMatchLevel = v.InferOutput<typeof GeoMatchLevelSchema>

export const CountrySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^$|^[A-Z]{2,2}$/)),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const AreaCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^$|^[0-9]{3,3}$/)),
  v.metadata({ ref: 'AreaCode' }),
)

export type AreaCode = v.InferOutput<typeof AreaCodeSchema>

export const GeoMatchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      Country: v.intersect([CountrySchema, v.pipe(v.any(), v.description('The country.'))]),
      AreaCode: v.intersect([AreaCodeSchema, v.pipe(v.any(), v.description('The area code.'))]),
    }),
    v.description('The country and area code for a proxy phone number in a proxy phone session.'),
  ),
  v.metadata({ ref: 'GeoMatchParams' }),
)

export type GeoMatchParams = v.InferOutput<typeof GeoMatchParamsSchema>

export const ProxySessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VoiceConnectorId: v.intersect([
          NonEmptyString128Schema,
          v.pipe(v.any(), v.description('The Amazon Chime voice connector ID.')),
        ]),
        ProxySessionId: v.intersect([
          NonEmptyString128Schema,
          v.pipe(v.any(), v.description('The proxy session ID.')),
        ]),
        Name: v.intersect([
          String128Schema,
          v.pipe(v.any(), v.description('The name of the proxy session.')),
        ]),
        Status: v.intersect([
          ProxySessionStatusSchema,
          v.pipe(v.any(), v.description('The status of the proxy session.')),
        ]),
        ExpiryMinutes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
        ]),
        Capabilities: v.intersect([
          CapabilityListSchema,
          v.pipe(v.any(), v.description('The proxy session capabilities.')),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The created time stamp, in ISO 8601 format.')),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The updated time stamp, in ISO 8601 format.')),
        ]),
        EndedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The ended time stamp, in ISO 8601 format.')),
        ]),
        Participants: v.intersect([
          ParticipantsSchema,
          v.pipe(v.any(), v.description('The proxy session participants.')),
        ]),
        NumberSelectionBehavior: v.intersect([
          NumberSelectionBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
            ),
          ),
        ]),
        GeoMatchLevel: v.intersect([
          GeoMatchLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
            ),
          ),
        ]),
        GeoMatchParams: v.intersect([
          GeoMatchParamsSchema,
          v.pipe(v.any(), v.description('The country and area code for the proxy phone number.')),
        ]),
      }),
    ),
    v.description('The proxy session for an Amazon Chime Voice Connector.'),
  ),
  v.metadata({ ref: 'ProxySession' }),
)

export type ProxySession = v.InferOutput<typeof ProxySessionSchema>

export const CreateProxySessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProxySession: v.intersect([
        ProxySessionSchema,
        v.pipe(v.any(), v.description('The proxy session details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProxySessionResponse' }),
)

export type CreateProxySessionResponse = v.InferOutput<typeof CreateProxySessionResponseSchema>

export const RoomSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoomId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The room ID.'))]),
        Name: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The room name.')),
        ]),
        AccountId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
        ]),
        CreatedBy: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The identifier of the room creator.')),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The room creation timestamp, in ISO 8601 format.')),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The room update timestamp, in ISO 8601 format.')),
        ]),
      }),
    ),
    v.description('The Amazon Chime chat room details.'),
  ),
  v.metadata({ ref: 'Room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const CreateRoomResponseSchema = v.pipe(
  v.partial(
    v.object({
      Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateRoomResponse' }),
)

export type CreateRoomResponse = v.InferOutput<typeof CreateRoomResponseSchema>

export const MemberTypeSchema = v.pipe(
  v.picklist(['User', 'Bot', 'Webhook']),
  v.metadata({ ref: 'MemberType' }),
)

export type MemberType = v.InferOutput<typeof MemberTypeSchema>

export const MemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MemberId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The member ID (user ID or bot ID).')),
        ]),
        MemberType: v.intersect([
          MemberTypeSchema,
          v.pipe(v.any(), v.description('The member type.')),
        ]),
        Email: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The member email address.')),
        ]),
        FullName: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The member name.')),
        ]),
        AccountId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime account ID.')),
        ]),
      }),
    ),
    v.description('The member details, such as email address, name, member ID, and member type.'),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const RoomMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoomId: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The room ID.'))]),
        Member: v.intersect([
          MemberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The member details, such as email address, name, member ID, and member type.',
            ),
          ),
        ]),
        Role: v.intersect([
          RoomMembershipRoleSchema,
          v.pipe(v.any(), v.description('The membership role.')),
        ]),
        InvitedBy: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the user that invited the room member.'),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The room membership update timestamp, in ISO 8601 format.'),
          ),
        ]),
      }),
    ),
    v.description('The room membership details.'),
  ),
  v.metadata({ ref: 'RoomMembership' }),
)

export type RoomMembership = v.InferOutput<typeof RoomMembershipSchema>

export const CreateRoomMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoomMembership: v.intersect([
        RoomMembershipSchema,
        v.pipe(v.any(), v.description('The room membership details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRoomMembershipResponse' }),
)

export type CreateRoomMembershipResponse = v.InferOutput<typeof CreateRoomMembershipResponseSchema>

export const SipMediaApplicationNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SipMediaApplicationName' }),
)

export type SipMediaApplicationName = v.InferOutput<typeof SipMediaApplicationNameSchema>

export const FunctionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
    ),
    v.maxCodePoints(10000),
  ),
  v.metadata({ ref: 'FunctionArn' }),
)

export type FunctionArn = v.InferOutput<typeof FunctionArnSchema>

export const SipMediaApplicationEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LambdaArn: v.intersect([
          FunctionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The endpoint assigned to the SIP media application.'),
  ),
  v.metadata({ ref: 'SipMediaApplicationEndpoint' }),
)

export type SipMediaApplicationEndpoint = v.InferOutput<typeof SipMediaApplicationEndpointSchema>

export const SipMediaApplicationEndpointListSchema = v.pipe(
  v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
  v.metadata({ ref: 'SipMediaApplicationEndpointList' }),
)

export type SipMediaApplicationEndpointList = v.InferOutput<
  typeof SipMediaApplicationEndpointListSchema
>

export const SipMediaApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SipMediaApplicationId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The SIP media application ID.')),
        ]),
        AwsRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The AWS Region in which the SIP media application is created.'),
          ),
        ]),
        Name: v.intersect([
          SipMediaApplicationNameSchema,
          v.pipe(v.any(), v.description('The name of the SIP media application.')),
        ]),
        Endpoints: v.intersect([
          SipMediaApplicationEndpointListSchema,
          v.pipe(
            v.any(),
            v.description(
              'List of endpoints for SIP media application. Currently, only one endpoint per SIP media application is permitted.',
            ),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The SIP media application creation timestamp, in ISO 8601 format.'),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The SIP media application updated timestamp, in ISO 8601 format.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
    ),
  ),
  v.metadata({ ref: 'SipMediaApplication' }),
)

export type SipMediaApplication = v.InferOutput<typeof SipMediaApplicationSchema>

export const CreateSipMediaApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplication: v.intersect([
        SipMediaApplicationSchema,
        v.pipe(v.any(), v.description('The SIP media application details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSipMediaApplicationResponse' }),
)

export type CreateSipMediaApplicationResponse = v.InferOutput<
  typeof CreateSipMediaApplicationResponseSchema
>

export const SipMediaApplicationCallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransactionId: v.intersect([
          GuidStringSchema,
          v.pipe(v.any(), v.description('The transaction ID of a call.')),
        ]),
      }),
    ),
    v.description('A <code>Call</code> instance for a SIP media application.'),
  ),
  v.metadata({ ref: 'SipMediaApplicationCall' }),
)

export type SipMediaApplicationCall = v.InferOutput<typeof SipMediaApplicationCallSchema>

export const CreateSipMediaApplicationCallResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationCall: v.intersect([
        SipMediaApplicationCallSchema,
        v.pipe(v.any(), v.description('The actual call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSipMediaApplicationCallResponse' }),
)

export type CreateSipMediaApplicationCallResponse = v.InferOutput<
  typeof CreateSipMediaApplicationCallResponseSchema
>

export const SipRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SipRuleName' }),
)

export type SipRuleName = v.InferOutput<typeof SipRuleNameSchema>

export const SipRuleTriggerTypeSchema = v.pipe(
  v.picklist(['ToPhoneNumber', 'RequestUriHostname']),
  v.metadata({ ref: 'SipRuleTriggerType' }),
)

export type SipRuleTriggerType = v.InferOutput<typeof SipRuleTriggerTypeSchema>

export const SipApplicationPrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'SipApplicationPriority' }),
)

export type SipApplicationPriority = v.InferOutput<typeof SipApplicationPrioritySchema>

export const SipRuleTargetApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SipMediaApplicationId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The SIP media application ID.')),
        ]),
        Priority: v.intersect([
          SipApplicationPrioritySchema,
          v.pipe(
            v.any(),
            v.description('Priority of the SIP media application in the target list.'),
          ),
        ]),
        AwsRegion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The AWS Region of the target application.')),
        ]),
      }),
    ),
    v.description(
      'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
    ),
  ),
  v.metadata({ ref: 'SipRuleTargetApplication' }),
)

export type SipRuleTargetApplication = v.InferOutput<typeof SipRuleTargetApplicationSchema>

export const SipRuleTargetApplicationListSchema = v.pipe(
  v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'SipRuleTargetApplicationList' }),
)

export type SipRuleTargetApplicationList = v.InferOutput<typeof SipRuleTargetApplicationListSchema>

export const SipRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SipRuleId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The SIP rule ID.')),
        ]),
        Name: v.intersect([
          SipRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the SIP rule.')),
        ]),
        Disabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the SIP rule is enabled or disabled. You must disable a rule before you can delete it.',
            ),
          ),
        ]),
        TriggerType: v.intersect([
          SipRuleTriggerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
            ),
          ),
        ]),
        TriggerValue: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>TriggerType</code> is <code>RequestUriHostname</code>, then the value can be the outbound host name of the Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, then the value can be a customer-owned phone number in E164 format. <code>SipRule</code> is triggered when a SIP rule requests host name or <code>ToPhoneNumber</code> matches in the incoming SIP request.',
            ),
          ),
        ]),
        TargetApplications: v.intersect([
          SipRuleTargetApplicationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
            ),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the SIP rule was created, in ISO 8601 format.'),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the SIP rule was last updated, in ISO 8601 format.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
    ),
  ),
  v.metadata({ ref: 'SipRule' }),
)

export type SipRule = v.InferOutput<typeof SipRuleSchema>

export const CreateSipRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipRule: v.intersect([
        SipRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSipRuleResponse' }),
)

export type CreateSipRuleResponse = v.InferOutput<typeof CreateSipRuleResponseSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+@.+\..+/)),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const RegistrationStatusSchema = v.pipe(
  v.picklist(['Unregistered', 'Registered', 'Suspended']),
  v.metadata({ ref: 'RegistrationStatus' }),
)

export type RegistrationStatus = v.InferOutput<typeof RegistrationStatusSchema>

export const InviteStatusSchema = v.pipe(
  v.picklist(['Pending', 'Accepted', 'Failed']),
  v.metadata({ ref: 'InviteStatus' }),
)

export type InviteStatus = v.InferOutput<typeof InviteStatusSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      UserId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user ID.'))]),
      AccountId: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The Amazon Chime account ID.'))]),
      ),
      PrimaryEmail: v.optional(
        v.intersect([
          EmailAddressSchema,
          v.pipe(v.any(), v.description('The primary email address of the user.')),
        ]),
      ),
      PrimaryProvisionedNumber: v.optional(
        v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The primary phone number associated with the user.')),
        ]),
      ),
      DisplayName: v.optional(
        v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The display name of the user.')),
        ]),
      ),
      LicenseType: v.optional(
        v.intersect([
          LicenseSchema,
          v.pipe(v.any(), v.description('The license type for the user.')),
        ]),
      ),
      UserType: v.optional(
        v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
      ),
      UserRegistrationStatus: v.optional(
        v.intersect([
          RegistrationStatusSchema,
          v.pipe(v.any(), v.description('The user registration status.')),
        ]),
      ),
      UserInvitationStatus: v.optional(
        v.intersect([
          InviteStatusSchema,
          v.pipe(v.any(), v.description('The user invite status.')),
        ]),
      ),
      RegisteredOn: v.optional(
        v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Date and time when the user is registered, in ISO 8601 format.'),
          ),
        ]),
      ),
      InvitedOn: v.optional(
        v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Date and time when the user is invited to the Amazon Chime account, in ISO 8601 format.',
            ),
          ),
        ]),
      ),
      AlexaForBusinessMetadata: v.optional(
        v.intersect([
          AlexaForBusinessMetadataSchema,
          v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
        ]),
      ),
      PersonalPIN: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The user's personal meeting PIN.")),
        ]),
      ),
    }),
    v.description('The user on the Amazon Chime account.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('The user on the Amazon Chime account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUserResponse' }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const VoiceConnectorAwsRegionSchema = v.pipe(
  v.picklist(['us-east-1', 'us-west-2']),
  v.metadata({ ref: 'VoiceConnectorAwsRegion' }),
)

export type VoiceConnectorAwsRegion = v.InferOutput<typeof VoiceConnectorAwsRegionSchema>

export const VoiceConnectorNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'VoiceConnectorName' }),
)

export type VoiceConnectorName = v.InferOutput<typeof VoiceConnectorNameSchema>

export const VoiceConnectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VoiceConnectorId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime Voice Connector ID.')),
        ]),
        AwsRegion: v.intersect([
          VoiceConnectorAwsRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default: <code>us-east-1</code>. ',
            ),
          ),
        ]),
        Name: v.intersect([
          VoiceConnectorNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
        ]),
        OutboundHostName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The outbound host name for the Amazon Chime Voice Connector.'),
          ),
        ]),
        RequireEncryption: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Designates whether encryption is required for the Amazon Chime Voice Connector.',
            ),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Chime Voice Connector creation timestamp, in ISO 8601 format.',
            ),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The updated Amazon Chime Voice Connector timestamp, in ISO 8601 format.',
            ),
          ),
        ]),
        VoiceConnectorArn: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The ARN of the specified Amazon Chime Voice Connector.')),
        ]),
      }),
    ),
    v.description(
      'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
    ),
  ),
  v.metadata({ ref: 'VoiceConnector' }),
)

export type VoiceConnector = v.InferOutput<typeof VoiceConnectorSchema>

export const CreateVoiceConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnector: v.intersect([
        VoiceConnectorSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVoiceConnectorResponse' }),
)

export type CreateVoiceConnectorResponse = v.InferOutput<typeof CreateVoiceConnectorResponseSchema>

export const VoiceConnectorGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'VoiceConnectorGroupName' }),
)

export type VoiceConnectorGroupName = v.InferOutput<typeof VoiceConnectorGroupNameSchema>

export const VoiceConnectorItemPrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
  v.metadata({ ref: 'VoiceConnectorItemPriority' }),
)

export type VoiceConnectorItemPriority = v.InferOutput<typeof VoiceConnectorItemPrioritySchema>

export const VoiceConnectorItemSchema = v.pipe(
  v.pipe(
    v.object({
      VoiceConnectorId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector ID.')),
      ]),
      Priority: v.intersect([
        VoiceConnectorItemPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
          ),
        ),
      ]),
    }),
    v.description(
      'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
    ),
  ),
  v.metadata({ ref: 'VoiceConnectorItem' }),
)

export type VoiceConnectorItem = v.InferOutput<typeof VoiceConnectorItemSchema>

export const VoiceConnectorItemListSchema = v.pipe(
  v.array(VoiceConnectorItemSchema),
  v.metadata({ ref: 'VoiceConnectorItemList' }),
)

export type VoiceConnectorItemList = v.InferOutput<typeof VoiceConnectorItemListSchema>

export const VoiceConnectorGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VoiceConnectorGroupId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group ID.')),
        ]),
        Name: v.intersect([
          VoiceConnectorGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
        ]),
        VoiceConnectorItems: v.intersect([
          VoiceConnectorItemListSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Chime Voice Connectors to which to route inbound calls.'),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Chime Voice Connector group creation time stamp, in ISO 8601 format.',
            ),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The updated Amazon Chime Voice Connector group time stamp, in ISO 8601 format.',
            ),
          ),
        ]),
        VoiceConnectorGroupArn: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the specified Amazon Chime Voice Connector group.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
    ),
  ),
  v.metadata({ ref: 'VoiceConnectorGroup' }),
)

export type VoiceConnectorGroup = v.InferOutput<typeof VoiceConnectorGroupSchema>

export const CreateVoiceConnectorGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorGroup: v.intersect([
        VoiceConnectorGroupSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVoiceConnectorGroupResponse' }),
)

export type CreateVoiceConnectorGroupResponse = v.InferOutput<
  typeof CreateVoiceConnectorGroupResponseSchema
>

export const DeleteAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAccountResponse' }),
)

export type DeleteAccountResponse = v.InferOutput<typeof DeleteAccountResponseSchema>

export const UnprocessableEntityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnprocessableEntityException' }),
)

export type UnprocessableEntityException = v.InferOutput<typeof UnprocessableEntityExceptionSchema>

export const NonEmptyResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'NonEmptyResourceName' }),
)

export type NonEmptyResourceName = v.InferOutput<typeof NonEmptyResourceNameSchema>

export const MetadataSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AppInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppInstanceArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the messaging instance.')),
        ]),
        Name: v.intersect([
          NonEmptyResourceNameSchema,
          v.pipe(v.any(), v.description('The name of an <code>AppInstance</code>.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of an <code>AppInstance</code>.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which an <code>AppInstance</code> was created. In epoch milliseconds.',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time an <code>AppInstance</code> was last updated. In epoch milliseconds.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
    ),
  ),
  v.metadata({ ref: 'AppInstance' }),
)

export type AppInstance = v.InferOutput<typeof AppInstanceSchema>

export const DescribeAppInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstance: v.intersect([
        AppInstanceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAppInstanceResponse' }),
)

export type DescribeAppInstanceResponse = v.InferOutput<typeof DescribeAppInstanceResponseSchema>

export const AppInstanceAdminSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Admin: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The <code>AppInstanceAdmin</code> data.')),
        ]),
        AppInstanceArn: v.intersect([
          ChimeArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the <code>AppInstance</code> for which the user is an administrator.',
            ),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which an administrator was created.')),
        ]),
      }),
    ),
    v.description('The details of an <code>AppInstanceAdmin</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceAdmin' }),
)

export type AppInstanceAdmin = v.InferOutput<typeof AppInstanceAdminSchema>

export const DescribeAppInstanceAdminResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceAdmin: v.intersect([
        AppInstanceAdminSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAppInstanceAdminResponse' }),
)

export type DescribeAppInstanceAdminResponse = v.InferOutput<
  typeof DescribeAppInstanceAdminResponseSchema
>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'UserName' }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const AppInstanceUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppInstanceUserArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
        ]),
        Name: v.intersect([
          UserNameSchema,
          v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the <code>AppInstanceUser</code> was created.'),
          ),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the <code>AppInstanceUser</code> was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('The details of an <code>AppInstanceUser</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceUser' }),
)

export type AppInstanceUser = v.InferOutput<typeof AppInstanceUserSchema>

export const DescribeAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceUser: v.intersect([
        AppInstanceUserSchema,
        v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAppInstanceUserResponse' }),
)

export type DescribeAppInstanceUserResponse = v.InferOutput<
  typeof DescribeAppInstanceUserResponseSchema
>

export const ChannelModeSchema = v.pipe(
  v.picklist(['UNRESTRICTED', 'RESTRICTED']),
  v.metadata({ ref: 'ChannelMode' }),
)

export type ChannelMode = v.InferOutput<typeof ChannelModeSchema>

export const ChannelPrivacySchema = v.pipe(
  v.picklist(['PUBLIC', 'PRIVATE']),
  v.metadata({ ref: 'ChannelPrivacy' }),
)

export type ChannelPrivacy = v.InferOutput<typeof ChannelPrivacySchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NonEmptyResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the channel.')),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the channel.')),
        ]),
        Mode: v.intersect([
          ChannelModeSchema,
          v.pipe(v.any(), v.description('The mode of the channel.')),
        ]),
        Privacy: v.intersect([
          ChannelPrivacySchema,
          v.pipe(v.any(), v.description("The channel's privacy setting.")),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description("The channel's metadata.")),
        ]),
        CreatedBy: v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description('The <code>AppInstanceUser</code> who created the channel.'),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which the <code>AppInstanceUser</code> created the channel.',
            ),
          ),
        ]),
        LastMessageTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which a member sent the last message in the channel.'),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a channel was last updated.')),
        ]),
      }),
    ),
    v.description('The details of a channel.'),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const DescribeChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channel: v.intersect([ChannelSchema, v.pipe(v.any(), v.description('The channel details.'))]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelResponse' }),
)

export type DescribeChannelResponse = v.InferOutput<typeof DescribeChannelResponseSchema>

export const ChannelBanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Member: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The member being banned from the channel.')),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the channel from which a member is being banned.'),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the ban was created.')),
        ]),
        CreatedBy: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The <code>AppInstanceUser</code> who created the ban.')),
        ]),
      }),
    ),
    v.description('The details of a channel ban.'),
  ),
  v.metadata({ ref: 'ChannelBan' }),
)

export type ChannelBan = v.InferOutput<typeof ChannelBanSchema>

export const DescribeChannelBanResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelBan: v.intersect([
        ChannelBanSchema,
        v.pipe(v.any(), v.description('The details of the ban.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelBanResponse' }),
)

export type DescribeChannelBanResponse = v.InferOutput<typeof DescribeChannelBanResponseSchema>

export const ChannelMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvitedBy: v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the member who invited another member.'),
          ),
        ]),
        Type: v.intersect([
          ChannelMembershipTypeSchema,
          v.pipe(v.any(), v.description('The membership type set for the channel member.')),
        ]),
        Member: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The data of the channel member.')),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description("The ARN of the member's channel.")),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the channel membership was created.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which a channel membership was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('The details of a channel member.'),
  ),
  v.metadata({ ref: 'ChannelMembership' }),
)

export type ChannelMembership = v.InferOutput<typeof ChannelMembershipSchema>

export const DescribeChannelMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelMembership: v.intersect([
        ChannelMembershipSchema,
        v.pipe(v.any(), v.description('The details of the membership.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelMembershipResponse' }),
)

export type DescribeChannelMembershipResponse = v.InferOutput<
  typeof DescribeChannelMembershipResponseSchema
>

export const ChannelSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NonEmptyResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the channel.')),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the channel.')),
        ]),
        Mode: v.intersect([
          ChannelModeSchema,
          v.pipe(v.any(), v.description('The mode of the channel.')),
        ]),
        Privacy: v.intersect([
          ChannelPrivacySchema,
          v.pipe(v.any(), v.description('The privacy setting of the channel.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of the channel.')),
        ]),
        LastMessageTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the last message in a channel was sent.'),
          ),
        ]),
      }),
    ),
    v.description('Summary of the details of a <code>Channel</code>.'),
  ),
  v.metadata({ ref: 'ChannelSummary' }),
)

export type ChannelSummary = v.InferOutput<typeof ChannelSummarySchema>

export const AppInstanceUserMembershipSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ChannelMembershipTypeSchema,
          v.pipe(v.any(), v.description('The type of <code>ChannelMembership</code>.')),
        ]),
        ReadMarkerTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a message was last read.')),
        ]),
      }),
    ),
    v.description('Summary of the membership details of an <code>AppInstanceUser</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceUserMembershipSummary' }),
)

export type AppInstanceUserMembershipSummary = v.InferOutput<
  typeof AppInstanceUserMembershipSummarySchema
>

export const ChannelMembershipForAppInstanceUserSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelSummary: v.intersect([
          ChannelSummarySchema,
          v.pipe(v.any(), v.description('Summary of the details of a <code>Channel</code>.')),
        ]),
        AppInstanceUserMembershipSummary: v.intersect([
          AppInstanceUserMembershipSummarySchema,
          v.pipe(
            v.any(),
            v.description('Summary of the membership details of an <code>AppInstanceUser</code>.'),
          ),
        ]),
      }),
    ),
    v.description('Summary of the channel membership details of an <code>AppInstanceUser</code>.'),
  ),
  v.metadata({ ref: 'ChannelMembershipForAppInstanceUserSummary' }),
)

export type ChannelMembershipForAppInstanceUserSummary = v.InferOutput<
  typeof ChannelMembershipForAppInstanceUserSummarySchema
>

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelMembership: v.intersect([
        ChannelMembershipForAppInstanceUserSummarySchema,
        v.pipe(v.any(), v.description('The channel to which a user belongs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelMembershipForAppInstanceUserResponse' }),
)

export type DescribeChannelMembershipForAppInstanceUserResponse = v.InferOutput<
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema
>

export const ChannelModeratedByAppInstanceUserSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelSummary: v.intersect([
          ChannelSummarySchema,
          v.pipe(v.any(), v.description('Summary of the details of a <code>Channel</code>.')),
        ]),
      }),
    ),
    v.description('Summary of the details of a moderated channel.'),
  ),
  v.metadata({ ref: 'ChannelModeratedByAppInstanceUserSummary' }),
)

export type ChannelModeratedByAppInstanceUserSummary = v.InferOutput<
  typeof ChannelModeratedByAppInstanceUserSummarySchema
>

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channel: v.intersect([
        ChannelModeratedByAppInstanceUserSummarySchema,
        v.pipe(v.any(), v.description('The moderated channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelModeratedByAppInstanceUserResponse' }),
)

export type DescribeChannelModeratedByAppInstanceUserResponse = v.InferOutput<
  typeof DescribeChannelModeratedByAppInstanceUserResponseSchema
>

export const ChannelModeratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Moderator: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description("The moderator's data.")),
        ]),
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description("The ARN of the moderator's channel.")),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the moderator was created.')),
        ]),
        CreatedBy: v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description('The <code>AppInstanceUser</code> who created the moderator.'),
          ),
        ]),
      }),
    ),
    v.description('The details of a channel moderator.'),
  ),
  v.metadata({ ref: 'ChannelModerator' }),
)

export type ChannelModerator = v.InferOutput<typeof ChannelModeratorSchema>

export const DescribeChannelModeratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelModerator: v.intersect([
        ChannelModeratorSchema,
        v.pipe(v.any(), v.description('The details of the channel moderator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeChannelModeratorResponse' }),
)

export type DescribeChannelModeratorResponse = v.InferOutput<
  typeof DescribeChannelModeratorResponseSchema
>

export const DisassociatePhoneNumberFromUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociatePhoneNumberFromUserResponse' }),
)

export type DisassociatePhoneNumberFromUserResponse = v.InferOutput<
  typeof DisassociatePhoneNumberFromUserResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorResponse' }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorResponse = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberErrors: v.intersect([
        PhoneNumberErrorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupResponse' }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponse = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema
>

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSigninDelegateGroupsFromAccountResponse' }),
)

export type DisassociateSigninDelegateGroupsFromAccountResponse = v.InferOutput<
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema
>

export const GetAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      Account: v.intersect([
        AccountSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccountResponse' }),
)

export type GetAccountResponse = v.InferOutput<typeof GetAccountResponseSchema>

export const AccountSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DisableRemoteControl: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Setting that stops or starts remote control of shared screens during meetings.',
            ),
          ),
        ]),
        EnableDialOut: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'AccountSettings' }),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountSettings: v.intersect([
        AccountSettingsSchema,
        v.pipe(v.any(), v.description('The Amazon Chime account settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccountSettingsResponse' }),
)

export type GetAccountSettingsResponse = v.InferOutput<typeof GetAccountSettingsResponseSchema>

export const RetentionDaysSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5475)),
  v.metadata({ ref: 'RetentionDays' }),
)

export type RetentionDays = v.InferOutput<typeof RetentionDaysSchema>

export const ChannelRetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RetentionDays: v.intersect([
          RetentionDaysSchema,
          v.pipe(v.any(), v.description('The time in days to retain the messages in a channel.')),
        ]),
      }),
    ),
    v.description('The details of the retention settings for a channel.'),
  ),
  v.metadata({ ref: 'ChannelRetentionSettings' }),
)

export type ChannelRetentionSettings = v.InferOutput<typeof ChannelRetentionSettingsSchema>

export const AppInstanceRetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelRetentionSettings: v.intersect([
          ChannelRetentionSettingsSchema,
          v.pipe(
            v.any(),
            v.description('The length of time in days to retain the messages in a channel.'),
          ),
        ]),
      }),
    ),
    v.description('The details of the data-retention settings for an <code>AppInstance</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceRetentionSettings' }),
)

export type AppInstanceRetentionSettings = v.InferOutput<typeof AppInstanceRetentionSettingsSchema>

export const GetAppInstanceRetentionSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceRetentionSettings: v.intersect([
        AppInstanceRetentionSettingsSchema,
        v.pipe(v.any(), v.description('The retention settings for the <code>AppInstance</code>.')),
      ]),
      InitiateDeletionTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppInstanceRetentionSettingsResponse' }),
)

export type GetAppInstanceRetentionSettingsResponse = v.InferOutput<
  typeof GetAppInstanceRetentionSettingsResponseSchema
>

export const AppInstanceDataTypeSchema = v.pipe(
  v.picklist(['Channel', 'ChannelMessage']),
  v.metadata({ ref: 'AppInstanceDataType' }),
)

export type AppInstanceDataType = v.InferOutput<typeof AppInstanceDataTypeSchema>

export const AppInstanceStreamingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AppInstanceDataType: v.intersect([
        AppInstanceDataTypeSchema,
        v.pipe(v.any(), v.description('The type of data to be streamed.')),
      ]),
      ResourceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
    }),
    v.description('The details of the streaming configuration of an <code>AppInstance</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceStreamingConfiguration' }),
)

export type AppInstanceStreamingConfiguration = v.InferOutput<
  typeof AppInstanceStreamingConfigurationSchema
>

export const AppInstanceStreamingConfigurationListSchema = v.pipe(
  v.pipe(v.array(AppInstanceStreamingConfigurationSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'AppInstanceStreamingConfigurationList' }),
)

export type AppInstanceStreamingConfigurationList = v.InferOutput<
  typeof AppInstanceStreamingConfigurationListSchema
>

export const GetAppInstanceStreamingConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceStreamingConfigurations: v.intersect([
        AppInstanceStreamingConfigurationListSchema,
        v.pipe(v.any(), v.description('The streaming settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppInstanceStreamingConfigurationsResponse' }),
)

export type GetAppInstanceStreamingConfigurationsResponse = v.InferOutput<
  typeof GetAppInstanceStreamingConfigurationsResponseSchema
>

export const GetAttendeeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attendee: v.intersect([
        AttendeeSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK attendee information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAttendeeResponse' }),
)

export type GetAttendeeResponse = v.InferOutput<typeof GetAttendeeResponseSchema>

export const GetBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The chat bot details.'))]),
    }),
  ),
  v.metadata({ ref: 'GetBotResponse' }),
)

export type GetBotResponse = v.InferOutput<typeof GetBotResponseSchema>

export const MessageIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'MessageId' }),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const ContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Content' }),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const ChannelMessageTypeSchema = v.pipe(
  v.picklist(['STANDARD', 'CONTROL']),
  v.metadata({ ref: 'ChannelMessageType' }),
)

export type ChannelMessageType = v.InferOutput<typeof ChannelMessageTypeSchema>

export const NonNullableBooleanSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'NonNullableBoolean' }),
)

export type NonNullableBoolean = v.InferOutput<typeof NonNullableBooleanSchema>

export const ChannelMessagePersistenceTypeSchema = v.pipe(
  v.picklist(['PERSISTENT', 'NON_PERSISTENT']),
  v.metadata({ ref: 'ChannelMessagePersistenceType' }),
)

export type ChannelMessagePersistenceType = v.InferOutput<
  typeof ChannelMessagePersistenceTypeSchema
>

export const ChannelMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the channel.')),
        ]),
        MessageId: v.intersect([
          MessageIdSchema,
          v.pipe(v.any(), v.description('The ID of a message.')),
        ]),
        Content: v.intersect([
          ContentSchema,
          v.pipe(v.any(), v.description('The message content.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The message metadata.')),
        ]),
        Type: v.intersect([
          ChannelMessageTypeSchema,
          v.pipe(v.any(), v.description('The message type.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the message was created.')),
        ]),
        LastEditedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a message was edited.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a message was updated.')),
        ]),
        Sender: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The message sender.')),
        ]),
        Redacted: v.intersect([
          NonNullableBooleanSchema,
          v.pipe(v.any(), v.description('Hides the content of a message.')),
        ]),
        Persistence: v.intersect([
          ChannelMessagePersistenceTypeSchema,
          v.pipe(v.any(), v.description('The persistence setting for a channel message.')),
        ]),
      }),
    ),
    v.description('The details of a message in a channel.'),
  ),
  v.metadata({ ref: 'ChannelMessage' }),
)

export type ChannelMessage = v.InferOutput<typeof ChannelMessageSchema>

export const GetChannelMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelMessage: v.intersect([
        ChannelMessageSchema,
        v.pipe(v.any(), v.description('The details of and content in the message.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetChannelMessageResponse' }),
)

export type GetChannelMessageResponse = v.InferOutput<typeof GetChannelMessageResponseSchema>

export const EventsConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BotId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The bot ID.'))]),
        OutboundEventsHTTPSEndpoint: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description('HTTPS endpoint that allows a bot to receive outgoing events.'),
          ),
        ]),
        LambdaFunctionArn: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description('Lambda function ARN that allows a bot to receive outgoing events.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
    ),
  ),
  v.metadata({ ref: 'EventsConfiguration' }),
)

export type EventsConfiguration = v.InferOutput<typeof EventsConfigurationSchema>

export const GetEventsConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventsConfiguration: v.intersect([
        EventsConfigurationSchema,
        v.pipe(v.any(), v.description('The events configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEventsConfigurationResponse' }),
)

export type GetEventsConfigurationResponse = v.InferOutput<
  typeof GetEventsConfigurationResponseSchema
>

export const BusinessCallingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CdrBucket: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon S3 bucket designated for call detail record storage.'),
          ),
        ]),
      }),
    ),
    v.description(
      "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
    ),
  ),
  v.metadata({ ref: 'BusinessCallingSettings' }),
)

export type BusinessCallingSettings = v.InferOutput<typeof BusinessCallingSettingsSchema>

export const VoiceConnectorSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CdrBucket: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon S3 bucket designated for call detail record storage.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
    ),
  ),
  v.metadata({ ref: 'VoiceConnectorSettings' }),
)

export type VoiceConnectorSettings = v.InferOutput<typeof VoiceConnectorSettingsSchema>

export const GetGlobalSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      BusinessCalling: v.intersect([
        BusinessCallingSettingsSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Business Calling settings.')),
      ]),
      VoiceConnector: v.intersect([
        VoiceConnectorSettingsSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGlobalSettingsResponse' }),
)

export type GetGlobalSettingsResponse = v.InferOutput<typeof GetGlobalSettingsResponseSchema>

export const GetMediaCapturePipelineResponseSchema = v.pipe(
  v.partial(
    v.object({
      MediaCapturePipeline: v.intersect([
        MediaCapturePipelineSchema,
        v.pipe(v.any(), v.description('The media capture pipeline object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMediaCapturePipelineResponse' }),
)

export type GetMediaCapturePipelineResponse = v.InferOutput<
  typeof GetMediaCapturePipelineResponseSchema
>

export const GetMeetingResponseSchema = v.pipe(
  v.partial(
    v.object({
      Meeting: v.intersect([
        MeetingSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK meeting information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMeetingResponse' }),
)

export type GetMeetingResponse = v.InferOutput<typeof GetMeetingResponseSchema>

export const UrlTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'UrlType' }),
)

export type UrlType = v.InferOutput<typeof UrlTypeSchema>

export const MessagingSessionEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Url: v.intersect([
          UrlTypeSchema,
          v.pipe(
            v.any(),
            v.description('The endpoint to which you establish a websocket connection.'),
          ),
        ]),
      }),
    ),
    v.description('The websocket endpoint used to connect to Amazon Chime SDK messaging.'),
  ),
  v.metadata({ ref: 'MessagingSessionEndpoint' }),
)

export type MessagingSessionEndpoint = v.InferOutput<typeof MessagingSessionEndpointSchema>

export const GetMessagingSessionEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        MessagingSessionEndpointSchema,
        v.pipe(v.any(), v.description('The endpoint returned in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMessagingSessionEndpointResponse' }),
)

export type GetMessagingSessionEndpointResponse = v.InferOutput<
  typeof GetMessagingSessionEndpointResponseSchema
>

export const Alpha2CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
  v.metadata({ ref: 'Alpha2CountryCode' }),
)

export type Alpha2CountryCode = v.InferOutput<typeof Alpha2CountryCodeSchema>

export const PhoneNumberTypeSchema = v.pipe(
  v.picklist(['Local', 'TollFree']),
  v.metadata({ ref: 'PhoneNumberType' }),
)

export type PhoneNumberType = v.InferOutput<typeof PhoneNumberTypeSchema>

export const PhoneNumberStatusSchema = v.pipe(
  v.picklist([
    'AcquireInProgress',
    'AcquireFailed',
    'Unassigned',
    'Assigned',
    'ReleaseInProgress',
    'DeleteInProgress',
    'ReleaseFailed',
    'DeleteFailed',
  ]),
  v.metadata({ ref: 'PhoneNumberStatus' }),
)

export type PhoneNumberStatus = v.InferOutput<typeof PhoneNumberStatusSchema>

export const PhoneNumberCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InboundCall: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Allows or denies inbound calling for the specified phone number.'),
          ),
        ]),
        OutboundCall: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Allows or denies outbound calling for the specified phone number.'),
          ),
        ]),
        InboundSMS: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Allows or denies inbound SMS messaging for the specified phone number.'),
          ),
        ]),
        OutboundSMS: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Allows or denies outbound SMS messaging for the specified phone number.',
            ),
          ),
        ]),
        InboundMMS: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Allows or denies inbound MMS messaging for the specified phone number.'),
          ),
        ]),
        OutboundMMS: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Allows or denies outbound MMS messaging for the specified phone number.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumberCapabilities' }),
)

export type PhoneNumberCapabilities = v.InferOutput<typeof PhoneNumberCapabilitiesSchema>

export const PhoneNumberAssociationNameSchema = v.pipe(
  v.picklist(['AccountId', 'UserId', 'VoiceConnectorId', 'VoiceConnectorGroupId', 'SipRuleId']),
  v.metadata({ ref: 'PhoneNumberAssociationName' }),
)

export type PhoneNumberAssociationName = v.InferOutput<typeof PhoneNumberAssociationNameSchema>

export const PhoneNumberAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Contains the ID for the entity specified in Name.')),
        ]),
        Name: v.intersect([
          PhoneNumberAssociationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the association with an Amazon Chime account ID, user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
            ),
          ),
        ]),
        AssociatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of the phone number association, in ISO 8601 format.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumberAssociation' }),
)

export type PhoneNumberAssociation = v.InferOutput<typeof PhoneNumberAssociationSchema>

export const PhoneNumberAssociationListSchema = v.pipe(
  v.array(PhoneNumberAssociationSchema),
  v.metadata({ ref: 'PhoneNumberAssociationList' }),
)

export type PhoneNumberAssociationList = v.InferOutput<typeof PhoneNumberAssociationListSchema>

export const CallingNameStatusSchema = v.pipe(
  v.picklist(['Unassigned', 'UpdateInProgress', 'UpdateSucceeded', 'UpdateFailed']),
  v.metadata({ ref: 'CallingNameStatus' }),
)

export type CallingNameStatus = v.InferOutput<typeof CallingNameStatusSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PhoneNumberId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The phone number ID.')),
        ]),
        E164PhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
        ]),
        Country: v.intersect([
          Alpha2CountryCodeSchema,
          v.pipe(v.any(), v.description('The phone number country. Format: ISO 3166-1 alpha-2.')),
        ]),
        Type: v.intersect([
          PhoneNumberTypeSchema,
          v.pipe(v.any(), v.description('The phone number type.')),
        ]),
        ProductType: v.intersect([
          PhoneNumberProductTypeSchema,
          v.pipe(v.any(), v.description('The phone number product type.')),
        ]),
        Status: v.intersect([
          PhoneNumberStatusSchema,
          v.pipe(v.any(), v.description('The phone number status.')),
        ]),
        Capabilities: v.intersect([
          PhoneNumberCapabilitiesSchema,
          v.pipe(v.any(), v.description('The phone number capabilities.')),
        ]),
        Associations: v.intersect([
          PhoneNumberAssociationListSchema,
          v.pipe(v.any(), v.description('The phone number associations.')),
        ]),
        CallingName: v.intersect([
          CallingNameSchema,
          v.pipe(
            v.any(),
            v.description('The outbound calling name associated with the phone number.'),
          ),
        ]),
        CallingNameStatus: v.intersect([
          CallingNameStatusSchema,
          v.pipe(v.any(), v.description('The outbound calling name status.')),
        ]),
        CreatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The phone number creation timestamp, in ISO 8601 format.'),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The updated phone number timestamp, in ISO 8601 format.')),
        ]),
        DeletionTimestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The deleted phone number timestamp, in ISO 8601 format.')),
        ]),
      }),
    ),
    v.description(
      'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const GetPhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumber: v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPhoneNumberResponse' }),
)

export type GetPhoneNumberResponse = v.InferOutput<typeof GetPhoneNumberResponseSchema>

export const GetPhoneNumberOrderResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberOrder: v.intersect([
        PhoneNumberOrderSchema,
        v.pipe(v.any(), v.description('The phone number order details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPhoneNumberOrderResponse' }),
)

export type GetPhoneNumberOrderResponse = v.InferOutput<typeof GetPhoneNumberOrderResponseSchema>

export const GetPhoneNumberSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CallingName: v.intersect([
        CallingNameSchema,
        v.pipe(v.any(), v.description('The default outbound calling name for the account.')),
      ]),
      CallingNameUpdatedTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The updated outbound calling name timestamp, in ISO 8601 format.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPhoneNumberSettingsResponse' }),
)

export type GetPhoneNumberSettingsResponse = v.InferOutput<
  typeof GetPhoneNumberSettingsResponseSchema
>

export const GetProxySessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProxySession: v.intersect([
        ProxySessionSchema,
        v.pipe(v.any(), v.description('The proxy session details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProxySessionResponse' }),
)

export type GetProxySessionResponse = v.InferOutput<typeof GetProxySessionResponseSchema>

export const RoomRetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RetentionDays: v.intersect([
          RetentionDaysSchema,
          v.pipe(
            v.any(),
            v.description('The number of days for which to retain chat-room messages.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
    ),
  ),
  v.metadata({ ref: 'RoomRetentionSettings' }),
)

export type RoomRetentionSettings = v.InferOutput<typeof RoomRetentionSettingsSchema>

export const ConversationRetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RetentionDays: v.intersect([
          RetentionDaysSchema,
          v.pipe(
            v.any(),
            v.description('The number of days for which to retain conversation messages.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
    ),
  ),
  v.metadata({ ref: 'ConversationRetentionSettings' }),
)

export type ConversationRetentionSettings = v.InferOutput<
  typeof ConversationRetentionSettingsSchema
>

export const RetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoomRetentionSettings: v.intersect([
          RoomRetentionSettingsSchema,
          v.pipe(v.any(), v.description('The chat room retention settings.')),
        ]),
        ConversationRetentionSettings: v.intersect([
          ConversationRetentionSettingsSchema,
          v.pipe(v.any(), v.description('The chat conversation retention settings.')),
        ]),
      }),
    ),
    v.description(
      'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
    ),
  ),
  v.metadata({ ref: 'RetentionSettings' }),
)

export type RetentionSettings = v.InferOutput<typeof RetentionSettingsSchema>

export const GetRetentionSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RetentionSettings: v.intersect([
        RetentionSettingsSchema,
        v.pipe(v.any(), v.description('The retention settings.')),
      ]),
      InitiateDeletionTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRetentionSettingsResponse' }),
)

export type GetRetentionSettingsResponse = v.InferOutput<typeof GetRetentionSettingsResponseSchema>

export const GetRoomResponseSchema = v.pipe(
  v.partial(
    v.object({
      Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
    }),
  ),
  v.metadata({ ref: 'GetRoomResponse' }),
)

export type GetRoomResponse = v.InferOutput<typeof GetRoomResponseSchema>

export const GetSipMediaApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplication: v.intersect([
        SipMediaApplicationSchema,
        v.pipe(v.any(), v.description('The SIP media application details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSipMediaApplicationResponse' }),
)

export type GetSipMediaApplicationResponse = v.InferOutput<
  typeof GetSipMediaApplicationResponseSchema
>

export const SipMediaApplicationLoggingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableSipMediaApplicationMessageLogs: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Enables application message logs for the SIP media application.'),
          ),
        ]),
      }),
    ),
    v.description('Logging configuration of the SIP media application.'),
  ),
  v.metadata({ ref: 'SipMediaApplicationLoggingConfiguration' }),
)

export type SipMediaApplicationLoggingConfiguration = v.InferOutput<
  typeof SipMediaApplicationLoggingConfigurationSchema
>

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationLoggingConfiguration: v.intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The actual logging configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSipMediaApplicationLoggingConfigurationResponse' }),
)

export type GetSipMediaApplicationLoggingConfigurationResponse = v.InferOutput<
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema
>

export const GetSipRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipRule: v.intersect([
        SipRuleSchema,
        v.pipe(v.any(), v.description('The SIP rule details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSipRuleResponse' }),
)

export type GetSipRuleResponse = v.InferOutput<typeof GetSipRuleResponseSchema>

export const GetUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user details.'))]),
    }),
  ),
  v.metadata({ ref: 'GetUserResponse' }),
)

export type GetUserResponse = v.InferOutput<typeof GetUserResponseSchema>

export const TelephonySettingsSchema = v.pipe(
  v.pipe(
    v.object({
      InboundCalling: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Allows or denies inbound calling.')),
      ]),
      OutboundCalling: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Allows or denies outbound calling.')),
      ]),
      SMS: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Allows or denies SMS messaging.')),
      ]),
    }),
    v.description(
      'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
    ),
  ),
  v.metadata({ ref: 'TelephonySettings' }),
)

export type TelephonySettings = v.InferOutput<typeof TelephonySettingsSchema>

export const UserSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      Telephony: v.intersect([
        TelephonySettingsSchema,
        v.pipe(v.any(), v.description('The telephony settings associated with the user.')),
      ]),
    }),
    v.description(
      'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
    ),
  ),
  v.metadata({ ref: 'UserSettings' }),
)

export type UserSettings = v.InferOutput<typeof UserSettingsSchema>

export const GetUserSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserSettings: v.intersect([
        UserSettingsSchema,
        v.pipe(v.any(), v.description('The user settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUserSettingsResponse' }),
)

export type GetUserSettingsResponse = v.InferOutput<typeof GetUserSettingsResponseSchema>

export const GetVoiceConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnector: v.intersect([
        VoiceConnectorSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorResponse' }),
)

export type GetVoiceConnectorResponse = v.InferOutput<typeof GetVoiceConnectorResponseSchema>

export const DNISEmergencyCallingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EmergencyPhoneNumber: v.intersect([
        E164PhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description('The DNIS phone number to route emergency calls to, in E.164 format.'),
        ),
      ]),
      TestPhoneNumber: v.optional(
        v.intersect([
          E164PhoneNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The DNIS phone number to route test emergency calls to, in E.164 format.',
            ),
          ),
        ]),
      ),
      CallingCountry: v.intersect([
        Alpha2CountryCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The country from which emergency calls are allowed, in ISO 3166-1 alpha-2 format.',
          ),
        ),
      ]),
    }),
    v.description(
      "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
    ),
  ),
  v.metadata({ ref: 'DNISEmergencyCallingConfiguration' }),
)

export type DNISEmergencyCallingConfiguration = v.InferOutput<
  typeof DNISEmergencyCallingConfigurationSchema
>

export const DNISEmergencyCallingConfigurationListSchema = v.pipe(
  v.array(DNISEmergencyCallingConfigurationSchema),
  v.metadata({ ref: 'DNISEmergencyCallingConfigurationList' }),
)

export type DNISEmergencyCallingConfigurationList = v.InferOutput<
  typeof DNISEmergencyCallingConfigurationListSchema
>

export const EmergencyCallingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DNIS: v.intersect([
          DNISEmergencyCallingConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
    ),
  ),
  v.metadata({ ref: 'EmergencyCallingConfiguration' }),
)

export type EmergencyCallingConfiguration = v.InferOutput<
  typeof EmergencyCallingConfigurationSchema
>

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      EmergencyCallingConfiguration: v.intersect([
        EmergencyCallingConfigurationSchema,
        v.pipe(v.any(), v.description('The emergency calling configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorEmergencyCallingConfigurationResponse' }),
)

export type GetVoiceConnectorEmergencyCallingConfigurationResponse = v.InferOutput<
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const GetVoiceConnectorGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorGroup: v.intersect([
        VoiceConnectorGroupSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector group details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorGroupResponse' }),
)

export type GetVoiceConnectorGroupResponse = v.InferOutput<
  typeof GetVoiceConnectorGroupResponseSchema
>

export const LoggingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EnableSIPLogs: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
          ),
        ]),
        EnableMediaMetricLogs: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
    ),
  ),
  v.metadata({ ref: 'LoggingConfiguration' }),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const GetVoiceConnectorLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The logging configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorLoggingConfigurationResponse' }),
)

export type GetVoiceConnectorLoggingConfigurationResponse = v.InferOutput<
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema
>

export const PortSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'Port' }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const OriginationRouteProtocolSchema = v.pipe(
  v.picklist(['TCP', 'UDP']),
  v.metadata({ ref: 'OriginationRouteProtocol' }),
)

export type OriginationRouteProtocol = v.InferOutput<typeof OriginationRouteProtocolSchema>

export const OriginationRoutePrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'OriginationRoutePriority' }),
)

export type OriginationRoutePriority = v.InferOutput<typeof OriginationRoutePrioritySchema>

export const OriginationRouteWeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'OriginationRouteWeight' }),
)

export type OriginationRouteWeight = v.InferOutput<typeof OriginationRouteWeightSchema>

export const OriginationRouteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Host: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The FQDN or IP address to contact for origination traffic.'),
          ),
        ]),
        Port: v.intersect([
          PortSchema,
          v.pipe(
            v.any(),
            v.description('The designated origination route port. Defaults to 5060.'),
          ),
        ]),
        Protocol: v.intersect([
          OriginationRouteProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol to use for the origination route. Encryption-enabled Amazon Chime Voice Connectors use TCP protocol by default.',
            ),
          ),
        ]),
        Priority: v.intersect([
          OriginationRoutePrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The priority associated with the host, with 1 being the highest priority. Higher priority hosts are attempted first.',
            ),
          ),
        ]),
        Weight: v.intersect([
          OriginationRouteWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The weight associated with the host. If hosts are equal in priority, calls are redistributed among them based on their relative weight.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'OriginationRoute' }),
)

export type OriginationRoute = v.InferOutput<typeof OriginationRouteSchema>

export const OriginationRouteListSchema = v.pipe(
  v.array(OriginationRouteSchema),
  v.metadata({ ref: 'OriginationRouteList' }),
)

export type OriginationRouteList = v.InferOutput<typeof OriginationRouteListSchema>

export const OriginationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Routes: v.intersect([
          OriginationRouteListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
            ),
          ),
        ]),
        Disabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'Origination' }),
)

export type Origination = v.InferOutput<typeof OriginationSchema>

export const GetVoiceConnectorOriginationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Origination: v.intersect([
        OriginationSchema,
        v.pipe(v.any(), v.description('The origination setting details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorOriginationResponse' }),
)

export type GetVoiceConnectorOriginationResponse = v.InferOutput<
  typeof GetVoiceConnectorOriginationResponseSchema
>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const ProxySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DefaultSessionExpiryMinutes: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The default number of minutes allowed for proxy sessions.'),
          ),
        ]),
        Disabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
            ),
          ),
        ]),
        FallBackPhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(
            v.any(),
            v.description('The phone number to route calls to after a proxy session expires.'),
          ),
        ]),
        PhoneNumberCountries: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('The countries for proxy phone numbers to be selected from.'),
          ),
        ]),
      }),
    ),
    v.description('The proxy configuration for an Amazon Chime Voice Connector.'),
  ),
  v.metadata({ ref: 'Proxy' }),
)

export type Proxy = v.InferOutput<typeof ProxySchema>

export const GetVoiceConnectorProxyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Proxy: v.intersect([
        ProxySchema,
        v.pipe(v.any(), v.description('The proxy configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorProxyResponse' }),
)

export type GetVoiceConnectorProxyResponse = v.InferOutput<
  typeof GetVoiceConnectorProxyResponseSchema
>

export const DataRetentionInHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'DataRetentionInHours' }),
)

export type DataRetentionInHours = v.InferOutput<typeof DataRetentionInHoursSchema>

export const NotificationTargetSchema = v.pipe(
  v.picklist(['EventBridge', 'SNS', 'SQS']),
  v.metadata({ ref: 'NotificationTarget' }),
)

export type NotificationTarget = v.InferOutput<typeof NotificationTargetSchema>

export const StreamingNotificationTargetSchema = v.pipe(
  v.pipe(
    v.object({
      NotificationTarget: v.intersect([
        NotificationTargetSchema,
        v.pipe(v.any(), v.description('The streaming notification target.')),
      ]),
    }),
    v.description('The targeted recipient for a streaming configuration notification.'),
  ),
  v.metadata({ ref: 'StreamingNotificationTarget' }),
)

export type StreamingNotificationTarget = v.InferOutput<typeof StreamingNotificationTargetSchema>

export const StreamingNotificationTargetListSchema = v.pipe(
  v.pipe(v.array(StreamingNotificationTargetSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'StreamingNotificationTargetList' }),
)

export type StreamingNotificationTargetList = v.InferOutput<
  typeof StreamingNotificationTargetListSchema
>

export const StreamingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DataRetentionInHours: v.intersect([
        DataRetentionInHoursSchema,
        v.pipe(
          v.any(),
          v.description('The retention period, in hours, for the Amazon Kinesis data.'),
        ),
      ]),
      Disabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('When true, media streaming to Amazon Kinesis is turned off.'),
          ),
        ]),
      ),
      StreamingNotificationTargets: v.optional(
        v.intersect([
          StreamingNotificationTargetListSchema,
          v.pipe(v.any(), v.description('The streaming notification targets.')),
        ]),
      ),
    }),
    v.description(
      'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
    ),
  ),
  v.metadata({ ref: 'StreamingConfiguration' }),
)

export type StreamingConfiguration = v.InferOutput<typeof StreamingConfigurationSchema>

export const GetVoiceConnectorStreamingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      StreamingConfiguration: v.intersect([
        StreamingConfigurationSchema,
        v.pipe(v.any(), v.description('The streaming configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorStreamingConfigurationResponse' }),
)

export type GetVoiceConnectorStreamingConfigurationResponse = v.InferOutput<
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema
>

export const CpsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'CpsLimit' }),
)

export type CpsLimit = v.InferOutput<typeof CpsLimitSchema>

export const CallingRegionSchema = v.pipe(v.string(), v.metadata({ ref: 'CallingRegion' }))

export type CallingRegion = v.InferOutput<typeof CallingRegionSchema>

export const CallingRegionListSchema = v.pipe(
  v.array(CallingRegionSchema),
  v.metadata({ ref: 'CallingRegionList' }),
)

export type CallingRegionList = v.InferOutput<typeof CallingRegionListSchema>

export const TerminationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CpsLimit: v.intersect([
          CpsLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The limit on calls per second. Max value based on account service quota. Default value of 1.',
            ),
          ),
        ]),
        DefaultPhoneNumber: v.intersect([
          E164PhoneNumberSchema,
          v.pipe(v.any(), v.description('The default caller ID phone number.')),
        ]),
        CallingRegions: v.intersect([
          CallingRegionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
            ),
          ),
        ]),
        CidrAllowedList: v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description('The IP addresses allowed to make calls, in CIDR format. Required.'),
          ),
        ]),
        Disabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When termination settings are disabled, outbound calls can not be made.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
    ),
  ),
  v.metadata({ ref: 'Termination' }),
)

export type Termination = v.InferOutput<typeof TerminationSchema>

export const GetVoiceConnectorTerminationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Termination: v.intersect([
        TerminationSchema,
        v.pipe(v.any(), v.description('The termination setting details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorTerminationResponse' }),
)

export type GetVoiceConnectorTerminationResponse = v.InferOutput<
  typeof GetVoiceConnectorTerminationResponseSchema
>

export const TerminationHealthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          Iso8601TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp, in ISO 8601 format.')),
        ]),
        Source: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The source IP address.')),
        ]),
      }),
    ),
    v.description(
      'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
    ),
  ),
  v.metadata({ ref: 'TerminationHealth' }),
)

export type TerminationHealth = v.InferOutput<typeof TerminationHealthSchema>

export const GetVoiceConnectorTerminationHealthResponseSchema = v.pipe(
  v.partial(
    v.object({
      TerminationHealth: v.intersect([
        TerminationHealthSchema,
        v.pipe(v.any(), v.description('The termination health details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetVoiceConnectorTerminationHealthResponse' }),
)

export type GetVoiceConnectorTerminationHealthResponse = v.InferOutput<
  typeof GetVoiceConnectorTerminationHealthResponseSchema
>

export const EmailStatusSchema = v.pipe(
  v.picklist(['NotSent', 'Sent', 'Failed']),
  v.metadata({ ref: 'EmailStatus' }),
)

export type EmailStatus = v.InferOutput<typeof EmailStatusSchema>

export const InviteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InviteId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The invite ID.'))]),
        Status: v.intersect([
          InviteStatusSchema,
          v.pipe(v.any(), v.description('The status of the invite.')),
        ]),
        EmailAddress: v.intersect([
          EmailAddressSchema,
          v.pipe(v.any(), v.description('The email address to which the invite is sent.')),
        ]),
        EmailStatus: v.intersect([
          EmailStatusSchema,
          v.pipe(v.any(), v.description('The status of the invite email.')),
        ]),
      }),
    ),
    v.description(
      'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
    ),
  ),
  v.metadata({ ref: 'Invite' }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const InviteListSchema = v.pipe(v.array(InviteSchema), v.metadata({ ref: 'InviteList' }))

export type InviteList = v.InferOutput<typeof InviteListSchema>

export const InviteUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Invites: v.intersect([
        InviteListSchema,
        v.pipe(v.any(), v.description('The email invitation details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'InviteUsersResponse' }),
)

export type InviteUsersResponse = v.InferOutput<typeof InviteUsersResponseSchema>

export const AccountListSchema = v.pipe(v.array(AccountSchema), v.metadata({ ref: 'AccountList' }))

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accounts: v.intersect([
        AccountListSchema,
        v.pipe(v.any(), v.description('List of Amazon Chime accounts and account details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountsResponse' }),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const AppInstanceAdminSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Admin: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The details of the <code>AppInstanceAdmin</code>.')),
        ]),
      }),
    ),
    v.description('Summary of the details of an <code>AppInstanceAdmin</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceAdminSummary' }),
)

export type AppInstanceAdminSummary = v.InferOutput<typeof AppInstanceAdminSummarySchema>

export const AppInstanceAdminListSchema = v.pipe(
  v.array(AppInstanceAdminSummarySchema),
  v.metadata({ ref: 'AppInstanceAdminList' }),
)

export type AppInstanceAdminList = v.InferOutput<typeof AppInstanceAdminListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAppInstanceAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>.')),
      ]),
      AppInstanceAdmins: v.intersect([
        AppInstanceAdminListSchema,
        v.pipe(v.any(), v.description('The information for each administrator.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token returned from previous API requests until the number of administrators is reached.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAppInstanceAdminsResponse' }),
)

export type ListAppInstanceAdminsResponse = v.InferOutput<
  typeof ListAppInstanceAdminsResponseSchema
>

export const AppInstanceUserSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppInstanceUserArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
        ]),
        Name: v.intersect([
          UserNameSchema,
          v.pipe(v.any(), v.description('The name of an <code>AppInstanceUser</code>.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
        ]),
      }),
    ),
    v.description('Summary of the details of an <code>AppInstanceUser</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceUserSummary' }),
)

export type AppInstanceUserSummary = v.InferOutput<typeof AppInstanceUserSummarySchema>

export const AppInstanceUserListSchema = v.pipe(
  v.array(AppInstanceUserSummarySchema),
  v.metadata({ ref: 'AppInstanceUserList' }),
)

export type AppInstanceUserList = v.InferOutput<typeof AppInstanceUserListSchema>

export const ListAppInstanceUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>.')),
      ]),
      AppInstanceUsers: v.intersect([
        AppInstanceUserListSchema,
        v.pipe(
          v.any(),
          v.description('The information for each requested <code>AppInstanceUser</code>.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested users are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAppInstanceUsersResponse' }),
)

export type ListAppInstanceUsersResponse = v.InferOutput<typeof ListAppInstanceUsersResponseSchema>

export const AppInstanceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppInstanceArn: v.intersect([
          ChimeArnSchema,
          v.pipe(v.any(), v.description('The <code>AppInstance</code> ARN.')),
        ]),
        Name: v.intersect([
          NonEmptyResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the <code>AppInstance</code>.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of the <code>AppInstance</code>.')),
        ]),
      }),
    ),
    v.description('Summary of the data for an <code>AppInstance</code>.'),
  ),
  v.metadata({ ref: 'AppInstanceSummary' }),
)

export type AppInstanceSummary = v.InferOutput<typeof AppInstanceSummarySchema>

export const AppInstanceListSchema = v.pipe(
  v.array(AppInstanceSummarySchema),
  v.metadata({ ref: 'AppInstanceList' }),
)

export type AppInstanceList = v.InferOutput<typeof AppInstanceListSchema>

export const ListAppInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstances: v.intersect([
        AppInstanceListSchema,
        v.pipe(v.any(), v.description('The information for each <code>AppInstance</code>.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAppInstancesResponse' }),
)

export type ListAppInstancesResponse = v.InferOutput<typeof ListAppInstancesResponseSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListAttendeeTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttendeeTagsResponse' }),
)

export type ListAttendeeTagsResponse = v.InferOutput<typeof ListAttendeeTagsResponseSchema>

export const ListAttendeesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Attendees: v.intersect([
        AttendeeListSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK attendee information.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttendeesResponse' }),
)

export type ListAttendeesResponse = v.InferOutput<typeof ListAttendeesResponseSchema>

export const BotListSchema = v.pipe(v.array(BotSchema), v.metadata({ ref: 'BotList' }))

export type BotList = v.InferOutput<typeof BotListSchema>

export const ListBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Bots: v.intersect([
        BotListSchema,
        v.pipe(v.any(), v.description('List of bots and bot details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotsResponse' }),
)

export type ListBotsResponse = v.InferOutput<typeof ListBotsResponseSchema>

export const ChannelBanSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Member: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The member being banned from a channel.')),
        ]),
      }),
    ),
    v.description('Summary of the details of a <code>ChannelBan</code>.'),
  ),
  v.metadata({ ref: 'ChannelBanSummary' }),
)

export type ChannelBanSummary = v.InferOutput<typeof ChannelBanSummarySchema>

export const ChannelBanSummaryListSchema = v.pipe(
  v.array(ChannelBanSummarySchema),
  v.metadata({ ref: 'ChannelBanSummaryList' }),
)

export type ChannelBanSummaryList = v.InferOutput<typeof ChannelBanSummaryListSchema>

export const ListChannelBansResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested bans are returned.',
          ),
        ),
      ]),
      ChannelBans: v.intersect([
        ChannelBanSummaryListSchema,
        v.pipe(v.any(), v.description('The information for each requested ban.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelBansResponse' }),
)

export type ListChannelBansResponse = v.InferOutput<typeof ListChannelBansResponseSchema>

export const ChannelMembershipSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Member: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description("A member's summary data.")),
        ]),
      }),
    ),
    v.description('Summary of the details of a <code>ChannelMembership</code>.'),
  ),
  v.metadata({ ref: 'ChannelMembershipSummary' }),
)

export type ChannelMembershipSummary = v.InferOutput<typeof ChannelMembershipSummarySchema>

export const ChannelMembershipSummaryListSchema = v.pipe(
  v.array(ChannelMembershipSummarySchema),
  v.metadata({ ref: 'ChannelMembershipSummaryList' }),
)

export type ChannelMembershipSummaryList = v.InferOutput<typeof ChannelMembershipSummaryListSchema>

export const ListChannelMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      ChannelMemberships: v.intersect([
        ChannelMembershipSummaryListSchema,
        v.pipe(v.any(), v.description('The information for the requested channel memberships.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested channel memberships are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelMembershipsResponse' }),
)

export type ListChannelMembershipsResponse = v.InferOutput<
  typeof ListChannelMembershipsResponseSchema
>

export const ChannelMembershipForAppInstanceUserSummaryListSchema = v.pipe(
  v.array(ChannelMembershipForAppInstanceUserSummarySchema),
  v.metadata({ ref: 'ChannelMembershipForAppInstanceUserSummaryList' }),
)

export type ChannelMembershipForAppInstanceUserSummaryList = v.InferOutput<
  typeof ChannelMembershipForAppInstanceUserSummaryListSchema
>

export const ListChannelMembershipsForAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelMemberships: v.intersect([
        ChannelMembershipForAppInstanceUserSummaryListSchema,
        v.pipe(v.any(), v.description('The information for the requested channel memberships.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested users are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelMembershipsForAppInstanceUserResponse' }),
)

export type ListChannelMembershipsForAppInstanceUserResponse = v.InferOutput<
  typeof ListChannelMembershipsForAppInstanceUserResponseSchema
>

export const ChannelMessageSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageId: v.intersect([
          MessageIdSchema,
          v.pipe(v.any(), v.description('The ID of the message.')),
        ]),
        Content: v.intersect([
          ContentSchema,
          v.pipe(v.any(), v.description('The content of the message.')),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('The metadata of the message.')),
        ]),
        Type: v.intersect([
          ChannelMessageTypeSchema,
          v.pipe(v.any(), v.description('The type of message.')),
        ]),
        CreatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the message summary was created.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a message was last updated.')),
        ]),
        LastEditedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which a message was last edited.')),
        ]),
        Sender: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The message sender.')),
        ]),
        Redacted: v.intersect([
          NonNullableBooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether a message was redacted.')),
        ]),
      }),
    ),
    v.description('Summary of the messages in a <code>Channel</code>.'),
  ),
  v.metadata({ ref: 'ChannelMessageSummary' }),
)

export type ChannelMessageSummary = v.InferOutput<typeof ChannelMessageSummarySchema>

export const ChannelMessageSummaryListSchema = v.pipe(
  v.array(ChannelMessageSummarySchema),
  v.metadata({ ref: 'ChannelMessageSummaryList' }),
)

export type ChannelMessageSummaryList = v.InferOutput<typeof ChannelMessageSummaryListSchema>

export const ListChannelMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel containing the requested messages.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested messages are returned.',
          ),
        ),
      ]),
      ChannelMessages: v.intersect([
        ChannelMessageSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('The information about, and content of, each requested message.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelMessagesResponse' }),
)

export type ListChannelMessagesResponse = v.InferOutput<typeof ListChannelMessagesResponseSchema>

export const ChannelModeratorSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Moderator: v.intersect([
          IdentitySchema,
          v.pipe(v.any(), v.description('The data for a moderator.')),
        ]),
      }),
    ),
    v.description('Summary of the details of a <code>ChannelModerator</code>.'),
  ),
  v.metadata({ ref: 'ChannelModeratorSummary' }),
)

export type ChannelModeratorSummary = v.InferOutput<typeof ChannelModeratorSummarySchema>

export const ChannelModeratorSummaryListSchema = v.pipe(
  v.array(ChannelModeratorSummarySchema),
  v.metadata({ ref: 'ChannelModeratorSummaryList' }),
)

export type ChannelModeratorSummaryList = v.InferOutput<typeof ChannelModeratorSummaryListSchema>

export const ListChannelModeratorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token passed by previous API calls until all requested moderators are returned.',
          ),
        ),
      ]),
      ChannelModerators: v.intersect([
        ChannelModeratorSummaryListSchema,
        v.pipe(v.any(), v.description('The information about and names of each moderator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelModeratorsResponse' }),
)

export type ListChannelModeratorsResponse = v.InferOutput<
  typeof ListChannelModeratorsResponseSchema
>

export const ChannelSummaryListSchema = v.pipe(
  v.array(ChannelSummarySchema),
  v.metadata({ ref: 'ChannelSummaryList' }),
)

export type ChannelSummaryList = v.InferOutput<typeof ChannelSummaryListSchema>

export const ListChannelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channels: v.intersect([
        ChannelSummaryListSchema,
        v.pipe(v.any(), v.description('The information about each channel.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token returned from previous API requests until the number of channels is reached.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelsResponse' }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const ChannelModeratedByAppInstanceUserSummaryListSchema = v.pipe(
  v.array(ChannelModeratedByAppInstanceUserSummarySchema),
  v.metadata({ ref: 'ChannelModeratedByAppInstanceUserSummaryList' }),
)

export type ChannelModeratedByAppInstanceUserSummaryList = v.InferOutput<
  typeof ChannelModeratedByAppInstanceUserSummaryListSchema
>

export const ListChannelsModeratedByAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channels: v.intersect([
        ChannelModeratedByAppInstanceUserSummaryListSchema,
        v.pipe(v.any(), v.description('The moderated channels in the request.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token returned from previous API requests until the number of channels moderated by the user is reached.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelsModeratedByAppInstanceUserResponse' }),
)

export type ListChannelsModeratedByAppInstanceUserResponse = v.InferOutput<
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema
>

export const MediaCapturePipelineListSchema = v.pipe(
  v.array(MediaCapturePipelineSchema),
  v.metadata({ ref: 'MediaCapturePipelineList' }),
)

export type MediaCapturePipelineList = v.InferOutput<typeof MediaCapturePipelineListSchema>

export const ListMediaCapturePipelinesResponseSchema = v.pipe(
  v.partial(
    v.object({
      MediaCapturePipelines: v.intersect([
        MediaCapturePipelineListSchema,
        v.pipe(v.any(), v.description('The media capture pipeline objects in the list.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token used to retrieve the next page of results. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMediaCapturePipelinesResponse' }),
)

export type ListMediaCapturePipelinesResponse = v.InferOutput<
  typeof ListMediaCapturePipelinesResponseSchema
>

export const ListMeetingTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMeetingTagsResponse' }),
)

export type ListMeetingTagsResponse = v.InferOutput<typeof ListMeetingTagsResponseSchema>

export const MeetingListSchema = v.pipe(v.array(MeetingSchema), v.metadata({ ref: 'MeetingList' }))

export type MeetingList = v.InferOutput<typeof MeetingListSchema>

export const ListMeetingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Meetings: v.intersect([
        MeetingListSchema,
        v.pipe(v.any(), v.description('The Amazon Chime SDK meeting information.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMeetingsResponse' }),
)

export type ListMeetingsResponse = v.InferOutput<typeof ListMeetingsResponseSchema>

export const PhoneNumberOrderListSchema = v.pipe(
  v.array(PhoneNumberOrderSchema),
  v.metadata({ ref: 'PhoneNumberOrderList' }),
)

export type PhoneNumberOrderList = v.InferOutput<typeof PhoneNumberOrderListSchema>

export const ListPhoneNumberOrdersResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberOrders: v.intersect([
        PhoneNumberOrderListSchema,
        v.pipe(v.any(), v.description('The phone number order details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPhoneNumberOrdersResponse' }),
)

export type ListPhoneNumberOrdersResponse = v.InferOutput<
  typeof ListPhoneNumberOrdersResponseSchema
>

export const PhoneNumberListSchema = v.pipe(
  v.array(PhoneNumberSchema),
  v.metadata({ ref: 'PhoneNumberList' }),
)

export type PhoneNumberList = v.InferOutput<typeof PhoneNumberListSchema>

export const ListPhoneNumbersResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumbers: v.intersect([
        PhoneNumberListSchema,
        v.pipe(v.any(), v.description('The phone number details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPhoneNumbersResponse' }),
)

export type ListPhoneNumbersResponse = v.InferOutput<typeof ListPhoneNumbersResponseSchema>

export const ProxySessionsSchema = v.pipe(
  v.array(ProxySessionSchema),
  v.metadata({ ref: 'ProxySessions' }),
)

export type ProxySessions = v.InferOutput<typeof ProxySessionsSchema>

export const NextTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ ref: 'NextTokenString' }),
)

export type NextTokenString = v.InferOutput<typeof NextTokenStringSchema>

export const ListProxySessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProxySessions: v.intersect([
        ProxySessionsSchema,
        v.pipe(v.any(), v.description('The proxy session details.')),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProxySessionsResponse' }),
)

export type ListProxySessionsResponse = v.InferOutput<typeof ListProxySessionsResponseSchema>

export const RoomMembershipListSchema = v.pipe(
  v.array(RoomMembershipSchema),
  v.metadata({ ref: 'RoomMembershipList' }),
)

export type RoomMembershipList = v.InferOutput<typeof RoomMembershipListSchema>

export const ListRoomMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoomMemberships: v.intersect([
        RoomMembershipListSchema,
        v.pipe(v.any(), v.description('The room membership details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRoomMembershipsResponse' }),
)

export type ListRoomMembershipsResponse = v.InferOutput<typeof ListRoomMembershipsResponseSchema>

export const RoomListSchema = v.pipe(v.array(RoomSchema), v.metadata({ ref: 'RoomList' }))

export type RoomList = v.InferOutput<typeof RoomListSchema>

export const ListRoomsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Rooms: v.intersect([RoomListSchema, v.pipe(v.any(), v.description('The room details.'))]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRoomsResponse' }),
)

export type ListRoomsResponse = v.InferOutput<typeof ListRoomsResponseSchema>

export const SipMediaApplicationListSchema = v.pipe(
  v.array(SipMediaApplicationSchema),
  v.metadata({ ref: 'SipMediaApplicationList' }),
)

export type SipMediaApplicationList = v.InferOutput<typeof SipMediaApplicationListSchema>

export const ListSipMediaApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplications: v.intersect([
        SipMediaApplicationListSchema,
        v.pipe(v.any(), v.description('List of SIP media applications and application details.')),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSipMediaApplicationsResponse' }),
)

export type ListSipMediaApplicationsResponse = v.InferOutput<
  typeof ListSipMediaApplicationsResponseSchema
>

export const SipRuleListSchema = v.pipe(v.array(SipRuleSchema), v.metadata({ ref: 'SipRuleList' }))

export type SipRuleList = v.InferOutput<typeof SipRuleListSchema>

export const ListSipRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipRules: v.intersect([
        SipRuleListSchema,
        v.pipe(v.any(), v.description('List of SIP rules and rule details.')),
      ]),
      NextToken: v.intersect([
        NextTokenStringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSipRulesResponse' }),
)

export type ListSipRulesResponse = v.InferOutput<typeof ListSipRulesResponseSchema>

export const PhoneNumberTypeListSchema = v.pipe(
  v.array(PhoneNumberTypeSchema),
  v.metadata({ ref: 'PhoneNumberTypeList' }),
)

export type PhoneNumberTypeList = v.InferOutput<typeof PhoneNumberTypeListSchema>

export const PhoneNumberCountrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountryCode: v.intersect([
          Alpha2CountryCodeSchema,
          v.pipe(
            v.any(),
            v.description('The phone number country code. Format: ISO 3166-1 alpha-2.'),
          ),
        ]),
        SupportedPhoneNumberTypes: v.intersect([
          PhoneNumberTypeListSchema,
          v.pipe(v.any(), v.description('The supported phone number types. ')),
        ]),
      }),
    ),
    v.description('The phone number country.'),
  ),
  v.metadata({ ref: 'PhoneNumberCountry' }),
)

export type PhoneNumberCountry = v.InferOutput<typeof PhoneNumberCountrySchema>

export const PhoneNumberCountriesListSchema = v.pipe(
  v.array(PhoneNumberCountrySchema),
  v.metadata({ ref: 'PhoneNumberCountriesList' }),
)

export type PhoneNumberCountriesList = v.InferOutput<typeof PhoneNumberCountriesListSchema>

export const ListSupportedPhoneNumberCountriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumberCountries: v.intersect([
        PhoneNumberCountriesListSchema,
        v.pipe(v.any(), v.description('The supported phone number countries.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSupportedPhoneNumberCountriesResponse' }),
)

export type ListSupportedPhoneNumberCountriesResponse = v.InferOutput<
  typeof ListSupportedPhoneNumberCountriesResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag-key value pairs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UserListSchema = v.pipe(v.array(UserSchema), v.metadata({ ref: 'UserList' }))

export type UserList = v.InferOutput<typeof UserListSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        UserListSchema,
        v.pipe(v.any(), v.description('List of users and user details.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListUsersResponse' }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const VoiceConnectorGroupListSchema = v.pipe(
  v.array(VoiceConnectorGroupSchema),
  v.metadata({ ref: 'VoiceConnectorGroupList' }),
)

export type VoiceConnectorGroupList = v.InferOutput<typeof VoiceConnectorGroupListSchema>

export const ListVoiceConnectorGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorGroups: v.intersect([
        VoiceConnectorGroupListSchema,
        v.pipe(v.any(), v.description('The details of the Amazon Chime Voice Connector groups.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListVoiceConnectorGroupsResponse' }),
)

export type ListVoiceConnectorGroupsResponse = v.InferOutput<
  typeof ListVoiceConnectorGroupsResponseSchema
>

export const SensitiveStringListSchema = v.pipe(
  v.array(SensitiveStringSchema),
  v.metadata({ ref: 'SensitiveStringList' }),
)

export type SensitiveStringList = v.InferOutput<typeof SensitiveStringListSchema>

export const ListVoiceConnectorTerminationCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Usernames: v.intersect([
        SensitiveStringListSchema,
        v.pipe(v.any(), v.description('A list of user names.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListVoiceConnectorTerminationCredentialsResponse' }),
)

export type ListVoiceConnectorTerminationCredentialsResponse = v.InferOutput<
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema
>

export const VoiceConnectorListSchema = v.pipe(
  v.array(VoiceConnectorSchema),
  v.metadata({ ref: 'VoiceConnectorList' }),
)

export type VoiceConnectorList = v.InferOutput<typeof VoiceConnectorListSchema>

export const ListVoiceConnectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectors: v.intersect([
        VoiceConnectorListSchema,
        v.pipe(v.any(), v.description('The details of the Amazon Chime Voice Connectors.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListVoiceConnectorsResponse' }),
)

export type ListVoiceConnectorsResponse = v.InferOutput<typeof ListVoiceConnectorsResponseSchema>

export const LogoutUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'LogoutUserResponse' }),
)

export type LogoutUserResponse = v.InferOutput<typeof LogoutUserResponseSchema>

export const PutAppInstanceRetentionSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceRetentionSettings: v.intersect([
        AppInstanceRetentionSettingsSchema,
        v.pipe(v.any(), v.description('The time in days to retain data. Data type: number.')),
      ]),
      InitiateDeletionTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the API deletes data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAppInstanceRetentionSettingsResponse' }),
)

export type PutAppInstanceRetentionSettingsResponse = v.InferOutput<
  typeof PutAppInstanceRetentionSettingsResponseSchema
>

export const PutAppInstanceStreamingConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceStreamingConfigurations: v.intersect([
        AppInstanceStreamingConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The streaming configurations of an <code>AppInstance</code>.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAppInstanceStreamingConfigurationsResponse' }),
)

export type PutAppInstanceStreamingConfigurationsResponse = v.InferOutput<
  typeof PutAppInstanceStreamingConfigurationsResponseSchema
>

export const PutEventsConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventsConfiguration: v.intersect([
        EventsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutEventsConfigurationResponse' }),
)

export type PutEventsConfigurationResponse = v.InferOutput<
  typeof PutEventsConfigurationResponseSchema
>

export const PutRetentionSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RetentionSettings: v.intersect([
        RetentionSettingsSchema,
        v.pipe(v.any(), v.description('The retention settings.')),
      ]),
      InitiateDeletionTimestamp: v.intersect([
        Iso8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutRetentionSettingsResponse' }),
)

export type PutRetentionSettingsResponse = v.InferOutput<typeof PutRetentionSettingsResponseSchema>

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationLoggingConfiguration: v.intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The logging configuration of the SIP media application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutSipMediaApplicationLoggingConfigurationResponse' }),
)

export type PutSipMediaApplicationLoggingConfigurationResponse = v.InferOutput<
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      EmergencyCallingConfiguration: v.intersect([
        EmergencyCallingConfigurationSchema,
        v.pipe(v.any(), v.description('The emergency calling configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorEmergencyCallingConfigurationResponse' }),
)

export type PutVoiceConnectorEmergencyCallingConfigurationResponse = v.InferOutput<
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const PutVoiceConnectorLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The updated logging configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorLoggingConfigurationResponse' }),
)

export type PutVoiceConnectorLoggingConfigurationResponse = v.InferOutput<
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorOriginationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Origination: v.intersect([
        OriginationSchema,
        v.pipe(v.any(), v.description('The updated origination setting details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorOriginationResponse' }),
)

export type PutVoiceConnectorOriginationResponse = v.InferOutput<
  typeof PutVoiceConnectorOriginationResponseSchema
>

export const PutVoiceConnectorProxyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Proxy: v.intersect([
        ProxySchema,
        v.pipe(v.any(), v.description('The proxy configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorProxyResponse' }),
)

export type PutVoiceConnectorProxyResponse = v.InferOutput<
  typeof PutVoiceConnectorProxyResponseSchema
>

export const PutVoiceConnectorStreamingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      StreamingConfiguration: v.intersect([
        StreamingConfigurationSchema,
        v.pipe(v.any(), v.description('The updated streaming configuration details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorStreamingConfigurationResponse' }),
)

export type PutVoiceConnectorStreamingConfigurationResponse = v.InferOutput<
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema
>

export const PutVoiceConnectorTerminationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Termination: v.intersect([
        TerminationSchema,
        v.pipe(v.any(), v.description('The updated termination setting details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorTerminationResponse' }),
)

export type PutVoiceConnectorTerminationResponse = v.InferOutput<
  typeof PutVoiceConnectorTerminationResponseSchema
>

export const CredentialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Username: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The RFC2617 compliant user name associated with the SIP credentials, in US-ASCII format.',
            ),
          ),
        ]),
        Password: v.intersect([
          SensitiveStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The RFC2617 compliant password associated with the SIP credentials, in US-ASCII format.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
    ),
  ),
  v.metadata({ ref: 'Credential' }),
)

export type Credential = v.InferOutput<typeof CredentialSchema>

export const RedactChannelMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the channel containing the messages that you want to redact.'),
        ),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID of the message being redacted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RedactChannelMessageResponse' }),
)

export type RedactChannelMessageResponse = v.InferOutput<typeof RedactChannelMessageResponseSchema>

export const RedactConversationMessageResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RedactConversationMessageResponse' }),
)

export type RedactConversationMessageResponse = v.InferOutput<
  typeof RedactConversationMessageResponseSchema
>

export const RedactRoomMessageResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RedactRoomMessageResponse' }),
)

export type RedactRoomMessageResponse = v.InferOutput<typeof RedactRoomMessageResponseSchema>

export const RegenerateSecurityTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      Bot: v.intersect([
        BotSchema,
        v.pipe(
          v.any(),
          v.description(
            'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegenerateSecurityTokenResponse' }),
)

export type RegenerateSecurityTokenResponse = v.InferOutput<
  typeof RegenerateSecurityTokenResponseSchema
>

export const ResetPersonalPINResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('The user details and new personal meeting PIN.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ResetPersonalPINResponse' }),
)

export type ResetPersonalPINResponse = v.InferOutput<typeof ResetPersonalPINResponseSchema>

export const RestorePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumber: v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('The phone number details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestorePhoneNumberResponse' }),
)

export type RestorePhoneNumberResponse = v.InferOutput<typeof RestorePhoneNumberResponseSchema>

export const E164PhoneNumberListSchema = v.pipe(
  v.array(E164PhoneNumberSchema),
  v.metadata({ ref: 'E164PhoneNumberList' }),
)

export type E164PhoneNumberList = v.InferOutput<typeof E164PhoneNumberListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = v.pipe(
  v.partial(
    v.object({
      E164PhoneNumbers: v.intersect([
        E164PhoneNumberListSchema,
        v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The token used to retrieve the next page of search results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchAvailablePhoneNumbersResponse' }),
)

export type SearchAvailablePhoneNumbersResponse = v.InferOutput<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const SendChannelMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID string assigned to each message.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendChannelMessageResponse' }),
)

export type SendChannelMessageResponse = v.InferOutput<typeof SendChannelMessageResponseSchema>

export const StartMeetingTranscriptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartMeetingTranscriptionResponse' }),
)

export type StartMeetingTranscriptionResponse = v.InferOutput<
  typeof StartMeetingTranscriptionResponseSchema
>

export const TranscribeLanguageCodeSchema = v.pipe(
  v.picklist([
    'en-US',
    'en-GB',
    'es-US',
    'fr-CA',
    'fr-FR',
    'en-AU',
    'it-IT',
    'de-DE',
    'pt-BR',
    'ja-JP',
    'ko-KR',
    'zh-CN',
    'th-TH',
    'hi-IN',
  ]),
  v.metadata({ ref: 'TranscribeLanguageCode' }),
)

export type TranscribeLanguageCode = v.InferOutput<typeof TranscribeLanguageCodeSchema>

export const TranscribeVocabularyFilterMethodSchema = v.pipe(
  v.picklist(['remove', 'mask', 'tag']),
  v.metadata({ ref: 'TranscribeVocabularyFilterMethod' }),
)

export type TranscribeVocabularyFilterMethod = v.InferOutput<
  typeof TranscribeVocabularyFilterMethodSchema
>

export const TranscribeRegionSchema = v.pipe(
  v.picklist([
    'us-east-2',
    'us-east-1',
    'us-west-2',
    'ap-northeast-2',
    'ap-southeast-2',
    'ap-northeast-1',
    'ca-central-1',
    'eu-central-1',
    'eu-west-1',
    'eu-west-2',
    'sa-east-1',
    'auto',
  ]),
  v.metadata({ ref: 'TranscribeRegion' }),
)

export type TranscribeRegion = v.InferOutput<typeof TranscribeRegionSchema>

export const TranscribePartialResultsStabilitySchema = v.pipe(
  v.picklist(['low', 'medium', 'high']),
  v.metadata({ ref: 'TranscribePartialResultsStability' }),
)

export type TranscribePartialResultsStability = v.InferOutput<
  typeof TranscribePartialResultsStabilitySchema
>

export const TranscribeContentIdentificationTypeSchema = v.pipe(
  v.literal('PII'),
  v.metadata({ ref: 'TranscribeContentIdentificationType' }),
)

export type TranscribeContentIdentificationType = v.InferOutput<
  typeof TranscribeContentIdentificationTypeSchema
>

export const TranscribeContentRedactionTypeSchema = v.pipe(
  v.literal('PII'),
  v.metadata({ ref: 'TranscribeContentRedactionType' }),
)

export type TranscribeContentRedactionType = v.InferOutput<
  typeof TranscribeContentRedactionTypeSchema
>

export const TranscribePiiEntityTypesSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z_, ]+/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'TranscribePiiEntityTypes' }),
)

export type TranscribePiiEntityTypes = v.InferOutput<typeof TranscribePiiEntityTypesSchema>

export const TranscribeLanguageModelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'TranscribeLanguageModelName' }),
)

export type TranscribeLanguageModelName = v.InferOutput<typeof TranscribeLanguageModelNameSchema>

export const TranscribeLanguageOptionsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z-,]+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'TranscribeLanguageOptions' }),
)

export type TranscribeLanguageOptions = v.InferOutput<typeof TranscribeLanguageOptionsSchema>

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9,-._]+/), v.minCodePoints(1), v.maxCodePoints(3000)),
  v.metadata({ ref: 'TranscribeVocabularyNamesOrFilterNamesString' }),
)

export type TranscribeVocabularyNamesOrFilterNamesString = v.InferOutput<
  typeof TranscribeVocabularyNamesOrFilterNamesStringSchema
>

export const EngineTranscribeSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LanguageCode: v.intersect([
          TranscribeLanguageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify the language code that represents the language spoken.</p> <p>If you're unsure of the language spoken in your audio, consider using <code>IdentifyLanguage</code> to enable automatic language identification.</p>",
            ),
          ),
        ]),
        VocabularyFilterMethod: v.intersect([
          TranscribeVocabularyFilterMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify how you want your vocabulary filter applied to your transcript.</p> <p> To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
            ),
          ),
        ]),
        VocabularyFilterName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify the name of the custom vocabulary filter that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive. </p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more vocabulary filters with your transcription, use the <code>VocabularyFilterNames</code> parameter instead.</p>',
            ),
          ),
        ]),
        VocabularyName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify the name of the custom vocabulary that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more custom vocabularies with your transcription, use the <code>VocabularyNames</code> parameter instead.</p>',
            ),
          ),
        ]),
        Region: v.intersect([
          TranscribeRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The AWS Region in which to use Amazon Transcribe.</p> <p>If you don\'t specify a Region, then the <code>MediaRegion</code> parameter of the <a href="https://docs.aws.amazon.com/chime-sdk/latest/APIReference/API_meeting-chime_CreateMeeting.html">CreateMeeting.html</a> API will be used. However, if Amazon Transcribe is not available in the <code>MediaRegion</code>, then a TranscriptFailed event is sent.</p> <p>Use <code>auto</code> to use Amazon Transcribe in a Region near the meeting’s <code>MediaRegion</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/transcription-options.html#choose-region">Choosing a transcription Region</a> in the <i>Amazon Chime SDK Developer Guide</i>.</p>',
            ),
          ),
        ]),
        EnablePartialResultsStabilization: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Enables partial result stabilization for your transcription. Partial result stabilization can reduce latency in your output, but may impact accuracy.',
            ),
          ),
        ]),
        PartialResultsStability: v.intersect([
          TranscribePartialResultsStabilitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify the level of stability to use when you enable partial results stabilization (<code>EnablePartialResultsStabilization</code>).</p> <p>Low stability provides the highest accuracy. High stability transcribes faster, but with slightly lower accuracy.</p>',
            ),
          ),
        ]),
        ContentIdentificationType: v.intersect([
          TranscribeContentIdentificationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
            ),
          ),
        ]),
        ContentRedactionType: v.intersect([
          TranscribeContentRedactionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Content redaction is performed at the segment level. If you don't include <code>PiiEntityTypes</code>, all PII is redacted.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
            ),
          ),
        ]),
        PiiEntityTypes: v.intersect([
          TranscribePiiEntityTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.</p> <p>Values must be comma-separated and can include: <code>ADDRESS</code>, <code>BANK_ACCOUNT_NUMBER</code>, <code>BANK_ROUTING</code>, <code>CREDIT_DEBIT_CVV</code>, <code>CREDIT_DEBIT_EXPIRY</code> <code>CREDIT_DEBIT_NUMBER</code>, <code>EMAIL</code>,<code>NAME</code>, <code>PHONE</code>, <code>PIN</code>, <code>SSN</code>, or <code>ALL</code>.</p> <p>Note that if you include <code>PiiEntityTypes</code>, you must also include <code>ContentIdentificationType</code> or <code>ContentRedactionType</code>.</p> <p>If you include <code>ContentRedactionType</code> or <code>ContentIdentificationType</code>, but do not include <code>PiiEntityTypes</code>, all PII is redacted or identified.</p>",
            ),
          ),
        ]),
        LanguageModelName: v.intersect([
          TranscribeLanguageModelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify the name of the custom language model that you want to use when processing your transcription. Note that language model names are case sensitive.</p> <p>The language of the specified language model must match the language code. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>If you use Amazon Transcribe in multiple Regions, the custom language model must be available in Amazon Transcribe in each Region.</p>",
            ),
          ),
        ]),
        IdentifyLanguage: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Enables automatic language identification for your transcription.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally use <code>LanguageOptions</code> to include a list of language codes that you think may be present in your audio stream. Including language options can improve transcription accuracy.</p> <p>You can also use <code>PreferredLanguage</code> to include a preferred language. Doing so can help Amazon Transcribe identify the language faster.</p> <p>You must include either <code>LanguageCode</code> or <code>IdentifyLanguage</code>.</p> <p>Language identification can't be combined with custom language models or redaction.</p>",
            ),
          ),
        ]),
        LanguageOptions: v.intersect([
          TranscribeLanguageOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify two or more language codes that represent the languages you think may be present in your media; including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>If you include <code>LanguageOptions</code>, you must also include <code>IdentifyLanguage</code>.</p> <important> <p>You can only include one language dialect per language. For example, you cannot include <code>en-US</code> and <code>en-AU</code>.</p> </important>",
            ),
          ),
        ]),
        PreferredLanguage: v.intersect([
          TranscribeLanguageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify a preferred language from the subset of languages codes you specified in <code>LanguageOptions</code>.</p> <p>You can only use this parameter if you include <code>IdentifyLanguage</code> and <code>LanguageOptions</code>.</p>',
            ),
          ),
        ]),
        VocabularyNames: v.intersect([
          TranscribeVocabularyNamesOrFilterNamesStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify the names of the custom vocabularies that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you don't include <code>IdentifyLanguage</code> and want to use a custom vocabulary with your transcription, use the <code>VocabularyName</code> parameter instead.</p>",
            ),
          ),
        ]),
        VocabularyFilterNames: v.intersect([
          TranscribeVocabularyNamesOrFilterNamesStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify the names of the custom vocabulary filters that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p> If you're <i>not</i> including <code>IdentifyLanguage</code> and want to use a custom vocabulary filter with your transcription, use the <code>VocabularyFilterName</code> parameter instead.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'EngineTranscribeSettings' }),
)

export type EngineTranscribeSettings = v.InferOutput<typeof EngineTranscribeSettingsSchema>

export const TranscribeMedicalLanguageCodeSchema = v.pipe(
  v.literal('en-US'),
  v.metadata({ ref: 'TranscribeMedicalLanguageCode' }),
)

export type TranscribeMedicalLanguageCode = v.InferOutput<
  typeof TranscribeMedicalLanguageCodeSchema
>

export const TranscribeMedicalSpecialtySchema = v.pipe(
  v.picklist(['PRIMARYCARE', 'CARDIOLOGY', 'NEUROLOGY', 'ONCOLOGY', 'RADIOLOGY', 'UROLOGY']),
  v.metadata({ ref: 'TranscribeMedicalSpecialty' }),
)

export type TranscribeMedicalSpecialty = v.InferOutput<typeof TranscribeMedicalSpecialtySchema>

export const TranscribeMedicalTypeSchema = v.pipe(
  v.picklist(['CONVERSATION', 'DICTATION']),
  v.metadata({ ref: 'TranscribeMedicalType' }),
)

export type TranscribeMedicalType = v.InferOutput<typeof TranscribeMedicalTypeSchema>

export const TranscribeMedicalRegionSchema = v.pipe(
  v.picklist([
    'us-east-1',
    'us-east-2',
    'us-west-2',
    'ap-southeast-2',
    'ca-central-1',
    'eu-west-1',
    'auto',
  ]),
  v.metadata({ ref: 'TranscribeMedicalRegion' }),
)

export type TranscribeMedicalRegion = v.InferOutput<typeof TranscribeMedicalRegionSchema>

export const TranscribeMedicalContentIdentificationTypeSchema = v.pipe(
  v.literal('PHI'),
  v.metadata({ ref: 'TranscribeMedicalContentIdentificationType' }),
)

export type TranscribeMedicalContentIdentificationType = v.InferOutput<
  typeof TranscribeMedicalContentIdentificationTypeSchema
>

export const EngineTranscribeMedicalSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      LanguageCode: v.intersect([
        TranscribeMedicalLanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description('The language code specified for the Amazon Transcribe Medical engine.'),
        ),
      ]),
      Specialty: v.intersect([
        TranscribeMedicalSpecialtySchema,
        v.pipe(
          v.any(),
          v.description('The specialty specified for the Amazon Transcribe Medical engine.'),
        ),
      ]),
      Type: v.intersect([
        TranscribeMedicalTypeSchema,
        v.pipe(v.any(), v.description('The type of transcription.')),
      ]),
      VocabularyName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the vocabulary passed to Amazon Transcribe Medical.'),
          ),
        ]),
      ),
      Region: v.optional(
        v.intersect([
          TranscribeMedicalRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The AWS Region passed to Amazon Transcribe Medical. If you don't specify a Region, Amazon Chime uses the meeting's Region.",
            ),
          ),
        ]),
      ),
      ContentIdentificationType: v.optional(
        v.intersect([
          TranscribeMedicalContentIdentificationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description('Settings specific to the Amazon Transcribe Medical engine.'),
  ),
  v.metadata({ ref: 'EngineTranscribeMedicalSettings' }),
)

export type EngineTranscribeMedicalSettings = v.InferOutput<
  typeof EngineTranscribeMedicalSettingsSchema
>

export const StopMeetingTranscriptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopMeetingTranscriptionResponse' }),
)

export type StopMeetingTranscriptionResponse = v.InferOutput<
  typeof StopMeetingTranscriptionResponseSchema
>

export const UpdateAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      Account: v.intersect([
        AccountSchema,
        v.pipe(v.any(), v.description('The updated Amazon Chime account details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountResponse' }),
)

export type UpdateAccountResponse = v.InferOutput<typeof UpdateAccountResponseSchema>

export const UpdateAccountSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateAccountSettingsResponse' }),
)

export type UpdateAccountSettingsResponse = v.InferOutput<
  typeof UpdateAccountSettingsResponseSchema
>

export const UpdateAppInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code>. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAppInstanceResponse' }),
)

export type UpdateAppInstanceResponse = v.InferOutput<typeof UpdateAppInstanceResponseSchema>

export const UpdateAppInstanceUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppInstanceUserArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>AppInstanceUser</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAppInstanceUserResponse' }),
)

export type UpdateAppInstanceUserResponse = v.InferOutput<
  typeof UpdateAppInstanceUserResponseSchema
>

export const UpdateBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      Bot: v.intersect([BotSchema, v.pipe(v.any(), v.description('The updated bot details.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotResponse' }),
)

export type UpdateBotResponse = v.InferOutput<typeof UpdateBotResponseSchema>

export const UpdateChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelResponse' }),
)

export type UpdateChannelResponse = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateChannelMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID string of the message being updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelMessageResponse' }),
)

export type UpdateChannelMessageResponse = v.InferOutput<typeof UpdateChannelMessageResponseSchema>

export const UpdateChannelReadMarkerResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChimeArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelReadMarkerResponse' }),
)

export type UpdateChannelReadMarkerResponse = v.InferOutput<
  typeof UpdateChannelReadMarkerResponseSchema
>

export const UpdatePhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      PhoneNumber: v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('The updated phone number details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePhoneNumberResponse' }),
)

export type UpdatePhoneNumberResponse = v.InferOutput<typeof UpdatePhoneNumberResponseSchema>

export const UpdateProxySessionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProxySession: v.intersect([
        ProxySessionSchema,
        v.pipe(v.any(), v.description('The proxy session details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProxySessionResponse' }),
)

export type UpdateProxySessionResponse = v.InferOutput<typeof UpdateProxySessionResponseSchema>

export const UpdateRoomResponseSchema = v.pipe(
  v.partial(
    v.object({
      Room: v.intersect([RoomSchema, v.pipe(v.any(), v.description('The room details.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateRoomResponse' }),
)

export type UpdateRoomResponse = v.InferOutput<typeof UpdateRoomResponseSchema>

export const UpdateRoomMembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoomMembership: v.intersect([
        RoomMembershipSchema,
        v.pipe(v.any(), v.description('The room membership details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRoomMembershipResponse' }),
)

export type UpdateRoomMembershipResponse = v.InferOutput<typeof UpdateRoomMembershipResponseSchema>

export const UpdateSipMediaApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplication: v.intersect([
        SipMediaApplicationSchema,
        v.pipe(v.any(), v.description('The updated SIP media application details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSipMediaApplicationResponse' }),
)

export type UpdateSipMediaApplicationResponse = v.InferOutput<
  typeof UpdateSipMediaApplicationResponseSchema
>

export const UpdateSipMediaApplicationCallResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationCall: v.intersect([
        SipMediaApplicationCallSchema,
        v.pipe(v.any(), v.description('A <code>Call</code> instance for a SIP media application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSipMediaApplicationCallResponse' }),
)

export type UpdateSipMediaApplicationCallResponse = v.InferOutput<
  typeof UpdateSipMediaApplicationCallResponseSchema
>

export const UpdateSipRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      SipRule: v.intersect([
        SipRuleSchema,
        v.pipe(v.any(), v.description('Updated SIP rule details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSipRuleResponse' }),
)

export type UpdateSipRuleResponse = v.InferOutput<typeof UpdateSipRuleResponseSchema>

export const UpdateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The updated user details.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateUserResponse' }),
)

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const UpdateVoiceConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnector: v.intersect([
        VoiceConnectorSchema,
        v.pipe(v.any(), v.description('The updated Amazon Chime Voice Connector details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateVoiceConnectorResponse' }),
)

export type UpdateVoiceConnectorResponse = v.InferOutput<typeof UpdateVoiceConnectorResponseSchema>

export const UpdateVoiceConnectorGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      VoiceConnectorGroup: v.intersect([
        VoiceConnectorGroupSchema,
        v.pipe(v.any(), v.description('The updated Amazon Chime Voice Connector group details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateVoiceConnectorGroupResponse' }),
)

export type UpdateVoiceConnectorGroupResponse = v.InferOutput<
  typeof UpdateVoiceConnectorGroupResponseSchema
>

export const ValidationResultSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
  v.metadata({ ref: 'ValidationResult' }),
)

export type ValidationResult = v.InferOutput<typeof ValidationResultSchema>

export const SensitiveNonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/)),
  v.metadata({ ref: 'SensitiveNonEmptyString' }),
)

export type SensitiveNonEmptyString = v.InferOutput<typeof SensitiveNonEmptyStringSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        streetName: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The address street, such as <code>8th Avenue</code>.')),
        ]),
        streetSuffix: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The address suffix, such as the <code>N</code> in <code>8th Avenue N</code>.',
            ),
          ),
        ]),
        postDirectional: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An address suffix location, such as the <code>S. Unit A</code> in <code>Central Park S. Unit A</code>.',
            ),
          ),
        ]),
        preDirectional: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An address prefix location, such as the <code>N</code> in <code>N. Third St.</code>.',
            ),
          ),
        ]),
        streetNumber: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The numeric portion of an address.')),
        ]),
        city: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The city of an address.')),
        ]),
        state: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The state of an address.')),
        ]),
        postalCode: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The postal code of an address.')),
        ]),
        postalCodePlus4: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Zip + 4 or postal code + 4 of an address.')),
        ]),
        country: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The country of an address. ')),
        ]),
      }),
    ),
    v.description('A validated address.'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CandidateAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        streetInfo: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The street information of a candidate address')),
        ]),
        streetNumber: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The numeric portion of a candidate address.')),
        ]),
        city: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The city of a candidate address.')),
        ]),
        state: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The state of a candidate address.')),
        ]),
        postalCode: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The postal code of a candidate address.')),
        ]),
        postalCodePlus4: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The Zip + 4 or postal code + 4 of a candidate address.')),
        ]),
        country: v.intersect([
          SensitiveNonEmptyStringSchema,
          v.pipe(v.any(), v.description('The country of a candidate address.')),
        ]),
      }),
    ),
    v.description('A suggested address.'),
  ),
  v.metadata({ ref: 'CandidateAddress' }),
)

export type CandidateAddress = v.InferOutput<typeof CandidateAddressSchema>

export const CandidateAddressListSchema = v.pipe(
  v.array(CandidateAddressSchema),
  v.metadata({ ref: 'CandidateAddressList' }),
)

export type CandidateAddressList = v.InferOutput<typeof CandidateAddressListSchema>

export const ValidateE911AddressResponseSchema = v.pipe(
  v.partial(
    v.object({
      ValidationResult: v.intersect([
        ValidationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number indicating the result of address validation. <code>0</code> means the address was perfect as is and successfully validated. <code>1</code> means the address was corrected. <code>2</code> means the address sent was not close enough and was not validated.',
          ),
        ),
      ]),
      AddressExternalId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID that represents the address.')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The validated address.')),
      ]),
      CandidateAddressList: v.intersect([
        CandidateAddressListSchema,
        v.pipe(v.any(), v.description('The list of address suggestions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ValidateE911AddressResponse' }),
)

export type ValidateE911AddressResponse = v.InferOutput<typeof ValidateE911AddressResponseSchema>

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AccountName' }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const AssociatePhoneNumberWithUserRequestSchema = v.pipe(
  v.object({
    E164PhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number, in E.164 format.')),
    ]),
  }),
  v.metadata({ ref: 'AssociatePhoneNumberWithUserRequest' }),
)

export type AssociatePhoneNumberWithUserRequest = v.InferOutput<
  typeof AssociatePhoneNumberWithUserRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = v.pipe(
  v.object({
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
    ForceAssociate: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupRequest' }),
)

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequest = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = v.pipe(
  v.object({
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
    ForceAssociate: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociatePhoneNumbersWithVoiceConnectorRequest' }),
)

export type AssociatePhoneNumbersWithVoiceConnectorRequest = v.InferOutput<
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema
>

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = v.pipe(
  v.object({
    SigninDelegateGroups: v.intersect([
      SigninDelegateGroupListSchema,
      v.pipe(v.any(), v.description('The sign-in delegate groups.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateSigninDelegateGroupsWithAccountRequest' }),
)

export type AssociateSigninDelegateGroupsWithAccountRequest = v.InferOutput<
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema
>

export const AttendeeTagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'AttendeeTagKeyList' }),
)

export type AttendeeTagKeyList = v.InferOutput<typeof AttendeeTagKeyListSchema>

export const CreateAttendeeRequestItemListSchema = v.pipe(
  v.array(CreateAttendeeRequestItemSchema),
  v.metadata({ ref: 'CreateAttendeeRequestItemList' }),
)

export type CreateAttendeeRequestItemList = v.InferOutput<
  typeof CreateAttendeeRequestItemListSchema
>

export const BatchCreateAttendeeRequestSchema = v.pipe(
  v.object({
    Attendees: v.intersect([
      CreateAttendeeRequestItemListSchema,
      v.pipe(v.any(), v.description('The request containing the attendees to create.')),
    ]),
  }),
  v.metadata({ ref: 'BatchCreateAttendeeRequest' }),
)

export type BatchCreateAttendeeRequest = v.InferOutput<typeof BatchCreateAttendeeRequestSchema>

export const MemberArnsSchema = v.pipe(
  v.pipe(v.array(ChimeArnSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'MemberArns' }),
)

export type MemberArns = v.InferOutput<typeof MemberArnsSchema>

export const BatchCreateChannelMembershipRequestSchema = v.pipe(
  v.object({
    Type: v.optional(
      v.intersect([
        ChannelMembershipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          ),
        ),
      ]),
    ),
    MemberArns: v.intersect([
      MemberArnsSchema,
      v.pipe(v.any(), v.description('The ARNs of the members you want to add to the channel.')),
    ]),
  }),
  v.metadata({ ref: 'BatchCreateChannelMembershipRequest' }),
)

export type BatchCreateChannelMembershipRequest = v.InferOutput<
  typeof BatchCreateChannelMembershipRequestSchema
>

export const MembershipItemListSchema = v.pipe(
  v.pipe(v.array(MembershipItemSchema), v.maxLength(50)),
  v.metadata({ ref: 'MembershipItemList' }),
)

export type MembershipItemList = v.InferOutput<typeof MembershipItemListSchema>

export const BatchCreateRoomMembershipRequestSchema = v.pipe(
  v.object({
    MembershipItemList: v.intersect([
      MembershipItemListSchema,
      v.pipe(v.any(), v.description('The list of membership items.')),
    ]),
  }),
  v.metadata({ ref: 'BatchCreateRoomMembershipRequest' }),
)

export type BatchCreateRoomMembershipRequest = v.InferOutput<
  typeof BatchCreateRoomMembershipRequestSchema
>

export const NonEmptyStringListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(1)),
  v.metadata({ ref: 'NonEmptyStringList' }),
)

export type NonEmptyStringList = v.InferOutput<typeof NonEmptyStringListSchema>

export const BatchDeletePhoneNumberRequestSchema = v.pipe(
  v.object({
    PhoneNumberIds: v.intersect([
      NonEmptyStringListSchema,
      v.pipe(v.any(), v.description('List of phone number IDs.')),
    ]),
  }),
  v.metadata({ ref: 'BatchDeletePhoneNumberRequest' }),
)

export type BatchDeletePhoneNumberRequest = v.InferOutput<
  typeof BatchDeletePhoneNumberRequestSchema
>

export const UserIdListSchema = v.pipe(
  v.pipe(v.array(NonEmptyStringSchema), v.maxLength(50)),
  v.metadata({ ref: 'UserIdList' }),
)

export type UserIdList = v.InferOutput<typeof UserIdListSchema>

export const BatchSuspendUserRequestSchema = v.pipe(
  v.object({
    UserIdList: v.intersect([
      UserIdListSchema,
      v.pipe(v.any(), v.description('The request containing the user IDs to suspend.')),
    ]),
  }),
  v.metadata({ ref: 'BatchSuspendUserRequest' }),
)

export type BatchSuspendUserRequest = v.InferOutput<typeof BatchSuspendUserRequestSchema>

export const BatchUnsuspendUserRequestSchema = v.pipe(
  v.object({
    UserIdList: v.intersect([
      UserIdListSchema,
      v.pipe(v.any(), v.description('The request containing the user IDs to unsuspend.')),
    ]),
  }),
  v.metadata({ ref: 'BatchUnsuspendUserRequest' }),
)

export type BatchUnsuspendUserRequest = v.InferOutput<typeof BatchUnsuspendUserRequestSchema>

export const UpdatePhoneNumberRequestItemListSchema = v.pipe(
  v.array(UpdatePhoneNumberRequestItemSchema),
  v.metadata({ ref: 'UpdatePhoneNumberRequestItemList' }),
)

export type UpdatePhoneNumberRequestItemList = v.InferOutput<
  typeof UpdatePhoneNumberRequestItemListSchema
>

export const BatchUpdatePhoneNumberRequestSchema = v.pipe(
  v.object({
    UpdatePhoneNumberRequestItems: v.intersect([
      UpdatePhoneNumberRequestItemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request containing the phone number IDs and product types or calling names to update.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchUpdatePhoneNumberRequest' }),
)

export type BatchUpdatePhoneNumberRequest = v.InferOutput<
  typeof BatchUpdatePhoneNumberRequestSchema
>

export const UpdateUserRequestItemListSchema = v.pipe(
  v.pipe(v.array(UpdateUserRequestItemSchema), v.maxLength(20)),
  v.metadata({ ref: 'UpdateUserRequestItemList' }),
)

export type UpdateUserRequestItemList = v.InferOutput<typeof UpdateUserRequestItemListSchema>

export const BatchUpdateUserRequestSchema = v.pipe(
  v.object({
    UpdateUserRequestItems: v.intersect([
      UpdateUserRequestItemListSchema,
      v.pipe(v.any(), v.description('The request containing the user IDs and details to update.')),
    ]),
  }),
  v.metadata({ ref: 'BatchUpdateUserRequest' }),
)

export type BatchUpdateUserRequest = v.InferOutput<typeof BatchUpdateUserRequestSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CountryListSchema = v.pipe(
  v.pipe(v.array(CountrySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'CountryList' }),
)

export type CountryList = v.InferOutput<typeof CountryListSchema>

export const CreateAccountRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AccountNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Chime account.')),
    ]),
  }),
  v.metadata({ ref: 'CreateAccountRequest' }),
)

export type CreateAccountRequest = v.InferOutput<typeof CreateAccountRequestSchema>

export const CreateAppInstanceAdminRequestSchema = v.pipe(
  v.object({
    AppInstanceAdminArn: v.intersect([
      ChimeArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the administrator of the current <code>AppInstance</code>.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAppInstanceAdminRequest' }),
)

export type CreateAppInstanceAdminRequest = v.InferOutput<
  typeof CreateAppInstanceAdminRequestSchema
>

export const CreateAppInstanceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>AppInstance</code>.')),
    ]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('The <code>ClientRequestToken</code> of the <code>AppInstance</code>.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags assigned to the <code>AppInstance</code>.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAppInstanceRequest' }),
)

export type CreateAppInstanceRequest = v.InferOutput<typeof CreateAppInstanceRequestSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const CreateAppInstanceUserRequestSchema = v.pipe(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>AppInstance</code> request.')),
    ]),
    AppInstanceUserId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The user ID of the <code>AppInstance</code>.')),
    ]),
    Name: v.intersect([UserNameSchema, v.pipe(v.any(), v.description("The user's name."))]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description("The request's metadata. Limited to a 1KB string in UTF-8.")),
      ]),
    ),
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token assigned to the user requesting an <code>AppInstance</code>.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags assigned to the <code>AppInstanceUser</code>.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAppInstanceUserRequest' }),
)

export type CreateAppInstanceUserRequest = v.InferOutput<typeof CreateAppInstanceUserRequestSchema>

export const CreateAttendeeRequestSchema = v.pipe(
  v.object({
    ExternalUserId: v.intersect([
      ExternalUserIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        AttendeeTagListSchema,
        v.pipe(v.any(), v.description('The tag key-value pairs.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAttendeeRequest' }),
)

export type CreateAttendeeRequest = v.InferOutput<typeof CreateAttendeeRequestSchema>

export const CreateBotRequestSchema = v.pipe(
  v.object({
    DisplayName: v.intersect([
      SensitiveStringSchema,
      v.pipe(v.any(), v.description('The bot display name.')),
    ]),
    Domain: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The domain of the Amazon Chime Enterprise account.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBotRequest' }),
)

export type CreateBotRequest = v.InferOutput<typeof CreateBotRequestSchema>

export const CreateChannelBanRequestSchema = v.pipe(
  v.object({
    MemberArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the member being banned.')),
    ]),
  }),
  v.metadata({ ref: 'CreateChannelBanRequest' }),
)

export type CreateChannelBanRequest = v.InferOutput<typeof CreateChannelBanRequestSchema>

export const CreateChannelMembershipRequestSchema = v.pipe(
  v.object({
    MemberArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the member you want to add to the channel.')),
    ]),
    Type: v.intersect([
      ChannelMembershipTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateChannelMembershipRequest' }),
)

export type CreateChannelMembershipRequest = v.InferOutput<
  typeof CreateChannelMembershipRequestSchema
>

export const CreateChannelModeratorRequestSchema = v.pipe(
  v.object({
    ChannelModeratorArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the moderator.')),
    ]),
  }),
  v.metadata({ ref: 'CreateChannelModeratorRequest' }),
)

export type CreateChannelModeratorRequest = v.InferOutput<
  typeof CreateChannelModeratorRequestSchema
>

export const CreateChannelRequestSchema = v.pipe(
  v.object({
    AppInstanceArn: v.intersect([
      ChimeArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel request.')),
    ]),
    Name: v.intersect([
      NonEmptyResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    Mode: v.optional(
      v.intersect([
        ChannelModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
          ),
        ),
      ]),
    ),
    Privacy: v.optional(
      v.intersect([
        ChannelPrivacySchema,
        v.pipe(
          v.any(),
          v.description(
            "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
          ),
        ),
      ]),
    ),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description('The metadata of the creation request. Limited to 1KB and UTF-8.'),
        ),
      ]),
    ),
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('The client token for the request. An <code>Idempotency</code> token.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the creation request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateChannelRequest' }),
)

export type CreateChannelRequest = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateMediaCapturePipelineRequestSchema = v.pipe(
  v.object({
    SourceType: v.intersect([
      MediaPipelineSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
        ),
      ),
    ]),
    SourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('ARN of the source from which the media artifacts are captured.'),
      ),
    ]),
    SinkType: v.intersect([
      MediaPipelineSinkTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
        ),
      ),
    ]),
    SinkArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the sink type.'))]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
          ),
        ),
      ]),
    ),
    ChimeSdkMeetingConfiguration: v.optional(
      v.intersect([
        ChimeSdkMeetingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateMediaCapturePipelineRequest' }),
)

export type CreateMediaCapturePipelineRequest = v.InferOutput<
  typeof CreateMediaCapturePipelineRequestSchema
>

export const CreateMeetingDialOutRequestSchema = v.pipe(
  v.object({
    FromPhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description('Phone number used as the caller ID when the remote party receives a call.'),
      ),
    ]),
    ToPhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(v.any(), v.description('Phone number called when inviting someone to a meeting.')),
    ]),
    JoinToken: v.intersect([
      JoinTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMeetingDialOutRequest' }),
)

export type CreateMeetingDialOutRequest = v.InferOutput<typeof CreateMeetingDialOutRequestSchema>

export const MeetingTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'MeetingTagList' }),
)

export type MeetingTagList = v.InferOutput<typeof MeetingTagListSchema>

export const MeetingNotificationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SnsTopicArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The SNS topic ARN.'))]),
        SqsQueueArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The SQS queue ARN.'))]),
      }),
    ),
    v.description(
      ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
    ),
  ),
  v.metadata({ ref: 'MeetingNotificationConfiguration' }),
)

export type MeetingNotificationConfiguration = v.InferOutput<
  typeof MeetingNotificationConfigurationSchema
>

export const CreateMeetingRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the client request. Use a different token for different meetings.',
        ),
      ),
    ]),
    ExternalMeetingId: v.optional(
      v.intersect([
        ExternalMeetingIdTypeSchema,
        v.pipe(v.any(), v.description('The external meeting ID.')),
      ]),
    ),
    MeetingHostId: v.optional(
      v.intersect([ExternalUserIdTypeSchema, v.pipe(v.any(), v.description('Reserved.'))]),
    ),
    MediaRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MeetingTagListSchema,
        v.pipe(v.any(), v.description('The tag key-value pairs.')),
      ]),
    ),
    NotificationsConfiguration: v.optional(
      v.intersect([
        MeetingNotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for resource targets to receive notifications when meeting and attendee events occur.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateMeetingRequest' }),
)

export type CreateMeetingRequest = v.InferOutput<typeof CreateMeetingRequestSchema>

export const CreateMeetingWithAttendeesRequestItemListSchema = v.pipe(
  v.pipe(v.array(CreateAttendeeRequestItemSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'CreateMeetingWithAttendeesRequestItemList' }),
)

export type CreateMeetingWithAttendeesRequestItemList = v.InferOutput<
  typeof CreateMeetingWithAttendeesRequestItemListSchema
>

export const CreateMeetingWithAttendeesRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the client request. Use a different token for different meetings.',
        ),
      ),
    ]),
    ExternalMeetingId: v.optional(
      v.intersect([
        ExternalMeetingIdTypeSchema,
        v.pipe(v.any(), v.description('The external meeting ID.')),
      ]),
    ),
    MeetingHostId: v.optional(
      v.intersect([ExternalUserIdTypeSchema, v.pipe(v.any(), v.description('Reserved.'))]),
    ),
    MediaRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        MeetingTagListSchema,
        v.pipe(v.any(), v.description('The tag key-value pairs.')),
      ]),
    ),
    NotificationsConfiguration: v.optional(
      v.intersect([
        MeetingNotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (us-east-1).',
          ),
        ),
      ]),
    ),
    Attendees: v.optional(
      v.intersect([
        CreateMeetingWithAttendeesRequestItemListSchema,
        v.pipe(v.any(), v.description('The request containing the attendees to create.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateMeetingWithAttendeesRequest' }),
)

export type CreateMeetingWithAttendeesRequest = v.InferOutput<
  typeof CreateMeetingWithAttendeesRequestSchema
>

export const CreatePhoneNumberOrderRequestSchema = v.pipe(
  v.object({
    ProductType: v.intersect([
      PhoneNumberProductTypeSchema,
      v.pipe(v.any(), v.description('The phone number product type.')),
    ]),
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
  }),
  v.metadata({ ref: 'CreatePhoneNumberOrderRequest' }),
)

export type CreatePhoneNumberOrderRequest = v.InferOutput<
  typeof CreatePhoneNumberOrderRequestSchema
>

export const ParticipantPhoneNumberListSchema = v.pipe(
  v.pipe(v.array(E164PhoneNumberSchema), v.length(2)),
  v.metadata({ ref: 'ParticipantPhoneNumberList' }),
)

export type ParticipantPhoneNumberList = v.InferOutput<typeof ParticipantPhoneNumberListSchema>

export const ProxySessionNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)),
  v.metadata({ ref: 'ProxySessionNameString' }),
)

export type ProxySessionNameString = v.InferOutput<typeof ProxySessionNameStringSchema>

export const CreateProxySessionRequestSchema = v.pipe(
  v.object({
    ParticipantPhoneNumbers: v.intersect([
      ParticipantPhoneNumberListSchema,
      v.pipe(v.any(), v.description('The participant phone numbers.')),
    ]),
    Name: v.optional(
      v.intersect([
        ProxySessionNameStringSchema,
        v.pipe(v.any(), v.description('The name of the proxy session.')),
      ]),
    ),
    ExpiryMinutes: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
      ]),
    ),
    Capabilities: v.intersect([
      CapabilityListSchema,
      v.pipe(v.any(), v.description('The proxy session capabilities.')),
    ]),
    NumberSelectionBehavior: v.optional(
      v.intersect([
        NumberSelectionBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
          ),
        ),
      ]),
    ),
    GeoMatchLevel: v.optional(
      v.intersect([
        GeoMatchLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
          ),
        ),
      ]),
    ),
    GeoMatchParams: v.optional(
      v.intersect([
        GeoMatchParamsSchema,
        v.pipe(v.any(), v.description('The country and area code for the proxy phone number.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProxySessionRequest' }),
)

export type CreateProxySessionRequest = v.InferOutput<typeof CreateProxySessionRequestSchema>

export const CreateRoomMembershipRequestSchema = v.pipe(
  v.object({
    MemberId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The Amazon Chime member ID (user ID or bot ID).')),
    ]),
    Role: v.optional(
      v.intersect([
        RoomMembershipRoleSchema,
        v.pipe(v.any(), v.description('The role of the member.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRoomMembershipRequest' }),
)

export type CreateRoomMembershipRequest = v.InferOutput<typeof CreateRoomMembershipRequestSchema>

export const CreateRoomRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([SensitiveStringSchema, v.pipe(v.any(), v.description('The room name.'))]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRoomRequest' }),
)

export type CreateRoomRequest = v.InferOutput<typeof CreateRoomRequestSchema>

export const SipHeadersMapSchema = v.pipe(
  v.record(v.string(), SensitiveStringSchema),
  v.metadata({ ref: 'SipHeadersMap' }),
)

export type SipHeadersMap = v.InferOutput<typeof SipHeadersMapSchema>

export const CreateSipMediaApplicationCallRequestSchema = v.pipe(
  v.object({
    FromPhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
        ),
      ),
    ]),
    ToPhoneNumber: v.intersect([
      E164PhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number that the service should call.')),
    ]),
    SipHeaders: v.optional(
      v.intersect([
        SipHeadersMapSchema,
        v.pipe(v.any(), v.description('The SIP headers added to an outbound call leg.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSipMediaApplicationCallRequest' }),
)

export type CreateSipMediaApplicationCallRequest = v.InferOutput<
  typeof CreateSipMediaApplicationCallRequestSchema
>

export const CreateSipMediaApplicationRequestSchema = v.pipe(
  v.object({
    AwsRegion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The AWS Region assigned to the SIP media application.')),
    ]),
    Name: v.intersect([
      SipMediaApplicationNameSchema,
      v.pipe(v.any(), v.description('The SIP media application name.')),
    ]),
    Endpoints: v.intersect([
      SipMediaApplicationEndpointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateSipMediaApplicationRequest' }),
)

export type CreateSipMediaApplicationRequest = v.InferOutput<
  typeof CreateSipMediaApplicationRequestSchema
>

export const CreateSipRuleRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      SipRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the SIP rule.')),
    ]),
    TriggerType: v.intersect([
      SipRuleTriggerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
        ),
      ),
    ]),
    TriggerValue: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
        ),
      ),
    ]),
    Disabled: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables a rule. You must disable rules before you can delete them.',
          ),
        ),
      ]),
    ),
    TargetApplications: v.intersect([
      SipRuleTargetApplicationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateSipRuleRequest' }),
)

export type CreateSipRuleRequest = v.InferOutput<typeof CreateSipRuleRequestSchema>

export const CreateUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user name.'))]),
      Email: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description("The user's email address.")),
      ]),
      UserType: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CreateVoiceConnectorGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      VoiceConnectorGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
    ]),
    VoiceConnectorItems: v.optional(
      v.intersect([
        VoiceConnectorItemListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Chime Voice Connectors to route inbound calls to.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateVoiceConnectorGroupRequest' }),
)

export type CreateVoiceConnectorGroupRequest = v.InferOutput<
  typeof CreateVoiceConnectorGroupRequestSchema
>

export const CreateVoiceConnectorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      VoiceConnectorNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
    ]),
    AwsRegion: v.optional(
      v.intersect([
        VoiceConnectorAwsRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
          ),
        ),
      ]),
    ),
    RequireEncryption: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateVoiceConnectorRequest' }),
)

export type CreateVoiceConnectorRequest = v.InferOutput<typeof CreateVoiceConnectorRequestSchema>

export const CredentialListSchema = v.pipe(
  v.array(CredentialSchema),
  v.metadata({ ref: 'CredentialList' }),
)

export type CredentialList = v.InferOutput<typeof CredentialListSchema>

export const DeleteAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAccountRequest' }),
)

export type DeleteAccountRequest = v.InferOutput<typeof DeleteAccountRequestSchema>

export const DeleteAppInstanceAdminRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppInstanceAdminRequest' }),
)

export type DeleteAppInstanceAdminRequest = v.InferOutput<
  typeof DeleteAppInstanceAdminRequestSchema
>

export const DeleteAppInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppInstanceRequest' }),
)

export type DeleteAppInstanceRequest = v.InferOutput<typeof DeleteAppInstanceRequestSchema>

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppInstanceStreamingConfigurationsRequest' }),
)

export type DeleteAppInstanceStreamingConfigurationsRequest = v.InferOutput<
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema
>

export const DeleteAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppInstanceUserRequest' }),
)

export type DeleteAppInstanceUserRequest = v.InferOutput<typeof DeleteAppInstanceUserRequestSchema>

export const DeleteAttendeeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAttendeeRequest' }),
)

export type DeleteAttendeeRequest = v.InferOutput<typeof DeleteAttendeeRequestSchema>

export const DeleteChannelBanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelBanRequest' }),
)

export type DeleteChannelBanRequest = v.InferOutput<typeof DeleteChannelBanRequestSchema>

export const DeleteChannelMembershipRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelMembershipRequest' }),
)

export type DeleteChannelMembershipRequest = v.InferOutput<
  typeof DeleteChannelMembershipRequestSchema
>

export const DeleteChannelMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelMessageRequest' }),
)

export type DeleteChannelMessageRequest = v.InferOutput<typeof DeleteChannelMessageRequestSchema>

export const DeleteChannelModeratorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelModeratorRequest' }),
)

export type DeleteChannelModeratorRequest = v.InferOutput<
  typeof DeleteChannelModeratorRequestSchema
>

export const DeleteChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelRequest' }),
)

export type DeleteChannelRequest = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteEventsConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteEventsConfigurationRequest' }),
)

export type DeleteEventsConfigurationRequest = v.InferOutput<
  typeof DeleteEventsConfigurationRequestSchema
>

export const DeleteMediaCapturePipelineRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMediaCapturePipelineRequest' }),
)

export type DeleteMediaCapturePipelineRequest = v.InferOutput<
  typeof DeleteMediaCapturePipelineRequestSchema
>

export const DeleteMeetingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMeetingRequest' }),
)

export type DeleteMeetingRequest = v.InferOutput<typeof DeleteMeetingRequestSchema>

export const DeletePhoneNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePhoneNumberRequest' }),
)

export type DeletePhoneNumberRequest = v.InferOutput<typeof DeletePhoneNumberRequestSchema>

export const DeleteProxySessionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProxySessionRequest' }),
)

export type DeleteProxySessionRequest = v.InferOutput<typeof DeleteProxySessionRequestSchema>

export const DeleteRoomMembershipRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRoomMembershipRequest' }),
)

export type DeleteRoomMembershipRequest = v.InferOutput<typeof DeleteRoomMembershipRequestSchema>

export const DeleteRoomRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRoomRequest' }),
)

export type DeleteRoomRequest = v.InferOutput<typeof DeleteRoomRequestSchema>

export const DeleteSipMediaApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSipMediaApplicationRequest' }),
)

export type DeleteSipMediaApplicationRequest = v.InferOutput<
  typeof DeleteSipMediaApplicationRequestSchema
>

export const DeleteSipRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSipRuleRequest' }),
)

export type DeleteSipRuleRequest = v.InferOutput<typeof DeleteSipRuleRequestSchema>

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorEmergencyCallingConfigurationRequest' }),
)

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequest = v.InferOutput<
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const DeleteVoiceConnectorGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorGroupRequest' }),
)

export type DeleteVoiceConnectorGroupRequest = v.InferOutput<
  typeof DeleteVoiceConnectorGroupRequestSchema
>

export const DeleteVoiceConnectorOriginationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorOriginationRequest' }),
)

export type DeleteVoiceConnectorOriginationRequest = v.InferOutput<
  typeof DeleteVoiceConnectorOriginationRequestSchema
>

export const DeleteVoiceConnectorProxyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorProxyRequest' }),
)

export type DeleteVoiceConnectorProxyRequest = v.InferOutput<
  typeof DeleteVoiceConnectorProxyRequestSchema
>

export const DeleteVoiceConnectorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorRequest' }),
)

export type DeleteVoiceConnectorRequest = v.InferOutput<typeof DeleteVoiceConnectorRequestSchema>

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorStreamingConfigurationRequest' }),
)

export type DeleteVoiceConnectorStreamingConfigurationRequest = v.InferOutput<
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema
>

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = v.pipe(
  v.object({
    Usernames: v.intersect([
      SensitiveStringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteVoiceConnectorTerminationCredentialsRequest' }),
)

export type DeleteVoiceConnectorTerminationCredentialsRequest = v.InferOutput<
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema
>

export const DeleteVoiceConnectorTerminationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteVoiceConnectorTerminationRequest' }),
)

export type DeleteVoiceConnectorTerminationRequest = v.InferOutput<
  typeof DeleteVoiceConnectorTerminationRequestSchema
>

export const DescribeAppInstanceAdminRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAppInstanceAdminRequest' }),
)

export type DescribeAppInstanceAdminRequest = v.InferOutput<
  typeof DescribeAppInstanceAdminRequestSchema
>

export const DescribeAppInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAppInstanceRequest' }),
)

export type DescribeAppInstanceRequest = v.InferOutput<typeof DescribeAppInstanceRequestSchema>

export const DescribeAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAppInstanceUserRequest' }),
)

export type DescribeAppInstanceUserRequest = v.InferOutput<
  typeof DescribeAppInstanceUserRequestSchema
>

export const DescribeChannelBanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelBanRequest' }),
)

export type DescribeChannelBanRequest = v.InferOutput<typeof DescribeChannelBanRequestSchema>

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelMembershipForAppInstanceUserRequest' }),
)

export type DescribeChannelMembershipForAppInstanceUserRequest = v.InferOutput<
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema
>

export const DescribeChannelMembershipRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelMembershipRequest' }),
)

export type DescribeChannelMembershipRequest = v.InferOutput<
  typeof DescribeChannelMembershipRequestSchema
>

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelModeratedByAppInstanceUserRequest' }),
)

export type DescribeChannelModeratedByAppInstanceUserRequest = v.InferOutput<
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema
>

export const DescribeChannelModeratorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelModeratorRequest' }),
)

export type DescribeChannelModeratorRequest = v.InferOutput<
  typeof DescribeChannelModeratorRequestSchema
>

export const DescribeChannelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeChannelRequest' }),
)

export type DescribeChannelRequest = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DisassociatePhoneNumberFromUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociatePhoneNumberFromUserRequest' }),
)

export type DisassociatePhoneNumberFromUserRequest = v.InferOutput<
  typeof DisassociatePhoneNumberFromUserRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = v.pipe(
  v.object({
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupRequest' }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequest = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = v.pipe(
  v.object({
    E164PhoneNumbers: v.intersect([
      E164PhoneNumberListSchema,
      v.pipe(v.any(), v.description('List of phone numbers, in E.164 format.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorRequest' }),
)

export type DisassociatePhoneNumbersFromVoiceConnectorRequest = v.InferOutput<
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema
>

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = v.pipe(
  v.object({
    GroupNames: v.intersect([
      NonEmptyStringListSchema,
      v.pipe(v.any(), v.description('The sign-in delegate group names.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateSigninDelegateGroupsFromAccountRequest' }),
)

export type DisassociateSigninDelegateGroupsFromAccountRequest = v.InferOutput<
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema
>

export const GetAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccountRequest' }),
)

export type GetAccountRequest = v.InferOutput<typeof GetAccountRequestSchema>

export const GetAccountSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccountSettingsRequest' }),
)

export type GetAccountSettingsRequest = v.InferOutput<typeof GetAccountSettingsRequestSchema>

export const GetAppInstanceRetentionSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAppInstanceRetentionSettingsRequest' }),
)

export type GetAppInstanceRetentionSettingsRequest = v.InferOutput<
  typeof GetAppInstanceRetentionSettingsRequestSchema
>

export const GetAppInstanceStreamingConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAppInstanceStreamingConfigurationsRequest' }),
)

export type GetAppInstanceStreamingConfigurationsRequest = v.InferOutput<
  typeof GetAppInstanceStreamingConfigurationsRequestSchema
>

export const GetAttendeeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAttendeeRequest' }),
)

export type GetAttendeeRequest = v.InferOutput<typeof GetAttendeeRequestSchema>

export const GetBotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBotRequest' }),
)

export type GetBotRequest = v.InferOutput<typeof GetBotRequestSchema>

export const GetChannelMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetChannelMessageRequest' }),
)

export type GetChannelMessageRequest = v.InferOutput<typeof GetChannelMessageRequestSchema>

export const GetEventsConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEventsConfigurationRequest' }),
)

export type GetEventsConfigurationRequest = v.InferOutput<
  typeof GetEventsConfigurationRequestSchema
>

export const GetMediaCapturePipelineRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMediaCapturePipelineRequest' }),
)

export type GetMediaCapturePipelineRequest = v.InferOutput<
  typeof GetMediaCapturePipelineRequestSchema
>

export const GetMeetingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMeetingRequest' }),
)

export type GetMeetingRequest = v.InferOutput<typeof GetMeetingRequestSchema>

export const GetMessagingSessionEndpointRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMessagingSessionEndpointRequest' }),
)

export type GetMessagingSessionEndpointRequest = v.InferOutput<
  typeof GetMessagingSessionEndpointRequestSchema
>

export const GetPhoneNumberOrderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPhoneNumberOrderRequest' }),
)

export type GetPhoneNumberOrderRequest = v.InferOutput<typeof GetPhoneNumberOrderRequestSchema>

export const GetPhoneNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPhoneNumberRequest' }),
)

export type GetPhoneNumberRequest = v.InferOutput<typeof GetPhoneNumberRequestSchema>

export const GetProxySessionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetProxySessionRequest' }),
)

export type GetProxySessionRequest = v.InferOutput<typeof GetProxySessionRequestSchema>

export const GetRetentionSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRetentionSettingsRequest' }),
)

export type GetRetentionSettingsRequest = v.InferOutput<typeof GetRetentionSettingsRequestSchema>

export const GetRoomRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRoomRequest' }),
)

export type GetRoomRequest = v.InferOutput<typeof GetRoomRequestSchema>

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSipMediaApplicationLoggingConfigurationRequest' }),
)

export type GetSipMediaApplicationLoggingConfigurationRequest = v.InferOutput<
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema
>

export const GetSipMediaApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSipMediaApplicationRequest' }),
)

export type GetSipMediaApplicationRequest = v.InferOutput<
  typeof GetSipMediaApplicationRequestSchema
>

export const GetSipRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSipRuleRequest' }),
)

export type GetSipRuleRequest = v.InferOutput<typeof GetSipRuleRequestSchema>

export const GetUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetUserRequest' }),
)

export type GetUserRequest = v.InferOutput<typeof GetUserRequestSchema>

export const GetUserSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetUserSettingsRequest' }),
)

export type GetUserSettingsRequest = v.InferOutput<typeof GetUserSettingsRequestSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorEmergencyCallingConfigurationRequest' }),
)

export type GetVoiceConnectorEmergencyCallingConfigurationRequest = v.InferOutput<
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const GetVoiceConnectorGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorGroupRequest' }),
)

export type GetVoiceConnectorGroupRequest = v.InferOutput<
  typeof GetVoiceConnectorGroupRequestSchema
>

export const GetVoiceConnectorLoggingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorLoggingConfigurationRequest' }),
)

export type GetVoiceConnectorLoggingConfigurationRequest = v.InferOutput<
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema
>

export const GetVoiceConnectorOriginationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorOriginationRequest' }),
)

export type GetVoiceConnectorOriginationRequest = v.InferOutput<
  typeof GetVoiceConnectorOriginationRequestSchema
>

export const GetVoiceConnectorProxyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorProxyRequest' }),
)

export type GetVoiceConnectorProxyRequest = v.InferOutput<
  typeof GetVoiceConnectorProxyRequestSchema
>

export const GetVoiceConnectorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorRequest' }),
)

export type GetVoiceConnectorRequest = v.InferOutput<typeof GetVoiceConnectorRequestSchema>

export const GetVoiceConnectorStreamingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorStreamingConfigurationRequest' }),
)

export type GetVoiceConnectorStreamingConfigurationRequest = v.InferOutput<
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema
>

export const GetVoiceConnectorTerminationHealthRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorTerminationHealthRequest' }),
)

export type GetVoiceConnectorTerminationHealthRequest = v.InferOutput<
  typeof GetVoiceConnectorTerminationHealthRequestSchema
>

export const GetVoiceConnectorTerminationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetVoiceConnectorTerminationRequest' }),
)

export type GetVoiceConnectorTerminationRequest = v.InferOutput<
  typeof GetVoiceConnectorTerminationRequestSchema
>

export const UserEmailListSchema = v.pipe(
  v.pipe(v.array(EmailAddressSchema), v.maxLength(50)),
  v.metadata({ ref: 'UserEmailList' }),
)

export type UserEmailList = v.InferOutput<typeof UserEmailListSchema>

export const InviteUsersRequestSchema = v.pipe(
  v.object({
    UserEmailList: v.intersect([
      UserEmailListSchema,
      v.pipe(
        v.any(),
        v.description('The user email addresses to which to send the email invitation.'),
      ),
    ]),
    UserType: v.optional(
      v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
    ),
  }),
  v.metadata({ ref: 'InviteUsersRequest' }),
)

export type InviteUsersRequest = v.InferOutput<typeof InviteUsersRequestSchema>

export const ProfileServiceMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'ProfileServiceMaxResults' }),
)

export type ProfileServiceMaxResults = v.InferOutput<typeof ProfileServiceMaxResultsSchema>

export const ListAccountsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAccountsRequest' }),
)

export type ListAccountsRequest = v.InferOutput<typeof ListAccountsRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAppInstanceAdminsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAppInstanceAdminsRequest' }),
)

export type ListAppInstanceAdminsRequest = v.InferOutput<typeof ListAppInstanceAdminsRequestSchema>

export const ListAppInstanceUsersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAppInstanceUsersRequest' }),
)

export type ListAppInstanceUsersRequest = v.InferOutput<typeof ListAppInstanceUsersRequestSchema>

export const ListAppInstancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAppInstancesRequest' }),
)

export type ListAppInstancesRequest = v.InferOutput<typeof ListAppInstancesRequestSchema>

export const ListAttendeeTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAttendeeTagsRequest' }),
)

export type ListAttendeeTagsRequest = v.InferOutput<typeof ListAttendeeTagsRequestSchema>

export const ResultMaxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
  v.metadata({ ref: 'ResultMax' }),
)

export type ResultMax = v.InferOutput<typeof ResultMaxSchema>

export const ListAttendeesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAttendeesRequest' }),
)

export type ListAttendeesRequest = v.InferOutput<typeof ListAttendeesRequestSchema>

export const ListBotsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBotsRequest' }),
)

export type ListBotsRequest = v.InferOutput<typeof ListBotsRequestSchema>

export const ListChannelBansRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelBansRequest' }),
)

export type ListChannelBansRequest = v.InferOutput<typeof ListChannelBansRequestSchema>

export const ListChannelMembershipsForAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelMembershipsForAppInstanceUserRequest' }),
)

export type ListChannelMembershipsForAppInstanceUserRequest = v.InferOutput<
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema
>

export const ListChannelMembershipsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelMembershipsRequest' }),
)

export type ListChannelMembershipsRequest = v.InferOutput<
  typeof ListChannelMembershipsRequestSchema
>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListChannelMessagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelMessagesRequest' }),
)

export type ListChannelMessagesRequest = v.InferOutput<typeof ListChannelMessagesRequestSchema>

export const ListChannelModeratorsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelModeratorsRequest' }),
)

export type ListChannelModeratorsRequest = v.InferOutput<typeof ListChannelModeratorsRequestSchema>

export const ListChannelsModeratedByAppInstanceUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelsModeratedByAppInstanceUserRequest' }),
)

export type ListChannelsModeratedByAppInstanceUserRequest = v.InferOutput<
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema
>

export const ListChannelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListChannelsRequest' }),
)

export type ListChannelsRequest = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListMediaCapturePipelinesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMediaCapturePipelinesRequest' }),
)

export type ListMediaCapturePipelinesRequest = v.InferOutput<
  typeof ListMediaCapturePipelinesRequestSchema
>

export const ListMeetingTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMeetingTagsRequest' }),
)

export type ListMeetingTagsRequest = v.InferOutput<typeof ListMeetingTagsRequestSchema>

export const ListMeetingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMeetingsRequest' }),
)

export type ListMeetingsRequest = v.InferOutput<typeof ListMeetingsRequestSchema>

export const ListPhoneNumberOrdersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPhoneNumberOrdersRequest' }),
)

export type ListPhoneNumberOrdersRequest = v.InferOutput<typeof ListPhoneNumberOrdersRequestSchema>

export const ListPhoneNumbersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPhoneNumbersRequest' }),
)

export type ListPhoneNumbersRequest = v.InferOutput<typeof ListPhoneNumbersRequestSchema>

export const ListProxySessionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProxySessionsRequest' }),
)

export type ListProxySessionsRequest = v.InferOutput<typeof ListProxySessionsRequestSchema>

export const ListRoomMembershipsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRoomMembershipsRequest' }),
)

export type ListRoomMembershipsRequest = v.InferOutput<typeof ListRoomMembershipsRequestSchema>

export const ListRoomsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRoomsRequest' }),
)

export type ListRoomsRequest = v.InferOutput<typeof ListRoomsRequestSchema>

export const ListSipMediaApplicationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSipMediaApplicationsRequest' }),
)

export type ListSipMediaApplicationsRequest = v.InferOutput<
  typeof ListSipMediaApplicationsRequestSchema
>

export const ListSipRulesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSipRulesRequest' }),
)

export type ListSipRulesRequest = v.InferOutput<typeof ListSipRulesRequestSchema>

export const ListSupportedPhoneNumberCountriesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSupportedPhoneNumberCountriesRequest' }),
)

export type ListSupportedPhoneNumberCountriesRequest = v.InferOutput<
  typeof ListSupportedPhoneNumberCountriesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListUsersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListUsersRequest' }),
)

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const ListVoiceConnectorGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListVoiceConnectorGroupsRequest' }),
)

export type ListVoiceConnectorGroupsRequest = v.InferOutput<
  typeof ListVoiceConnectorGroupsRequestSchema
>

export const ListVoiceConnectorTerminationCredentialsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListVoiceConnectorTerminationCredentialsRequest' }),
)

export type ListVoiceConnectorTerminationCredentialsRequest = v.InferOutput<
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema
>

export const ListVoiceConnectorsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListVoiceConnectorsRequest' }),
)

export type ListVoiceConnectorsRequest = v.InferOutput<typeof ListVoiceConnectorsRequestSchema>

export const LogoutUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'LogoutUserRequest' }),
)

export type LogoutUserRequest = v.InferOutput<typeof LogoutUserRequestSchema>

export const MeetingTagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'MeetingTagKeyList' }),
)

export type MeetingTagKeyList = v.InferOutput<typeof MeetingTagKeyListSchema>

export const NonEmptyContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1)),
  v.metadata({ ref: 'NonEmptyContent' }),
)

export type NonEmptyContent = v.InferOutput<typeof NonEmptyContentSchema>

export const PhoneNumberMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'PhoneNumberMaxResults' }),
)

export type PhoneNumberMaxResults = v.InferOutput<typeof PhoneNumberMaxResultsSchema>

export const PutAppInstanceRetentionSettingsRequestSchema = v.pipe(
  v.object({
    AppInstanceRetentionSettings: v.intersect([
      AppInstanceRetentionSettingsSchema,
      v.pipe(v.any(), v.description('The time in days to retain data. Data type: number.')),
    ]),
  }),
  v.metadata({ ref: 'PutAppInstanceRetentionSettingsRequest' }),
)

export type PutAppInstanceRetentionSettingsRequest = v.InferOutput<
  typeof PutAppInstanceRetentionSettingsRequestSchema
>

export const PutAppInstanceStreamingConfigurationsRequestSchema = v.pipe(
  v.object({
    AppInstanceStreamingConfigurations: v.intersect([
      AppInstanceStreamingConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('The streaming configurations set for an <code>AppInstance</code>.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutAppInstanceStreamingConfigurationsRequest' }),
)

export type PutAppInstanceStreamingConfigurationsRequest = v.InferOutput<
  typeof PutAppInstanceStreamingConfigurationsRequestSchema
>

export const PutEventsConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      OutboundEventsHTTPSEndpoint: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description('HTTPS endpoint that allows the bot to receive outgoing events.'),
        ),
      ]),
      LambdaFunctionArn: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description('Lambda function ARN that allows the bot to receive outgoing events.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutEventsConfigurationRequest' }),
)

export type PutEventsConfigurationRequest = v.InferOutput<
  typeof PutEventsConfigurationRequestSchema
>

export const PutRetentionSettingsRequestSchema = v.pipe(
  v.object({
    RetentionSettings: v.intersect([
      RetentionSettingsSchema,
      v.pipe(v.any(), v.description('The retention settings.')),
    ]),
  }),
  v.metadata({ ref: 'PutRetentionSettingsRequest' }),
)

export type PutRetentionSettingsRequest = v.InferOutput<typeof PutRetentionSettingsRequestSchema>

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      SipMediaApplicationLoggingConfiguration: v.intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The actual logging configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutSipMediaApplicationLoggingConfigurationRequest' }),
)

export type PutSipMediaApplicationLoggingConfigurationRequest = v.InferOutput<
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = v.pipe(
  v.object({
    EmergencyCallingConfiguration: v.intersect([
      EmergencyCallingConfigurationSchema,
      v.pipe(v.any(), v.description('The emergency calling configuration details.')),
    ]),
  }),
  v.metadata({ ref: 'PutVoiceConnectorEmergencyCallingConfigurationRequest' }),
)

export type PutVoiceConnectorEmergencyCallingConfigurationRequest = v.InferOutput<
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const PutVoiceConnectorLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    LoggingConfiguration: v.intersect([
      LoggingConfigurationSchema,
      v.pipe(v.any(), v.description('The logging configuration details to add.')),
    ]),
  }),
  v.metadata({ ref: 'PutVoiceConnectorLoggingConfigurationRequest' }),
)

export type PutVoiceConnectorLoggingConfigurationRequest = v.InferOutput<
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorOriginationRequestSchema = v.pipe(
  v.object({
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(v.any(), v.description('The origination setting details to add.')),
    ]),
  }),
  v.metadata({ ref: 'PutVoiceConnectorOriginationRequest' }),
)

export type PutVoiceConnectorOriginationRequest = v.InferOutput<
  typeof PutVoiceConnectorOriginationRequestSchema
>

export const PutVoiceConnectorProxyRequestSchema = v.pipe(
  v.object({
    DefaultSessionExpiryMinutes: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The default number of minutes allowed for proxy sessions.')),
    ]),
    PhoneNumberPoolCountries: v.intersect([
      CountryListSchema,
      v.pipe(v.any(), v.description('The countries for proxy phone numbers to be selected from.')),
    ]),
    FallBackPhoneNumber: v.optional(
      v.intersect([
        E164PhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description('The phone number to route calls to after a proxy session expires.'),
        ),
      ]),
    ),
    Disabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutVoiceConnectorProxyRequest' }),
)

export type PutVoiceConnectorProxyRequest = v.InferOutput<
  typeof PutVoiceConnectorProxyRequestSchema
>

export const PutVoiceConnectorStreamingConfigurationRequestSchema = v.pipe(
  v.object({
    StreamingConfiguration: v.intersect([
      StreamingConfigurationSchema,
      v.pipe(v.any(), v.description('The streaming configuration details to add.')),
    ]),
  }),
  v.metadata({ ref: 'PutVoiceConnectorStreamingConfigurationRequest' }),
)

export type PutVoiceConnectorStreamingConfigurationRequest = v.InferOutput<
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema
>

export const PutVoiceConnectorTerminationCredentialsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Credentials: v.intersect([
        CredentialListSchema,
        v.pipe(v.any(), v.description('The termination SIP credentials.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutVoiceConnectorTerminationCredentialsRequest' }),
)

export type PutVoiceConnectorTerminationCredentialsRequest = v.InferOutput<
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema
>

export const PutVoiceConnectorTerminationRequestSchema = v.pipe(
  v.object({
    Termination: v.intersect([
      TerminationSchema,
      v.pipe(v.any(), v.description('The termination setting details to add.')),
    ]),
  }),
  v.metadata({ ref: 'PutVoiceConnectorTerminationRequest' }),
)

export type PutVoiceConnectorTerminationRequest = v.InferOutput<
  typeof PutVoiceConnectorTerminationRequestSchema
>

export const RedactChannelMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RedactChannelMessageRequest' }),
)

export type RedactChannelMessageRequest = v.InferOutput<typeof RedactChannelMessageRequestSchema>

export const RedactConversationMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RedactConversationMessageRequest' }),
)

export type RedactConversationMessageRequest = v.InferOutput<
  typeof RedactConversationMessageRequestSchema
>

export const RedactRoomMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RedactRoomMessageRequest' }),
)

export type RedactRoomMessageRequest = v.InferOutput<typeof RedactRoomMessageRequestSchema>

export const RegenerateSecurityTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RegenerateSecurityTokenRequest' }),
)

export type RegenerateSecurityTokenRequest = v.InferOutput<
  typeof RegenerateSecurityTokenRequestSchema
>

export const ResetPersonalPINRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResetPersonalPINRequest' }),
)

export type ResetPersonalPINRequest = v.InferOutput<typeof ResetPersonalPINRequestSchema>

export const RestorePhoneNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RestorePhoneNumberRequest' }),
)

export type RestorePhoneNumberRequest = v.InferOutput<typeof RestorePhoneNumberRequestSchema>

export const SMAUpdateCallArgumentsMapSchema = v.pipe(
  v.record(v.string(), SensitiveStringSchema),
  v.metadata({ ref: 'SMAUpdateCallArgumentsMap' }),
)

export type SMAUpdateCallArgumentsMap = v.InferOutput<typeof SMAUpdateCallArgumentsMapSchema>

export const TollFreePrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^8(00|33|44|55|66|77|88)$/), v.codePoints(3)),
  v.metadata({ ref: 'TollFreePrefix' }),
)

export type TollFreePrefix = v.InferOutput<typeof TollFreePrefixSchema>

export const SearchAvailablePhoneNumbersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SearchAvailablePhoneNumbersRequest' }),
)

export type SearchAvailablePhoneNumbersRequest = v.InferOutput<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SendChannelMessageRequestSchema = v.pipe(
  v.object({
    Content: v.intersect([
      NonEmptyContentSchema,
      v.pipe(v.any(), v.description('The content of the message.')),
    ]),
    Type: v.intersect([
      ChannelMessageTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of message, <code>STANDARD</code> or <code>CONTROL</code>.'),
      ),
    ]),
    Persistence: v.intersect([
      ChannelMessagePersistenceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Boolean that controls whether the message is persisted on the back end. Required.',
        ),
      ),
    ]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The optional metadata for each message.')),
      ]),
    ),
    ClientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The <code>Idempotency</code> token for each client request.')),
    ]),
  }),
  v.metadata({ ref: 'SendChannelMessageRequest' }),
)

export type SendChannelMessageRequest = v.InferOutput<typeof SendChannelMessageRequestSchema>

export const TranscriptionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EngineTranscribeSettings: v.intersect([
          EngineTranscribeSettingsSchema,
          v.pipe(
            v.any(),
            v.description('The transcription configuration settings passed to Amazon Transcribe.'),
          ),
        ]),
        EngineTranscribeMedicalSettings: v.intersect([
          EngineTranscribeMedicalSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transcription configuration settings passed to Amazon Transcribe Medical.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
    ),
  ),
  v.metadata({ ref: 'TranscriptionConfiguration' }),
)

export type TranscriptionConfiguration = v.InferOutput<typeof TranscriptionConfigurationSchema>

export const StartMeetingTranscriptionRequestSchema = v.pipe(
  v.object({
    TranscriptionConfiguration: v.intersect([
      TranscriptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMeetingTranscriptionRequest' }),
)

export type StartMeetingTranscriptionRequest = v.InferOutput<
  typeof StartMeetingTranscriptionRequestSchema
>

export const StopMeetingTranscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopMeetingTranscriptionRequest' }),
)

export type StopMeetingTranscriptionRequest = v.InferOutput<
  typeof StopMeetingTranscriptionRequestSchema
>

export const TagAttendeeRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      AttendeeTagListSchema,
      v.pipe(v.any(), v.description('The tag key-value pairs.')),
    ]),
  }),
  v.metadata({ ref: 'TagAttendeeRequest' }),
)

export type TagAttendeeRequest = v.InferOutput<typeof TagAttendeeRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagMeetingRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      MeetingTagListSchema,
      v.pipe(v.any(), v.description('The tag key-value pairs.')),
    ]),
  }),
  v.metadata({ ref: 'TagMeetingRequest' }),
)

export type TagMeetingRequest = v.InferOutput<typeof TagMeetingRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
    Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tag key-value pairs.'))]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagAttendeeRequestSchema = v.pipe(
  v.object({
    TagKeys: v.intersect([
      AttendeeTagKeyListSchema,
      v.pipe(v.any(), v.description('The tag keys.')),
    ]),
  }),
  v.metadata({ ref: 'UntagAttendeeRequest' }),
)

export type UntagAttendeeRequest = v.InferOutput<typeof UntagAttendeeRequestSchema>

export const UntagMeetingRequestSchema = v.pipe(
  v.object({
    TagKeys: v.intersect([
      MeetingTagKeyListSchema,
      v.pipe(v.any(), v.description('The tag keys.')),
    ]),
  }),
  v.metadata({ ref: 'UntagMeetingRequest' }),
)

export type UntagMeetingRequest = v.InferOutput<typeof UntagMeetingRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
    TagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AccountNameSchema,
        v.pipe(v.any(), v.description('The new name for the specified Amazon Chime account.')),
      ]),
      DefaultLicense: v.intersect([
        LicenseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default license applied when you add users to an Amazon Chime account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountRequest' }),
)

export type UpdateAccountRequest = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UpdateAccountSettingsRequestSchema = v.pipe(
  v.object({
    AccountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(v.any(), v.description('The Amazon Chime account settings to update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAccountSettingsRequest' }),
)

export type UpdateAccountSettingsRequest = v.InferOutput<typeof UpdateAccountSettingsRequestSchema>

export const UpdateAppInstanceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyResourceNameSchema,
      v.pipe(v.any(), v.description('The name that you want to change.')),
    ]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata that you want to change.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAppInstanceRequest' }),
)

export type UpdateAppInstanceRequest = v.InferOutput<typeof UpdateAppInstanceRequestSchema>

export const UpdateAppInstanceUserRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      UserNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>AppInstanceUser</code>.')),
    ]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the <code>AppInstanceUser</code>.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAppInstanceUserRequest' }),
)

export type UpdateAppInstanceUserRequest = v.InferOutput<typeof UpdateAppInstanceUserRequestSchema>

export const UpdateBotRequestSchema = v.pipe(
  v.partial(
    v.object({
      Disabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('When true, stops the specified bot from running in your account.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotRequest' }),
)

export type UpdateBotRequest = v.InferOutput<typeof UpdateBotRequestSchema>

export const UpdateChannelMessageRequestSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        ContentSchema,
        v.pipe(v.any(), v.description('The content of the message being updated.')),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the message being updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelMessageRequest' }),
)

export type UpdateChannelMessageRequest = v.InferOutput<typeof UpdateChannelMessageRequestSchema>

export const UpdateChannelReadMarkerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateChannelReadMarkerRequest' }),
)

export type UpdateChannelReadMarkerRequest = v.InferOutput<
  typeof UpdateChannelReadMarkerRequestSchema
>

export const UpdateChannelRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    Mode: v.intersect([
      ChannelModeSchema,
      v.pipe(v.any(), v.description('The mode of the update request.')),
    ]),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(v.any(), v.description('The metadata for the update request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateChannelRequest' }),
)

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateGlobalSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      BusinessCalling: v.intersect([
        BusinessCallingSettingsSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Business Calling settings.')),
      ]),
      VoiceConnector: v.intersect([
        VoiceConnectorSettingsSchema,
        v.pipe(v.any(), v.description('The Amazon Chime Voice Connector settings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGlobalSettingsRequest' }),
)

export type UpdateGlobalSettingsRequest = v.InferOutput<typeof UpdateGlobalSettingsRequestSchema>

export const UpdatePhoneNumberRequestSchema = v.pipe(
  v.partial(
    v.object({
      ProductType: v.intersect([
        PhoneNumberProductTypeSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      CallingName: v.intersect([
        CallingNameSchema,
        v.pipe(
          v.any(),
          v.description('The outbound calling name associated with the phone number.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePhoneNumberRequest' }),
)

export type UpdatePhoneNumberRequest = v.InferOutput<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberSettingsRequestSchema = v.pipe(
  v.object({
    CallingName: v.intersect([
      CallingNameSchema,
      v.pipe(v.any(), v.description('The default outbound calling name for the account.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePhoneNumberSettingsRequest' }),
)

export type UpdatePhoneNumberSettingsRequest = v.InferOutput<
  typeof UpdatePhoneNumberSettingsRequestSchema
>

export const UpdateProxySessionRequestSchema = v.pipe(
  v.object({
    Capabilities: v.intersect([
      CapabilityListSchema,
      v.pipe(v.any(), v.description('The proxy session capabilities.')),
    ]),
    ExpiryMinutes: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The number of minutes allowed for the proxy session.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateProxySessionRequest' }),
)

export type UpdateProxySessionRequest = v.InferOutput<typeof UpdateProxySessionRequestSchema>

export const UpdateRoomMembershipRequestSchema = v.pipe(
  v.partial(
    v.object({
      Role: v.intersect([
        RoomMembershipRoleSchema,
        v.pipe(v.any(), v.description('The role of the member.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRoomMembershipRequest' }),
)

export type UpdateRoomMembershipRequest = v.InferOutput<typeof UpdateRoomMembershipRequestSchema>

export const UpdateRoomRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([SensitiveStringSchema, v.pipe(v.any(), v.description('The room name.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateRoomRequest' }),
)

export type UpdateRoomRequest = v.InferOutput<typeof UpdateRoomRequestSchema>

export const UpdateSipMediaApplicationCallRequestSchema = v.pipe(
  v.object({
    Arguments: v.intersect([
      SMAUpdateCallArgumentsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateSipMediaApplicationCallRequest' }),
)

export type UpdateSipMediaApplicationCallRequest = v.InferOutput<
  typeof UpdateSipMediaApplicationCallRequestSchema
>

export const UpdateSipMediaApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        SipMediaApplicationNameSchema,
        v.pipe(v.any(), v.description('The new name for the specified SIP media application.')),
      ]),
      Endpoints: v.intersect([
        SipMediaApplicationEndpointListSchema,
        v.pipe(
          v.any(),
          v.description('The new set of endpoints for the specified SIP media application.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSipMediaApplicationRequest' }),
)

export type UpdateSipMediaApplicationRequest = v.InferOutput<
  typeof UpdateSipMediaApplicationRequestSchema
>

export const UpdateSipRuleRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      SipRuleNameSchema,
      v.pipe(v.any(), v.description('The new name for the specified SIP rule.')),
    ]),
    Disabled: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('The new value specified to indicate whether the rule is disabled.'),
        ),
      ]),
    ),
    TargetApplications: v.optional(
      v.intersect([
        SipRuleTargetApplicationListSchema,
        v.pipe(v.any(), v.description('The new value of the list of target applications.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSipRuleRequest' }),
)

export type UpdateSipRuleRequest = v.InferOutput<typeof UpdateSipRuleRequestSchema>

export const UpdateUserRequestSchema = v.pipe(
  v.partial(
    v.object({
      LicenseType: v.intersect([
        LicenseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
          ),
        ),
      ]),
      UserType: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The user type.'))]),
      AlexaForBusinessMetadata: v.intersect([
        AlexaForBusinessMetadataSchema,
        v.pipe(v.any(), v.description('The Alexa for Business metadata.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateUserRequest' }),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UpdateUserSettingsRequestSchema = v.pipe(
  v.object({
    UserSettings: v.intersect([
      UserSettingsSchema,
      v.pipe(v.any(), v.description('The user settings to update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateUserSettingsRequest' }),
)

export type UpdateUserSettingsRequest = v.InferOutput<typeof UpdateUserSettingsRequestSchema>

export const UpdateVoiceConnectorGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      VoiceConnectorGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector group.')),
    ]),
    VoiceConnectorItems: v.intersect([
      VoiceConnectorItemListSchema,
      v.pipe(
        v.any(),
        v.description('The <code>VoiceConnectorItems</code> to associate with the group.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateVoiceConnectorGroupRequest' }),
)

export type UpdateVoiceConnectorGroupRequest = v.InferOutput<
  typeof UpdateVoiceConnectorGroupRequestSchema
>

export const UpdateVoiceConnectorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      VoiceConnectorNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Chime Voice Connector.')),
    ]),
    RequireEncryption: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('When enabled, requires encryption for the Amazon Chime Voice Connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateVoiceConnectorRequest' }),
)

export type UpdateVoiceConnectorRequest = v.InferOutput<typeof UpdateVoiceConnectorRequestSchema>

export const ValidateE911AddressRequestSchema = v.pipe(
  v.object({
    AwsAccountId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The AWS account ID.')),
    ]),
    StreetNumber: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The address street number, such as <code>200</code> or <code>2121</code>.'),
      ),
    ]),
    StreetInfo: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The address street information, such as <code>8th Avenue</code>.'),
      ),
    ]),
    City: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(v.any(), v.description('The address city, such as <code>Portland</code>.')),
    ]),
    State: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(v.any(), v.description('The address state, such as <code>ME</code>.')),
    ]),
    Country: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(v.any(), v.description('The address country, such as <code>US</code>. ')),
    ]),
    PostalCode: v.intersect([
      SensitiveNonEmptyStringSchema,
      v.pipe(v.any(), v.description('The address postal code, such as <code>04352</code>.')),
    ]),
  }),
  v.metadata({ ref: 'ValidateE911AddressRequest' }),
)

export type ValidateE911AddressRequest = v.InferOutput<typeof ValidateE911AddressRequestSchema>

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
