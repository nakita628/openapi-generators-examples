import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  HubCalloutBoxTextBlockSchema,
  HubDividerBlockSchema,
  HubDocumentBlockSchema,
  HubDocumentBlockEntrySchema,
  HubDocumentBlocksSchema,
  HubItemListBlockSchema,
  HubParagraphTextBlockSchema,
  HubSectionTitleTextBlockSchema,
} from '../../components/schemas'
import { HubDocumentBlocksModel } from './model'

export const hubDocumentBlocks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    HubCalloutBoxTextBlock: HubCalloutBoxTextBlockSchema,
    HubDividerBlock: HubDividerBlockSchema,
    HubDocumentBlock: HubDocumentBlockSchema,
    HubDocumentBlockEntry: HubDocumentBlockEntrySchema,
    HubDocumentBlocks: HubDocumentBlocksSchema,
    HubItemListBlock: HubItemListBlockSchema,
    HubParagraphTextBlock: HubParagraphTextBlockSchema,
    HubSectionTitleTextBlock: HubSectionTitleTextBlockSchema,
  })
  .get('/hub_document_blocks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HubDocumentBlocksModel.getHubDocumentBlocksV20250Query,
    headers: HubDocumentBlocksModel.getHubDocumentBlocksV20250Headers,
    response: {
      200: 'HubDocumentBlocks',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Hub Document'],
      summary: 'List Hub Document blocks for page',
      description:
        'Retrieves a sorted list of all Hub Document Blocks on a specified page in the hub document, excluding items.\nBlocks are hierarchically organized by their `parent_id`.\nBlocks are sorted in order based on user specification in the user interface.\nThe response will only include content blocks that belong to the specified page. This will not include sub pages or sub page content blocks.',
      operationId: 'get_hub_document_blocks_v2025.0',
    },
  })
