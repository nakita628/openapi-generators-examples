import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', FtpConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
    ),
    sValidator('json', UpdatePhpAPcuRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', UpdatePhpMemoryLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', PhpVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/settings/gzipcompression',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
    ),
    sValidator('json', GzipConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    sValidator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    sValidator('json', AddHostHeaderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    sValidator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z
          .string()
          .meta({
            description:
              'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          }),
      }),
    ),
    sValidator('json', Http2ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', SshConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', AddSshKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    sValidator(
      'param',
      z.object({
        fingerprint: z.string().meta({ description: 'Fingerprint of public key.' }),
        domainName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    sValidator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', AutoRedirectConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    sValidator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', LetsEncryptConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    sValidator('json', AddSubsiteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    sValidator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    sValidator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
