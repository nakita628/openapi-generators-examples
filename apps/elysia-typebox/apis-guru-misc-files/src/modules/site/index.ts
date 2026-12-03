import { Elysia, t } from 'elysia'
import {
  ApiKeyEntitySchema,
  AutoEntitySchema,
  DnsRecordEntitySchema,
  ErrorsEntitySchema,
  ImageEntitySchema,
  IpAddressEntitySchema,
  SessionEntitySchema,
  SiteEntitySchema,
  StatusEntitySchema,
  UsageSnapshotEntitySchema,
  UserEntitySchema,
} from '../../components/schemas'
import { SiteModel } from './model'

export const site = new Elysia()
  .model({
    ApiKeyEntity: ApiKeyEntitySchema,
    AutoEntity: AutoEntitySchema,
    DnsRecordEntity: DnsRecordEntitySchema,
    ErrorsEntity: ErrorsEntitySchema,
    ImageEntity: ImageEntitySchema,
    IpAddressEntity: IpAddressEntitySchema,
    SessionEntity: SessionEntitySchema,
    SiteEntity: SiteEntitySchema,
    StatusEntity: StatusEntitySchema,
    UsageSnapshotEntity: UsageSnapshotEntitySchema,
    UserEntity: UserEntitySchema,
  })
  .get('/site', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'SiteEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Show site settings',
      description: 'Show site settings',
      operationId: 'GetSite',
    },
  })
  .patch('/site', ({ body }) => { throw new Error('Not implemented') }, {
    body: SiteModel.PatchSiteBody,
    response: {
      200: 'SiteEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Update site settings.',
      description: 'Update site settings.',
      operationId: 'PatchSite',
    },
  })
  .get('/site/api_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: SiteModel.GetSiteApiKeysQuery,
    response: {
      200: SiteModel.GetSiteApiKeysResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      operationId: 'GetSiteApiKeys',
    },
  })
  .post('/site/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: SiteModel.PostSiteApiKeysBody,
    response: {
      201: 'ApiKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      operationId: 'PostSiteApiKeys',
    },
  })
  .get('/site/dns_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: SiteModel.GetSiteDnsRecordsQuery,
    response: {
      200: SiteModel.GetSiteDnsRecordsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Show site DNS configuration.',
      description: 'Show site DNS configuration.',
      operationId: 'GetSiteDnsRecords',
    },
  })
  .get('/site/ip_addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: SiteModel.GetSiteIpAddressesQuery,
    response: {
      200: SiteModel.GetSiteIpAddressesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'List IP Addresses associated with the current site',
      description: 'List IP Addresses associated with the current site',
      operationId: 'GetSiteIpAddresses',
    },
  })
  .post('/site/test-webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: SiteModel.PostSiteTestWebhookBody,
    response: {
      200: 'StatusEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Test webhook.',
      description: 'Test webhook.',
      operationId: 'PostSiteTestWebhook',
    },
  })
  .get('/site/usage', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'UsageSnapshotEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['site'],
      summary: 'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      description:
        'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      operationId: 'GetSiteUsage',
    },
  })
