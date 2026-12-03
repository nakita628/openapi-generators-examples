import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociatePhoneNumberWithUserResponseSchema,
  AssociateSigninDelegateGroupsWithAccountResponseSchema,
  BatchCreateRoomMembershipResponseSchema,
  BatchSuspendUserResponseSchema,
  BatchUnsuspendUserResponseSchema,
  BatchUpdateUserResponseSchema,
  BooleanSchema,
  ConversationRetentionSettingsSchema,
  CreateAccountResponseSchema,
  CreateBotResponseSchema,
  CreateRoomMembershipResponseSchema,
  CreateRoomResponseSchema,
  CreateUserResponseSchema,
  DeleteAccountResponseSchema,
  DisassociatePhoneNumberFromUserResponseSchema,
  DisassociateSigninDelegateGroupsFromAccountResponseSchema,
  EmailAddressSchema,
  GetAccountResponseSchema,
  GetAccountSettingsResponseSchema,
  GetBotResponseSchema,
  GetEventsConfigurationResponseSchema,
  GetRetentionSettingsResponseSchema,
  GetRoomResponseSchema,
  GetUserResponseSchema,
  GetUserSettingsResponseSchema,
  InviteUsersResponseSchema,
  ListAccountsResponseSchema,
  ListBotsResponseSchema,
  ListRoomMembershipsResponseSchema,
  ListRoomsResponseSchema,
  ListUsersResponseSchema,
  LogoutUserResponseSchema,
  MembershipItemSchema,
  NonEmptyStringSchema,
  PutEventsConfigurationResponseSchema,
  PutRetentionSettingsResponseSchema,
  RedactConversationMessageResponseSchema,
  RedactRoomMessageResponseSchema,
  RegenerateSecurityTokenResponseSchema,
  ResetPersonalPINResponseSchema,
  RoomRetentionSettingsSchema,
  SensitiveStringSchema,
  SigninDelegateGroupSchema,
  StringSchema,
  TelephonySettingsSchema,
  UpdateAccountResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateBotResponseSchema,
  UpdateRoomMembershipResponseSchema,
  UpdateRoomResponseSchema,
  UpdateUserRequestItemSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumber: t.procedure
    .input(
      type({
        accountId: 'string',
        userId: 'string',
        operation: "'associate-phone-number'",
        E164PhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('The phone number, in E.164 format.'),
      }),
    )
    .output(AssociatePhoneNumberWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationAssociateSigninDelegateGroups: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'associate-signin-delegate-groups'",
        SigninDelegateGroups: type(SigninDelegateGroupSchema)
          .array()
          .describe('The sign-in delegate groups.'),
      }),
    )
    .output(AssociateSigninDelegateGroupsWithAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        operation: "'batch-create'",
        MembershipItemList: type(type(MembershipItemSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The list of membership items.'),
      }),
    )
    .output(BatchCreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationSuspend: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'suspend'",
        UserIdList: type(type(NonEmptyStringSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The request containing the user IDs to suspend.'),
      }),
    )
    .output(BatchSuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationUnsuspend: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'unsuspend'",
        UserIdList: type(type(NonEmptyStringSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The request containing the user IDs to unsuspend.'),
      }),
    )
    .output(BatchUnsuspendUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsers: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        'user-email?': type('string').and(/.+@.+\..+/),
        'user-type?': "'PrivateUser' | 'SharedDevice'",
        'max-results?': 'number.integer >= 1 & number.integer <= 200',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsers: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        UpdateUserRequestItems: type(type(UpdateUserRequestItemSchema).array())
          .and(type('unknown[] <= 20'))
          .describe('The request containing the user IDs and details to update.'),
      }),
    )
    .output(BatchUpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccounts: t.procedure
    .input(
      type({
        'name?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'user-email?': type('string').and(/.+@.+\..+/),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 200',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the Amazon Chime account.'),
      }),
    )
    .output(CreateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBots: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBots: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        DisplayName: type('string').describe('The bot display name.'),
        'Domain?': type('string')
          .and(/.*\S.*/)
          .describe('The domain of the Amazon Chime Enterprise account.'),
      }),
    )
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRooms: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        'member-id?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListRoomsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRooms: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        Name: type('string').describe('The room name.'),
        'ClientRequestToken?': type('string')
          .and(/[-_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the request.'),
      }),
    )
    .output(CreateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListRoomMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMemberships: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        MemberId: type('string')
          .and(/.*\S.*/)
          .describe('The Amazon Chime member ID (user ID or bot ID).'),
        'Role?': type("'Administrator' | 'Member'").describe('The role of the member.'),
      }),
    )
    .output(CreateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationCreate: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'create'",
        'Username?': type('string').describe('The user name.'),
        'Email?': type('string')
          .and(/.+@.+\..+/)
          .describe("The user's email address."),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/) }))
    .output(GetAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        'Name?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the specified Amazon Chime account.'),
        'DefaultLicense?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
          'The default license applied when you add users to an Amazon Chime account.',
        ),
      }),
    )
    .output(UpdateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/) }))
    .output(DeleteAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
    .output(GetEventsConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        botId: type('string').and(/.*\S.*/),
        'OutboundEventsHTTPSEndpoint?': type('string').describe(
          'HTTPS endpoint that allows the bot to receive outgoing events.',
        ),
        'LambdaFunctionArn?': type('string').describe(
          'Lambda function ARN that allows the bot to receive outgoing events.',
        ),
      }),
    )
    .output(PutEventsConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdBotsBotIdEventsConfiguration: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRoomsRoomId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }))
    .output(GetRoomResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        'Name?': type('string').describe('The room name.'),
      }),
    )
    .output(UpdateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), roomId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        memberId: type('string').and(/.*\S.*/),
        'Role?': type("'Administrator' | 'Member'").describe('The role of the member.'),
      }),
    )
    .output(UpdateRoomMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        memberId: type('string').and(/.*\S.*/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumber: t.procedure
    .input(
      type({ accountId: 'string', userId: 'string', operation: "'disassociate-phone-number'" }),
    )
    .output(DisassociatePhoneNumberFromUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdOperationDisassociateSigninDelegateGroups: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'disassociate-signin-delegate-groups'",
        GroupNames: type(type(StringSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The sign-in delegate group names.'),
      }),
    )
    .output(DisassociateSigninDelegateGroupsFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSettings: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/) }))
    .output(GetAccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdSettings: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        AccountSettings: type({
          'DisableRemoteControl?': type(BooleanSchema).and(
            type('unknown').describe(
              'Setting that stops or starts remote control of shared screens during meetings.',
            ),
          ),
          'EnableDialOut?': type(BooleanSchema).and(
            type('unknown').describe(
              'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
            ),
          ),
        }).describe(
          'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
        ),
      }),
    )
    .output(UpdateAccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBotsBotId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), botId: type('string').and(/.*\S.*/) }))
    .output(GetBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        botId: type('string').and(/.*\S.*/),
        'Disabled?': type('boolean').describe(
          'When true, stops the specified bot from running in your account.',
        ),
      }),
    )
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRetentionSettings: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/) }))
    .output(GetRetentionSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdRetentionSettings: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        RetentionSettings: type({
          'RoomRetentionSettings?': type(RoomRetentionSettingsSchema).and(
            type('unknown').describe('The chat room retention settings.'),
          ),
          'ConversationRetentionSettings?': type(ConversationRetentionSettingsSchema).and(
            type('unknown').describe('The chat conversation retention settings.'),
          ),
        }).describe(
          'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
        ),
      }),
    )
    .output(PutRetentionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserId: t.procedure
    .input(type({ accountId: type('string').and(/.*\S.*/), userId: type('string').and(/.*\S.*/) }))
    .output(GetUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserId: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        userId: type('string').and(/.*\S.*/),
        'LicenseType?': type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").describe(
          'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        ),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
        'AlexaForBusinessMetadata?': type({
          'IsAlexaForBusinessEnabled?': type(BooleanSchema).and(
            type('unknown').describe('Starts or stops Alexa for Business.'),
          ),
          'AlexaForBusinessRoomArn?': type(SensitiveStringSchema).and(
            type('unknown').describe('The ARN of the room resource.'),
          ),
        }).describe(
          'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
        ),
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(type({ accountId: 'string', userId: 'string' }))
    .output(GetUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      type({
        accountId: 'string',
        userId: 'string',
        UserSettings: type({
          'Telephony?': type(TelephonySettingsSchema).and(
            type('unknown').describe('The telephony settings associated with the user.'),
          ),
        }).describe(
          'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersOperationAdd: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        operation: "'add'",
        UserEmailList: type(type(EmailAddressSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The user email addresses to which to send the email invitation.'),
        'UserType?': type("'PrivateUser' | 'SharedDevice'").describe('The user type.'),
      }),
    )
    .output(InviteUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationLogout: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        userId: type('string').and(/.*\S.*/),
        operation: "'logout'",
      }),
    )
    .output(LogoutUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        conversationId: type('string').and(/.*\S.*/),
        messageId: type('string').and(/.*\S.*/),
        operation: "'redact'",
      }),
    )
    .output(RedactConversationMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedact: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        roomId: type('string').and(/.*\S.*/),
        messageId: type('string').and(/.*\S.*/),
        operation: "'redact'",
      }),
    )
    .output(RedactRoomMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityToken: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        botId: type('string').and(/.*\S.*/),
        operation: "'regenerate-security-token'",
      }),
    )
    .output(RegenerateSecurityTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdUsersUserIdOperationResetPersonalPin: t.procedure
    .input(
      type({
        accountId: type('string').and(/.*\S.*/),
        userId: type('string').and(/.*\S.*/),
        operation: "'reset-personal-pin'",
      }),
    )
    .output(ResetPersonalPINResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
