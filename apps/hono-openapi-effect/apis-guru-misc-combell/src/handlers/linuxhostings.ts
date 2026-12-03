import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LinuxHostingSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName',
    describeRoute({
      operationId: 'GetLinuxHosting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinuxHostingDetailSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Linux hosting detail',
      tags: ['Linux hostings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The Linux hosting domain name.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FtpConfigurationSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePhpAPcuRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    describeRoute({
      operationId: 'GetAvailablePhpVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PhpVersionSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get the available PHP versions.',
      tags: ['Linux hostings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePhpMemoryLimitRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PhpVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    describeRoute({
      description: 'Manage scheduled tasks which are also manageable via the control panel.',
      operationId: 'GetScheduledTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScheduledTaskSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Overview of scheduled tasks',
      tags: ['Linux hostings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ScheduledTaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    describeRoute({
      operationId: 'GetScheduledTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduledTaskSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get scheduled task detail',
      tags: ['Linux hostings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ScheduledTaskSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GzipConfigSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description: 'Name of the site on the linux hosting.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddHostHeaderRequestSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description:
              'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Http2ConfigurationSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SshConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    describeRoute({
      operationId: 'GetSshKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SshKeySchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Overview of SSH keys',
      tags: ['Linux hostings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddSshKeyRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fingerprint: Schema.String.annotate({ description: 'Fingerprint of public key.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AutoRedirectConfigSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LetsEncryptConfigSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddSubsiteRequestSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description: 'Name of the site on the linux hosting.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
