import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  DiscoveredToolSchema,
  ParseFormatsSchema,
  ParseOptionsSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeResponseSchema,
} from '../../components/schemas'
import { ParseModel } from './model'

export const parse = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    DiscoveredTool: DiscoveredToolSchema,
    ParseFormats: ParseFormatsSchema,
    ParseOptions: ParseOptionsSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeResponse: ScrapeResponseSchema,
  })
  .post('/parse', ({ body }) => { throw new Error('Not implemented') }, {
    body: ParseModel.parseFileBody,
    response: {
      200: 'ScrapeResponse',
      400: ParseModel.parseFileResponse400,
      402: ParseModel.parseFileResponse402,
      429: ParseModel.parseFileResponse429,
      500: ParseModel.parseFileResponse500,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'Upload and parse a file',
      operationId: 'parseFile',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/parse/formats', () => { throw new Error('Not implemented') }, {
    response: {
      200: ParseModel.getParseFormatsResponse200,
      401: ParseModel.getParseFormatsResponse401,
    },
    detail: {
      tags: ['Scraping'],
      summary: 'List file formats supported by /parse',
      operationId: 'getParseFormats',
      security: [{ bearerAuth: [] }],
    },
  })
