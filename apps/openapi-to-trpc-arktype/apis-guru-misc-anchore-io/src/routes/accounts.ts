import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountSchema,
  AccountStatusSchema,
  CredentialListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(type({ 'state?': "'enabled' | 'disabled' | 'deleting'" }))
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(AccountCreationRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountname: t.procedure
    .input(type({ accountname: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountname: t.procedure.input(type({ accountname: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountsAccountnameState: t.procedure
    .input(
      type({
        accountname: 'string',
        'state?': type("'enabled' | 'disabled'").describe('The status of the account'),
      }),
    )
    .output(AccountStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsers: t.procedure
    .input(type({ accountname: 'string' }))
    .output(type(UserSchema).array().describe('List of user credential records'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsers: t.procedure
    .input(
      type({
        accountname: 'string',
        password: type('string')
          .and(/.{6,128}$/)
          .describe('The initial password for the user, must be at least 6 characters, up to 128'),
        username: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
          .describe('The username to create'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsername: t.procedure
    .input(type({ accountname: 'string', username: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsername: t.procedure
    .input(type({ accountname: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(type({ accountname: 'string', username: 'string' }))
    .output(CredentialListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      type({
        accountname: 'string',
        username: 'string',
        'created_at?': type('string').describe('The timestamp of creation of the credential'),
        type: type("'password'").describe('The type of credential'),
        value: type('string').describe('The credential value (e.g. the password)'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(type({ accountname: 'string', username: 'string', credential_type: "'password'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
