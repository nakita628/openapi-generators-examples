import { Elysia, t } from 'elysia'
import {
  AppItemSchema,
  AppItemAssociatedItemSchema,
  AppItemAssociationSchema,
  AppItemAssociationsSchema,
  ClassificationSchema,
  ClientErrorSchema,
  CollaborationSchema,
  CollaborationAccessGranteeSchema,
  CollaborationItemSchema,
  CollaborationsSchema,
  CollectionSchema,
  CommentSchema,
  CommentBaseSchema,
  CommentFullSchema,
  CommentsSchema,
  ConflictErrorSchema,
  FileSchema,
  FileBaseSchema,
  FileFullSchema,
  FileMiniSchema,
  FileConflictSchema,
  FileVersionSchema,
  FileVersionBaseSchema,
  FileVersionFullSchema,
  FileVersionMiniSchema,
  FileVersionsSchema,
  FilesSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  GroupBaseSchema,
  GroupMiniSchema,
  KeywordSkillCardSchema,
  MetadataSchema,
  MetadataBaseSchema,
  MetadataFullSchema,
  MetadataErrorSchema,
  MetadatasSchema,
  ResourceSchema,
  ResourceScopeSchema,
  SharedLinkOtpAllowlistEntrySchema,
  SharedLinkOtpAllowlistEntryWritableSchema,
  SharedLinkOtpWritableSchema,
  SharedLinkOtpWritableAllowlistSchema,
  SharedLinkOtpWritableNoneSchema,
  SharedLinkOtpWritableOpenSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  StatusSkillCardSchema,
  TaskSchema,
  TaskAssignmentSchema,
  TaskAssignmentsSchema,
  TasksSchema,
  TermsOfServiceBaseSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
  TrashFileSchema,
  TrashFileRestoredSchema,
  UploadPartSchema,
  UploadPartMiniSchema,
  UploadPartPlanSchema,
  UploadPartPlanHitSchema,
  UploadPartsSchema,
  UploadSessionSchema,
  UploadSessionPlanRequestSchema,
  UploadSessionPlanResponseSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  UserBaseSchema,
  UserCollaborationsSchema,
  UserMiniSchema,
  WatermarkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    AppItem: AppItemSchema,
    AppItemAssociatedItem: AppItemAssociatedItemSchema,
    AppItemAssociation: AppItemAssociationSchema,
    AppItemAssociations: AppItemAssociationsSchema,
    Classification: ClassificationSchema,
    ClientError: ClientErrorSchema,
    Collaboration: CollaborationSchema,
    CollaborationAccessGrantee: CollaborationAccessGranteeSchema,
    CollaborationItem: CollaborationItemSchema,
    Collaborations: CollaborationsSchema,
    Collection: CollectionSchema,
    Comment: CommentSchema,
    CommentBase: CommentBaseSchema,
    CommentFull: CommentFullSchema,
    Comments: CommentsSchema,
    ConflictError: ConflictErrorSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileFull: FileFullSchema,
    FileMini: FileMiniSchema,
    FileConflict: FileConflictSchema,
    FileVersion: FileVersionSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionFull: FileVersionFullSchema,
    FileVersionMini: FileVersionMiniSchema,
    FileVersions: FileVersionsSchema,
    Files: FilesSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    GroupBase: GroupBaseSchema,
    GroupMini: GroupMiniSchema,
    KeywordSkillCard: KeywordSkillCardSchema,
    Metadata: MetadataSchema,
    MetadataBase: MetadataBaseSchema,
    MetadataFull: MetadataFullSchema,
    MetadataError: MetadataErrorSchema,
    Metadatas: MetadatasSchema,
    Resource: ResourceSchema,
    ResourceScope: ResourceScopeSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    SharedLinkOtpAllowlistEntryWritable: SharedLinkOtpAllowlistEntryWritableSchema,
    SharedLinkOtpWritable: SharedLinkOtpWritableSchema,
    SharedLinkOtpWritableAllowlist: SharedLinkOtpWritableAllowlistSchema,
    SharedLinkOtpWritableNone: SharedLinkOtpWritableNoneSchema,
    SharedLinkOtpWritableOpen: SharedLinkOtpWritableOpenSchema,
    SkillCard: SkillCardSchema,
    SkillCardsMetadata: SkillCardsMetadataSchema,
    StatusSkillCard: StatusSkillCardSchema,
    Task: TaskSchema,
    TaskAssignment: TaskAssignmentSchema,
    TaskAssignments: TaskAssignmentsSchema,
    Tasks: TasksSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    TimelineSkillCard: TimelineSkillCardSchema,
    TranscriptSkillCard: TranscriptSkillCardSchema,
    TrashFile: TrashFileSchema,
    TrashFileRestored: TrashFileRestoredSchema,
    UploadPart: UploadPartSchema,
    UploadPartMini: UploadPartMiniSchema,
    UploadPartPlan: UploadPartPlanSchema,
    UploadPartPlanHit: UploadPartPlanHitSchema,
    UploadParts: UploadPartsSchema,
    UploadSession: UploadSessionSchema,
    UploadSessionPlanRequest: UploadSessionPlanRequestSchema,
    UploadSessionPlanResponse: UploadSessionPlanResponseSchema,
    UploadUrl: UploadUrlSchema,
    UploadedPart: UploadedPartSchema,
    UserBase: UserBaseSchema,
    UserCollaborations: UserCollaborationsSchema,
    UserMini: UserMiniSchema,
    Watermark: WatermarkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/files/:file_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_idParams,
    query: FilesModel.get_files_idQuery,
    headers: FilesModel.get_files_idHeaders,
    response: {
      200: 'FileFull',
      304: t.Void(),
      401: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      415: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Get file information',
      description: 'Retrieves the details about a file.',
      operationId: 'get_files_id',
    },
  })
  .put('/files/:file_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_idParams,
    query: FilesModel.put_files_idQuery,
    headers: FilesModel.put_files_idHeaders,
    body: FilesModel.put_files_idBody,
    response: {
      200: 'FileFull',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      412: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Update file',
      description:
        'Updates a file. This can be used to rename or move a file,\ncreate a shared link, or lock a file.',
      operationId: 'put_files_id',
    },
  })
  .post('/files/:file_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_idParams,
    query: FilesModel.post_files_idQuery,
    body: FilesModel.post_files_idBody,
    response: {
      201: 'TrashFileRestored',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Trashed files'],
      summary: 'Restore file',
      description:
        'Restores a file that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the file to in case the\noriginal folder has been deleted.',
      operationId: 'post_files_id',
    },
  })
  .delete('/files/:file_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_idParams,
    headers: FilesModel.delete_files_idHeaders,
    response: {
      204: t.Void(),
      401: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      412: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Delete file',
      description:
        'Deletes a file, either permanently or by moving it to\nthe trash.\n\nThe enterprise settings determine whether the item will\nbe permanently deleted from Box or moved to the trash.',
      operationId: 'delete_files_id',
    },
  })
  .get('/files/:file_id/app_item_associations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_app_item_associationsParams,
    query: FilesModel.get_files_id_app_item_associationsQuery,
    response: { 200: 'AppItemAssociations', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['App item associations'],
      summary: 'List file app item associations',
      description:
        '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the file is associated with. This includes app items\nassociated with ancestors of the file. Assuming the context user has access\nto the file, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
      operationId: 'get_files_id_app_item_associations',
    },
  })
  .get('/files/:file_id/content', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_contentParams,
    query: FilesModel.get_files_id_contentQuery,
    headers: FilesModel.get_files_id_contentHeaders,
    response: { 200: t.Void(), 202: t.Void(), 302: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Downloads'],
      summary: 'Download file',
      description: 'Returns the contents of a file in binary format.',
      operationId: 'get_files_id_content',
    },
  })
  .post('/files/:file_id/content', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_contentParams,
    query: FilesModel.post_files_id_contentQuery,
    headers: FilesModel.post_files_id_contentHeaders,
    body: FilesModel.post_files_id_contentBody,
    response: { 200: 'Files', 412: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Uploads'],
      summary: 'Upload file version',
      description:
        "Update a file's content. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.",
      operationId: 'post_files_id_content',
    },
  })
  .post('/files/content', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: FilesModel.post_files_contentQuery,
    headers: FilesModel.post_files_contentHeaders,
    body: FilesModel.post_files_contentBody,
    response: {
      201: 'Files',
      400: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Upload file',
      description:
        'Uploads a small file to Box. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.',
      operationId: 'post_files_content',
    },
  })
  .options('/files/content', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.options_files_contentBody,
    response: { 200: 'UploadUrl', 409: 'ConflictError', default: 'ClientError' },
    detail: {
      tags: ['Files'],
      summary: 'Preflight check before upload',
      description:
        'Performs a check to verify that a file will be accepted by Box\nbefore you upload the entire file.',
      operationId: 'options_files_content',
    },
  })
  .post('/files/upload_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.post_files_upload_sessionsBody,
    response: {
      201: 'UploadSession',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Create upload session',
      description: 'Creates an upload session for a new file.',
      operationId: 'post_files_upload_sessions',
    },
  })
  .post('/files/:file_id/upload_sessions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_upload_sessionsParams,
    body: FilesModel.post_files_id_upload_sessionsBody,
    response: { 201: 'UploadSession', 409: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Create upload session for existing file',
      description: 'Creates an upload session for an existing file.',
      operationId: 'post_files_id_upload_sessions',
    },
  })
  .get('/files/upload_sessions/:upload_session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_upload_sessions_idParams,
    response: { 200: 'UploadSession', default: 'ClientError' },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Get upload session',
      description:
        'Return information about an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions) endpoint.',
      operationId: 'get_files_upload_sessions_id',
    },
  })
  .put('/files/upload_sessions/:upload_session_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_upload_sessions_idParams,
    headers: FilesModel.put_files_upload_sessions_idHeaders,
    body: FilesModel.put_files_upload_sessions_idBody,
    response: {
      200: 'UploadedPart',
      409: 'ClientError',
      412: 'ClientError',
      416: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Upload part of file',
      description:
        'Uploads a chunk of a file for an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      operationId: 'put_files_upload_sessions_id',
    },
  })
  .delete('/files/upload_sessions/:upload_session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_upload_sessions_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Remove upload session',
      description:
        'Abort an upload session and discard all data uploaded.\n\nThis cannot be reversed.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      operationId: 'delete_files_upload_sessions_id',
    },
  })
  .get('/files/upload_sessions/:upload_session_id/parts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_upload_sessions_id_partsParams,
    query: FilesModel.get_files_upload_sessions_id_partsQuery,
    response: { 200: 'UploadParts', default: 'ClientError' },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'List parts',
      description:
        'Return a list of the chunks uploaded to the upload session so far.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      operationId: 'get_files_upload_sessions_id_parts',
    },
  })
  .post('/files/upload_sessions/:upload_session_id/plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_upload_sessions_id_planParams,
    body: 'UploadSessionPlanRequest',
    response: { 200: 'UploadSessionPlanResponse', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Plan upload session',
      description:
        'Plan an upload session by checking which parts already exist on the server.\nThis endpoint allows clients to optimize uploads by skipping parts that\nhave already been uploaded (cache hits) and only uploading missing parts.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      operationId: 'post_files_upload_sessions_id_plan',
    },
  })
  .post('/files/upload_sessions/:upload_session_id/commit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_upload_sessions_id_commitParams,
    headers: FilesModel.post_files_upload_sessions_id_commitHeaders,
    body: FilesModel.post_files_upload_sessions_id_commitBody,
    response: {
      201: 'Files',
      202: t.Void(),
      400: 'ClientError',
      409: 'ClientError',
      412: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Uploads (Chunked)'],
      summary: 'Commit upload session',
      description:
        'Close an upload session and create a file from the uploaded chunks.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      operationId: 'post_files_upload_sessions_id_commit',
    },
  })
  .post('/files/:file_id/copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_copyParams,
    query: FilesModel.post_files_id_copyQuery,
    body: FilesModel.post_files_id_copyBody,
    response: {
      201: 'FileFull',
      304: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Copy file',
      description: 'Creates a copy of a file.',
      operationId: 'post_files_id_copy',
    },
  })
  .get('/files/:file_id/thumbnail.:extension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_thumbnail_idParams,
    query: FilesModel.get_files_id_thumbnail_idQuery,
    response: {
      200: t.Void(),
      202: t.Void(),
      302: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Get file thumbnail',
      description:
        'Retrieves a thumbnail, or smaller image representation, of a file.\n\nSizes of `32x32`,`64x64`, `128x128`, and `256x256` can be returned in\nthe `.png` format and sizes of `32x32`, `160x160`, and `320x320`\ncan be returned in the `.jpg` format.\n\nThumbnails can be generated for the image and video file formats listed\n[found on our community site][1].\n\n[1]: https://community.box.com/t5/Migrating-and-Previewing-Content/File-Types-and-Fonts-Supported-in-Box-Content-Preview/ta-p/327',
      operationId: 'get_files_id_thumbnail_id',
    },
  })
  .get('/files/:file_id/collaborations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_collaborationsParams,
    query: FilesModel.get_files_id_collaborationsQuery,
    response: { 200: 'Collaborations', default: 'ClientError' },
    detail: {
      tags: ['Collaborations (List)'],
      summary: 'List file collaborations',
      description:
        'Retrieves a list of pending and active collaborations for a\nfile. This returns all the users that have access to the file\nor have been invited to the file.',
      operationId: 'get_files_id_collaborations',
    },
  })
  .get('/files/:file_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_commentsParams,
    query: FilesModel.get_files_id_commentsQuery,
    response: { 200: 'Comments', default: 'ClientError' },
    detail: {
      tags: ['Comments'],
      summary: 'List file comments',
      description: 'Retrieves a list of comments for a file.',
      operationId: 'get_files_id_comments',
    },
  })
  .get('/files/:file_id/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_tasksParams,
    response: {
      200: 'Tasks',
      404: 'ClientError',
      405: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'List tasks on file',
      description:
        'Retrieves a list of all the tasks for a file. This\nendpoint does not support pagination.',
      operationId: 'get_files_id_tasks',
    },
  })
  .get('/files/:file_id/trash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_trashParams,
    query: FilesModel.get_files_id_trashQuery,
    response: { 200: 'TrashFile', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed files'],
      summary: 'Get trashed file',
      description:
        'Retrieves a file that has been moved to the trash.\n\nPlease note that only if the file itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
      operationId: 'get_files_id_trash',
    },
  })
  .delete('/files/:file_id/trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_id_trashParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed files'],
      summary: 'Permanently remove file',
      description:
        'Permanently deletes a file that is in the trash.\nThis action cannot be undone.',
      operationId: 'delete_files_id_trash',
    },
  })
  .get('/files/:file_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_versionsParams,
    query: FilesModel.get_files_id_versionsQuery,
    response: { 200: 'FileVersions', default: 'ClientError' },
    detail: {
      tags: ['File versions'],
      summary: 'List all file versions',
      description:
        'Retrieve a list of the past versions for a file.\n\nVersions are only tracked by Box users with premium accounts. To fetch the ID\nof the current version of a file, use the `GET /file/:id` API.',
      operationId: 'get_files_id_versions',
    },
  })
  .get('/files/:file_id/versions/:file_version_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_versions_idParams,
    query: FilesModel.get_files_id_versions_idQuery,
    response: { 200: 'FileVersionFull', default: 'ClientError' },
    detail: {
      tags: ['File versions'],
      summary: 'Get file version',
      description:
        'Retrieve a specific version of a file.\n\nVersions are only tracked for Box users with premium accounts.',
      operationId: 'get_files_id_versions_id',
    },
  })
  .put('/files/:file_id/versions/:file_version_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_id_versions_idParams,
    body: FilesModel.put_files_id_versions_idBody,
    response: { 200: 'FileVersionFull', default: 'ClientError' },
    detail: {
      tags: ['File versions'],
      summary: 'Restore file version',
      description:
        "Restores a specific version of a file after it was deleted.\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      operationId: 'put_files_id_versions_id',
    },
  })
  .delete('/files/:file_id/versions/:file_version_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_id_versions_idParams,
    headers: FilesModel.delete_files_id_versions_idHeaders,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['File versions'],
      summary: 'Remove file version',
      description:
        'Move a file version to the trash.\n\nVersions are only tracked for Box users with premium accounts.',
      operationId: 'delete_files_id_versions_id',
    },
  })
  .post('/files/:file_id/versions/current', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_versions_currentParams,
    query: FilesModel.post_files_id_versions_currentQuery,
    body: FilesModel.post_files_id_versions_currentBody,
    response: { 201: 'FileVersionFull', default: 'ClientError' },
    detail: {
      tags: ['File versions'],
      summary: 'Promote file version',
      description:
        "Promote a specific version of a file.\n\nIf previous versions exist, this method can be used to\npromote one of the older versions to the top of the version history.\n\nThis creates a new copy of the old version and puts it at the\ntop of the versions history. The file will have the exact same contents\nas the older version, with the same hash digest, `etag`, and\nname as the original.\n\nOther properties such as comments do not get updated to their\nformer values.\n\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      operationId: 'post_files_id_versions_current',
    },
  })
  .get('/files/:file_id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_metadataParams,
    query: FilesModel.get_files_id_metadataQuery,
    response: { 200: 'Metadatas', 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata instances (Files)'],
      summary: 'List metadata instances on file',
      description: 'Retrieves all metadata for a given file.',
      operationId: 'get_files_id_metadata',
    },
  })
  .get(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FilesModel.getFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        200: 'Classification',
        403: 'ClientError',
        404: 'ClientError',
        405: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on files'],
        summary: 'Get classification on file',
        description:
          'Retrieves the classification metadata instance that\nhas been applied to a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'get_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .put(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FilesModel.putFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        200: 'Classification',
        400: 'ClientError',
        500: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on files'],
        summary: 'Update classification on file',
        description:
          'Updates a classification on a file.\n\nThe classification can only be updated if a classification has already been\napplied to the file before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
        operationId: 'put_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .post(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: FilesModel.postFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      body: FilesModel.postFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoBody,
      response: {
        201: 'Classification',
        400: 'ClientError',
        404: 'ClientError',
        409: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on files'],
        summary: 'Add classification to file',
        description:
          'Adds a classification to a file by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'post_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .delete(
    '/files/:file_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FilesModel.deleteFilesIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        204: t.Void(),
        400: 'ClientError',
        404: 'ClientError',
        405: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on files'],
        summary: 'Remove classification from file',
        description:
          'Removes any classifications from a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'delete_files_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .get('/files/:file_id/metadata/:scope/:template_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_metadata_id_idParams,
    query: FilesModel.get_files_id_metadata_id_idQuery,
    response: {
      201: 'MetadataFull',
      400: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Files)'],
      summary: 'Get metadata instance on file',
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfile.',
      operationId: 'get_files_id_metadata_id_id',
    },
  })
  .put('/files/:file_id/metadata/:scope/:template_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_id_metadata_id_idParams,
    response: {
      200: 'MetadataFull',
      400: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Files)'],
      summary: 'Update metadata instance on file',
      description:
        'Updates a piece of metadata on a file.\n\nThe metadata instance can only be updated if the template has already been\napplied to the file before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      operationId: 'put_files_id_metadata_id_id',
    },
  })
  .post('/files/:file_id/metadata/:scope/:template_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_metadata_id_idParams,
    body: FilesModel.post_files_id_metadata_id_idBody,
    response: {
      201: 'MetadataFull',
      400: 'MetadataError',
      404: 'ClientError',
      409: 'MetadataError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Files)'],
      summary: 'Create metadata instance on file',
      description:
        'Applies an instance of a metadata template to a file.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.',
      operationId: 'post_files_id_metadata_id_id',
    },
  })
  .delete('/files/:file_id/metadata/:scope/:template_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_id_metadata_id_idParams,
    response: {
      204: t.Void(),
      400: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Files)'],
      summary: 'Remove metadata instance from file',
      description: 'Deletes a piece of file metadata.',
      operationId: 'delete_files_id_metadata_id_id',
    },
  })
  .get('/files/:file_id/metadata/global/boxSkillsCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_metadata_global_boxSkillsCardsParams,
    response: { 200: 'SkillCardsMetadata', default: 'ClientError' },
    detail: {
      tags: ['Skills'],
      summary: 'List Box Skill cards on file',
      description: 'List the Box Skills metadata cards that are attached to a file.',
      operationId: 'get_files_id_metadata_global_boxSkillsCards',
    },
  })
  .put('/files/:file_id/metadata/global/boxSkillsCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_id_metadata_global_boxSkillsCardsParams,
    response: { 200: 'SkillCardsMetadata', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Skills'],
      summary: 'Update Box Skill cards on file',
      description: 'Updates one or more Box Skills metadata cards to a file.',
      operationId: 'put_files_id_metadata_global_boxSkillsCards',
    },
  })
  .post('/files/:file_id/metadata/global/boxSkillsCards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.post_files_id_metadata_global_boxSkillsCardsParams,
    body: FilesModel.post_files_id_metadata_global_boxSkillsCardsBody,
    response: {
      201: 'SkillCardsMetadata',
      400: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Skills'],
      summary: 'Create Box Skill cards on file',
      description: 'Applies one or more Box Skills metadata cards to a file.',
      operationId: 'post_files_id_metadata_global_boxSkillsCards',
    },
  })
  .delete('/files/:file_id/metadata/global/boxSkillsCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_id_metadata_global_boxSkillsCardsParams,
    response: { 204: t.Void(), 404: 'ClientError', 405: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Skills'],
      summary: 'Remove Box Skill cards from file',
      description: 'Removes any Box Skills cards metadata from a file.',
      operationId: 'delete_files_id_metadata_global_boxSkillsCards',
    },
  })
  .get('/files/:file_id/watermark', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.get_files_id_watermarkParams,
    response: { 200: 'Watermark', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Files)'],
      summary: 'Get watermark on file',
      description: 'Retrieve the watermark for a file.',
      operationId: 'get_files_id_watermark',
    },
  })
  .put('/files/:file_id/watermark', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.put_files_id_watermarkParams,
    body: FilesModel.put_files_id_watermarkBody,
    response: { 200: 'Watermark', 201: 'Watermark', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Files)'],
      summary: 'Apply watermark to file',
      description: 'Applies or update a watermark on a file.',
      operationId: 'put_files_id_watermark',
    },
  })
  .delete('/files/:file_id/watermark', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.delete_files_id_watermarkParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Files)'],
      summary: 'Remove watermark from file',
      description: 'Removes the watermark from a file.',
      operationId: 'delete_files_id_watermark',
    },
  })
