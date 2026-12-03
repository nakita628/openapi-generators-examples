import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LinuxHostingDetailSchema,
  LinuxHostingSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshKeySchema,
} from '../components'

const t = initTRPC.create()

export const linuxhostingsRouter = t.router({
  getLinuxhostings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LinuxHostingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The Linux hosting domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinuxHostingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameFtpConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable FTP.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsApcu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
          domainName: Schema.String,
          apcu_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The APcu size.' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enables or disables APC.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNamePhpsettingsAvailableversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PhpVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsMemorylimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          memory_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'The php memory limit' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Php version' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduledTaskSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          cron_expression: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled.' })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
            }),
          ),
          script_location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute path from this linux hosting to execute.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
          domainName: Schema.String,
          scheduledTaskId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduledTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
          domainName: Schema.String,
          scheduledTaskId: Schema.String,
          cron_expression: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled.' })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
            }),
          ),
          script_location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute path from this linux hosting to execute.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
          domainName: Schema.String,
          scheduledTaskId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSettingsGzipcompression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSitesSiteNameHostheaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description: 'Name of the site on the linux hosting.',
          }),
          domainName: Schema.String,
          siteName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description:
              'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
          }),
          domainName: Schema.String,
          siteName: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable HTTP/2.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSshConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable SSH.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SshKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          public_key: Schema.optionalKey(Schema.String.annotate({ description: 'Public key' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSshKeysFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          fingerprint: Schema.String.annotate({ description: 'Fingerprint of public key.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
          domainName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSubsites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          domainName: Schema.String,
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSubsitesSiteName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
          site_name: Schema.String.annotate({
            description: 'Name of the site on the linux hosting.',
          }),
          domainName: Schema.String,
          siteName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
