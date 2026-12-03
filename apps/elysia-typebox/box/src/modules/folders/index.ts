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
  FileSchema,
  FileBaseSchema,
  FileFullSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderFullSchema,
  FolderMiniSchema,
  GroupBaseSchema,
  GroupMiniSchema,
  ItemSchema,
  ItemsSchema,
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
  TermsOfServiceBaseSchema,
  TrashFolderSchema,
  TrashFolderRestoredSchema,
  UserBaseSchema,
  UserCollaborationsSchema,
  UserMiniSchema,
  WatermarkSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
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
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileFull: FileFullSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderFull: FolderFullSchema,
    FolderMini: FolderMiniSchema,
    GroupBase: GroupBaseSchema,
    GroupMini: GroupMiniSchema,
    Item: ItemSchema,
    Items: ItemsSchema,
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
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    TrashFolder: TrashFolderSchema,
    TrashFolderRestored: TrashFolderRestoredSchema,
    UserBase: UserBaseSchema,
    UserCollaborations: UserCollaborationsSchema,
    UserMini: UserMiniSchema,
    Watermark: WatermarkSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/folders/:folder_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_idParams,
    query: FoldersModel.get_folders_idQuery,
    headers: FoldersModel.get_folders_idHeaders,
    response: {
      200: 'FolderFull',
      304: t.Void(),
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Get folder information',
      description:
        'Retrieves details for a folder, including the first 100 entries\nin the folder.\n\nPassing `sort`, `direction`, `offset`, and `limit`\nparameters in query allows you to manage the\nlist of returned\n[folder items](https://developer.box.com/reference/resources/folder--full#param-item-collection).\n\nTo fetch more items within the folder, use the\n[Get items in a folder](https://developer.box.com/reference/get-folders-id-items) endpoint.',
      operationId: 'get_folders_id',
    },
  })
  .put('/folders/:folder_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.put_folders_idParams,
    query: FoldersModel.put_folders_idQuery,
    headers: FoldersModel.put_folders_idHeaders,
    body: FoldersModel.put_folders_idBody,
    response: {
      200: 'FolderFull',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      412: 'ClientError',
      503: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Update folder',
      description:
        'Updates a folder. This can be also be used to move the folder,\ncreate shared links, update collaborations, and more.',
      operationId: 'put_folders_id',
    },
  })
  .post('/folders/:folder_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.post_folders_idParams,
    query: FoldersModel.post_folders_idQuery,
    body: FoldersModel.post_folders_idBody,
    response: {
      201: 'TrashFolderRestored',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Trashed folders'],
      summary: 'Restore folder',
      description:
        'Restores a folder that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the folder to in case the\noriginal folder has been deleted.\n\nDuring this operation, part of the file tree will be locked, mainly\nthe source folder and all of its descendants, as well as the destination\nfolder.\n\nFor the duration of the operation, no other move, copy, delete, or restore\noperation can performed on any of the locked folders.',
      operationId: 'post_folders_id',
    },
  })
  .delete('/folders/:folder_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.delete_folders_idParams,
    query: FoldersModel.delete_folders_idQuery,
    headers: FoldersModel.delete_folders_idHeaders,
    response: {
      204: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      412: 'ClientError',
      503: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Delete folder',
      description: 'Deletes a folder, either permanently or by moving it to\nthe trash.',
      operationId: 'delete_folders_id',
    },
  })
  .get('/folders/:folder_id/app_item_associations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_app_item_associationsParams,
    query: FoldersModel.get_folders_id_app_item_associationsQuery,
    response: { 200: 'AppItemAssociations', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['App item associations'],
      summary: 'List folder app item associations',
      description:
        '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the folder is associated with. This includes app items\nassociated with ancestors of the folder. Assuming the context user has access\nto the folder, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
      operationId: 'get_folders_id_app_item_associations',
    },
  })
  .get('/folders/:folder_id/items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_itemsParams,
    query: FoldersModel.get_folders_id_itemsQuery,
    headers: FoldersModel.get_folders_id_itemsHeaders,
    response: {
      200: 'Items',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'List items in folder',
      description:
        'Retrieves a page of items in a folder. These items can be files,\nfolders, and web links.\n\nTo request more information about the folder itself, like its size,\nuse the [Get a folder](https://developer.box.com/reference/get-folders-id) endpoint instead.',
      operationId: 'get_folders_id_items',
    },
  })
  .post('/folders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.post_foldersQuery,
    body: FoldersModel.post_foldersBody,
    response: {
      201: 'FolderFull',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Create folder',
      description: 'Creates a new empty folder within the specified parent folder.',
      operationId: 'post_folders',
    },
  })
  .post('/folders/:folder_id/copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.post_folders_id_copyParams,
    query: FoldersModel.post_folders_id_copyQuery,
    body: FoldersModel.post_folders_id_copyBody,
    response: {
      201: 'FolderFull',
      304: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Copy folder',
      description:
        'Creates a copy of a folder within a destination folder.\n\nThe original folder will not be changed.',
      operationId: 'post_folders_id_copy',
    },
  })
  .get('/folders/:folder_id/collaborations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_collaborationsParams,
    query: FoldersModel.get_folders_id_collaborationsQuery,
    response: { 200: 'Collaborations', default: 'ClientError' },
    detail: {
      tags: ['Collaborations (List)'],
      summary: 'List folder collaborations',
      description:
        'Retrieves a list of pending and active collaborations for a\nfolder. This returns all the users that have access to the folder\nor have been invited to the folder.',
      operationId: 'get_folders_id_collaborations',
    },
  })
  .get('/folders/:folder_id/trash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_trashParams,
    query: FoldersModel.get_folders_id_trashQuery,
    response: { 200: 'TrashFolder', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed folders'],
      summary: 'Get trashed folder',
      description:
        'Retrieves a folder that has been moved to the trash.\n\nPlease note that only if the folder itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
      operationId: 'get_folders_id_trash',
    },
  })
  .delete('/folders/:folder_id/trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.delete_folders_id_trashParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed folders'],
      summary: 'Permanently remove folder',
      description:
        'Permanently deletes a folder that is in the trash.\nThis action cannot be undone.',
      operationId: 'delete_folders_id_trash',
    },
  })
  .get('/folders/:folder_id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_metadataParams,
    query: FoldersModel.get_folders_id_metadataQuery,
    response: { 200: 'Metadatas', 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata instances (Folders)'],
      summary: 'List metadata instances on folder',
      description:
        'Retrieves all metadata for a given folder. This can not be used on the root\nfolder with ID `0`.',
      operationId: 'get_folders_id_metadata',
    },
  })
  .get(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FoldersModel.getFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        200: 'Classification',
        403: 'ClientError',
        404: 'ClientError',
        405: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on folders'],
        summary: 'Get classification on folder',
        description:
          'Retrieves the classification metadata instance that\nhas been applied to a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'get_folders_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .put(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FoldersModel.putFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        200: 'Classification',
        400: 'ClientError',
        500: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on folders'],
        summary: 'Update classification on folder',
        description:
          'Updates a classification on a folder.\n\nThe classification can only be updated if a classification has already been\napplied to the folder before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
        operationId: 'put_folders_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .post(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: FoldersModel.postFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      body: FoldersModel.postFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoBody,
      response: {
        201: 'Classification',
        400: 'ClientError',
        404: 'ClientError',
        409: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on folders'],
        summary: 'Add classification to folder',
        description:
          'Adds a classification to a folder by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'post_folders_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .delete(
    '/folders/:folder_id/metadata/enterprise/securityClassification-6VMVochwUWo',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: FoldersModel.deleteFoldersIdMetadataEnterpriseSecurityClassification6VMVochwUWoParams,
      response: {
        204: t.Void(),
        400: 'ClientError',
        404: 'ClientError',
        405: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Classifications on folders'],
        summary: 'Remove classification from folder',
        description:
          'Removes any classifications from a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
        operationId: 'delete_folders_id_metadata_enterprise_securityClassification-6VMVochwUWo',
      },
    },
  )
  .get('/folders/:folder_id/metadata/:scope/:template_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_metadata_id_idParams,
    response: {
      201: 'MetadataFull',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Folders)'],
      summary: 'Get metadata instance on folder',
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfolder. This can not be used on the root folder with ID `0`.',
      operationId: 'get_folders_id_metadata_id_id',
    },
  })
  .put('/folders/:folder_id/metadata/:scope/:template_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.put_folders_id_metadata_id_idParams,
    response: {
      200: 'MetadataFull',
      400: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Folders)'],
      summary: 'Update metadata instance on folder',
      description:
        'Updates a piece of metadata on a folder.\n\nThe metadata instance can only be updated if the template has already been\napplied to the folder before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      operationId: 'put_folders_id_metadata_id_id',
    },
  })
  .post('/folders/:folder_id/metadata/:scope/:template_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.post_folders_id_metadata_id_idParams,
    body: FoldersModel.post_folders_id_metadata_id_idBody,
    response: {
      201: 'MetadataFull',
      400: 'MetadataError',
      404: 'ClientError',
      409: 'MetadataError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Folders)'],
      summary: 'Create metadata instance on folder',
      description:
        'Applies an instance of a metadata template to a folder.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.\n\nTo display the metadata template in the Box web app the enterprise needs to be\nconfigured to enable **Cascading Folder Level Metadata** for the user in the\nadmin console.',
      operationId: 'post_folders_id_metadata_id_id',
    },
  })
  .delete('/folders/:folder_id/metadata/:scope/:template_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.delete_folders_id_metadata_id_idParams,
    response: {
      204: t.Void(),
      400: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata instances (Folders)'],
      summary: 'Remove metadata instance from folder',
      description: 'Deletes a piece of folder metadata.',
      operationId: 'delete_folders_id_metadata_id_id',
    },
  })
  .get('/folders/trash/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.get_folders_trash_itemsQuery,
    response: { 200: 'Items', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed items'],
      summary: 'List trashed items',
      description:
        'Retrieves the files and folders that have been moved\nto the trash.\n\nAny attribute in the full files or folders objects can be passed\nin with the `fields` parameter to retrieve those specific\nattributes that are not returned by default.\n\nThis endpoint defaults to use offset-based pagination, yet also supports\nmarker-based pagination using the `marker` parameter.  \n\nThe number of entries returned may be less than `total_count`. For example, if a user deletes items from a shared folder and is later removed as a collaborator, those deleted items will no longer appear in this endpoint’s results, even though they are still included in `total_count`.',
      operationId: 'get_folders_trash_items',
    },
  })
  .get('/folders/:folder_id/watermark', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.get_folders_id_watermarkParams,
    response: { 200: 'Watermark', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Folders)'],
      summary: 'Get watermark for folder',
      description: 'Retrieve the watermark for a folder.',
      operationId: 'get_folders_id_watermark',
    },
  })
  .put('/folders/:folder_id/watermark', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.put_folders_id_watermarkParams,
    body: FoldersModel.put_folders_id_watermarkBody,
    response: { 200: 'Watermark', 201: 'Watermark', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Folders)'],
      summary: 'Apply watermark to folder',
      description: 'Applies or update a watermark on a folder.',
      operationId: 'put_folders_id_watermark',
    },
  })
  .delete('/folders/:folder_id/watermark', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.delete_folders_id_watermarkParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Watermarks (Folders)'],
      summary: 'Remove watermark from folder',
      description: 'Removes the watermark from a folder.',
      operationId: 'delete_folders_id_watermark',
    },
  })
