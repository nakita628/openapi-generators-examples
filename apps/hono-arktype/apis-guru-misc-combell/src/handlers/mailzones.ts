import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/aliases',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    sValidator('json', CreateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', type({ domainName: 'string', emailAddress: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe('Alias e-mail address.'),
      }),
    ),
    sValidator('json', UpdateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', type({ domainName: 'string', emailAddress: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe('Alias e-mail address.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/antispam',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    sValidator('json', UpdateAntiSpamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/catchall',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    sValidator('json', CreateCatchAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    sValidator('param', type({ domainName: 'string', emailAddress: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Mail zone domain name.'),
        email_address: type('string').describe(
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    sValidator('json', CreateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      type({ hostname: type('string').describe('Smtp domain name.'), domainName: 'string' }),
    ),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    sValidator('json', UpdateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      type({ hostname: type('string').describe('Smtp domain name.'), domainName: 'string' }),
    ),
    sValidator('query', type({ domain_name: type('string').describe('Mail zone domain name.') })),
    (c) => { throw new Error('Not implemented') },
  )
