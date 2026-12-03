import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The number of items to skip in the resultset.'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('The Linux hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', FtpConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name') }),
    ),
    sValidator('json', UpdatePhpAPcuRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', UpdatePhpMemoryLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', PhpVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', type({ domainName: 'string', scheduledTaskId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', type({ domainName: 'string', scheduledTaskId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
      }),
    ),
    sValidator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator('param', type({ domainName: 'string', scheduledTaskId: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/settings/gzipcompression',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name') }),
    ),
    sValidator('json', GzipConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    sValidator('param', type({ domainName: 'string', siteName: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe('Name of the site on the linux hosting.'),
      }),
    ),
    sValidator('json', AddHostHeaderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    sValidator('param', type({ domainName: 'string', siteName: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe(
          'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
        ),
      }),
    ),
    sValidator('json', Http2ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', SshConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', AddSshKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    sValidator(
      'param',
      type({
        fingerprint: type('string').describe('Fingerprint of public key.'),
        domainName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    sValidator(
      'param',
      type({ hostname: type('string').describe('Specific hostname.'), domainName: 'string' }),
    ),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', AutoRedirectConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    sValidator(
      'param',
      type({ hostname: type('string').describe('Specific hostname.'), domainName: 'string' }),
    ),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', LetsEncryptConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'query',
      type({ domain_name: type('string').describe('Linux hosting domain name.') }),
    ),
    sValidator('json', AddSubsiteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    sValidator('param', type({ domainName: 'string', siteName: 'string' })),
    sValidator(
      'query',
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe('Name of the site on the linux hosting.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
