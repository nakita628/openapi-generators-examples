import { Hono } from 'hono'
import {
  getAccountHandler,
  getAccountArticlesHandler,
  postAccountArticlesHandler,
  getAccountArticlesExportHandler,
  postAccountArticlesExportHandler,
  postAccountArticlesSearchHandler,
  getAccountArticlesArticleIdHandler,
  putAccountArticlesArticleIdHandler,
  deleteAccountArticlesArticleIdHandler,
  getAccountArticlesArticleIdAuthorsHandler,
  putAccountArticlesArticleIdAuthorsHandler,
  postAccountArticlesArticleIdAuthorsHandler,
  deleteAccountArticlesArticleIdAuthorsAuthorIdHandler,
  getAccountArticlesArticleIdCategoriesHandler,
  putAccountArticlesArticleIdCategoriesHandler,
  postAccountArticlesArticleIdCategoriesHandler,
  deleteAccountArticlesArticleIdCategoriesCategoryIdHandler,
  getAccountArticlesArticleIdConfidentialityHandler,
  putAccountArticlesArticleIdConfidentialityHandler,
  deleteAccountArticlesArticleIdConfidentialityHandler,
  getAccountArticlesArticleIdEmbargoHandler,
  putAccountArticlesArticleIdEmbargoHandler,
  deleteAccountArticlesArticleIdEmbargoHandler,
  getAccountArticlesArticleIdFilesHandler,
  postAccountArticlesArticleIdFilesHandler,
  getAccountArticlesArticleIdFilesFileIdHandler,
  postAccountArticlesArticleIdFilesFileIdHandler,
  deleteAccountArticlesArticleIdFilesFileIdHandler,
  getAccountArticlesArticleIdPrivateLinksHandler,
  postAccountArticlesArticleIdPrivateLinksHandler,
  putAccountArticlesArticleIdPrivateLinksLinkIdHandler,
  deleteAccountArticlesArticleIdPrivateLinksLinkIdHandler,
  postAccountArticlesArticleIdPublishHandler,
  postAccountArticlesArticleIdReserveDoiHandler,
  postAccountArticlesArticleIdReserveHandleHandler,
  postAccountArticlesArticleIdResourceHandler,
  putAccountArticlesArticleIdVersionsVersionIdIndexHandler,
  putAccountArticlesArticleIdVersionsVersionIdUpdateThumbHandler,
  postAccountAuthorsSearchHandler,
  getAccountAuthorsAuthorIdHandler,
  getAccountCategoriesHandler,
  getAccountCollectionsHandler,
  postAccountCollectionsHandler,
  postAccountCollectionsSearchHandler,
  getAccountCollectionsCollectionIdHandler,
  putAccountCollectionsCollectionIdHandler,
  deleteAccountCollectionsCollectionIdHandler,
  getAccountCollectionsCollectionIdArticlesHandler,
  putAccountCollectionsCollectionIdArticlesHandler,
  postAccountCollectionsCollectionIdArticlesHandler,
  deleteAccountCollectionsCollectionIdArticlesArticleIdHandler,
  getAccountCollectionsCollectionIdAuthorsHandler,
  putAccountCollectionsCollectionIdAuthorsHandler,
  postAccountCollectionsCollectionIdAuthorsHandler,
  deleteAccountCollectionsCollectionIdAuthorsAuthorIdHandler,
  getAccountCollectionsCollectionIdCategoriesHandler,
  putAccountCollectionsCollectionIdCategoriesHandler,
  postAccountCollectionsCollectionIdCategoriesHandler,
  deleteAccountCollectionsCollectionIdCategoriesCategoryIdHandler,
  getAccountCollectionsCollectionIdPrivateLinksHandler,
  postAccountCollectionsCollectionIdPrivateLinksHandler,
  putAccountCollectionsCollectionIdPrivateLinksLinkIdHandler,
  deleteAccountCollectionsCollectionIdPrivateLinksLinkIdHandler,
  postAccountCollectionsCollectionIdPublishHandler,
  postAccountCollectionsCollectionIdReserveDoiHandler,
  postAccountCollectionsCollectionIdReserveHandleHandler,
  postAccountCollectionsCollectionIdResourceHandler,
  postAccountFundingSearchHandler,
  getAccountInstitutionHandler,
  getAccountInstitutionAccountsHandler,
  postAccountInstitutionAccountsHandler,
  postAccountInstitutionAccountsSearchHandler,
  putAccountInstitutionAccountsAccountIdHandler,
  getAccountInstitutionArticlesHandler,
  getAccountInstitutionCustomFieldsHandler,
  postAccountInstitutionCustomFieldsCustomFieldIdItemsUploadHandler,
  getAccountInstitutionEmbargoOptionsHandler,
  getAccountInstitutionGroupsHandler,
  getAccountInstitutionGroupsGroupIdEmbargoOptionsHandler,
  getAccountInstitutionReviewCurationIdHandler,
  getAccountInstitutionReviewCurationIdCommentsHandler,
  postAccountInstitutionReviewCurationIdCommentsHandler,
  getAccountInstitutionReviewsHandler,
  getAccountInstitutionRolesHandler,
  getAccountInstitutionRolesAccountIdHandler,
  postAccountInstitutionRolesAccountIdHandler,
  deleteAccountInstitutionRolesAccountIdGroupIdRoleIdHandler,
  getAccountInstitutionUsersAccountIdHandler,
  getAccountLicensesHandler,
  getAccountProjectsHandler,
  postAccountProjectsHandler,
  postAccountProjectsSearchHandler,
  getAccountProjectsProjectIdHandler,
  putAccountProjectsProjectIdHandler,
  deleteAccountProjectsProjectIdHandler,
  getAccountProjectsProjectIdArticlesHandler,
  postAccountProjectsProjectIdArticlesHandler,
  getAccountProjectsProjectIdArticlesArticleIdHandler,
  deleteAccountProjectsProjectIdArticlesArticleIdHandler,
  getAccountProjectsProjectIdArticlesArticleIdFilesHandler,
  getAccountProjectsProjectIdArticlesArticleIdFilesFileIdHandler,
  getAccountProjectsProjectIdCollaboratorsHandler,
  postAccountProjectsProjectIdCollaboratorsHandler,
  deleteAccountProjectsProjectIdCollaboratorsUserIdHandler,
  postAccountProjectsProjectIdLeaveHandler,
  getAccountProjectsProjectIdNotesHandler,
  postAccountProjectsProjectIdNotesHandler,
  getAccountProjectsProjectIdNotesNoteIdHandler,
  putAccountProjectsProjectIdNotesNoteIdHandler,
  deleteAccountProjectsProjectIdNotesNoteIdHandler,
  postAccountProjectsProjectIdPublishHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles',
    getAccountArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles',
    postAccountArticlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/export',
    getAccountArticlesExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/export',
    postAccountArticlesExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/search',
    postAccountArticlesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id',
    getAccountArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id',
    putAccountArticlesArticleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id',
    deleteAccountArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/authors',
    getAccountArticlesArticleIdAuthorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/authors',
    putAccountArticlesArticleIdAuthorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/authors',
    postAccountArticlesArticleIdAuthorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/authors/:author_id',
    deleteAccountArticlesArticleIdAuthorsAuthorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/categories',
    getAccountArticlesArticleIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/categories',
    putAccountArticlesArticleIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/categories',
    postAccountArticlesArticleIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/categories/:category_id',
    deleteAccountArticlesArticleIdCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/confidentiality',
    getAccountArticlesArticleIdConfidentialityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/confidentiality',
    putAccountArticlesArticleIdConfidentialityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/confidentiality',
    deleteAccountArticlesArticleIdConfidentialityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/embargo',
    getAccountArticlesArticleIdEmbargoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/embargo',
    putAccountArticlesArticleIdEmbargoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/embargo',
    deleteAccountArticlesArticleIdEmbargoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/files',
    getAccountArticlesArticleIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/files',
    postAccountArticlesArticleIdFilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/files/:file_id',
    getAccountArticlesArticleIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/files/:file_id',
    postAccountArticlesArticleIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/files/:file_id',
    deleteAccountArticlesArticleIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/articles/:article_id/private_links',
    getAccountArticlesArticleIdPrivateLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/private_links',
    postAccountArticlesArticleIdPrivateLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/private_links/:link_id',
    putAccountArticlesArticleIdPrivateLinksLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/articles/:article_id/private_links/:link_id',
    deleteAccountArticlesArticleIdPrivateLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/publish',
    postAccountArticlesArticleIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/reserve_doi',
    postAccountArticlesArticleIdReserveDoiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/reserve_handle',
    postAccountArticlesArticleIdReserveHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/articles/:article_id/resource',
    postAccountArticlesArticleIdResourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/',
    putAccountArticlesArticleIdVersionsVersionIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/update_thumb',
    putAccountArticlesArticleIdVersionsVersionIdUpdateThumbHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/account/authors/search',
    postAccountAuthorsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/authors/:author_id',
    getAccountAuthorsAuthorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/categories',
    getAccountCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections',
    getAccountCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections',
    postAccountCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/search',
    postAccountCollectionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections/:collection_id',
    getAccountCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/collections/:collection_id',
    putAccountCollectionsCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/collections/:collection_id',
    deleteAccountCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections/:collection_id/articles',
    getAccountCollectionsCollectionIdArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/collections/:collection_id/articles',
    putAccountCollectionsCollectionIdArticlesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/articles',
    postAccountCollectionsCollectionIdArticlesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/collections/:collection_id/articles/:article_id',
    deleteAccountCollectionsCollectionIdArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections/:collection_id/authors',
    getAccountCollectionsCollectionIdAuthorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/collections/:collection_id/authors',
    putAccountCollectionsCollectionIdAuthorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/authors',
    postAccountCollectionsCollectionIdAuthorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/collections/:collection_id/authors/:author_id',
    deleteAccountCollectionsCollectionIdAuthorsAuthorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections/:collection_id/categories',
    getAccountCollectionsCollectionIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/collections/:collection_id/categories',
    putAccountCollectionsCollectionIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/categories',
    postAccountCollectionsCollectionIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/collections/:collection_id/categories/:category_id',
    deleteAccountCollectionsCollectionIdCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/collections/:collection_id/private_links',
    getAccountCollectionsCollectionIdPrivateLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/private_links',
    postAccountCollectionsCollectionIdPrivateLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/collections/:collection_id/private_links/:link_id',
    putAccountCollectionsCollectionIdPrivateLinksLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/collections/:collection_id/private_links/:link_id',
    deleteAccountCollectionsCollectionIdPrivateLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/publish',
    postAccountCollectionsCollectionIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/reserve_doi',
    postAccountCollectionsCollectionIdReserveDoiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/reserve_handle',
    postAccountCollectionsCollectionIdReserveHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/collections/:collection_id/resource',
    postAccountCollectionsCollectionIdResourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/funding/search',
    postAccountFundingSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution',
    getAccountInstitutionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/accounts',
    getAccountInstitutionAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/institution/accounts',
    postAccountInstitutionAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/institution/accounts/search',
    postAccountInstitutionAccountsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/institution/accounts/:account_id',
    putAccountInstitutionAccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/articles',
    getAccountInstitutionArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/custom_fields',
    getAccountInstitutionCustomFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/institution/custom_fields/:custom_field_id/items/upload',
    postAccountInstitutionCustomFieldsCustomFieldIdItemsUploadHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/account/institution/embargo_options',
    getAccountInstitutionEmbargoOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/groups',
    getAccountInstitutionGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/groups/:group_id/embargo_options',
    getAccountInstitutionGroupsGroupIdEmbargoOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/review/:curation_id',
    getAccountInstitutionReviewCurationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/review/:curation_id/comments',
    getAccountInstitutionReviewCurationIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/institution/review/:curation_id/comments',
    postAccountInstitutionReviewCurationIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/reviews',
    getAccountInstitutionReviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/roles',
    getAccountInstitutionRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/roles/:account_id',
    getAccountInstitutionRolesAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/institution/roles/:account_id',
    postAccountInstitutionRolesAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/institution/roles/:account_id/:group_id/:role_id',
    deleteAccountInstitutionRolesAccountIdGroupIdRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/institution/users/:account_id',
    getAccountInstitutionUsersAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/licenses',
    getAccountLicensesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects',
    getAccountProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects',
    postAccountProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/search',
    postAccountProjectsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id',
    getAccountProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/projects/:project_id',
    putAccountProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/projects/:project_id',
    deleteAccountProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/articles',
    getAccountProjectsProjectIdArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/:project_id/articles',
    postAccountProjectsProjectIdArticlesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/articles/:article_id',
    getAccountProjectsProjectIdArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/projects/:project_id/articles/:article_id',
    deleteAccountProjectsProjectIdArticlesArticleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/articles/:article_id/files',
    getAccountProjectsProjectIdArticlesArticleIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/articles/:article_id/files/:file_id',
    getAccountProjectsProjectIdArticlesArticleIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/collaborators',
    getAccountProjectsProjectIdCollaboratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/:project_id/collaborators',
    postAccountProjectsProjectIdCollaboratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/projects/:project_id/collaborators/:user_id',
    deleteAccountProjectsProjectIdCollaboratorsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/:project_id/leave',
    postAccountProjectsProjectIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/notes',
    getAccountProjectsProjectIdNotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/:project_id/notes',
    postAccountProjectsProjectIdNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/projects/:project_id/notes/:note_id',
    getAccountProjectsProjectIdNotesNoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/projects/:project_id/notes/:note_id',
    putAccountProjectsProjectIdNotesNoteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/projects/:project_id/notes/:note_id',
    deleteAccountProjectsProjectIdNotesNoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/projects/:project_id/publish',
    postAccountProjectsProjectIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
