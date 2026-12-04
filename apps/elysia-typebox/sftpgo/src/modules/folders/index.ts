import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  AzureBlobFsConfigSchema,
  BaseVirtualFolderSchema,
  CryptFsConfigSchema,
  FilesystemConfigSchema,
  FsProvidersSchema,
  GCSConfigSchema,
  HTTPFsConfigSchema,
  OSFsConfigSchema,
  S3ConfigSchema,
  SFTPFsConfigSchema,
  SecretSchema,
} from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    AzureBlobFsConfig: AzureBlobFsConfigSchema,
    BaseVirtualFolder: BaseVirtualFolderSchema,
    CryptFsConfig: CryptFsConfigSchema,
    FilesystemConfig: FilesystemConfigSchema,
    FsProviders: FsProvidersSchema,
    GCSConfig: GCSConfigSchema,
    HTTPFsConfig: HTTPFsConfigSchema,
    OSFsConfig: OSFsConfigSchema,
    S3Config: S3ConfigSchema,
    SFTPFsConfig: SFTPFsConfigSchema,
    Secret: SecretSchema,
  })
  .get('/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.get_foldersQuery,
    response: {
      200: FoldersModel.get_foldersResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['folders'],
      summary: 'Get folders',
      description: 'Returns an array with one or more folders',
      operationId: 'get_folders',
    },
  })
  .post('/folders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.add_folderQuery,
    body: 'BaseVirtualFolder',
    response: {
      201: 'BaseVirtualFolder',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['folders'],
      summary: 'Add folder',
      description: 'Adds a new folder. A quota scan is required to update the used files/size',
      operationId: 'add_folder',
    },
  })
  .get('/folders/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folder_by_nameParams,
    query: FoldersModel.get_folder_by_nameQuery,
    response: {
      200: 'BaseVirtualFolder',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['folders'],
      summary: 'Find folders by name',
      description: 'Returns the folder with the given name if it exists.',
      operationId: 'get_folder_by_name',
    },
  })
  .put('/folders/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.update_folderParams,
    body: 'BaseVirtualFolder',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['folders'],
      summary: 'Update folder',
      description: 'Updates an existing folder',
      operationId: 'update_folder',
    },
  })
  .delete('/folders/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.delete_folderParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['folders'],
      summary: 'Delete folder',
      description:
        'Deletes an existing folder. A folder referenced by users or groups cannot be deleted, remove the references first',
      operationId: 'delete_folder',
    },
  })
