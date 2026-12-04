import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  FolderQuotaScanSchema,
  QuotaScanSchema,
  QuotaUsageSchema,
  TransferQuotaUsageSchema,
} from '../../components/schemas'
import { QuotasModel } from './model'

export const quotas = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    FolderQuotaScan: FolderQuotaScanSchema,
    QuotaScan: QuotaScanSchema,
    QuotaUsage: QuotaUsageSchema,
    TransferQuotaUsage: TransferQuotaUsageSchema,
  })
  .get('/quotas/users/scans', () => { throw new Error('Not implemented') }, {
    response: {
      200: QuotasModel.get_users_quota_scansResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Get active user quota scans',
      description: 'Returns the active user quota scans',
      operationId: 'get_users_quota_scans',
    },
  })
  .post('/quotas/users/:username/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.start_user_quota_scanParams,
    response: {
      202: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Start a user quota scan',
      description:
        'Starts a new quota scan for the given user. A quota scan updates the number of files and their total size for the specified user and the virtual folders, if any, included in his quota',
      operationId: 'start_user_quota_scan',
    },
  })
  .put('/quotas/users/:username/usage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.user_quota_update_usageParams,
    query: QuotasModel.user_quota_update_usageQuery,
    body: 'QuotaUsage',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Update disk quota usage limits',
      description: 'Sets the current used quota limits for the given user',
      operationId: 'user_quota_update_usage',
    },
  })
  .put('/quotas/users/:username/transfer-usage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.user_transfer_quota_update_usageParams,
    query: QuotasModel.user_transfer_quota_update_usageQuery,
    body: 'TransferQuotaUsage',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Update transfer quota usage limits',
      description: 'Sets the current used transfer quota limits for the given user',
      operationId: 'user_transfer_quota_update_usage',
    },
  })
  .get('/quotas/folders/scans', () => { throw new Error('Not implemented') }, {
    response: {
      200: QuotasModel.get_folders_quota_scansResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Get active folder quota scans',
      description: 'Returns the active folder quota scans',
      operationId: 'get_folders_quota_scans',
    },
  })
  .post('/quotas/folders/:name/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.start_folder_quota_scanParams,
    response: {
      202: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Start a folder quota scan',
      description:
        'Starts a new quota scan for the given folder. A quota scan update the number of files and their total size for the specified folder',
      operationId: 'start_folder_quota_scan',
    },
  })
  .put('/quotas/folders/:name/usage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.folder_quota_update_usageParams,
    query: QuotasModel.folder_quota_update_usageQuery,
    body: 'QuotaUsage',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      409: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['quota'],
      summary: 'Update folder quota usage limits',
      description: 'Sets the current used quota limits for the given folder',
      operationId: 'folder_quota_update_usage',
    },
  })
