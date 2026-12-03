import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileReferenceSchema,
  FolderReferenceSchema,
  HubSchema,
  HubBaseSchema,
  HubCopyRequestSchema,
  HubCreateRequestSchema,
  HubItemOperationSchema,
  HubItemOperationResultSchema,
  HubItemReferenceSchema,
  HubItemsManageRequestSchema,
  HubItemsManageResponseSchema,
  HubUpdateRequestSchema,
  HubsSchema,
  UserBaseSchema,
  UserMiniSchema,
  WeblinkReferenceSchema,
} from '../../components/schemas'
import { HubsModel } from './model'

export const hubs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileReference: FileReferenceSchema,
    FolderReference: FolderReferenceSchema,
    Hub: HubSchema,
    HubBase: HubBaseSchema,
    HubCopyRequest: HubCopyRequestSchema,
    HubCreateRequest: HubCreateRequestSchema,
    HubItemOperation: HubItemOperationSchema,
    HubItemOperationResult: HubItemOperationResultSchema,
    HubItemReference: HubItemReferenceSchema,
    HubItemsManageRequest: HubItemsManageRequestSchema,
    HubItemsManageResponse: HubItemsManageResponseSchema,
    HubUpdateRequest: HubUpdateRequestSchema,
    Hubs: HubsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WeblinkReference: WeblinkReferenceSchema,
  })
  .get('/hubs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HubsModel.getHubsV20250Query,
    headers: HubsModel.getHubsV20250Headers,
    response: { 200: 'Hubs', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'List all Box Hubs',
      description: 'Retrieves all Box Hubs for requesting user.',
      operationId: 'get_hubs_v2025.0',
    },
  })
  .post('/hubs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HubsModel.postHubsV20250Headers,
    body: 'HubCreateRequest',
    response: { 201: 'Hub', 400: 'ClientError', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'Create Box Hub',
      description: 'Creates a new Box Hub.',
      operationId: 'post_hubs_v2025.0',
    },
  })
  .get('/hubs/:hub_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HubsModel.getHubsIdV20250Params,
    headers: HubsModel.getHubsIdV20250Headers,
    response: { 200: 'Hub', 401: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'Get Box Hub information by ID',
      description: 'Retrieves details for a Box Hub by its ID.',
      operationId: 'get_hubs_id_v2025.0',
    },
  })
  .put('/hubs/:hub_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HubsModel.putHubsIdV20250Params,
    headers: HubsModel.putHubsIdV20250Headers,
    body: 'HubUpdateRequest',
    response: { 200: 'Hub', 401: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'Update Box Hub information by ID',
      description:
        'Updates a Box Hub. Can be used to change title, description, or Box Hub settings.',
      operationId: 'put_hubs_id_v2025.0',
    },
  })
  .delete('/hubs/:hub_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HubsModel.deleteHubsIdV20250Params,
    headers: HubsModel.deleteHubsIdV20250Headers,
    response: { 204: t.Void(), 401: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'Delete Box Hub',
      description: 'Deletes a single Box Hub.',
      operationId: 'delete_hubs_id_v2025.0',
    },
  })
  .post('/hubs/:hub_id/copy', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HubsModel.postHubsIdCopyV20250Params,
    headers: HubsModel.postHubsIdCopyV20250Headers,
    body: 'HubCopyRequest',
    response: { 201: 'Hub', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'Copy Box Hub',
      description: 'Creates a copy of a Box Hub.\n\nThe original Box Hub will not be modified.',
      operationId: 'post_hubs_id_copy_v2025.0',
    },
  })
  .post('/hubs/:hub_id/manage_items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HubsModel.postHubsIdManageItemsV20250Params,
    headers: HubsModel.postHubsIdManageItemsV20250Headers,
    body: 'HubItemsManageRequest',
    response: {
      207: 'HubItemsManageResponse',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Hub Items'],
      summary: 'Manage Box Hub items',
      description: 'Adds and/or removes Box Hub items from a Box Hub.',
      operationId: 'post_hubs_id_manage_items_v2025.0',
    },
  })
