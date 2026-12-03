import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Your country.' }),
          password: Schema.String.annotate({ description: 'Your password.' }),
          private_uploads: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_business_name: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_your_number: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          timezone: Schema.String.annotate({ description: 'Timezone.' }),
          user_email: Schema.String.annotate({ description: 'Your email.' }),
          user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
          user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
          user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              private_uploads: 1,
              setting_sms_hide_business_name: 1,
              setting_sms_hide_your_number: 0,
              timezone: 'Australia/Melbourne',
              user_email: 'johndoe@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Your country.' }),
          password: Schema.String.annotate({ description: 'Your password.' }),
          user_email: Schema.String.annotate({ description: 'Your email.' }),
          user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
          user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
          user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe1@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1001',
              username: 'johndoe1',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsageYearMonthType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ year: Schema.Number, month: Schema.Number, type: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
