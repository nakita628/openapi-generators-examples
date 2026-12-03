import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
  LinuxHostingSchema,
  LinuxHostingDetailSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshConfigurationSchema,
  SshKeySchema,
  UpdatePhpAPcuRequestSchema,
  UpdatePhpMemoryLimitRequestSchema,
} from '../components'

export const linuxhostingsHandler = new Hono()
  .get(
    '/linuxhostings',
    describeRoute({
      operationId: 'GetLinuxHostings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(LinuxHostingSchema)) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of linux hostings',
      tags: ['Linux hostings'],
    }),
    validator(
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
    describeRoute({
      operationId: 'GetLinuxHosting',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinuxHostingDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Linux hosting detail',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    describeRoute({
      operationId: 'ConfigureFtp',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Configure FTP',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', FtpConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    describeRoute({
      operationId: 'ChangeApcu',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure PHP APCu setting',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
    ),
    validator('json', UpdatePhpAPcuRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    describeRoute({
      operationId: 'GetAvailablePhpVersions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PhpVersionSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Get the available PHP versions.',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    describeRoute({
      operationId: 'ChangePhpMemoryLimit',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure PHP memory limit',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', UpdatePhpMemoryLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    describeRoute({
      operationId: 'ChangePhpVersion',
      responses: { '204': { description: 'Success' } },
      summary: 'Change the Linux hosting PHP version.',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', PhpVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    describeRoute({
      description: 'Manage scheduled tasks which are also manageable via the control panel.',
      operationId: 'GetScheduledTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ScheduledTaskSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Overview of scheduled tasks',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    describeRoute({
      operationId: 'AddScheduledTasks',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Add a scheduled task',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    describeRoute({
      operationId: 'GetScheduledTask',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduledTaskSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get scheduled task detail',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'ConfigureScheduledTask',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Configure a scheduled task',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
      }),
    ),
    validator('json', ScheduledTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    describeRoute({
      operationId: 'DeleteScheduledTask',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a scheduled task',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), scheduledTaskId: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'ChangeGzipCompression',
      responses: { '204': { description: 'Success' } },
      summary: 'Enable/disable GZIP compression',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
    ),
    validator('json', GzipConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    describeRoute({
      operationId: 'CreateHostHeader',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a host header',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    validator('json', AddHostHeaderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    describeRoute({
      operationId: 'ConfigureHttp2',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Configure HTTP/2',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    validator(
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
    validator('json', Http2ConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    describeRoute({
      operationId: 'ConfigureSsh',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Configure SSH',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', SshConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    describeRoute({
      operationId: 'GetSshKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SshKeySchema)) } },
          description: 'Success',
        },
      },
      summary: 'Overview of SSH keys',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    describeRoute({
      operationId: 'AddSshKey',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Add a SSH key',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', AddSshKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    describeRoute({
      operationId: 'DeleteSshKey',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a SSH key',
      tags: ['Linux hostings'],
    }),
    validator(
      'param',
      z.object({
        fingerprint: z.string().meta({ description: 'Fingerprint of public key.' }),
        domainName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    describeRoute({
      operationId: 'ChangeAutoRedirect',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure auto redirect',
      tags: ['Linux hostings'],
    }),
    validator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', AutoRedirectConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    describeRoute({
      operationId: 'ChangeLetsEncrypt',
      responses: { '204': { description: 'Success' } },
      summary: "Configure let's encrypt",
      tags: ['Linux hostings'],
    }),
    validator(
      'param',
      z.object({
        hostname: z.string().meta({ description: 'Specific hostname.' }),
        domainName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', LetsEncryptConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    describeRoute({
      operationId: 'CreateSubsite',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a subsite',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
    ),
    validator('json', AddSubsiteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    describeRoute({
      operationId: 'DeleteSubsite',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a subsite',
      tags: ['Linux hostings'],
    }),
    validator('param', z.object({ domainName: z.string(), siteName: z.string() })),
    validator(
      'query',
      z.object({
        domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
        site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
