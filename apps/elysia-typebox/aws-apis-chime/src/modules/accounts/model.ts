import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  ConversationRetentionSettingsSchema,
  EmailAddressSchema,
  MembershipItemSchema,
  NonEmptyStringSchema,
  RoomRetentionSettingsSchema,
  SensitiveStringSchema,
  TelephonySettingsSchema,
  UpdateUserRequestItemSchema,
} from '../../components/schemas'

export const AccountsModel = {
  BatchCreateRoomMembershipParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  BatchCreateRoomMembershipQuery: t.Object({ operation: t.Literal('batch-create') }),
  BatchCreateRoomMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchCreateRoomMembershipBody: t.Object({
    MembershipItemList: t.Array(MembershipItemSchema, {
      maxItems: 50,
      description: 'The list of membership items.',
    }),
  }),
  BatchSuspendUserParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  BatchSuspendUserQuery: t.Object({ operation: t.Literal('suspend') }),
  BatchSuspendUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchSuspendUserBody: t.Object({
    UserIdList: t.Array(NonEmptyStringSchema, {
      maxItems: 50,
      description: 'The request containing the user IDs to suspend.',
    }),
  }),
  BatchUnsuspendUserParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  BatchUnsuspendUserQuery: t.Object({ operation: t.Literal('unsuspend') }),
  BatchUnsuspendUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUnsuspendUserBody: t.Object({
    UserIdList: t.Array(NonEmptyStringSchema, {
      maxItems: 50,
      description: 'The request containing the user IDs to unsuspend.',
    }),
  }),
  ListUsersParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  ListUsersQuery: t.Object({
    'user-email': t.Optional(t.String({ pattern: '.+@.+\\..+' })),
    'user-type': t.Optional(t.UnionEnum(['PrivateUser', 'SharedDevice'], { default: undefined })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateUserParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  BatchUpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateUserBody: t.Object({
    UpdateUserRequestItems: t.Array(UpdateUserRequestItemSchema, {
      maxItems: 20,
      description: 'The request containing the user IDs and details to update.',
    }),
  }),
  ListAccountsQuery: t.Object({
    name: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })),
    'user-email': t.Optional(t.String({ pattern: '.+@.+\\..+' })),
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAccountsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccountBody: t.Object({
    Name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 100,
      description: 'The name of the Amazon Chime account.',
    }),
  }),
  ListBotsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  ListBotsQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  CreateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotBody: t.Object({
    DisplayName: t.String({ description: 'The bot display name.' }),
    Domain: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        description: 'The domain of the Amazon Chime Enterprise account.',
      }),
    ),
  }),
  ListRoomsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  ListRoomsQuery: t.Object({
    'member-id': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRoomsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoomParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  CreateRoomHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoomBody: t.Object({
    Name: t.String({ description: 'The room name.' }),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '[-_a-zA-Z0-9]*',
        minLength: 2,
        maxLength: 64,
        description: 'The idempotency token for the request.',
      }),
    ),
  }),
  ListRoomMembershipsParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  ListRoomMembershipsQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRoomMembershipsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoomMembershipParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  CreateRoomMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoomMembershipBody: t.Object({
    MemberId: t.String({
      pattern: '.*\\S.*',
      description: 'The Amazon Chime member ID (user ID or bot ID).',
    }),
    Role: t.Optional(
      t.UnionEnum(['Administrator', 'Member'], {
        description: 'The role of the member.',
        default: undefined,
      }),
    ),
  }),
  CreateUserParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  CreateUserQuery: t.Object({ operation: t.Literal('create') }),
  CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUserBody: t.Object({
    Username: t.Optional(t.String({ description: 'The user name.' })),
    Email: t.Optional(
      t.String({ pattern: '.+@.+\\..+', description: "The user's email address." }),
    ),
    UserType: t.Optional(
      t.UnionEnum(['PrivateUser', 'SharedDevice'], {
        description: 'The user type.',
        default: undefined,
      }),
    ),
  }),
  GetAccountParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  GetAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  UpdateAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 100,
        description: 'The new name for the specified Amazon Chime account.',
      }),
    ),
    DefaultLicense: t.Optional(
      t.UnionEnum(['Basic', 'Plus', 'Pro', 'ProTrial'], {
        description: 'The default license applied when you add users to an Amazon Chime account.',
        default: undefined,
      }),
    ),
  }),
  DeleteAccountParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  DeleteAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEventsConfigurationParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    botId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetEventsConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEventsConfigurationParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    botId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutEventsConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEventsConfigurationBody: t.Object({
    OutboundEventsHTTPSEndpoint: t.Optional(
      t.String({ description: 'HTTPS endpoint that allows the bot to receive outgoing events.' }),
    ),
    LambdaFunctionArn: t.Optional(
      t.String({
        description: 'Lambda function ARN that allows the bot to receive outgoing events.',
      }),
    ),
  }),
  DeleteEventsConfigurationParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    botId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteEventsConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRoomParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetRoomHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoomParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateRoomHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoomBody: t.Object({ Name: t.Optional(t.String({ description: 'The room name.' })) }),
  DeleteRoomParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteRoomHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoomMembershipParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
    memberId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateRoomMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoomMembershipBody: t.Object({
    Role: t.Optional(
      t.UnionEnum(['Administrator', 'Member'], {
        description: 'The role of the member.',
        default: undefined,
      }),
    ),
  }),
  DeleteRoomMembershipParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    roomId: t.String({ pattern: '.*\\S.*' }),
    memberId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteRoomMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAccountSettingsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  GetAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountSettingsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  UpdateAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountSettingsBody: t.Object({
    AccountSettings: t.Object(
      {
        DisableRemoteControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        EnableDialOut: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      {
        description:
          'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
      },
    ),
  }),
  GetBotParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    botId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    botId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotBody: t.Object({
    Disabled: t.Optional(
      t.Boolean({
        description: 'When true, stops the specified bot from running in your account.',
      }),
    ),
  }),
  GetRetentionSettingsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  GetRetentionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRetentionSettingsParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  PutRetentionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRetentionSettingsBody: t.Object({
    RetentionSettings: t.Object(
      {
        RoomRetentionSettings: t.Optional(t.Intersect([RoomRetentionSettingsSchema, t.Unknown()])),
        ConversationRetentionSettings: t.Optional(
          t.Intersect([ConversationRetentionSettingsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
      },
    ),
  }),
  GetUserParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    userId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserParams: t.Object({
    accountId: t.String({ pattern: '.*\\S.*' }),
    userId: t.String({ pattern: '.*\\S.*' }),
  }),
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserBody: t.Object({
    LicenseType: t.Optional(
      t.UnionEnum(['Basic', 'Plus', 'Pro', 'ProTrial'], {
        description:
          'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        default: undefined,
      }),
    ),
    UserType: t.Optional(
      t.UnionEnum(['PrivateUser', 'SharedDevice'], {
        description: 'The user type.',
        default: undefined,
      }),
    ),
    AlexaForBusinessMetadata: t.Optional(
      t.Object(
        {
          IsAlexaForBusinessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AlexaForBusinessRoomArn: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
        },
        {
          description:
            'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
        },
      ),
    ),
  }),
  GetUserSettingsParams: t.Object({ accountId: t.String(), userId: t.String() }),
  GetUserSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserSettingsParams: t.Object({ accountId: t.String(), userId: t.String() }),
  UpdateUserSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserSettingsBody: t.Object({
    UserSettings: t.Object(
      { Telephony: t.Optional(t.Intersect([TelephonySettingsSchema, t.Unknown()])) },
      {
        description:
          'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
      },
    ),
  }),
  InviteUsersParams: t.Object({ accountId: t.String({ pattern: '.*\\S.*' }) }),
  InviteUsersQuery: t.Object({ operation: t.Literal('add') }),
  InviteUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InviteUsersBody: t.Object({
    UserEmailList: t.Array(EmailAddressSchema, {
      maxItems: 50,
      description: 'The user email addresses to which to send the email invitation.',
    }),
    UserType: t.Optional(
      t.UnionEnum(['PrivateUser', 'SharedDevice'], {
        description: 'The user type.',
        default: undefined,
      }),
    ),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
