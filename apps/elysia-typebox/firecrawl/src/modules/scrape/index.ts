import { Elysia } from 'elysia'
import {
  AlexandriaCallSchema,
  AlexandriaResultSchema,
  AlexandriaScrapeResponseSchema,
  AuditMetadataSchema,
  DiscoveredToolSchema,
  FindToolsDataSchema,
  FindToolsOptionsSchema,
  FormatsSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { ScrapeModel } from './model'

export const scrape = new Elysia()
  .model({
    AlexandriaCall: AlexandriaCallSchema,
    AlexandriaResult: AlexandriaResultSchema,
    AlexandriaScrapeResponse: AlexandriaScrapeResponseSchema,
    AuditMetadata: AuditMetadataSchema,
    DiscoveredTool: DiscoveredToolSchema,
    FindToolsData: FindToolsDataSchema,
    FindToolsOptions: FindToolsOptionsSchema,
    Formats: FormatsSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    ScrapeResponse: ScrapeResponseSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .post('/scrape', ({ body }) => { throw new Error('Not implemented') }, {
    body: ScrapeModel.scrapeAndExtractFromUrlBody,
    response: {
      200: ScrapeModel.scrapeAndExtractFromUrlResponse200,
      400: ScrapeModel.scrapeAndExtractFromUrlResponse400,
      402: ScrapeModel.scrapeAndExtractFromUrlResponse402,
      403: ScrapeModel.scrapeAndExtractFromUrlResponse403,
      404: ScrapeModel.scrapeAndExtractFromUrlResponse404,
      409: ScrapeModel.scrapeAndExtractFromUrlResponse409,
      429: ScrapeModel.scrapeAndExtractFromUrlResponse429,
      500: ScrapeModel.scrapeAndExtractFromUrlResponse500,
      503: ScrapeModel.scrapeAndExtractFromUrlResponse503,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Scrape a single URL and optionally extract information using an LLM',
      operationId: 'scrapeAndExtractFromUrl',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/scrape/:jobId/interact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScrapeModel.interactWithScrapeBrowserSessionParams,
    body: ScrapeModel.interactWithScrapeBrowserSessionBody,
    response: {
      200: ScrapeModel.interactWithScrapeBrowserSessionResponse200,
      400: ScrapeModel.interactWithScrapeBrowserSessionResponse400,
      402: ScrapeModel.interactWithScrapeBrowserSessionResponse402,
      403: ScrapeModel.interactWithScrapeBrowserSessionResponse403,
      404: ScrapeModel.interactWithScrapeBrowserSessionResponse404,
      409: ScrapeModel.interactWithScrapeBrowserSessionResponse409,
      410: ScrapeModel.interactWithScrapeBrowserSessionResponse410,
      429: ScrapeModel.interactWithScrapeBrowserSessionResponse429,
      502: ScrapeModel.interactWithScrapeBrowserSessionResponse502,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Interact with the browser session associated with a scrape job',
      operationId: 'interactWithScrapeBrowserSession',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/scrape/:jobId/interact', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScrapeModel.stopInteractiveScrapeBrowserSessionParams,
    response: {
      200: ScrapeModel.stopInteractiveScrapeBrowserSessionResponse200,
      403: ScrapeModel.stopInteractiveScrapeBrowserSessionResponse403,
      404: ScrapeModel.stopInteractiveScrapeBrowserSessionResponse404,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Stop the interactive browser session associated with a scrape job',
      operationId: 'stopInteractiveScrapeBrowserSession',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/scrape/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScrapeModel.getScrapeStatusParams,
    response: {
      200: 'ScrapeResponse',
      402: ScrapeModel.getScrapeStatusResponse402,
      429: ScrapeModel.getScrapeStatusResponse429,
      500: ScrapeModel.getScrapeStatusResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Get the status of a scrape job',
      operationId: 'getScrapeStatus',
      security: [{ bearerAuth: [] }],
    },
  })
