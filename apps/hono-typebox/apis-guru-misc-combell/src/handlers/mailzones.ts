import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/aliases',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    tbValidator('json', CreateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    tbValidator('param', Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Mail zone domain name.' }),
        email_address: Type.String({ description: 'Alias e-mail address.' }),
      }),
    ),
    tbValidator('json', UpdateAliasRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    tbValidator('param', Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Mail zone domain name.' }),
        email_address: Type.String({ description: 'Alias e-mail address.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/antispam',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    tbValidator('json', UpdateAntiSpamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/catchall',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    tbValidator('json', CreateCatchAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    tbValidator('param', Type.Object({ domainName: Type.String(), emailAddress: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Mail zone domain name.' }),
        email_address: Type.String({
          description:
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    tbValidator('json', CreateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    tbValidator(
      'param',
      Type.Object({
        hostname: Type.String({ description: 'Smtp domain name.' }),
        domainName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    tbValidator('json', UpdateSmtpDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    tbValidator(
      'param',
      Type.Object({
        hostname: Type.String({ description: 'Smtp domain name.' }),
        domainName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Mail zone domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
