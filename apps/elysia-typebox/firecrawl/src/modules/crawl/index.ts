import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  CrawlErrorsResponseObjSchema,
  CrawlResponseSchema,
  CrawlStatusResponseObjSchema,
  FormatsSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { CrawlModel } from './model'

export const crawl = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    CrawlErrorsResponseObj: CrawlErrorsResponseObjSchema,
    CrawlResponse: CrawlResponseSchema,
    CrawlStatusResponseObj: CrawlStatusResponseObjSchema,
    Formats: FormatsSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .get('/crawl/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrawlModel.getCrawlStatusParams,
    response: {
      200: 'CrawlStatusResponseObj',
      402: CrawlModel.getCrawlStatusResponse402,
      429: CrawlModel.getCrawlStatusResponse429,
      500: CrawlModel.getCrawlStatusResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Get the status of a crawl job',
      operationId: 'getCrawlStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/crawl/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrawlModel.cancelCrawlParams,
    response: {
      200: CrawlModel.cancelCrawlResponse200,
      404: CrawlModel.cancelCrawlResponse404,
      500: CrawlModel.cancelCrawlResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Cancel a crawl job',
      operationId: 'cancelCrawl',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/crawl/:id/errors', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrawlModel.getCrawlErrorsParams,
    response: {
      200: 'CrawlErrorsResponseObj',
      402: CrawlModel.getCrawlErrorsResponse402,
      429: CrawlModel.getCrawlErrorsResponse429,
      500: CrawlModel.getCrawlErrorsResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Get the errors of a crawl job',
      operationId: 'getCrawlErrors',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/crawl', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrawlModel.crawlUrlsBody,
    response: {
      200: 'CrawlResponse',
      402: CrawlModel.crawlUrlsResponse402,
      429: CrawlModel.crawlUrlsResponse429,
      500: CrawlModel.crawlUrlsResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Crawl multiple URLs based on options',
      operationId: 'crawlUrls',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/crawl/params-preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrawlModel.crawlParamsPreviewBody,
    response: {
      200: CrawlModel.crawlParamsPreviewResponse200,
      400: CrawlModel.crawlParamsPreviewResponse400,
      401: CrawlModel.crawlParamsPreviewResponse401,
      500: CrawlModel.crawlParamsPreviewResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Preview crawl parameters generated from natural language prompt',
      operationId: 'crawlParamsPreview',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/crawl/active', () => { throw new Error('Not implemented') }, {
    response: {
      200: CrawlModel.getActiveCrawlsResponse200,
      402: CrawlModel.getActiveCrawlsResponse402,
      429: CrawlModel.getActiveCrawlsResponse429,
      500: CrawlModel.getActiveCrawlsResponse500,
    },
    detail: {
      tags: ['Crawling'],
      summary: 'Get all active crawls for the authenticated team',
      operationId: 'getActiveCrawls',
      security: [{ bearerAuth: [] }],
    },
  })
