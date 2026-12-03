import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  HubDocumentPageSchema,
  HubDocumentPagesSchema,
} from '../../components/schemas'
import { HubDocumentPagesModel } from './model'

export const hubDocumentPages = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    HubDocumentPage: HubDocumentPageSchema,
    HubDocumentPages: HubDocumentPagesSchema,
  })
  .get('/hub_document_pages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HubDocumentPagesModel.getHubDocumentPagesV20250Query,
    headers: HubDocumentPagesModel.getHubDocumentPagesV20250Headers,
    response: {
      200: 'HubDocumentPages',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Hub Document'],
      summary: 'List Hub Document Pages',
      description:
        'Retrieves a list of Hub Document Pages for the specified hub.\nIncludes both root-level pages and sub pages.',
      operationId: 'get_hub_document_pages_v2025.0',
    },
  })
