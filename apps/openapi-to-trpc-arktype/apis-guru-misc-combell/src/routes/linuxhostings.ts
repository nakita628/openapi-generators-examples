import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      }),
    )
    .output(type(LinuxHostingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainName: t.procedure
    .input(
      type({
        domain_name: type('string').describe('The Linux hosting domain name.'),
        domainName: 'string',
      }),
    )
    .output(LinuxHostingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameFtpConfiguration: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enable or disable FTP.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsApcu: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name'),
        domainName: 'string',
        'apcu_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The APcu size.',
        ),
        'enabled?': type('boolean').describe('Enables or disables APC.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNamePhpsettingsAvailableversions: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
      }),
    )
    .output(type(PhpVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsMemorylimit: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'memory_limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The php memory limit'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNamePhpsettingsVersion: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'version?': type('string').describe('Php version'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
      }),
    )
    .output(type(ScheduledTaskSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameScheduledtasks: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'cron_expression?': type('string').describe(
          'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
        ),
        'enabled?': type('boolean').describe('Enabled.'),
        'id?': type('string').describe(
          'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
        ),
        'script_location?': type('string').describe(
          'Absolute path from this linux hosting to execute.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
        domainName: 'string',
        scheduledTaskId: 'string',
      }),
    )
    .output(ScheduledTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
        domainName: 'string',
        scheduledTaskId: 'string',
        'cron_expression?': type('string').describe(
          'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
        ),
        'enabled?': type('boolean').describe('Enabled.'),
        'id?': type('string').describe(
          'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
        ),
        'script_location?': type('string').describe(
          'Absolute path from this linux hosting to execute.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        scheduled_task_id: type('string').describe('Id of the scheduled task.'),
        domainName: 'string',
        scheduledTaskId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSettingsGzipcompression: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSitesSiteNameHostheaders: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe('Name of the site on the linux hosting.'),
        domainName: 'string',
        siteName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe(
          'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
        ),
        domainName: 'string',
        siteName: 'string',
        'enabled?': type('boolean').describe('Enable or disable HTTP/2.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSshConfiguration: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enable or disable SSH.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
      }),
    )
    .output(type(SshKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSshKeys: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'public_key?': type('string').describe('Public key'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSshKeysFingerprint: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        fingerprint: type('string').describe('Fingerprint of public key.'),
        domainName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        hostname: type('string').describe('Specific hostname.'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        hostname: type('string').describe('Specific hostname.'),
        domainName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinuxhostingsDomainNameSubsites: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        domainName: 'string',
        'path?': type('string').describe(
          'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinuxhostingsDomainNameSubsitesSiteName: t.procedure
    .input(
      type({
        domain_name: type('string').describe('Linux hosting domain name.'),
        site_name: type('string').describe('Name of the site on the linux hosting.'),
        domainName: 'string',
        siteName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
