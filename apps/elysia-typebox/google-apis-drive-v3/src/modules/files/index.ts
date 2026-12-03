import { Elysia, t } from 'elysia'
import {
  ChannelSchema,
  CommentSchema,
  CommentListSchema,
  ContentRestrictionSchema,
  FileSchema,
  FileListSchema,
  GeneratedIdsSchema,
  LabelSchema,
  LabelFieldSchema,
  LabelFieldModificationSchema,
  LabelListSchema,
  LabelModificationSchema,
  ModifyLabelsRequestSchema,
  ModifyLabelsResponseSchema,
  PermissionSchema,
  PermissionListSchema,
  ReplySchema,
  ReplyListSchema,
  RevisionSchema,
  RevisionListSchema,
  UserSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    Channel: ChannelSchema,
    Comment: CommentSchema,
    CommentList: CommentListSchema,
    ContentRestriction: ContentRestrictionSchema,
    File: FileSchema,
    FileList: FileListSchema,
    GeneratedIds: GeneratedIdsSchema,
    Label: LabelSchema,
    LabelField: LabelFieldSchema,
    LabelFieldModification: LabelFieldModificationSchema,
    LabelList: LabelListSchema,
    LabelModification: LabelModificationSchema,
    ModifyLabelsRequest: ModifyLabelsRequestSchema,
    ModifyLabelsResponse: ModifyLabelsResponseSchema,
    Permission: PermissionSchema,
    PermissionList: PermissionListSchema,
    Reply: ReplySchema,
    ReplyList: ReplyListSchema,
    Revision: RevisionSchema,
    RevisionList: RevisionListSchema,
    User: UserSchema,
  })
  .get('/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.driveFilesListQuery,
    response: { 200: 'FileList' },
    detail: {
      tags: ['files'],
      description:
        " Lists the user's files. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for files & folders](/drive/api/guides/search-files) guide. *Note:* This method returns *all* files by default, including trashed files. If you don't want trashed files to appear in the list, use the `trashed=false` query parameter to remove trashed files from the results.",
      operationId: 'drive.files.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/files', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FilesModel.driveFilesCreateQuery,
    body: 'File',
    response: { 200: 'File' },
    detail: {
      tags: ['files'],
      description:
        ' Creates a new file. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](/drive/api/guides/manage-uploads). Apps creating shortcuts with `files.create` must specify the MIME type `application/vnd.google-apps.shortcut`. Apps should specify a file extension in the `name` property when inserting files with the API. For example, an operation to insert a JPEG file should specify something like `"name": "cat.jpg"` in the metadata. Subsequent `GET` requests include the read-only `fileExtension` property populated with the extension originally specified in the `title` property. When a Google Drive user requests to download a file, or when the file is downloaded through the sync client, Drive builds a full filename (with extension) based on the title. In cases where the extension is missing, Drive attempts to determine the extension based on the file\'s MIME type.',
      operationId: 'drive.files.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/generateIds', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.driveFilesGenerateIdsQuery,
    response: { 200: 'GeneratedIds' },
    detail: {
      tags: ['files'],
      description: 'Generates a set of file IDs which can be provided in create or copy requests.',
      operationId: 'drive.files.generateIds',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .delete('/files/trash', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.driveFilesEmptyTrashQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['files'],
      description: "Permanently deletes all of the user's trashed files.",
      operationId: 'drive.files.emptyTrash',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .get('/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesGetParams,
    query: FilesModel.driveFilesGetQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['files'],
      description:
        " Gets a file's metadata or content by ID. If you provide the URL parameter `alt=media`, then the response includes the file contents in the response body. Downloading content with `alt=media` only works if the file is stored in Drive. To download Google Docs, Sheets, and Slides use [`files.export`](/drive/api/reference/rest/v3/files/export) instead. For more information, see [Download & export files](/drive/api/guides/manage-downloads).",
      operationId: 'drive.files.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesDeleteParams,
    query: FilesModel.driveFilesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['files'],
      description:
        'Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive, the user must be an `organizer` on the parent folder. If the target is a folder, all descendants owned by the user are also deleted.',
      operationId: 'drive.files.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .patch('/files/:fileId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesUpdateParams,
    query: FilesModel.driveFilesUpdateQuery,
    body: 'File',
    response: { 200: 'File' },
    detail: {
      tags: ['files'],
      description:
        " Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might be changed automatically, such as `modifiedDate`. This method supports patch semantics. This method supports an */upload* URI and accepts uploaded media with the following characteristics: - *Maximum file size:* 5,120 GB - *Accepted Media MIME types:*`*/*` Note: Specify a valid MIME type, rather than the literal `*/*` value. The literal `*/*` is only used to indicate that any valid MIME type can be uploaded. For more information on uploading files, see [Upload file data](/drive/api/guides/manage-uploads).",
      operationId: 'drive.files.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.scripts'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.scripts'],
        },
      ],
    },
  })
  .get('/files/:fileId/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveCommentsListParams,
    query: FilesModel.driveCommentsListQuery,
    response: { 200: 'CommentList' },
    detail: {
      tags: ['comments'],
      description: "Lists a file's comments.",
      operationId: 'drive.comments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/files/:fileId/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveCommentsCreateParams,
    query: FilesModel.driveCommentsCreateQuery,
    body: 'Comment',
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Creates a comment on a file.',
      operationId: 'drive.comments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/:fileId/comments/:commentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveCommentsGetParams,
    query: FilesModel.driveCommentsGetQuery,
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Gets a comment by ID.',
      operationId: 'drive.comments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/files/:fileId/comments/:commentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveCommentsDeleteParams,
    query: FilesModel.driveCommentsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      description: 'Deletes a comment.',
      operationId: 'drive.comments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .patch('/files/:fileId/comments/:commentId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveCommentsUpdateParams,
    query: FilesModel.driveCommentsUpdateQuery,
    body: 'Comment',
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Updates a comment with patch semantics.',
      operationId: 'drive.comments.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/:fileId/comments/:commentId/replies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRepliesListParams,
    query: FilesModel.driveRepliesListQuery,
    response: { 200: 'ReplyList' },
    detail: {
      tags: ['replies'],
      description: "Lists a comment's replies.",
      operationId: 'drive.replies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/files/:fileId/comments/:commentId/replies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRepliesCreateParams,
    query: FilesModel.driveRepliesCreateQuery,
    body: 'Reply',
    response: { 200: 'Reply' },
    detail: {
      tags: ['replies'],
      description: 'Creates a reply to a comment.',
      operationId: 'drive.replies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/:fileId/comments/:commentId/replies/:replyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRepliesGetParams,
    query: FilesModel.driveRepliesGetQuery,
    response: { 200: 'Reply' },
    detail: {
      tags: ['replies'],
      description: 'Gets a reply by ID.',
      operationId: 'drive.replies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/files/:fileId/comments/:commentId/replies/:replyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRepliesDeleteParams,
    query: FilesModel.driveRepliesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['replies'],
      description: 'Deletes a reply.',
      operationId: 'drive.replies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .patch('/files/:fileId/comments/:commentId/replies/:replyId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRepliesUpdateParams,
    query: FilesModel.driveRepliesUpdateQuery,
    body: 'Reply',
    response: { 200: 'Reply' },
    detail: {
      tags: ['replies'],
      description: 'Updates a reply with patch semantics.',
      operationId: 'drive.replies.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .post('/files/:fileId/copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesCopyParams,
    query: FilesModel.driveFilesCopyQuery,
    body: 'File',
    response: { 200: 'File' },
    detail: {
      tags: ['files'],
      description:
        'Creates a copy of a file and applies any requested updates with patch semantics.',
      operationId: 'drive.files.copy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
      ],
    },
  })
  .get('/files/:fileId/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesExportParams,
    query: FilesModel.driveFilesExportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['files'],
      description:
        'Exports a Google Workspace document to the requested MIME type and returns exported byte content. Note that the exported content is limited to 10MB.',
      operationId: 'drive.files.export',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .get('/files/:fileId/listLabels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesListLabelsParams,
    query: FilesModel.driveFilesListLabelsQuery,
    response: { 200: 'LabelList' },
    detail: {
      tags: ['files'],
      description: 'Lists the labels on a file.',
      operationId: 'drive.files.listLabels',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/files/:fileId/modifyLabels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesModifyLabelsParams,
    query: FilesModel.driveFilesModifyLabelsQuery,
    body: 'ModifyLabelsRequest',
    response: { 200: 'ModifyLabelsResponse' },
    detail: {
      tags: ['files'],
      description:
        'Modifies the set of labels applied to a file. Returns a list of the labels that were added or modified.',
      operationId: 'drive.files.modifyLabels',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
      ],
    },
  })
  .get('/files/:fileId/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.drivePermissionsListParams,
    query: FilesModel.drivePermissionsListQuery,
    response: { 200: 'PermissionList' },
    detail: {
      tags: ['permissions'],
      description: "Lists a file's or shared drive's permissions.",
      operationId: 'drive.permissions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/files/:fileId/permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.drivePermissionsCreateParams,
    query: FilesModel.drivePermissionsCreateQuery,
    body: 'Permission',
    response: { 200: 'Permission' },
    detail: {
      tags: ['permissions'],
      description:
        'Creates a permission for a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      operationId: 'drive.permissions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/:fileId/permissions/:permissionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.drivePermissionsGetParams,
    query: FilesModel.drivePermissionsGetQuery,
    response: { 200: 'Permission' },
    detail: {
      tags: ['permissions'],
      description: 'Gets a permission by ID.',
      operationId: 'drive.permissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/files/:fileId/permissions/:permissionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.drivePermissionsDeleteParams,
    query: FilesModel.drivePermissionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['permissions'],
      description:
        'Deletes a permission. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      operationId: 'drive.permissions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .patch('/files/:fileId/permissions/:permissionId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.drivePermissionsUpdateParams,
    query: FilesModel.drivePermissionsUpdateQuery,
    body: 'Permission',
    response: { 200: 'Permission' },
    detail: {
      tags: ['permissions'],
      description:
        'Updates a permission with patch semantics. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.',
      operationId: 'drive.permissions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .get('/files/:fileId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRevisionsListParams,
    query: FilesModel.driveRevisionsListQuery,
    response: { 200: 'RevisionList' },
    detail: {
      tags: ['revisions'],
      description: "Lists a file's revisions.",
      operationId: 'drive.revisions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .get('/files/:fileId/revisions/:revisionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRevisionsGetParams,
    query: FilesModel.driveRevisionsGetQuery,
    response: { 200: 'Revision' },
    detail: {
      tags: ['revisions'],
      description: "Gets a revision's metadata or content by ID.",
      operationId: 'drive.revisions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/files/:fileId/revisions/:revisionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRevisionsDeleteParams,
    query: FilesModel.driveRevisionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['revisions'],
      description:
        "Permanently deletes a file version. You can only delete revisions for files with binary content in Google Drive, like images or videos. Revisions for other files, like Google Docs or Sheets, and the last remaining file version can't be deleted.",
      operationId: 'drive.revisions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .patch('/files/:fileId/revisions/:revisionId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveRevisionsUpdateParams,
    query: FilesModel.driveRevisionsUpdateQuery,
    body: 'Revision',
    response: { 200: 'Revision' },
    detail: {
      tags: ['revisions'],
      description: 'Updates a revision with patch semantics.',
      operationId: 'drive.revisions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
      ],
    },
  })
  .post('/files/:fileId/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.driveFilesWatchParams,
    query: FilesModel.driveFilesWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['files'],
      description: 'Subscribes to changes to a file.',
      operationId: 'drive.files.watch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
