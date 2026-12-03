import { Elysia } from 'elysia'
import {
  AuditMetadataSchema,
  MapResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { MapModel } from './model'

export const map = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    MapResponse: MapResponseSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .post('/map', ({ body }) => { throw new Error('Not implemented') }, {
    body: MapModel.mapUrlsBody,
    response: {
      200: 'MapResponse',
      402: MapModel.mapUrlsResponse402,
      429: MapModel.mapUrlsResponse429,
      500: MapModel.mapUrlsResponse500,
    },
    detail: {
      tags: ['Mapping'],
      summary: 'Map multiple URLs based on options',
      operationId: 'mapUrls',
      security: [{ bearerAuth: [] }],
    },
  })
