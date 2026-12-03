import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  ExportSchema,
  ExportNotFoundErrorSchema,
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    Export: ExportSchema,
    ExportNotFoundError: ExportNotFoundErrorSchema,
    ExportsActivityRequest: ExportsActivityRequestSchema,
    ExportsAllowlistRequest: ExportsAllowlistRequestSchema,
    ExportsInfoRequest: ExportsInfoRequestSchema,
    ExportsListRequest: ExportsListRequestSchema,
    ExportsListResponse: ExportsListResponseSchema,
    ExportsRejectsRequest: ExportsRejectsRequestSchema,
    ExportsWhitelistRequest: ExportsWhitelistRequestSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
  })
  .post('/exports/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsInfoRequest',
    response: {
      200: 'Export',
      401: 'InvalidKeyError',
      404: 'ExportNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Exports'],
      summary: 'Get export job information',
      description:
        'Returns information about an export job including status and download URL when complete.',
      operationId: 'exports/info',
    },
  })
  .post('/exports/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsListRequest',
    response: { 200: 'ExportsListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Exports'],
      summary: 'List export jobs',
      description: 'Returns a list of all export jobs for the account.',
      operationId: 'exports/list',
    },
  })
  .post('/exports/rejects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsRejectsRequest',
    response: { 200: 'Export', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Exports'],
      summary: 'Export rejection blacklist',
      description:
        'Begins an export of your rejection blacklist. The blacklist will be exported to a zip archive containing a single file named rejects.csv.',
      operationId: 'exports/rejects',
    },
  })
  .post('/exports/whitelist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsWhitelistRequest',
    response: { 200: 'Export', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Exports'],
      summary: 'Export rejection allowlist (legacy)',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      operationId: 'exports/whitelist',
    },
  })
  .post('/exports/allowlist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsAllowlistRequest',
    response: { 200: 'Export', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Exports'],
      summary: 'Export rejection allowlist',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      operationId: 'exports/allowlist',
    },
  })
  .post('/exports/activity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportsActivityRequest',
    response: { 200: 'Export', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Exports'],
      summary: 'Export activity history',
      description:
        'Begins an export of your activity history. The activity will be exported to a zip archive containing a single file named activity.csv with message details and custom metadata fields.',
      operationId: 'exports/activity',
    },
  })
