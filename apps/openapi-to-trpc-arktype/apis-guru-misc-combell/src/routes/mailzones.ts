import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AntiSpamTypesSchema, MailZoneSchema } from '../components'

const t = initTRPC.create()

export const mailzonesRouter = t.router({
  getMailzonesDomainName: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        domainName: 'string',
      }),
    )
    .output(MailZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameAliases: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        domainName: 'string',
        'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
        'email_address?': type('string').describe('The alias e-mail'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe('Alias e-mail address.'),
        domainName: 'string',
        emailAddress: 'string',
        'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe('Alias e-mail address.'),
        domainName: 'string',
        emailAddress: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAntispam: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        domainName: 'string',
        'type?': AntiSpamTypesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameCatchall: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        domainName: 'string',
        'email_address?': type('string').describe(
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameCatchallEmailAddress: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe(
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
        ),
        domainName: 'string',
        emailAddress: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameSmtpdomains: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        domainName: 'string',
        'hostname?': type('string').describe('The smtp domain name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        hostname: type('string').describe('Smtp domain name.'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        hostname: type('string').describe('Smtp domain name.'),
        domainName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
