import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  FileSchema,
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  InvalidErrorSchema,
  LinkSchema,
  PermalinkLinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    File: FileSchema,
    FileCreateFromInline: FileCreateFromInlineSchema,
    FileCreateFromUrl: FileCreateFromUrlSchema,
    FileDownloadLink: FileDownloadLinkSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    PermalinkLink: PermalinkLinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    SignedLinkLink: SignedLinkLinkSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FilesModel.GetFileCollectionQuery,
    headers: FilesModel.GetFileCollectionHeaders,
    response: { 200: FilesModel.GetFileCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve a list of files',
      description: 'Retrieve a list of files.\n',
      operationId: 'GetFileCollection',
    },
  })
  .post('/files', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesModel.PostFileHeaders,
    body: FilesModel.PostFileBody,
    response: { 201: 'File', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Files'],
      summary: 'Create a file',
      description:
        'Additionally, a file can be sent with:.\n - multipart/form-data POST request: in this case all property names are the same as the JSON ones (`file` is an uploaded file)\n - file body request: the file body is sent as the request body, with the appropriate `Content-Type`. No additional\n properties can be set along the request data\n\nThe following file types only are allowed:\n - jpg\n - png\n - gif\n - pdf\n - mp3\n\n\nIf using a Publishable Api Key, only private files can be created. The files can later on be modified or used using\n a secret API key.\n',
      operationId: 'PostFile',
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
    },
  })
  .get('/files/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.GetFileParams,
    headers: FilesModel.GetFileHeaders,
    response: { 200: 'File', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve a File Record',
      description: 'Retrieve a File with specified identifier string.\n',
      operationId: 'GetFile',
    },
  })
  .put('/files/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.PutFileParams,
    headers: FilesModel.PutFileHeaders,
    body: 'File',
    response: { 200: 'File', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Files'],
      summary: 'Update the File with predefined ID',
      description:
        'Update the File with predefined ID. Note that file can be uploaded with POST. only.\n',
      operationId: 'PutFile',
    },
  })
  .delete('/files/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.DeleteFileParams,
    headers: FilesModel.DeleteFileHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Files'],
      summary: 'Delete a File',
      description: 'Delete the File with predefined identifier string.\n',
      operationId: 'DeleteFile',
    },
  })
  .get('/files/:id/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.GetFileDownloadParams,
    query: FilesModel.GetFileDownloadQuery,
    headers: FilesModel.GetFileDownloadHeaders,
    response: {
      200: FilesModel.GetFileDownloadResponse200,
      302: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Files'],
      summary: 'Download a file',
      description: 'Download a file.\n',
      operationId: 'GetFileDownload',
    },
  })
  .get('/files/:id/download:extension', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.GetFileDownloadExtensionParams,
    headers: FilesModel.GetFileDownloadExtensionHeaders,
    response: {
      200: FilesModel.GetFileDownloadExtensionResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Download image in specific format',
      description: 'Download image in specific format. Images are converted server-side.\n',
      operationId: 'GetFileDownloadExtension',
    },
  })
