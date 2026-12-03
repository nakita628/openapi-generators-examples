import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('The Linux hosting domain name.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', FtpConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')) }),
    ),
    sValidator('json', UpdatePhpAPcuRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', UpdatePhpMemoryLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', PhpVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', v.object({ domainName: v.string(), scheduledTaskId: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', v.object({ domainName: v.string(), scheduledTaskId: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
      }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', v.object({ domainName: v.string(), scheduledTaskId: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/settings/gzipcompression',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')) }),
    ),
    sValidator('json', GzipConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    sValidator('param', v.object({ domainName: v.string(), siteName: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
      }),
    ),
    sValidator('json', AddHostHeaderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    sValidator('param', v.object({ domainName: v.string(), siteName: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(
          v.string(),
          v.description(
            'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          ),
        ),
      }),
    ),
    sValidator('json', Http2ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', SshConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', AddSshKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    sValidator(
      'param',
      v.object({
        fingerprint: v.pipe(v.string(), v.description('Fingerprint of public key.')),
        domainName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    sValidator(
      'param',
      v.object({
        hostname: v.pipe(v.string(), v.description('Specific hostname.')),
        domainName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', AutoRedirectConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    sValidator(
      'param',
      v.object({
        hostname: v.pipe(v.string(), v.description('Specific hostname.')),
        domainName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', LetsEncryptConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
      'query',
      v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
    ),
    sValidator('json', AddSubsiteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    sValidator('param', v.object({ domainName: v.string(), siteName: v.string() })),
    sValidator(
      'query',
      v.object({
        domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
        site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
