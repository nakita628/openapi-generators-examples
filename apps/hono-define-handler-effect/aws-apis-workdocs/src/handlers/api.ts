import { Hono } from 'hono'
import {
  getApiV1DocumentsDocumentIdVersionsVersionIdHandler,
  deleteApiV1DocumentsDocumentIdVersionsVersionIdHandler,
  patchApiV1DocumentsDocumentIdVersionsVersionIdHandler,
  postApiV1UsersUserIdActivationHandler,
  deleteApiV1UsersUserIdActivationHandler,
  getApiV1ResourcesResourceIdPermissionsHandler,
  postApiV1ResourcesResourceIdPermissionsHandler,
  deleteApiV1ResourcesResourceIdPermissionsHandler,
  postApiV1DocumentsDocumentIdVersionsVersionIdCommentHandler,
  putApiV1ResourcesResourceIdCustomMetadataHandler,
  deleteApiV1ResourcesResourceIdCustomMetadataHandler,
  postApiV1FoldersHandler,
  putApiV1ResourcesResourceIdLabelsHandler,
  deleteApiV1ResourcesResourceIdLabelsHandler,
  getApiV1OrganizationsOrganizationIdSubscriptionsHandler,
  postApiV1OrganizationsOrganizationIdSubscriptionsHandler,
  getApiV1UsersHandler,
  postApiV1UsersHandler,
  deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentIdHandler,
  getApiV1DocumentsDocumentIdHandler,
  deleteApiV1DocumentsDocumentIdHandler,
  patchApiV1DocumentsDocumentIdHandler,
  deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersionsHandler,
  getApiV1FoldersFolderIdHandler,
  deleteApiV1FoldersFolderIdHandler,
  patchApiV1FoldersFolderIdHandler,
  getApiV1FoldersFolderIdContentsHandler,
  deleteApiV1FoldersFolderIdContentsHandler,
  deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionIdHandler,
  deleteApiV1UsersUserIdHandler,
  patchApiV1UsersUserIdHandler,
  getApiV1ActivitiesHandler,
  getApiV1DocumentsDocumentIdVersionsVersionIdCommentsHandler,
  getApiV1DocumentsDocumentIdVersionsHandler,
  getApiV1GroupsSearchQueryHandler,
  getApiV1MeRootAuthenticationHandler,
  getApiV1MeAuthenticationHandler,
  getApiV1DocumentsDocumentIdPathHandler,
  getApiV1FoldersFolderIdPathHandler,
  getApiV1ResourcesHandler,
  postApiV1DocumentsHandler,
  deleteApiV1ResourcesResourceIdPermissionsPrincipalIdHandler,
  postApiV1DocumentVersionsRestoreDocumentIdHandler,
  postApiV1SearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    getApiV1DocumentsDocumentIdVersionsVersionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    deleteApiV1DocumentsDocumentIdVersionsVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/documents/:DocumentId/versions/:VersionId',
    patchApiV1DocumentsDocumentIdVersionsVersionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:UserId/activation',
    postApiV1UsersUserIdActivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:UserId/activation',
    deleteApiV1UsersUserIdActivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/resources/:ResourceId/permissions',
    getApiV1ResourcesResourceIdPermissionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/resources/:ResourceId/permissions',
    postApiV1ResourcesResourceIdPermissionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions',
    deleteApiV1ResourcesResourceIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment',
    postApiV1DocumentsDocumentIdVersionsVersionIdCommentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/resources/:ResourceId/customMetadata',
    putApiV1ResourcesResourceIdCustomMetadataHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/resources/:ResourceId/customMetadata',
    deleteApiV1ResourcesResourceIdCustomMetadataHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/folders',
    postApiV1FoldersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/resources/:ResourceId/labels',
    putApiV1ResourcesResourceIdLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/resources/:ResourceId/labels',
    deleteApiV1ResourcesResourceIdLabelsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    getApiV1OrganizationsOrganizationIdSubscriptionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/organizations/:OrganizationId/subscriptions',
    postApiV1OrganizationsOrganizationIdSubscriptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users',
    postApiV1UsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comment/:CommentId',
    deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/documents/:DocumentId',
    getApiV1DocumentsDocumentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documents/:DocumentId',
    deleteApiV1DocumentsDocumentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/documents/:DocumentId',
    patchApiV1DocumentsDocumentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documentVersions/:DocumentId/versions/:VersionId#deletePriorVersions',
    deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/folders/:FolderId',
    getApiV1FoldersFolderIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/folders/:FolderId',
    deleteApiV1FoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/folders/:FolderId',
    patchApiV1FoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/folders/:FolderId/contents',
    getApiV1FoldersFolderIdContentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/folders/:FolderId/contents',
    deleteApiV1FoldersFolderIdContentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/organizations/:OrganizationId/subscriptions/:SubscriptionId',
    deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/users/:UserId',
    deleteApiV1UsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/users/:UserId',
    patchApiV1UsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/activities',
    getApiV1ActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:DocumentId/versions/:VersionId/comments',
    getApiV1DocumentsDocumentIdVersionsVersionIdCommentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/documents/:DocumentId/versions',
    getApiV1DocumentsDocumentIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups#searchQuery',
    getApiV1GroupsSearchQueryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me/root#Authentication',
    getApiV1MeRootAuthenticationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me#Authentication',
    getApiV1MeAuthenticationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:DocumentId/path',
    getApiV1DocumentsDocumentIdPathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/folders/:FolderId/path',
    getApiV1FoldersFolderIdPathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/resources',
    getApiV1ResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/documents',
    postApiV1DocumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/resources/:ResourceId/permissions/:PrincipalId',
    deleteApiV1ResourcesResourceIdPermissionsPrincipalIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/documentVersions/restore/:DocumentId',
    postApiV1DocumentVersionsRestoreDocumentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/search',
    postApiV1SearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
