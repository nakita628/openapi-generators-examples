import { Elysia, t } from 'elysia'
import {
  AccessModeSchema,
  AccountSchema,
  AccountAttributesSchema,
  BrandingSettingsSchema,
  EmptyResponseSchema,
  ErrorSchema,
  NotificationSchema,
  NotificationAttributesSchema,
  NotificationRecipientSchema,
  PlanDetailsSchema,
  PreviewFileSchema,
  PreviewFileResponseSchema,
  QuotaSchema,
  ResourceSchema,
  ResourceAttributesSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceDeleteSchema,
  ResourceMultiResponseSchema,
  ResourceResponseSchema,
  ShareSchema,
  ShareAttributesSchema,
  ShareMessageSchema,
  ShareRecipientSchema,
  UserSchema,
  UserAttributesSchema,
  UserPermissionsSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    AccessMode: AccessModeSchema,
    Account: AccountSchema,
    AccountAttributes: AccountAttributesSchema,
    BrandingSettings: BrandingSettingsSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    Notification: NotificationSchema,
    NotificationAttributes: NotificationAttributesSchema,
    NotificationRecipient: NotificationRecipientSchema,
    PlanDetails: PlanDetailsSchema,
    PreviewFile: PreviewFileSchema,
    PreviewFileResponse: PreviewFileResponseSchema,
    Quota: QuotaSchema,
    Resource: ResourceSchema,
    ResourceAttributes: ResourceAttributesSchema,
    ResourceCollectionResponse: ResourceCollectionResponseSchema,
    ResourceCopyMove: ResourceCopyMoveSchema,
    ResourceDelete: ResourceDeleteSchema,
    ResourceMultiResponse: ResourceMultiResponseSchema,
    ResourceResponse: ResourceResponseSchema,
    Share: ShareSchema,
    ShareAttributes: ShareAttributesSchema,
    ShareMessage: ShareMessageSchema,
    ShareRecipient: ShareRecipientSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserPermissions: UserPermissionsSchema,
  })
  .get('/resources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourceInfoQuery,
    headers: ResourcesModel.getResourceInfoHeaders,
    response: { 200: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Get Resource Properties',
      description:
        'Returns details for specified file/folder id or hash, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
      operationId: 'getResourceInfo',
    },
  })
  .post('/resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.addFolderHeaders,
    body: ResourcesModel.addFolderBody,
    response: { 201: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Create a folder',
      description:
        'Create a new empty folder at the specified path. New files can be uploaded via the [/resources/upload](#operation/uploadFile) endpoint.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'addFolder',
    },
  })
  .delete('/resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.deleteResourcesHeaders,
    body: ResourcesModel.deleteResourcesBody,
    response: { 200: 'EmptyResponse', 207: 'ResourceMultiResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Resources',
      description:
        'Delete multiple file or folder resourcess. Deleting a folder resource will also delete any resources in that folder.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- It is not possible to un-delete a deleted resource.\n',
      operationId: 'deleteResources',
    },
  })
  .post('/resources/compress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.compressFilesHeaders,
    body: ResourcesModel.compressFilesBody,
    response: { 201: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Compress resources',
      description:
        'Create a zip archive containing the files from given set of paths. Note that this can be a very slow operation if you have indicated many files should be included in the archive.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'compressFiles',
    },
  })
  .post('/resources/copy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.copyResourcesHeaders,
    body: ResourcesModel.copyResourcesBody,
    response: { 200: 'ResourceCopyMove', 207: 'ResourceMultiResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Copy resources',
      description:
        'Copies a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be copied to the \nroot of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'copyResources',
    },
  })
  .get('/resources/download', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.downloadQuery,
    headers: ResourcesModel.downloadHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Resources'],
      summary: 'Download a file',
      description:
        'Downloads a file from the server. Whenever more than one file is being downloaded, the file are first zipped into  a single file before the download starts, and the resulting zip file is named to match the `downloadArchiveName` parameter.\n\n**NOTE**: Downloading many files at once  may result in a long delay before the API will return a response. You may need to override default timeout values in your API client, or download files individually.',
      operationId: 'download',
    },
  })
  .post('/resources/extract', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.extractFilesHeaders,
    body: ResourcesModel.extractFilesBody,
    response: { 201: 'ResourceCollectionResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Extract resources',
      description:
        'Extract the contents of a zip archive to a specified directory. Note that this can be a very slow operation.\n\n**Notes:**\n- You must have  [modify permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to do this.\n',
      operationId: 'extractFiles',
    },
  })
  .get('/resources/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.listResourcesQuery,
    headers: ResourcesModel.listResourcesHeaders,
    response: { 200: 'ResourceCollectionResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Get a list of all resources',
      description:
        'Returns a list of files and folders in the account. Use the `resource` query parameter to indicate the folder you wish to search in (which can be /). \n\n**Searching for Files and Folders**\n\nUsing the `name` parameter triggers search mode, which will search the entire directory structure under the provided `resource` for files or folders with names matching the provided `name`. This supports wildcard matching such as:\n\n- \\*Report\\* would find any files or folders with "Report" in the name.\n- Data\\_202?-09-30.xlsx would match items such as "Data\\_2020-09-30.xlsx", "DATA\\_2021-09-30.xlsx", "data\\_2022-09-30.xlsx" etc.\n- sales\\* would find any files or folders starting with the word "Sales"\n- \\*.csv would locate any files ending in ".csv"\n- \\* matches everything within the directory tree starting at your given `resource`\n\nThe search is not case-sensitive. Searching for Clients\\* or clients\\* or CLIENTS\\*, etc. will provide identical results\n\nIf you are using the `name` parameter to run a search, the `type` parameter will be ignored by the server.',
      operationId: 'listResources',
    },
  })
  .get('/resources/list/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.listResourceContentsParams,
    query: ResourcesModel.listResourceContentsQuery,
    headers: ResourcesModel.listResourceContentsHeaders,
    response: { 200: 'ResourceCollectionResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'List contents of folder',
      description:
        "Returns a list of files/folders for the parent resource ID. \n\nYou can use this API call to get information about all files and folders at a specified path. By default, the API returns basic metadata on each file/folder. An optional `include` parameter forces the return of additional metadata. As with all API calls, the path should be the full path relative to the user's home directory (e.g. **/myfiles/some_folder**).\n\n**Notes:**\n- Authenticated user should have list permission.\n",
      operationId: 'listResourceContents',
    },
  })
  .post('/resources/move', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResourcesModel.moveResourcesHeaders,
    body: ResourcesModel.moveResourcesBody,
    response: { 200: 'ResourceCopyMove', 207: 'ResourceMultiResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Move resources',
      description:
        'Moves a set of exisiting files/folders (provided by an array `resources`) to the requested `parentResource` in your account.\nIn the `resources` array, you may specify paths pointing files/folders throughout the account, but everything will be moved to the root of the `parentResource`.\n\n**Notes:**\n- Authenticated user should have modify permission.\n',
      operationId: 'moveResources',
    },
  })
  .get('/resources/preview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getPreviewImageQuery,
    headers: ResourcesModel.getPreviewImageHeaders,
    response: { 200: 'PreviewFileResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Preview a file',
      description:
        "Returns a resized image of the specified document for supported file types.\n\nImage data returned is encoded in base64 format and can be viewed using the `<img>` element. \n\n```<img src='data:image/jpeg;base64' + meta.image/>```\n\n**Notes:**\n- Supported files types are `'jpg'`, `'jpeg'`, `'gif'`, `'png'`, `'bmp'`, `'pdf'`, `'psd'`, `'doc'`\n",
      operationId: 'getPreviewImage',
    },
  })
  .post('/resources/upload', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.uploadFileQuery,
    headers: ResourcesModel.uploadFileHeaders,
    body: ResourcesModel.uploadFileBody,
    response: { 201: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Upload a file',
      description:
        'Uploads a file to a specified path, with optional support for resuming a partially uploaded existing file.\n',
      operationId: 'uploadFile',
    },
  })
  .get('/resources/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourceInfoByIdParams,
    query: ResourcesModel.getResourceInfoByIdQuery,
    headers: ResourcesModel.getResourceInfoByIdHeaders,
    response: { 200: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Get resource metadata',
      description:
        'Returns metadata for specified file/folder path, including upload date, size and type. For the full list of returned properties, see the response syntax, below.\n\n**Notes:**\n- Authenticated user should have list permission.\n',
      operationId: 'getResourceInfoById',
    },
  })
  .delete('/resources/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.deleteResourceByIdParams,
    headers: ResourcesModel.deleteResourceByIdHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Delete a Resource',
      description:
        'Delete a single file or folder resource. Deleting a folder will also delete all of the contents.\n\n**Notes:**\n- Authenticated user should have [delete permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions).\n- There is no way to un-delete a deleted resource.\n',
      operationId: 'deleteResourceById',
    },
  })
  .patch('/resources/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.updateResourceByIdParams,
    headers: ResourcesModel.updateResourceByIdHeaders,
    body: ResourcesModel.updateResourceByIdBody,
    response: { 200: 'ResourceResponse' },
    detail: {
      tags: ['Resources'],
      summary: 'Rename a resource.',
      description:
        'Update the specified file or folder resource record\'s "name" parameter. The resource is identified by the numeric resource ID that is passed in as the last segment of the URI.\n',
      operationId: 'updateResourceById',
    },
  })
