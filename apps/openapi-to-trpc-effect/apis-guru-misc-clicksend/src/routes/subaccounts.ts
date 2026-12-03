import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  getSubaccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          api_username: Schema.String.annotate({ description: 'Your new api username.' }),
          email: Schema.String.annotate({ description: 'Your new email.' }),
          first_name: Schema.String.annotate({ description: 'Your firstname.' }),
          last_name: Schema.String.annotate({ description: 'Your lastname.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          phone_number: Schema.String.annotate({
            description: 'Your phone number in E.164 format.',
          }),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubaccountsSubaccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.Number,
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Your new email.' })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your firstname.' }),
          ),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Your lastname.' })),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your new password.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          ),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubaccountsSubaccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountIdRegenApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
