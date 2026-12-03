import { Elysia } from 'elysia'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TaskCompactSchema,
} from '../../components/schemas'
import { AttachmentsModel } from './model'

export const attachments = new Elysia()
  .model({
    AttachmentCompact: AttachmentCompactSchema,
    AttachmentResponse: AttachmentResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TaskCompact: TaskCompactSchema,
  })
  .get('/attachments/:attachment_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.getAttachmentParams,
    query: AttachmentsModel.getAttachmentQuery,
    response: {
      200: AttachmentsModel.getAttachmentResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      424: 'ErrorResponse',
      500: 'ErrorResponse',
      501: 'ErrorResponse',
      503: 'ErrorResponse',
      504: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Get an attachment',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nGet the full record for a single attachment.',
      operationId: 'getAttachment',
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:read'] }],
    },
  })
  .delete('/attachments/:attachment_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.deleteAttachmentParams,
    query: AttachmentsModel.deleteAttachmentQuery,
    response: {
      200: AttachmentsModel.deleteAttachmentResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        '<b>Required scope: </b><code>attachments:delete</code>\n\nDeletes a specific, existing attachment.\n\nReturns an empty data record.',
      operationId: 'deleteAttachment',
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:delete'] }],
    },
  })
  .get('/attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttachmentsModel.getAttachmentsForObjectQuery,
    response: {
      200: AttachmentsModel.getAttachmentsForObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Get attachments from an object',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nReturns the compact records for all attachments on the object.\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.\n\nNote that within the Asana app, inline images in the task description do not appear in the index of image thumbnails nor as stories in the task. However, requests made to `GET /attachments` for a task will return all of the images in the task, including inline images.',
      operationId: 'getAttachmentsForObject',
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:read'] }],
    },
  })
  .post('/attachments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AttachmentsModel.createAttachmentForObjectQuery,
    body: AttachmentsModel.createAttachmentForObjectBody,
    response: {
      200: AttachmentsModel.createAttachmentForObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Upload an attachment',
      description:
        '<b>Required scope: </b><code>attachments:write</code>\n\nUpload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.\n\nFor file names that contain non-ASCII characters, the file name should be URL-encoded. For example, a file named `résumé.pdf` should be encoded as\n`r%C3%A9sum%C3%A9.pdf` and the `filename` parameter in the `Content-Disposition` header should be set to the encoded file name.\n\nBelow is an example of a cURL request with the `Content-Disposition` header:\n\n```\nexport ASANA_PAT="<YOUR_ASANA_PERSONAL_ACCESS_TOKEN>"\nexport PARENT_ID="<PARENT_GID>"\nexport ENCODED_NAME="r%C3%A9sum%C3%A9.pdf"\ncurl --location \'https://app.asana.com/api/1.0/attachments\' \\\n  --header \'Content-Type: multipart/form-data\' \\\n  --header \'Accept: application/json\' \\\n  --header "Authorization: Bearer $ASANA_PAT" \\\n  --form "parent=$PARENT_ID" \\\n  --form "file=@/Users/exampleUser/Downloads/résumé.pdf;headers=\\"Content-Disposition: form-data; name="file"; filename="$ENCODED_NAME.pdf"; filename*=UTF-8\'\'$ENCODED_NAME.pdf\\""\n```',
      operationId: 'createAttachmentForObject',
      security: [{ personalAccessToken: [] }, { oauth2: ['attachments:write'] }],
    },
  })
