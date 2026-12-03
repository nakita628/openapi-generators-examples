import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddHostHeaderRequestSchema,
  AddSshKeyRequestSchema,
  AddSubsiteRequestSchema,
  AutoRedirectConfigSchema,
  FtpConfigurationSchema,
  GzipConfigSchema,
  Http2ConfigurationSchema,
  LetsEncryptConfigSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshConfigurationSchema,
  UpdatePhpAPcuRequestSchema,
  UpdatePhpMemoryLimitRequestSchema,
} from '../components'

export const linuxhostingsHandler = new Hono()
  .get(
    '/linuxhostings',
    tbValidator(
      'query',
      Type.Object({
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'The Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', FtpConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name' }) }),
    ),
    tbValidator('json', UpdatePhpAPcuRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', UpdatePhpMemoryLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', PhpVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    tbValidator(
      'param',
      Type.Object({ domainName: Type.String(), scheduledTaskId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: Type.String({ description: 'Id of the scheduled task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    tbValidator(
      'param',
      Type.Object({ domainName: Type.String(), scheduledTaskId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: Type.String({ description: 'Id of the scheduled task.' }),
      }),
    ),
    tbValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    tbValidator(
      'param',
      Type.Object({ domainName: Type.String(), scheduledTaskId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: Type.String({ description: 'Id of the scheduled task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/settings/gzipcompression',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name' }) }),
    ),
    tbValidator('json', GzipConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    tbValidator('param', Type.Object({ domainName: Type.String(), siteName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        site_name: Type.String({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    tbValidator('json', AddHostHeaderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    tbValidator('param', Type.Object({ domainName: Type.String(), siteName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        site_name: Type.String({
          description:
            'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
        }),
      }),
    ),
    tbValidator('json', Http2ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', SshConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', AddSshKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    tbValidator(
      'param',
      Type.Object({
        fingerprint: Type.String({ description: 'Fingerprint of public key.' }),
        domainName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    tbValidator(
      'param',
      Type.Object({
        hostname: Type.String({ description: 'Specific hostname.' }),
        domainName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', AutoRedirectConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    tbValidator(
      'param',
      Type.Object({
        hostname: Type.String({ description: 'Specific hostname.' }),
        domainName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', LetsEncryptConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'Linux hosting domain name.' }) }),
    ),
    tbValidator('json', AddSubsiteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    tbValidator('param', Type.Object({ domainName: Type.String(), siteName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'Linux hosting domain name.' }),
        site_name: Type.String({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
