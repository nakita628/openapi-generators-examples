import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  FormatsSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { BatchModel } from './model'

export const batch = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    BatchScrapeResponseObj: BatchScrapeResponseObjSchema,
    BatchScrapeStatusResponseObj: BatchScrapeStatusResponseObjSchema,
    CrawlErrorsResponseObj: CrawlErrorsResponseObjSchema,
    Formats: FormatsSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .post('/batch/scrape', ({ body }) => { throw new Error('Not implemented') }, {
    body: BatchModel.scrapeAndExtractFromUrlsBody,
    response: {
      200: 'BatchScrapeResponseObj',
      402: BatchModel.scrapeAndExtractFromUrlsResponse402,
      429: BatchModel.scrapeAndExtractFromUrlsResponse429,
      500: BatchModel.scrapeAndExtractFromUrlsResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Scrape multiple URLs and optionally extract information using an LLM',
      operationId: 'scrapeAndExtractFromUrls',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/batch/scrape/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BatchModel.getBatchScrapeStatusParams,
    response: {
      200: 'BatchScrapeStatusResponseObj',
      402: BatchModel.getBatchScrapeStatusResponse402,
      429: BatchModel.getBatchScrapeStatusResponse429,
      500: BatchModel.getBatchScrapeStatusResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Get the status of a batch scrape job',
      operationId: 'getBatchScrapeStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/batch/scrape/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BatchModel.cancelBatchScrapeParams,
    response: {
      200: BatchModel.cancelBatchScrapeResponse200,
      404: BatchModel.cancelBatchScrapeResponse404,
      500: BatchModel.cancelBatchScrapeResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Cancel a batch scrape job',
      operationId: 'cancelBatchScrape',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/batch/scrape/:id/errors', ({ params }) => { throw new Error('Not implemented') }, {
    params: BatchModel.getBatchScrapeErrorsParams,
    response: {
      200: 'CrawlErrorsResponseObj',
      402: BatchModel.getBatchScrapeErrorsResponse402,
      429: BatchModel.getBatchScrapeErrorsResponse429,
      500: BatchModel.getBatchScrapeErrorsResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Get the errors of a batch scrape job',
      operationId: 'getBatchScrapeErrors',
      security: [{ bearerAuth: [] }],
    },
  })
