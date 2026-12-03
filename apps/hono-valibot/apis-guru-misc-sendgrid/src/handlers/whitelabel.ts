import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const whitelabelHandler = new Hono()
  .post(
    '/whitelabel/dns/email',
    sValidator(
      'json',
      v.pipe(
        v.object({
          domain_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The ID of your SendGrid domain record.'),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address to send the DNS information to.'),
          ),
          link_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
          message: v.pipe(
            v.optional(v.string(), 'Please set these DNS records in our hosting solution.'),
            v.description(
              'A custom text block to include in the email body sent with the records.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              domain_id: 46873408,
              email: 'my_colleague@example.com',
              link_id: 29719392,
              message: 'DNS Record for verification',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          exclude_subusers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          username: v.string(),
          domain: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          automatic_security: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to allow SendGrid to manage your SPF records, DKIM keys, and DKIM key rotation.',
              ),
            ),
          ),
          custom_dkim_selector: v.optional(
            v.pipe(
              v.string(),
              v.description('Add a custom DKIM selector. Accepts three letters or numbers.'),
            ),
          ),
          custom_spf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Specify whether to use a custom SPF or allow SendGrid to manage your SPF. This option is only available to authenticated domains set up for manual security.',
              ),
            ),
          ),
          default: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Whether to use this authenticated domain as the fallback if no authenticated domains match the sender's domain.",
              ),
            ),
          ),
          domain: v.pipe(v.string(), v.description('Domain being authenticated.')),
          ips: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The IP addresses that will be included in the custom SPF record for this authenticated domain.',
              ),
            ),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description('The subdomain to use for this authenticated domain.'),
            ),
          ),
          username: v.optional(
            v.pipe(v.string(), v.description('The username associated with this domain.')),
          ),
        }),
        v.metadata({
          examples: [
            {
              automatic_security: false,
              custom_spf: true,
              default: true,
              domain: 'example.com',
              ips: ['192.168.1.1', '192.168.1.2'],
              subdomain: 'news',
              username: 'john@example.com',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/default',
    sValidator('query', v.partial(v.object({ domain: v.string() }))),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/subuser',
    sValidator('query', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/subuser',
    sValidator('query', v.partial(v.object({ username: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          custom_spf: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Indicates whether to generate a custom SPF record for manual security.'),
          ),
          default: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Indicates whether this is the default authenticated domain.'),
          ),
        }),
        v.metadata({ examples: [{ custom_spf: true, default: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:domain_id/subuser',
    sValidator(
      'param',
      v.object({
        domain_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          username: v.pipe(
            v.string(),
            v.description('Username to associate with the authenticated domain.'),
          ),
        }),
        v.metadata({ examples: [{ username: 'jdoe' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/ips',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ip: v.pipe(
            v.string(),
            v.description(
              'IP to associate with the domain. Used for manually specifying IPs for custom SPF.',
            ),
          ),
        }),
        v.metadata({ examples: [{ ip: '192.168.0.1' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/domains/:id/ips/:ip',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ip: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/domains/:id/validate',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ip: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          domain: v.pipe(
            v.string(),
            v.description(
              'The root, or sending, domain that will be used to send message from the IP address.',
            ),
          ),
          ip: v.pipe(
            v.string(),
            v.description('The IP address for which you want to set up reverse DNS.'),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The subdomain that will be used to send emails from the IP address. This should be the same as the subdomain used to set up an authenticated domain.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [{ domain: 'example.com', ip: '192.168.1.1', subdomain: 'email' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/ips/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/ips/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/ips/:id/validate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          default: v.optional(
            v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description(
                'Indicates if you want to use this link branding as the default or fallback. When setting a new default, the existing default link branding will have its default status removed automatically.',
              ),
            ),
          ),
          domain: v.pipe(
            v.string(),
            v.description(
              'The root domain for the subdomain that you are creating the link branding for. This should match your FROM email address.',
            ),
          ),
          subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The subdomain to create the link branding for. Must be different from the subdomain you used for authenticating your domain.',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ default: true, domain: 'example.com', subdomain: 'mail' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/default',
    sValidator('query', v.partial(v.object({ domain: v.string() }))),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/subuser',
    sValidator('query', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/subuser',
    sValidator('query', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whitelabel/links/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            default: v.pipe(
              v.union([v.literal(true), v.literal(false)]),
              v.description(
                'Indicates if the branded link is set as the default. When setting a new default, the existing default link branding will have its default status removed automatically.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ default: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:id/validate',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whitelabel/links/:link_id/subuser',
    sValidator(
      'param',
      v.object({
        link_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            username: v.pipe(
              v.string(),
              v.description(
                'The username of the subuser account that you want to associate the branded link with.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ username: 'jane@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
