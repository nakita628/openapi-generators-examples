import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/aliases',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    sValidator('json', CreateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', z.object({ domainName: z.string(), emailAddress: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
      }),
    ),
    sValidator('json', UpdateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    sValidator('param', z.object({ domainName: z.string(), emailAddress: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/antispam',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    sValidator('json', UpdateAntiSpamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/catchall',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    sValidator('json', CreateCatchAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    sValidator('param', z.object({ domainName: z.string(), emailAddress: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z
          .string()
          .meta({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    sValidator('json', CreateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    sValidator('json', UpdateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    sValidator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
