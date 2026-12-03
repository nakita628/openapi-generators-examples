import { t, type UnwrapSchema } from 'elysia'
import {
  ChannelSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersResponse200: t.Array(
    t.Object({
      href: t.Optional(HrefUserSchema),
      id: t.Optional(UserIdSchema),
      name: t.Optional(NameUserSchema),
    }),
  ),
  createUserBody: t.Object(
    {
      display_name: t.Optional(DisplayNameUserSchema),
      image_url: t.Optional(ImageUrlSchema),
      name: t.Optional(NameUserSchema),
    },
    { description: 'Create a Member in invite state ' },
  ),
  createUserResponse200: t.Object({
    href: t.Optional(HrefUserSchema),
    id: t.Optional(UserIdSchema),
  }),
  getUserParams: t.Object({ user_id: t.String() }),
  getUserResponse200: t.Object({
    href: t.Optional(
      t.String({
        example: 'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
      }),
    ),
    id: t.Optional(UserIdSchema),
    name: t.Optional(NameUserSchema),
  }),
  updateUserParams: t.Object({ user_id: t.String() }),
  updateUserBody: t.Object({
    channels: t.Optional(ChannelSchema),
    display_name: t.Optional(DisplayNameUserSchema),
    image_url: t.Optional(ImageUrlSchema),
    name: t.Optional(NameUserSchema),
  }),
  updateUserResponse200: t.Object({
    href: t.Optional(HrefUserSchema),
    id: t.Optional(UserIdSchema),
  }),
  deleteUserParams: t.Object({ user_id: t.String() }),
  deleteUserResponse200: t.Object({}, { example: {}, description: 'Empty JSON payload' }),
  getuserConversationsParams: t.Object({ user_id: t.String() }),
  getuserConversationsResponse200: t.Array(
    t.Object({
      display_name: t.Optional(DisplayNameSchema),
      href: t.Optional(HrefSchema),
      id: t.Optional(ConversationIdSchema),
      image_url: t.Optional(ImageUrlSchema),
      member_id: t.Optional(MemberIdSchema),
      name: t.Optional(NameConversationSchema),
      sequence_number: t.Optional(
        t.Integer({
          format: 'url',
          maximum: 9007199254740991,
          example: '123',
          description:
            "the id of the last event of the conversation (event's id is an incremental number",
        }),
      ),
      state: t.Optional(MemberStateSchema),
      timestamp: t.Optional(t.Object({ created: t.Optional(TimestampSchema) })),
    }),
  ),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
