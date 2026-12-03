import { Elysia, t } from 'elysia'
import { SchemasFileResponseSchema } from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({ SchemasFileResponse: SchemasFileResponseSchema })
  .get('/files', () => { throw new Error('Not implemented') }, {
    response: { 200: FilesModel.filesListResponse200 },
    detail: {
      tags: [],
      summary: 'List files',
      description:
        'Get a paginated list of all files created by the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files\n```\n\nThe response will be a paginated JSON array of file objects, sorted with the most recent file first.\n',
      operationId: 'files.list',
    },
  })
  .post('/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.filesCreateBody,
    response: { 201: 'SchemasFileResponse', 413: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a file',
      description:
        "Create a file by uploading its content and optional metadata.\n\nExample cURL request:\n\n```console\ncurl -X POST https://api.replicate.com/v1/files \\\n  -H \"Authorization: Token $REPLICATE_API_TOKEN\" \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'content=@/path/to/archive.zip;type=application/zip;filename=example.zip' \\\n  -F 'metadata={\"customer_reference_id\": 123};type=application/json'\n```\n\nThe request must include:\n- `content`: The file content (required)\n- `type`: The content / MIME type for the file (defaults to `application/octet-stream`)\n- `filename`: The filename (required, ≤ 255 bytes, valid UTF-8)\n- `metadata`: User-provided metadata associated with the file (defaults to `{}`, must be valid JSON)\n",
      operationId: 'files.create',
    },
  })
  .get('/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.filesGetParams,
    response: { 200: 'SchemasFileResponse', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a file',
      description:
        'Get the details of a file.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      operationId: 'files.get',
    },
  })
  .delete('/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.filesDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a file',
      description:
        'Delete a file. Once a file has been deleted, subsequent requests to the file resource return 404 Not found.\n\nExample cURL request:\n\n```console\ncurl -X DELETE \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
      operationId: 'files.delete',
    },
  })
  .get('/files/:file_id/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.filesDownloadParams,
    query: FilesModel.filesDownloadQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Download a file',
      description:
        'Download a file by providing the file owner, access expiry, and a valid signature.\n\nExample cURL request:\n\n```console\ncurl -X GET "https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o/download?expiry=1708515345&owner=mattt&signature=zuoghqlrcnw8YHywkpaXQlHsVhWen%2FDZ4aal76dLiOo%3D"\n```\n',
      operationId: 'files.download',
    },
  })
