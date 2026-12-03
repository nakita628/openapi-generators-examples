import { t, type UnwrapSchema } from 'elysia'

export const MailzonesModel = {
  GetMailZoneParams: t.Object({ domainName: t.String() }),
  GetMailZoneQuery: t.Object({ domain_name: t.String({ description: 'Mail zone domain name.' }) }),
  CreateAliasParams: t.Object({ domainName: t.String() }),
  CreateAliasQuery: t.Object({ domain_name: t.String({ description: 'Mail zone domain name.' }) }),
  ConfigureAliasParams: t.Object({ domainName: t.String(), emailAddress: t.String() }),
  ConfigureAliasQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
    email_address: t.String({ description: 'Alias e-mail address.' }),
  }),
  DeleteAliasParams: t.Object({ domainName: t.String(), emailAddress: t.String() }),
  DeleteAliasQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
    email_address: t.String({ description: 'Alias e-mail address.' }),
  }),
  ConfigureAntiSpamParams: t.Object({ domainName: t.String() }),
  ConfigureAntiSpamQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
  }),
  CreateCatchAllParams: t.Object({ domainName: t.String() }),
  CreateCatchAllQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
  }),
  DeleteCatchAllParams: t.Object({ domainName: t.String(), emailAddress: t.String() }),
  DeleteCatchAllQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
    email_address: t.String({
      description:
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
    }),
  }),
  CreateSmtpDomainParams: t.Object({ domainName: t.String() }),
  CreateSmtpDomainQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
  }),
  ConfigureSmtpDomainParams: t.Object({
    hostname: t.String({ description: 'Smtp domain name.' }),
    domainName: t.String(),
  }),
  ConfigureSmtpDomainQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
  }),
  DeleteSmtpDomainParams: t.Object({
    hostname: t.String({ description: 'Smtp domain name.' }),
    domainName: t.String(),
  }),
  DeleteSmtpDomainQuery: t.Object({
    domain_name: t.String({ description: 'Mail zone domain name.' }),
  }),
} as const

export type MailzonesModel = {
  [k in keyof typeof MailzonesModel]: UnwrapSchema<(typeof MailzonesModel)[k]>
}
