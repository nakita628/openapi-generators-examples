import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  FormatsSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { ExtractModel } from './model'

export const extract = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    ExtractResponse: ExtractResponseSchema,
    ExtractStatusResponse: ExtractStatusResponseSchema,
    Formats: FormatsSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .post('/extract', ({ body }) => { throw new Error('Not implemented') }, {
    body: ExtractModel.extractDataBody,
    response: {
      200: 'ExtractResponse',
      400: ExtractModel.extractDataResponse400,
      500: ExtractModel.extractDataResponse500,
    },
    detail: {
      tags: ['Extraction'],
      summary: 'Extract structured data from pages using LLMs',
      operationId: 'extractData',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/extract/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtractModel.getExtractStatusParams,
    response: { 200: 'ExtractStatusResponse' },
    detail: {
      tags: ['Extraction'],
      summary: 'Get the status of an extract job',
      operationId: 'getExtractStatus',
      security: [{ bearerAuth: [] }],
    },
  })
