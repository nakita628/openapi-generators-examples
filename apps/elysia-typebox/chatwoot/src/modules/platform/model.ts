import { t, type UnwrapSchema } from 'elysia'
import { AgentBotSchema } from '../../components/schemas'

export const PlatformModel = {
  getDetailsOfAnAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAnAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateAnAccountParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllAccountUsersParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  createAnAccountUserParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  createAnAccountUserResponse200: t.Object({
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the account' }),
    ),
    user_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the user' }),
    ),
    role: t.Optional(t.String({ description: 'whether user is an administrator or agent' })),
  }),
  deleteAnAccountUserParams: t.Object({ account_id: t.Integer({ maximum: 9007199254740991 }) }),
  listAllAgentBotsResponse200: t.Array(AgentBotSchema, { description: 'Array of agent bots' }),
  getDetailsOfASingleAgentBotParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAnAgentBotParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateAnAgentBotParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getDetailsOfAUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateAUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSsoUrlOfAUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSsoUrlOfAUserResponse200: t.Object({
    url: t.Optional(t.String({ description: 'SSO url to autenticate the user' })),
  }),
  postUserTokenParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postUserTokenResponse200: t.Object({
    access_token: t.Optional(t.String({ description: 'Access token of the user' })),
    expiry: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Expiry timestamp' }),
        t.Null(),
      ]),
    ),
    user: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'User ID' })),
        name: t.Optional(t.String({ description: "User's full name" })),
        display_name: t.Optional(t.String({ description: "User's display name" })),
        email: t.Optional(t.String({ description: "User's email address" })),
        pubsub_token: t.Optional(t.String({ description: "User's pubsub token" })),
      }),
    ),
  }),
} as const

export type PlatformModel = {
  [k in keyof typeof PlatformModel]: UnwrapSchema<(typeof PlatformModel)[k]>
}
