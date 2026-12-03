import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  UsageFileSchema,
} from '../../components/schemas'
import { UsageFilesModel } from './model'

export const usageFiles = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    UsageFile: UsageFileSchema,
  })
  .get('/usage_files/:usage-file-id/processing_status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsageFilesModel.get_uploaded_file_processing_statusParams,
    headers: UsageFilesModel.get_uploaded_file_processing_statusHeaders,
    response: {
      200: UsageFilesModel.get_uploaded_file_processing_statusResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['usage_files'],
      summary: 'Retrieve file processing status',
      description:
        'Use this endpoint to get the current status and details of a usage events file.\n',
      operationId: 'get_uploaded_file_processing_status',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/usage_files/upload_url', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsageFilesModel.get_usages_file_upload_urlHeaders,
    body: UsageFilesModel.get_usages_file_upload_urlBody,
    response: {
      200: UsageFilesModel.get_usages_file_upload_urlResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['usage_files'],
      summary: 'Retrieve usage file upload URL',
      description:
        'This endpoint returns an upload URL for uploading usage events files, allowing you to upload files in supported formats. The file is processed asynchronously, and its status can be tracked using the [retrieve_file_processing_status](/docs/api/usage_files/get-uploaded-file-processing-status) endpoint.  \nBefore uploading, review the following guidelines and constraints:\n\n* [Best practices](/docs/api/usage_files)\n* [File upload constraints](/docs/api/usage_files#file_upload_constraints)\n* [File field constraints](/docs/api/usage_files)\n* [Handling errors](/docs/api/usage_files)\n',
      operationId: 'get_usages_file_upload_url',
      security: [{ BasicAuth: [] }],
    },
  })
