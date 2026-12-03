import { t, type UnwrapSchema } from 'elysia'
import {
  LinuxHostingSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshKeySchema,
} from '../../components/schemas'

export const LinuxhostingsModel = {
  GetLinuxHostingsQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetLinuxHostingsResponse200: t.Array(LinuxHostingSchema),
  GetLinuxHostingParams: t.Object({ domainName: t.String() }),
  GetLinuxHostingQuery: t.Object({
    domain_name: t.String({ description: 'The Linux hosting domain name.' }),
  }),
  ConfigureFtpParams: t.Object({ domainName: t.String() }),
  ConfigureFtpQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  ChangeApcuParams: t.Object({ domainName: t.String() }),
  ChangeApcuQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name' }),
  }),
  GetAvailablePhpVersionsParams: t.Object({ domainName: t.String() }),
  GetAvailablePhpVersionsQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetAvailablePhpVersionsResponse200: t.Array(PhpVersionSchema),
  ChangePhpMemoryLimitParams: t.Object({ domainName: t.String() }),
  ChangePhpMemoryLimitQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  ChangePhpVersionParams: t.Object({ domainName: t.String() }),
  ChangePhpVersionQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetScheduledTasksParams: t.Object({ domainName: t.String() }),
  GetScheduledTasksQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetScheduledTasksResponse200: t.Array(ScheduledTaskSchema),
  AddScheduledTasksParams: t.Object({ domainName: t.String() }),
  AddScheduledTasksQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetScheduledTaskParams: t.Object({ domainName: t.String(), scheduledTaskId: t.String() }),
  GetScheduledTaskQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: t.String({ description: 'Id of the scheduled task.' }),
  }),
  ConfigureScheduledTaskParams: t.Object({ domainName: t.String(), scheduledTaskId: t.String() }),
  ConfigureScheduledTaskQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: t.String({ description: 'Id of the scheduled task.' }),
  }),
  DeleteScheduledTaskParams: t.Object({ domainName: t.String(), scheduledTaskId: t.String() }),
  DeleteScheduledTaskQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: t.String({ description: 'Id of the scheduled task.' }),
  }),
  ChangeGzipCompressionParams: t.Object({ domainName: t.String() }),
  ChangeGzipCompressionQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name' }),
  }),
  CreateHostHeaderParams: t.Object({ domainName: t.String(), siteName: t.String() }),
  CreateHostHeaderQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    site_name: t.String({ description: 'Name of the site on the linux hosting.' }),
  }),
  ConfigureHttp2Params: t.Object({ domainName: t.String(), siteName: t.String() }),
  ConfigureHttp2Query: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    site_name: t.String({
      description:
        'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
    }),
  }),
  ConfigureSshParams: t.Object({ domainName: t.String() }),
  ConfigureSshQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetSshKeysParams: t.Object({ domainName: t.String() }),
  GetSshKeysQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  GetSshKeysResponse200: t.Array(SshKeySchema),
  AddSshKeyParams: t.Object({ domainName: t.String() }),
  AddSshKeyQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  DeleteSshKeyParams: t.Object({
    fingerprint: t.String({ description: 'Fingerprint of public key.' }),
    domainName: t.String(),
  }),
  DeleteSshKeyQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  ChangeAutoRedirectParams: t.Object({
    hostname: t.String({ description: 'Specific hostname.' }),
    domainName: t.String(),
  }),
  ChangeAutoRedirectQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  ChangeLetsEncryptParams: t.Object({
    hostname: t.String({ description: 'Specific hostname.' }),
    domainName: t.String(),
  }),
  ChangeLetsEncryptQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  CreateSubsiteParams: t.Object({ domainName: t.String() }),
  CreateSubsiteQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
  }),
  DeleteSubsiteParams: t.Object({ domainName: t.String(), siteName: t.String() }),
  DeleteSubsiteQuery: t.Object({
    domain_name: t.String({ description: 'Linux hosting domain name.' }),
    site_name: t.String({ description: 'Name of the site on the linux hosting.' }),
  }),
} as const

export type LinuxhostingsModel = {
  [k in keyof typeof LinuxhostingsModel]: UnwrapSchema<(typeof LinuxhostingsModel)[k]>
}
