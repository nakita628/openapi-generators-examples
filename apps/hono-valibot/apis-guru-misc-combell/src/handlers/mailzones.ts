import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAliasRequestSchema,
  CreateCatchAllRequestSchema,
  CreateSmtpDomainRequestSchema,
  UpdateAliasRequestSchema,
  UpdateAntiSpamRequestSchema,
  UpdateSmtpDomainRequestSchema,
} from '../components'

export const mailzonesHandler = new Hono()
  .get(
    '/mailzones/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/aliases',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    sValidator('json', CreateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
      }),
    ),
    sValidator('json', UpdateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/antispam',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    sValidator('json', UpdateAntiSpamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/catchall',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    sValidator('json', CreateCatchAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    sValidator('param', v.object({ domainName: v.string(), emailAddress: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(
          v.string(),
          v.description(
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    sValidator('json', CreateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      v.object({
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    sValidator('json', UpdateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      v.object({
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
