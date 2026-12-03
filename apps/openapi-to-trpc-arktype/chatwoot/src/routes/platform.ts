import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountCreateUpdatePayloadSchema,
  AccountUserSchema,
  AgentBotSchema,
  PlatformAccountSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  UserCreateUpdatePayloadSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const platformRouter = t.router({
  postPlatformApiV1Accounts: t.procedure
    .input(AccountCreateUpdatePayloadSchema)
    .output(PlatformAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountId: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(PlatformAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountId: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlatformApiV1AccountsAccountId: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'name?': type('string').describe('Name of the account'),
        'locale?': type('string').describe('The locale of the account'),
        'domain?': type('string').describe('The domain of the account'),
        'support_email?': type('string').describe('The support email of the account'),
        'status?': type("'active' | 'suspended'").describe('The status of the account'),
        'limits?': type({}).describe('The limits of the account'),
        'custom_attributes?': type({}).describe('The custom attributes of the account'),
      }),
    )
    .output(PlatformAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(AccountUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        user_id: type('number.integer').describe('The ID of the user'),
        role: type('string').describe('whether user is an administrator or agent'),
      }),
    )
    .output(
      type({
        'account_id?': type('number.integer').describe('The ID of the account'),
        'user_id?': type('number.integer').describe('The ID of the user'),
        'role?': type('string').describe('whether user is an administrator or agent'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AccountsAccountIdAccountUsers: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBots: t.procedure
    .output(type(AgentBotSchema).array().describe('Array of agent bots'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1AgentBots: t.procedure
    .input(PlatformAgentBotCreateUpdatePayloadSchema)
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1AgentBotsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1AgentBotsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlatformApiV1AgentBotsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'account_id?': type('number.integer').describe(
          'The account ID to associate the agent bot with',
        ),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1Users: t.procedure
    .input(UserCreateUpdatePayloadSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlatformApiV1UsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlatformApiV1UsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').describe('Name of the user'),
        'display_name?': type('string').describe('Display name of the user'),
        'email?': type('string').describe('Email of the user'),
        'password?': type('string').describe(
          'Password must contain uppercase, lowercase letters, number and a special character',
        ),
        'custom_attributes?': type({}).describe(
          'Custom attributes you want to associate with the user',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformApiV1UsersIdLogin: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'url?': type('string').describe('SSO url to autenticate the user') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlatformApiV1UsersIdToken: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        'access_token?': type('string').describe('Access token of the user'),
        'expiry?': type('number.integer | null').describe('Expiry timestamp'),
        'user?': type({
          'id?': type('number.integer').describe('User ID'),
          'name?': type('string').describe("User's full name"),
          'display_name?': type('string').describe("User's display name"),
          'email?': type('string').describe("User's email address"),
          'pubsub_token?': type('string').describe("User's pubsub token"),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
