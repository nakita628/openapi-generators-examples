import { Elysia, t } from 'elysia'
import {
  AddHostHeaderRequestSchema,
  AddSshKeyRequestSchema,
  AddSubsiteRequestSchema,
  AutoRedirectConfigSchema,
  FtpConfigurationSchema,
  GzipConfigSchema,
  HostHeaderSchema,
  Http2ConfigurationSchema,
  LetsEncryptConfigSchema,
  LinuxHostingSchema,
  LinuxHostingDetailSchema,
  LinuxIpTypeSchema,
  LinuxSiteSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshConfigurationSchema,
  SshKeySchema,
  UpdatePhpAPcuRequestSchema,
  UpdatePhpMemoryLimitRequestSchema,
} from '../../components/schemas'
import { LinuxhostingsModel } from './model'

export const linuxhostings = new Elysia()
  .model({
    AddHostHeaderRequest: AddHostHeaderRequestSchema,
    AddSshKeyRequest: AddSshKeyRequestSchema,
    AddSubsiteRequest: AddSubsiteRequestSchema,
    AutoRedirectConfig: AutoRedirectConfigSchema,
    FtpConfiguration: FtpConfigurationSchema,
    GzipConfig: GzipConfigSchema,
    HostHeader: HostHeaderSchema,
    Http2Configuration: Http2ConfigurationSchema,
    LetsEncryptConfig: LetsEncryptConfigSchema,
    LinuxHosting: LinuxHostingSchema,
    LinuxHostingDetail: LinuxHostingDetailSchema,
    LinuxIpType: LinuxIpTypeSchema,
    LinuxSite: LinuxSiteSchema,
    PhpVersion: PhpVersionSchema,
    ScheduledTask: ScheduledTaskSchema,
    SshConfiguration: SshConfigurationSchema,
    SshKey: SshKeySchema,
    UpdatePhpAPcuRequest: UpdatePhpAPcuRequestSchema,
    UpdatePhpMemoryLimitRequest: UpdatePhpMemoryLimitRequestSchema,
  })
  .get('/linuxhostings', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinuxhostingsModel.GetLinuxHostingsQuery,
    response: { 200: LinuxhostingsModel.GetLinuxHostingsResponse200 },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Overview of linux hostings',
      operationId: 'GetLinuxHostings',
    },
  })
  .get('/linuxhostings/:domainName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.GetLinuxHostingParams,
    query: LinuxhostingsModel.GetLinuxHostingQuery,
    response: { 200: 'LinuxHostingDetail' },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Linux hosting detail',
      operationId: 'GetLinuxHosting',
    },
  })
  .put('/linuxhostings/:domainName/ftp/configuration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ConfigureFtpParams,
    query: LinuxhostingsModel.ConfigureFtpQuery,
    body: 'FtpConfiguration',
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Configure FTP', operationId: 'ConfigureFtp' },
  })
  .put('/linuxhostings/:domainName/phpsettings/apcu', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ChangeApcuParams,
    query: LinuxhostingsModel.ChangeApcuQuery,
    body: 'UpdatePhpAPcuRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Configure PHP APCu setting',
      operationId: 'ChangeApcu',
    },
  })
  .get('/linuxhostings/:domainName/phpsettings/availableversions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.GetAvailablePhpVersionsParams,
    query: LinuxhostingsModel.GetAvailablePhpVersionsQuery,
    response: { 200: LinuxhostingsModel.GetAvailablePhpVersionsResponse200 },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Get the available PHP versions.',
      operationId: 'GetAvailablePhpVersions',
    },
  })
  .put('/linuxhostings/:domainName/phpsettings/memorylimit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ChangePhpMemoryLimitParams,
    query: LinuxhostingsModel.ChangePhpMemoryLimitQuery,
    body: 'UpdatePhpMemoryLimitRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Configure PHP memory limit',
      operationId: 'ChangePhpMemoryLimit',
    },
  })
  .put('/linuxhostings/:domainName/phpsettings/version', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ChangePhpVersionParams,
    query: LinuxhostingsModel.ChangePhpVersionQuery,
    body: 'PhpVersion',
    response: { 204: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Change the Linux hosting PHP version.',
      operationId: 'ChangePhpVersion',
    },
  })
  .get('/linuxhostings/:domainName/scheduledtasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.GetScheduledTasksParams,
    query: LinuxhostingsModel.GetScheduledTasksQuery,
    response: { 200: LinuxhostingsModel.GetScheduledTasksResponse200 },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Overview of scheduled tasks',
      description: 'Manage scheduled tasks which are also manageable via the control panel.',
      operationId: 'GetScheduledTasks',
    },
  })
  .post('/linuxhostings/:domainName/scheduledtasks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.AddScheduledTasksParams,
    query: LinuxhostingsModel.AddScheduledTasksQuery,
    body: 'ScheduledTask',
    response: { 201: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Add a scheduled task',
      operationId: 'AddScheduledTasks',
    },
  })
  .get('/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.GetScheduledTaskParams,
    query: LinuxhostingsModel.GetScheduledTaskQuery,
    response: { 200: 'ScheduledTask' },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Get scheduled task detail',
      operationId: 'GetScheduledTask',
    },
  })
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LinuxhostingsModel.ConfigureScheduledTaskParams,
      query: LinuxhostingsModel.ConfigureScheduledTaskQuery,
      body: 'ScheduledTask',
      response: { 204: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Linux hostings'],
        summary: 'Configure a scheduled task',
        operationId: 'ConfigureScheduledTask',
      },
    },
  )
  .delete('/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.DeleteScheduledTaskParams,
    query: LinuxhostingsModel.DeleteScheduledTaskQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Delete a scheduled task',
      operationId: 'DeleteScheduledTask',
    },
  })
  .put('/linuxhostings/:domainName/settings/gzipcompression', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ChangeGzipCompressionParams,
    query: LinuxhostingsModel.ChangeGzipCompressionQuery,
    body: 'GzipConfig',
    response: { 204: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Enable/disable GZIP compression',
      operationId: 'ChangeGzipCompression',
    },
  })
  .post('/linuxhostings/:domainName/sites/:siteName/hostheaders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.CreateHostHeaderParams,
    query: LinuxhostingsModel.CreateHostHeaderQuery,
    body: 'AddHostHeaderRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Create a host header',
      operationId: 'CreateHostHeader',
    },
  })
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LinuxhostingsModel.ConfigureHttp2Params,
      query: LinuxhostingsModel.ConfigureHttp2Query,
      body: 'Http2Configuration',
      response: { 204: t.Void(), 400: t.Void() },
      detail: {
        tags: ['Linux hostings'],
        summary: 'Configure HTTP/2',
        operationId: 'ConfigureHttp2',
      },
    },
  )
  .put('/linuxhostings/:domainName/ssh/configuration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.ConfigureSshParams,
    query: LinuxhostingsModel.ConfigureSshQuery,
    body: 'SshConfiguration',
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Configure SSH', operationId: 'ConfigureSsh' },
  })
  .get('/linuxhostings/:domainName/ssh/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.GetSshKeysParams,
    query: LinuxhostingsModel.GetSshKeysQuery,
    response: { 200: LinuxhostingsModel.GetSshKeysResponse200 },
    detail: {
      tags: ['Linux hostings'],
      summary: 'Overview of SSH keys',
      operationId: 'GetSshKeys',
    },
  })
  .post('/linuxhostings/:domainName/ssh/keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.AddSshKeyParams,
    query: LinuxhostingsModel.AddSshKeyQuery,
    body: 'AddSshKeyRequest',
    response: { 201: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Add a SSH key', operationId: 'AddSshKey' },
  })
  .delete('/linuxhostings/:domainName/ssh/keys/:fingerprint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.DeleteSshKeyParams,
    query: LinuxhostingsModel.DeleteSshKeyQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Delete a SSH key', operationId: 'DeleteSshKey' },
  })
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LinuxhostingsModel.ChangeAutoRedirectParams,
      query: LinuxhostingsModel.ChangeAutoRedirectQuery,
      body: 'AutoRedirectConfig',
      response: { 204: t.Void() },
      detail: {
        tags: ['Linux hostings'],
        summary: 'Configure auto redirect',
        operationId: 'ChangeAutoRedirect',
      },
    },
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LinuxhostingsModel.ChangeLetsEncryptParams,
      query: LinuxhostingsModel.ChangeLetsEncryptQuery,
      body: 'LetsEncryptConfig',
      response: { 204: t.Void() },
      detail: {
        tags: ['Linux hostings'],
        summary: "Configure let's encrypt",
        operationId: 'ChangeLetsEncrypt',
      },
    },
  )
  .post('/linuxhostings/:domainName/subsites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.CreateSubsiteParams,
    query: LinuxhostingsModel.CreateSubsiteQuery,
    body: 'AddSubsiteRequest',
    response: { 201: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Create a subsite', operationId: 'CreateSubsite' },
  })
  .delete('/linuxhostings/:domainName/subsites/:siteName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LinuxhostingsModel.DeleteSubsiteParams,
    query: LinuxhostingsModel.DeleteSubsiteQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Linux hostings'], summary: 'Delete a subsite', operationId: 'DeleteSubsite' },
  })
