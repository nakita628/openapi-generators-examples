import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['enabled', 'disabled', 'deleting'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCreationRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountnameState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountname: Schema.String,
          state: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'The status of the account',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(UserSchema).annotate({ description: 'List of user credential records' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountname: Schema.String,
          password: Schema.String.check(Schema.isPattern(/.{6,128}$/)).annotate({
            description:
              'The initial password for the user, must be at least 6 characters, up to 128',
          }),
          username: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/),
          ).annotate({ description: 'The username to create' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountname: Schema.String,
          username: Schema.String,
          created_at: Schema.optionalKey(
            Schema.String.annotate({ description: 'The timestamp of creation of the credential' }),
          ),
          type: Schema.Literal('password').annotate({ description: 'The type of credential' }),
          value: Schema.String.annotate({
            description: 'The credential value (e.g. the password)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountnameUsersUsernameCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountname: Schema.String,
          username: Schema.String,
          credential_type: Schema.Literal('password'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
