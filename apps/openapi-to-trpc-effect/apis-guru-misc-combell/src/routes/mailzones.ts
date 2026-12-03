import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AntiSpamTypesSchema, MailZoneSchema } from '../components'

const t = initTRPC.create()

export const mailzonesRouter = t.router({
  getMailzonesDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          domainName: Schema.String,
          destinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The alias destination e-mail addresses',
            }),
          ),
          email_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The alias e-mail' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          email_address: Schema.String.annotate({ description: 'Alias e-mail address.' }),
          domainName: Schema.String,
          emailAddress: Schema.String,
          destinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The alias destination e-mail addresses',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          email_address: Schema.String.annotate({ description: 'Alias e-mail address.' }),
          domainName: Schema.String,
          emailAddress: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAntispam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          domainName: Schema.String,
          type: Schema.optionalKey(AntiSpamTypesSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameCatchall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          domainName: Schema.String,
          email_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameCatchallEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          email_address: Schema.String.annotate({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          }),
          domainName: Schema.String,
          emailAddress: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameSmtpdomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          domainName: Schema.String,
          hostname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The smtp domain name' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          hostname: Schema.String.annotate({ description: 'Smtp domain name.' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
          hostname: Schema.String.annotate({ description: 'Smtp domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
