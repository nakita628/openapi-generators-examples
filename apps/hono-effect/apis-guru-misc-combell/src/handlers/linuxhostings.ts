import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FtpConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePhpAPcuRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePhpMemoryLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PhpVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduledTaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduledTaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GzipConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(AddHostHeaderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(Http2ConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SshConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddSshKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fingerprint: Schema.String.annotate({ description: 'Fingerprint of public key.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutoRedirectConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LetsEncryptConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddSubsiteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
      ),
    ),
    sValidator(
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
