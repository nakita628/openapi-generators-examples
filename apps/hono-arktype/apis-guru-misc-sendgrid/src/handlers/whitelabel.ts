import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whitelabelHandler = new Hono()
  .post(
    '/whitelabel/dns/email',
    sValidator(
      'json',
      type({
        domain_id: type('number.integer >= 0').describe('The ID of your SendGrid domain record.'),
        email: type('string.email').describe('The email address to send the DNS information to.'),
        link_id: 'number.integer >= 0',
        'message?': type('string').describe(
          'A custom text block to include in the email body sent with the records.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'exclude_subusers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string',
        'domain?': 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/default',
    sValidator('query', type({ 'domain?': 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/whitelabel/domains/subuser', sValidator('query', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/whitelabel/domains/subuser',
    sValidator('query', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'custom_spf?': type('boolean').describe(
          'Indicates whether to generate a custom SPF record for manual security.',
        ),
        'default?': type('boolean').describe(
          'Indicates whether this is the default authenticated domain.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:domain_id/subuser',
    sValidator(
      'param',
      type({
        domain_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        username: type('string').describe('Username to associate with the authenticated domain.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/ips',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        ip: type('string').describe(
          'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:id/ips/:ip',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ip: 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/validate',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ip?': 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        domain: type('string').describe(
          'The root, or sending, domain that will be used to send message from the IP address.',
        ),
        ip: type('string').describe('The IP address for which you want to set up reverse DNS.'),
        'subdomain?': type('string').describe(
          'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/ips/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips/:id/validate',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/default',
    sValidator('query', type({ 'domain?': 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/whitelabel/links/subuser', sValidator('query', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/whitelabel/links/subuser', sValidator('query', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'default?': type('true | false').describe(
          'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:id/validate',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:link_id/subuser',
    sValidator(
      'param',
      type({
        link_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'username?': type('string').describe(
          'The username of the subuser account that you want to associate the branded link with.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
