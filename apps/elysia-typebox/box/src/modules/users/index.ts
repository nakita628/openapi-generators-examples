import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  EmailAliasSchema,
  EmailAliasesSchema,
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
  GroupMembershipSchema,
  GroupMembershipsSchema,
  ItemSchema,
  ItemsSchema,
  MetadataSchema,
  MetadataBaseSchema,
  MetadataFullSchema,
  ResourceSchema,
  ResourceScopeSchema,
  SessionTerminationMessageSchema,
  SharedLinkOtpAllowlistEntrySchema,
  TrackingCodeSchema,
  UserSchema,
  UserBaseSchema,
  UserFullSchema,
  UserMiniSchema,
  UserAvatarSchema,
  UsersSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    EmailAlias: EmailAliasSchema,
    EmailAliases: EmailAliasesSchema,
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
    GroupMembership: GroupMembershipSchema,
    GroupMemberships: GroupMembershipsSchema,
    Item: ItemSchema,
    Items: ItemsSchema,
    Metadata: MetadataSchema,
    MetadataBase: MetadataBaseSchema,
    MetadataFull: MetadataFullSchema,
    Resource: ResourceSchema,
    ResourceScope: ResourceScopeSchema,
    SessionTerminationMessage: SessionTerminationMessageSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    TrackingCode: TrackingCodeSchema,
    User: UserSchema,
    UserBase: UserBaseSchema,
    UserFull: UserFullSchema,
    UserMini: UserMiniSchema,
    UserAvatar: UserAvatarSchema,
    Users: UsersSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_usersQuery,
    response: { 200: 'Users', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'List enterprise users',
      description:
        'Returns a list of all users for the Enterprise along with their `user_id`,\n`public_name`, and `login`.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.',
      operationId: 'get_users',
    },
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.post_usersQuery,
    body: UsersModel.post_usersBody,
    response: { 201: 'UserFull', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'Create user',
      description:
        'Creates a new managed user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      operationId: 'post_users',
    },
  })
  .get('/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.get_users_meQuery,
    response: { 200: 'UserFull', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description:
        'Retrieves information about the user who is currently authenticated.\n\nIn the case of a client-side authenticated OAuth 2.0 application\nthis will be the user who authorized the app.\n\nIn the case of a JWT, server-side authenticated application\nthis will be the service account that belongs to the application\nby default.\n\nUse the `As-User` header to change who this API call is made on behalf of.',
      operationId: 'get_users_me',
    },
  })
  .post('/users/terminate_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.post_users_terminate_sessionsBody,
    response: {
      202: 'SessionTerminationMessage',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      500: 'ClientError',
      503: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Session termination'],
      summary: 'Create jobs to terminate users session',
      description:
        "Validates the roles and permissions of the user,\nand creates asynchronous jobs\nto terminate the user's sessions.\nReturns the status for the POST request.",
      operationId: 'post_users_terminate_sessions',
    },
  })
  .get('/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_users_idParams,
    query: UsersModel.get_users_idQuery,
    response: { 200: 'UserFull', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description:
        'Retrieves information about a user in the enterprise.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.\n\nThis endpoint also returns a limited set of information\nfor external users who are collaborated on content\nowned by the enterprise for authenticated users with the\nright scopes. In this case, disallowed fields will return\nnull instead.',
      operationId: 'get_users_id',
    },
  })
  .put('/users/:user_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.put_users_idParams,
    query: UsersModel.put_users_idQuery,
    body: UsersModel.put_users_idBody,
    response: { 200: 'UserFull', 400: 'ClientError', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'Update user',
      description:
        'Updates a managed or app user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      operationId: 'put_users_id',
    },
  })
  .delete('/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_users_idParams,
    query: UsersModel.delete_users_idQuery,
    response: { 204: t.Void(), 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description:
        "Deletes a user. By default, this operation fails if the user\nstill owns any content. \nTo proceed, move their owned content first, or use the `force` parameter to delete\nthe user and their files.\n\nIf the enterprise has a retention policy, including a retired one, or a\nlegal hold that is not fully released, you can't delete a user who owns\ncontent, even with `force`. Transfer the user's content first by using the\n[Transfer owned folders](https://developer.box.com/reference/put-users-id-folders-0)\nendpoint.",
      operationId: 'delete_users_id',
    },
  })
  .get('/users/:user_id/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_users_id_avatarParams,
    response: { 200: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['User avatars'],
      summary: 'Get user avatar',
      description: "Retrieves an image of a the user's avatar.",
      operationId: 'get_users_id_avatar',
    },
  })
  .post('/users/:user_id/avatar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.post_users_id_avatarParams,
    body: UsersModel.post_users_id_avatarBody,
    response: {
      200: 'UserAvatar',
      201: 'UserAvatar',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['User avatars'],
      summary: 'Add or update user avatar',
      description: 'Adds or updates a user avatar.',
      operationId: 'post_users_id_avatar',
    },
  })
  .delete('/users/:user_id/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_users_id_avatarParams,
    response: { 204: t.Void(), 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['User avatars'],
      summary: 'Delete user avatar',
      description: 'Removes an existing user avatar.\nYou cannot reverse this operation.',
      operationId: 'delete_users_id_avatar',
    },
  })
  .put('/users/:user_id/folders/0', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.put_users_id_folders_0Params,
    query: UsersModel.put_users_id_folders_0Query,
    body: UsersModel.put_users_id_folders_0Body,
    response: { 200: 'FolderFull', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Transfer folders'],
      summary: 'Transfer owned folders',
      description:
        "Move all of the items (files, folders and workflows) owned by a user into\nanother user's account.\n\nOnly the root folder (`0`) can be transferred.\n\nFolders can only be moved across users by users with administrative\npermissions.\n\nAll existing shared links and folder-level collaborations are transferred\nduring the operation. Please note that while collaborations at the individual\nfile-level are transferred during the operation, the collaborations are\ndeleted when the original user is deleted.\n\nIf the user has a large number of items across all folders, the call will\nbe run asynchronously. If the operation is not completed within 10 minutes,\nthe user will receive a 200 OK response, and the operation will continue running.\n\nIf the destination path has a metadata cascade policy attached to any of\nthe parent folders, a metadata cascade operation will be kicked off\nasynchronously.\n\nThere is currently no way to check for when this operation is finished.\n\nThe destination folder's name will be in the format `{User}'s Files and\nFolders`, where `{User}` is the display name of the user.\n\nTo make this API call your application will need to have the \"Read and write\nall files and folders stored in Box\" scope enabled.\n\nPlease make sure the destination user has access to `Relay` or `Relay Lite`,\nand has access to the files and folders involved in the workflows being\ntransferred.\n\nAdmins will receive an email when the operation is completed.",
      operationId: 'put_users_id_folders_0',
    },
  })
  .get('/users/:user_id/email_aliases', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_users_id_email_aliasesParams,
    response: { 200: 'EmailAliases', default: 'ClientError' },
    detail: {
      tags: ['Email aliases'],
      summary: "List user's email aliases",
      description:
        'Retrieves all email aliases for a user. The collection\ndoes not include the primary login for the user.',
      operationId: 'get_users_id_email_aliases',
    },
  })
  .post('/users/:user_id/email_aliases', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.post_users_id_email_aliasesParams,
    body: UsersModel.post_users_id_email_aliasesBody,
    response: { 201: 'EmailAlias', default: 'ClientError' },
    detail: {
      tags: ['Email aliases'],
      summary: 'Create email alias',
      description: 'Adds a new email alias to a user account..',
      operationId: 'post_users_id_email_aliases',
    },
  })
  .delete('/users/:user_id/email_aliases/:email_alias_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delete_users_id_email_aliases_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Email aliases'],
      summary: 'Remove email alias',
      description: 'Removes an email alias from a user.',
      operationId: 'delete_users_id_email_aliases_id',
    },
  })
  .get('/users/:user_id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.get_users_id_membershipsParams,
    query: UsersModel.get_users_id_membershipsQuery,
    response: { 200: 'GroupMemberships', default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: "List user's groups",
      description:
        'Retrieves all the groups for a user. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_users_id_memberships',
    },
  })
