import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthenticationDomainSchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  LinkBranding200ResponseSchema,
  ReverseDnsSchema,
} from '../components'

const t = initTRPC.create()

export const whitelabelRouter = t.router({
  postWhitelabelDnsEmail: t.procedure
    .input(
      type({
        domain_id: type('number.integer >= 0').describe('The ID of your SendGrid domain record.'),
        email: type('string.email').describe('The email address to send the DNS information to.'),
        link_id: 'number.integer >= 0',
        'message?': type('string').describe(
          'A custom text block to include in the email body sent with the records.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomains: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'exclude_subusers?': 'boolean',
        'username?': 'string',
        'domain?': 'string',
      }),
    )
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomains: t.procedure
    .input(
      type({
        'automatic_security?': type('boolean').describe(
          'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
        ),
        'custom_dkim_selector?': type('string').describe(
          'Add a custom DKIM selector. Accepts three letters or numbers.',
        ),
        'custom_spf?': type('boolean').describe(
          'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
        ),
        'default?': type('boolean').describe(
          "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
        ),
        domain: type('string').describe('Domain being authenticated.'),
        'ips?': type('string[]').describe(
          'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
        ),
        'subdomain?': type('string').describe(
          'The subdomain to use for this authenticated domain.',
        ),
        'username?': type('string').describe('The username associated with this domain.'),
      }),
    )
    .output(AuthenticationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDefault: t.procedure
    .input(type({ 'domain?': 'string' }))
    .output(DomainAuthentication200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsSubuser: t.procedure
    .input(type({ username: 'string' }))
    .output(DomainAuthenticationDomainSpfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsSubuser: t.procedure
    .input(type({ 'username?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(AuthenticationDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsDomainId: t.procedure
    .input(type({ domain_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelDomainsDomainId: t.procedure
    .input(
      type({
        domain_id: 'string',
        'custom_spf?': type('boolean').describe(
          'Indicates whether to generate a custom SPF record for manual security.',
        ),
        'default?': type('boolean').describe(
          'Indicates whether this is the default authenticated domain.',
        ),
      }),
    )
    .output(DomainAuthentication200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsDomainIdSubuser: t.procedure
    .input(
      type({
        domain_id: 'number.integer',
        username: type('string').describe('Username to associate with the authenticated domain.'),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdIps: t.procedure
    .input(
      type({
        id: 'number.integer',
        ip: type('string').describe(
          'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
        ),
      }),
    )
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelDomainsIdIpsIp: t.procedure
    .input(type({ id: 'number.integer', ip: 'string' }))
    .output(DomainAuthenticationDomainSpfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelDomainsIdValidate: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        'id?': type('number.integer').describe('The ID of the authenticated domain.'),
        'valid?': type('boolean').describe('Indicates if this is a valid authenticated domain.'),
        'validation_results?': type({
          'dkim1?': type({
            'reason?': 'string | null',
            'valid?': type('boolean').describe('Indicates if the DNS record is valid.'),
          }).describe('A DNS record for this authenticated domain.'),
          'dkim2?': type({
            'reason?': 'string | null',
            'valid?': type('boolean').describe('Indicates if the DNS record is valid.'),
          }).describe('A DNS record for this authenticated domain.'),
          'mail_cname?': type({
            'reason?': type('string | null').describe('The reason this record is invalid.'),
            'valid?': type('boolean').describe('Indicates if this DNS record is valid.'),
          }).describe('The CNAME record for the authenticated domain.'),
          'spf?': type({
            'reason?': 'string | null',
            'valid?': type('boolean').describe('Indicates if the SPF record is valid.'),
          }).describe('The SPF record for the authenticated domain.'),
        }).describe(
          'The individual DNS records that are checked when validating, including the reason for any invalid DNS records.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIps: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'ip?': 'string' }))
    .output(type(ReverseDnsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIps: t.procedure
    .input(
      type({
        domain: type('string').describe(
          'The root, or sending, domain that will be used to send message from the IP address.',
        ),
        ip: type('string').describe('The IP address for which you want to set up reverse DNS.'),
        'subdomain?': type('string').describe(
          'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
        ),
      }),
    )
    .output(ReverseDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelIpsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ReverseDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelIpsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelIpsIdValidate: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        id: type('number.integer').describe('The ID of the reverse DNS record.'),
        valid: type('true | false').describe('Indicates if the reverse DNS record is valid.'),
        validation_results: type({
          'a_record?': type({
            reason: type('string | null').describe(
              'The reason the reverse DNS record could not be validated. Is `null` if the reverse DNS record was validated.',
            ),
            valid: type('true | false').describe(
              'Indicates if the reverse DNS record could be validated.',
            ),
          }),
        }).describe('The specific results of the validation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinks: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type(LinkBranding200ResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinks: t.procedure
    .input(
      type({
        'default?': type('true | false').describe(
          'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
        ),
        domain: type('string').describe(
          'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
        ),
        'subdomain?': type('string').describe(
          'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksDefault: t.procedure
    .input(type({ 'domain?': 'string' }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksSubuser: t.procedure
    .input(type({ username: 'string' }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksSubuser: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhitelabelLinksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(LinkBranding200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhitelabelLinksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhitelabelLinksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'default?': type('true | false').describe(
          'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksIdValidate: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        id: type('number.integer').describe('The ID of the branded link.'),
        valid: type('true | false').describe('Indicates if the link branding is valid.'),
        validation_results: type({
          domain_cname: type({
            reason: type('string | null').describe(
              'Null if the DNS record is valid. If the DNS record is invalid, this will explain why.',
            ),
            valid: type('true | false').describe('Indicates if this DNS record is valid.'),
          }).describe(
            'The DNS record generated for the sending domain used for this branded link.',
          ),
          'owner_cname?': type({
            reason: type('string | null').describe(
              'Null if valid. If the DNS record is invalid, this will explain why.',
            ),
            valid: type('true | false').describe('Indicates if the DNS record is valid.'),
          }).describe('The DNS record created to verify the branded link.'),
        }).describe(
          'The individual validation results for each of the DNS records associated with this branded link.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhitelabelLinksLinkIdSubuser: t.procedure
    .input(
      type({
        link_id: 'number.integer',
        'username?': type('string').describe(
          'The username of the subuser account that you want to associate the branded link with.',
        ),
      }),
    )
    .output(LinkBranding200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
