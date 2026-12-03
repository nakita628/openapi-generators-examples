import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountCreateSchema,
  AccountGroupRolesSchema,
  AccountGroupRolesCreateSchema,
  AccountReportSchema,
  AccountUpdateSchema,
  ArticleSchema,
  ArticleCompleteSchema,
  ArticleCompletePrivateSchema,
  ArticleConfidentialitySchema,
  ArticleCreateSchema,
  ArticleDOISchema,
  ArticleEmbargoSchema,
  ArticleEmbargoUpdaterSchema,
  ArticleHandleSchema,
  ArticleProjectCreateSchema,
  ArticleSearchSchema,
  ArticleUpdateSchema,
  ArticleWithProjectSchema,
  ArticlesCreatorSchema,
  AuthorSchema,
  AuthorCompleteSchema,
  AuthorsCreatorSchema,
  CategoriesCreatorSchema,
  CategorySchema,
  CollaboratorSchema,
  CollectionSchema,
  CollectionCompletePrivateSchema,
  CollectionCreateSchema,
  CollectionDOISchema,
  CollectionHandleSchema,
  CollectionPrivateLinkCreatorSchema,
  CollectionSearchSchema,
  CollectionUpdateSchema,
  CommonSearchSchema,
  ConfidentialityCreatorSchema,
  CreateProjectResponseSchema,
  CurationSchema,
  CurationCommentSchema,
  CurationCommentCreateSchema,
  CurationDetailSchema,
  CustomArticleFieldSchema,
  CustomArticleFieldAddSchema,
  ErrorMessageSchema,
  FileCreatorSchema,
  FileIdSchema,
  FundingCreateSchema,
  FundingInformationSchema,
  FundingSearchSchema,
  GroupSchema,
  GroupEmbargoOptionsSchema,
  InstitutionSchema,
  InstitutionAccountsSearchSchema,
  LicenseSchema,
  LocationSchema,
  LocationWarningsSchema,
  LocationWarningsUpdateSchema,
  PrivateArticleSearchSchema,
  PrivateAuthorsSearchSchema,
  PrivateCollectionSearchSchema,
  PrivateFileSchema,
  PrivateLinkSchema,
  PrivateLinkCreatorSchema,
  PrivateLinkResponseSchema,
  ProjectSchema,
  ProjectArticleSchema,
  ProjectCollaboratorSchema,
  ProjectCollaboratorInviteSchema,
  ProjectCompletePrivateSchema,
  ProjectCreateSchema,
  ProjectNoteSchema,
  ProjectNoteCreateSchema,
  ProjectNotePrivateSchema,
  ProjectPrivateSchema,
  ProjectUpdateSchema,
  ProjectsSearchSchema,
  PublicFileSchema,
  ResourceSchema,
  ResponseMessageSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
  TimelineSchema,
  TimelineUpdateSchema,
  UserSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    AccountCreate: AccountCreateSchema,
    AccountGroupRoles: AccountGroupRolesSchema,
    AccountGroupRolesCreate: AccountGroupRolesCreateSchema,
    AccountReport: AccountReportSchema,
    AccountUpdate: AccountUpdateSchema,
    Article: ArticleSchema,
    ArticleComplete: ArticleCompleteSchema,
    ArticleCompletePrivate: ArticleCompletePrivateSchema,
    ArticleConfidentiality: ArticleConfidentialitySchema,
    ArticleCreate: ArticleCreateSchema,
    ArticleDOI: ArticleDOISchema,
    ArticleEmbargo: ArticleEmbargoSchema,
    ArticleEmbargoUpdater: ArticleEmbargoUpdaterSchema,
    ArticleHandle: ArticleHandleSchema,
    ArticleProjectCreate: ArticleProjectCreateSchema,
    ArticleSearch: ArticleSearchSchema,
    ArticleUpdate: ArticleUpdateSchema,
    ArticleWithProject: ArticleWithProjectSchema,
    ArticlesCreator: ArticlesCreatorSchema,
    Author: AuthorSchema,
    AuthorComplete: AuthorCompleteSchema,
    AuthorsCreator: AuthorsCreatorSchema,
    CategoriesCreator: CategoriesCreatorSchema,
    Category: CategorySchema,
    Collaborator: CollaboratorSchema,
    Collection: CollectionSchema,
    CollectionCompletePrivate: CollectionCompletePrivateSchema,
    CollectionCreate: CollectionCreateSchema,
    CollectionDOI: CollectionDOISchema,
    CollectionHandle: CollectionHandleSchema,
    CollectionPrivateLinkCreator: CollectionPrivateLinkCreatorSchema,
    CollectionSearch: CollectionSearchSchema,
    CollectionUpdate: CollectionUpdateSchema,
    CommonSearch: CommonSearchSchema,
    ConfidentialityCreator: ConfidentialityCreatorSchema,
    CreateProjectResponse: CreateProjectResponseSchema,
    Curation: CurationSchema,
    CurationComment: CurationCommentSchema,
    CurationCommentCreate: CurationCommentCreateSchema,
    CurationDetail: CurationDetailSchema,
    CustomArticleField: CustomArticleFieldSchema,
    CustomArticleFieldAdd: CustomArticleFieldAddSchema,
    ErrorMessage: ErrorMessageSchema,
    FileCreator: FileCreatorSchema,
    FileId: FileIdSchema,
    FundingCreate: FundingCreateSchema,
    FundingInformation: FundingInformationSchema,
    FundingSearch: FundingSearchSchema,
    Group: GroupSchema,
    GroupEmbargoOptions: GroupEmbargoOptionsSchema,
    Institution: InstitutionSchema,
    InstitutionAccountsSearch: InstitutionAccountsSearchSchema,
    License: LicenseSchema,
    Location: LocationSchema,
    LocationWarnings: LocationWarningsSchema,
    LocationWarningsUpdate: LocationWarningsUpdateSchema,
    PrivateArticleSearch: PrivateArticleSearchSchema,
    PrivateAuthorsSearch: PrivateAuthorsSearchSchema,
    PrivateCollectionSearch: PrivateCollectionSearchSchema,
    PrivateFile: PrivateFileSchema,
    PrivateLink: PrivateLinkSchema,
    PrivateLinkCreator: PrivateLinkCreatorSchema,
    PrivateLinkResponse: PrivateLinkResponseSchema,
    Project: ProjectSchema,
    ProjectArticle: ProjectArticleSchema,
    ProjectCollaborator: ProjectCollaboratorSchema,
    ProjectCollaboratorInvite: ProjectCollaboratorInviteSchema,
    ProjectCompletePrivate: ProjectCompletePrivateSchema,
    ProjectCreate: ProjectCreateSchema,
    ProjectNote: ProjectNoteSchema,
    ProjectNoteCreate: ProjectNoteCreateSchema,
    ProjectNotePrivate: ProjectNotePrivateSchema,
    ProjectPrivate: ProjectPrivateSchema,
    ProjectUpdate: ProjectUpdateSchema,
    ProjectsSearch: ProjectsSearchSchema,
    PublicFile: PublicFileSchema,
    Resource: ResourceSchema,
    ResponseMessage: ResponseMessageSchema,
    Role: RoleSchema,
    ShortAccount: ShortAccountSchema,
    ShortCustomField: ShortCustomFieldSchema,
    Timeline: TimelineSchema,
    TimelineUpdate: TimelineUpdateSchema,
    User: UserSchema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['other'],
      summary: 'Private Account information',
      description: 'Account information for token/personal token',
      operationId: 'private_account',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.private_articles_listQuery,
    response: {
      200: AccountModel.private_articles_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Private Articles',
      description: 'Get Own Articles',
      operationId: 'private_articles_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArticleCreate',
    response: { 201: 'LocationWarnings', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Create new Article',
      description: 'Create a new Article by sending article information',
      operationId: 'private_article_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.account_article_reportQuery,
    response: { 200: AccountModel.account_article_reportResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Account Article Report',
      description:
        'Return status on all reports generated for the account from the oauth credentials',
      operationId: 'account_article_report',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/export', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccountReport', 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Initiate a new Report',
      description:
        'Initiate a new Article Report for this Account. There is a limit of 1 report per day.',
      operationId: 'account_article_report_generate',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateArticleSearch',
    response: {
      200: AccountModel.private_articles_searchResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Private Articles search',
      description: 'Returns a list of private articles filtered by the search parameters',
      operationId: 'private_articles_search',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_detailsParams,
    response: {
      200: 'ArticleCompletePrivate',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Article details',
      description: 'View a private article',
      operationId: 'private_article_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_updateParams,
    body: 'ArticleUpdate',
    response: { 205: 'LocationWarningsUpdate', 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update article',
      description:
        'Updating an article by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'private_article_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Delete article',
      description: 'Delete an article',
      operationId: 'private_article_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/authors', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_authors_listParams,
    response: {
      200: AccountModel.private_article_authors_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List article authors',
      description: 'List article authors',
      operationId: 'private_article_authors_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/authors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_authors_replaceParams,
    body: 'AuthorsCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Replace article authors',
      description:
        'Associate new authors with the article. This will remove all already associated authors and add these new ones',
      operationId: 'private_article_authors_replace',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/authors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_authors_addParams,
    body: 'AuthorsCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Add article authors',
      description:
        'Associate new authors with the article. This will add new authors to the list of already associated authors',
      operationId: 'private_article_authors_add',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/authors/:author_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_author_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Delete article author',
      description: 'De-associate author from article',
      operationId: 'private_article_author_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_categories_listParams,
    response: {
      200: AccountModel.private_article_categories_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List article categories',
      description: 'List article categories',
      operationId: 'private_article_categories_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_categories_replaceParams,
    body: 'CategoriesCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Replace article categories',
      description:
        'Associate new categories with the article. This will remove all already associated categories and add these new ones',
      operationId: 'private_article_categories_replace',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_categories_addParams,
    body: 'CategoriesCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Add article categories',
      description:
        'Associate new categories with the article. This will add new categories to the list of already associated categories',
      operationId: 'private_article_categories_add',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/categories/:category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_category_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Delete article category',
      description: 'De-associate category from article',
      operationId: 'private_article_category_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/confidentiality', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_confidentiality_detailsParams,
    response: {
      200: 'ArticleConfidentiality',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Article confidentiality details',
      description:
        'View confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/confidentiality', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_confidentiality_updateParams,
    body: 'ConfidentialityCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update article confidentiality',
      description:
        'Update confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/confidentiality', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_confidentiality_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Delete article confidentiality',
      description:
        'Delete confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/embargo', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_embargo_detailsParams,
    response: {
      200: 'ArticleEmbargo',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Article Embargo Details',
      description: 'View a private article embargo details',
      operationId: 'private_article_embargo_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/embargo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_embargo_updateParams,
    body: 'ArticleEmbargoUpdater',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update Article Embargo',
      description:
        'Note: setting an article under whole embargo does not imply that the article will be published when the embargo will expire. You must explicitly call the publish endpoint to enable this functionality.',
      operationId: 'private_article_embargo_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/embargo', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_embargo_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Delete Article Embargo',
      description: 'Will lift the embargo for the specified article',
      operationId: 'private_article_embargo_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_files_listParams,
    response: {
      200: AccountModel.private_article_files_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List article files',
      description: 'List private files',
      operationId: 'private_article_files_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/files', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_upload_initiateParams,
    body: 'FileCreator',
    response: {
      201: 'Location',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Initiate Upload',
      description:
        'Initiate a new file upload within the article. Either use the link property to point to an existing file that resides elsewhere and will not be uploaded to Figshare or use the other 3 parameters (md5, name, size).',
      operationId: 'private_article_upload_initiate',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_fileParams,
    response: {
      200: 'PrivateFile',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Single File',
      description: 'View details of file for specified article',
      operationId: 'private_article_file',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_upload_completeParams,
    response: { 202: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Complete Upload',
      description: 'Complete file upload',
      operationId: 'private_article_upload_complete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_file_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'File Delete',
      description: 'Complete file upload',
      operationId: 'private_article_file_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/articles/:article_id/private_links', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_private_linkParams,
    response: {
      200: AccountModel.private_article_private_linkResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List private links',
      description: 'List private links',
      operationId: 'private_article_private_link',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/private_links', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_private_link_createParams,
    body: 'PrivateLinkCreator',
    response: {
      201: 'PrivateLinkResponse',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Create private link',
      description: 'Create new private link for this article',
      operationId: 'private_article_private_link_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/private_links/:link_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_private_link_updateParams,
    body: 'PrivateLinkCreator',
    response: {
      205: t.Void(),
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Update private link',
      description: 'Update existing private link for this article',
      operationId: 'private_article_private_link_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/articles/:article_id/private_links/:link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_private_link_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Disable private link',
      description: 'Disable/delete private link for this article',
      operationId: 'private_article_private_link_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_publishParams,
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Private Article Publish',
      description:
        '- If the whole article is under embargo, it will not be published immediately, but when the embargo expires or is lifted.\n- When an article is published, a new public version will be generated. Any further updates to the article will affect the private article data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      operationId: 'private_article_publish',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/reserve_doi', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_reserve_doiParams,
    response: {
      200: 'ArticleDOI',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Private Article Reserve DOI',
      description: 'Reserve DOI for article',
      operationId: 'private_article_reserve_doi',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/reserve_handle', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_reserve_handleParams,
    response: {
      200: 'ArticleHandle',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Private Article Reserve Handle',
      description: 'Reserve Handle for article',
      operationId: 'private_article_reserve_handle',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/articles/:article_id/resource', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_article_resourceParams,
    body: 'Resource',
    response: { 205: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Private Article Resource',
      description: 'Edit article resource data.',
      operationId: 'private_article_resource',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/articles/:article_id/versions/:version_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.article_version_updateParams,
    body: 'ArticleUpdate',
    response: { 205: 'LocationWarningsUpdate', 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update article version',
      description:
        'Updating an article version by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'article_version_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put(
    '/account/articles/:article_id/versions/:version_id/update_thumb',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AccountModel.article_version_update_thumbParams,
      body: 'FileId',
      response: { 205: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 422: t.Void() },
      detail: {
        tags: ['articles'],
        summary: 'Update article version thumbnail',
        description:
          'For a given public article version update the article thumbnail by choosing one of the associated files',
        operationId: 'article_version_update_thumb',
        security: [{ OAuth2: ['all'] }],
      },
    },
  )
  .post('/account/authors/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateAuthorsSearch',
    response: {
      200: AccountModel.private_authors_searchResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['authors'],
      summary: 'Search Authors',
      description: 'Search for authors',
      operationId: 'private_authors_search',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/authors/:author_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_author_detailsParams,
    response: {
      200: 'AuthorComplete',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authors'],
      summary: 'Author details',
      description: 'View author details',
      operationId: 'private_author_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/categories', () => { throw new Error('Not implemented') }, {
    response: {
      200: AccountModel.private_categories_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Categories',
      description: 'List institution categories (including parent Categories)',
      operationId: 'private_categories_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.private_collections_listQuery,
    response: {
      200: AccountModel.private_collections_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Private Collections List',
      description: 'List private collections',
      operationId: 'private_collections_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreate',
    response: { 201: 'LocationWarnings', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Create collection',
      description: 'Create a new Collection by sending collection information',
      operationId: 'private_collection_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrivateCollectionSearch',
    response: {
      200: AccountModel.private_collections_searchResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Private Collections Search',
      description: 'Returns a list of private Collections',
      operationId: 'private_collections_search',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_detailsParams,
    response: { 200: 'CollectionCompletePrivate', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Collection details',
      description: 'View a collection',
      operationId: 'private_collection_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/collections/:collection_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_updateParams,
    body: 'CollectionUpdate',
    response: {
      205: 'LocationWarningsUpdate',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Update collection',
      description: 'Update collection details; request can also be made with the PATCH method.',
      operationId: 'private_collection_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Delete collection',
      description: 'Delete n collection',
      operationId: 'private_collection_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections/:collection_id/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_articles_listParams,
    query: AccountModel.private_collection_articles_listQuery,
    response: {
      200: AccountModel.private_collection_articles_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'List collection articles',
      description: 'List collection articles',
      operationId: 'private_collection_articles_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/collections/:collection_id/articles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_articles_replaceParams,
    body: 'ArticlesCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Replace collection articles',
      description:
        'Associate new articles with the collection. This will remove all already associated articles and add these new ones',
      operationId: 'private_collection_articles_replace',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/articles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_articles_addParams,
    body: 'ArticlesCreator',
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Add collection articles',
      description:
        'Associate new articles with the collection. This will add new articles to the list of already associated articles',
      operationId: 'private_collection_articles_add',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/collections/:collection_id/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_article_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Delete collection article',
      description: 'De-associate article from collection',
      operationId: 'private_collection_article_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections/:collection_id/authors', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_authors_listParams,
    response: {
      200: AccountModel.private_collection_authors_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'List collection authors',
      description: 'List collection authors',
      operationId: 'private_collection_authors_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/collections/:collection_id/authors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_authors_replaceParams,
    body: 'AuthorsCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Replace collection authors',
      description:
        'Associate new authors with the collection. This will remove all already associated authors and add these new ones',
      operationId: 'private_collection_authors_replace',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/authors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_authors_addParams,
    body: 'AuthorsCreator',
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Add collection authors',
      description:
        'Associate new authors with the collection. This will add new authors to the list of already associated authors',
      operationId: 'private_collection_authors_add',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/collections/:collection_id/authors/:author_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_author_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Delete collection author',
      description: 'Delete collection author',
      operationId: 'private_collection_author_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections/:collection_id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_categories_listParams,
    response: {
      200: AccountModel.private_collection_categories_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'List collection categories',
      description: 'List collection categories',
      operationId: 'private_collection_categories_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/collections/:collection_id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_categories_replaceParams,
    body: 'CategoriesCreator',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Replace collection categories',
      description:
        'Associate new categories with the collection. This will remove all already associated categories and add these new ones',
      operationId: 'private_collection_categories_replace',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_categories_addParams,
    body: 'CategoriesCreator',
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Add collection categories',
      description:
        'Associate new categories with the collection. This will add new categories to the list of already associated categories',
      operationId: 'private_collection_categories_add',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/collections/:collection_id/categories/:category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_category_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Delete collection category',
      description: 'De-associate category from collection',
      operationId: 'private_collection_category_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/collections/:collection_id/private_links', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_private_links_listParams,
    response: {
      200: AccountModel.private_collection_private_links_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'List collection private links',
      description: 'List article private links',
      operationId: 'private_collection_private_links_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/private_links', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_private_link_createParams,
    body: 'CollectionPrivateLinkCreator',
    response: {
      201: 'PrivateLinkResponse',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Create collection private link',
      description: 'Create new private link',
      operationId: 'private_collection_private_link_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/collections/:collection_id/private_links/:link_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_private_link_updateParams,
    body: 'CollectionPrivateLinkCreator',
    response: {
      205: t.Void(),
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Update collection private link',
      description: 'Update existing private link for this collection',
      operationId: 'private_collection_private_link_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/collections/:collection_id/private_links/:link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_private_link_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Disable private link',
      description: 'Disable/delete private link for this collection',
      operationId: 'private_collection_private_link_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_publishParams,
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Private Collection Publish',
      description:
        'When a collection is published, a new public version will be generated. Any further updates to the collection will affect the private collection data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      operationId: 'private_collection_publish',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/reserve_doi', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_reserve_doiParams,
    response: { 200: 'CollectionDOI', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Private Collection Reserve DOI',
      description: 'Reserve DOI for collection',
      operationId: 'private_collection_reserve_doi',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/reserve_handle', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_reserve_handleParams,
    response: { 200: 'CollectionHandle', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Private Collection Reserve Handle',
      description: 'Reserve Handle for collection',
      operationId: 'private_collection_reserve_handle',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/collections/:collection_id/resource', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_collection_resourceParams,
    body: 'Resource',
    response: { 205: 'Location', 403: 'ErrorMessage', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Private Collection Resource',
      description: 'Edit collection resource data.',
      operationId: 'private_collection_resource',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/funding/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FundingSearch',
    response: {
      200: AccountModel.private_funding_searchResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['other'],
      summary: 'Search Funding',
      description: 'Search for fundings',
      operationId: 'private_funding_search',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Institution', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institutions',
      description: 'Account institution details',
      operationId: 'private_institution_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.private_institution_accounts_listQuery,
    response: {
      200: AccountModel.private_institution_accounts_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution Accounts',
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_accounts_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/institution/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreate',
    response: { 201: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Create new Institution Account',
      description: 'Create a new Account by sending account information',
      operationId: 'private_institution_accounts_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/institution/accounts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InstitutionAccountsSearch',
    response: {
      200: AccountModel.private_institution_accounts_searchResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution Accounts Search',
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_accounts_search',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/institution/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_institution_accounts_updateParams,
    body: 'AccountUpdate',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Update Institution Account',
      description: 'Update Institution Account',
      operationId: 'private_institution_accounts_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.private_institution_articlesQuery,
    response: {
      200: AccountModel.private_institution_articlesResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Institution Articles',
      description:
        'Get Articles from own institution. User must be administrator of the institution',
      operationId: 'private_institution_articles',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/custom_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.custom_fields_listQuery,
    response: {
      200: AccountModel.custom_fields_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private account institution group custom fields',
      description:
        'Returns the custom fields in the group the user belongs to, or the ones in the group specified, if the user has access.',
      operationId: 'custom_fields_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post(
    '/account/institution/custom_fields/:custom_field_id/items/upload',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AccountModel.custom_fields_uploadParams,
      body: AccountModel.custom_fields_uploadBody,
      response: {
        200: AccountModel.custom_fields_uploadResponse200,
        400: t.Void(),
        403: 'ErrorMessage',
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['institutions'],
        summary: 'Custom fields values files upload',
        description:
          'Uploads a CSV containing values for a specific custom field of type <b>dropdown_large_list</b>. More details in the <a href="#custom_fields">Custom Fields section</a>',
        operationId: 'custom_fields_upload',
        security: [{ OAuth2: ['all'] }],
      },
    },
  )
  .get('/account/institution/embargo_options', () => { throw new Error('Not implemented') }, {
    response: {
      200: AccountModel.private_institution_embargo_options_detailsResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution embargo options',
      description: 'Account institution embargo options details',
      operationId: 'private_institution_embargo_options_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/groups', () => { throw new Error('Not implemented') }, {
    response: {
      200: AccountModel.private_institution_groups_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution Groups',
      description:
        'Returns the groups for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_groups_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/groups/:group_id/embargo_options', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_group_embargo_options_detailsParams,
    response: {
      200: AccountModel.private_group_embargo_options_detailsResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution Group Embargo Options',
      description: 'Account institution group embargo options details',
      operationId: 'private_group_embargo_options_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/review/:curation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.account_institution_curationParams,
    response: {
      200: 'CurationDetail',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Institution Curation Review',
      description: 'Retrieve a certain curation review by its ID',
      operationId: 'account_institution_curation',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/review/:curation_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.account_institution_curation_commentsParams,
    query: AccountModel.account_institution_curation_commentsQuery,
    response: {
      200: 'CurationComment',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Institution Curation Review Comments',
      description: "Retrieve a certain curation review's comments.",
      operationId: 'account_institution_curation_comments',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/institution/review/:curation_id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.postAccountInstitutionReviewByCuration_idCommentsParams,
    body: 'CurationCommentCreate',
    response: { 200: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'POST Institution Curation Review Comment',
      description: 'Add a new comment to the review.',
      operationId: 'postAccountInstitutionReviewByCuration_idComments',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/reviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.account_institution_curationsQuery,
    response: { 200: 'Curation', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Institution Curation Reviews',
      description: 'Retrieve a list of curation reviews for this institution',
      operationId: 'account_institution_curations',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/roles', () => { throw new Error('Not implemented') }, {
    response: {
      200: AccountModel.private_institution_roles_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution Roles',
      description: 'Returns the roles available for groups and the institution group.',
      operationId: 'private_institution_roles_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/roles/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_institution_account_group_rolesParams,
    response: {
      200: 'AccountGroupRoles',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['institutions'],
      summary: 'List Institution Account Group Roles',
      description: 'List Institution Account Group Roles',
      operationId: 'private_institution_account_group_roles',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/institution/roles/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_institution_account_group_roles_createParams,
    body: 'AccountGroupRolesCreate',
    response: { 201: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Add Institution Account Group Roles',
      description: 'Add Institution Account Group Roles',
      operationId: 'private_institution_account_group_roles_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/institution/roles/:account_id/:group_id/:role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_institution_account_group_role_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Delete Institution Account Group Role',
      description: 'Delete Institution Account Group Role',
      operationId: 'private_institution_account_group_role_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/institution/users/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_account_institution_userParams,
    response: { 200: 'User', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Private Account Institution User',
      description: 'Retrieve institution user information using the account_id',
      operationId: 'private_account_institution_user',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/licenses', () => { throw new Error('Not implemented') }, {
    response: {
      200: AccountModel.private_licenses_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['other'],
      summary: 'Private Account Licenses',
      description:
        "This is a private endpoint that requires OAuth. It will return a list with figshare public licenses AND licenses defined for account's institution.",
      operationId: 'private_licenses_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.private_projects_listQuery,
    response: {
      200: AccountModel.private_projects_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Private Projects',
      description: 'List private projects',
      operationId: 'private_projects_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCreate',
    response: { 201: 'CreateProjectResponse', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create project',
      description: 'Create a new project',
      operationId: 'private_project_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectsSearch',
    response: {
      200: AccountModel.private_projects_searchResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Private Projects search',
      description: 'Search inside the private projects',
      operationId: 'private_projects_search',
    },
  })
  .get('/account/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_detailsParams,
    response: {
      200: 'ProjectCompletePrivate',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'View project details',
      description: 'View a private project',
      operationId: 'private_project_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_updateParams,
    body: 'ProjectUpdate',
    response: { 205: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Update project',
      description:
        'Updating an project by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'private_project_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete project',
      description:
        'A project can be deleted only if: - it is not public - it does not have public articles.\n\nWhen an individual project is deleted, all the articles are moved to my data of each owner.\n\nWhen a group project is deleted, all the articles and files are deleted as well. Only project owner, group admin and above can delete a project.\n',
      operationId: 'private_project_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_articles_listParams,
    query: AccountModel.private_project_articles_listQuery,
    response: {
      200: AccountModel.private_project_articles_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'List project articles',
      description: 'List project articles',
      operationId: 'private_project_articles_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/:project_id/articles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_articles_createParams,
    query: AccountModel.private_project_articles_createQuery,
    body: 'ArticleProjectCreate',
    response: {
      201: 'LocationWarnings',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create project article',
      description: 'Create a new Article and associate it with this project',
      operationId: 'private_project_articles_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_article_detailsParams,
    response: {
      200: 'ProjectArticle',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Project article details',
      description: 'Project article details',
      operationId: 'private_project_article_details',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/projects/:project_id/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_article_deleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete project article',
      description: 'Delete project article',
      operationId: 'private_project_article_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/articles/:article_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_article_filesParams,
    response: {
      200: AccountModel.private_project_article_filesResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Project article list files',
      description: 'List article files',
      operationId: 'private_project_article_files',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/articles/:article_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_article_fileParams,
    response: {
      200: 'PrivateFile',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Project article file details',
      description: 'Project article file details',
      operationId: 'private_project_article_file',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/collaborators', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_collaborators_listParams,
    response: {
      200: AccountModel.private_project_collaborators_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'List project collaborators',
      description: 'List Project collaborators and invited users',
      operationId: 'private_project_collaborators_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/:project_id/collaborators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_collaborators_inviteParams,
    body: 'ProjectCollaboratorInvite',
    response: {
      201: 'ResponseMessage',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Invite project collaborators',
      description: 'Invite users to collaborate on project or view the project',
      operationId: 'private_project_collaborators_invite',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/projects/:project_id/collaborators/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_collaborator__DeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Remove project collaborator',
      description: 'Remove project collaborator',
      operationId: 'private_project_collaborator__Delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/:project_id/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_leaveParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Private Project Leave',
      description: "Please note: project's owner cannot leave the project.",
      operationId: 'private_project_leave',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/notes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_notes_listParams,
    query: AccountModel.private_project_notes_listQuery,
    response: {
      200: AccountModel.private_project_notes_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'List project notes',
      description: 'List project notes',
      operationId: 'private_project_notes_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/:project_id/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_notes_createParams,
    body: 'ProjectNoteCreate',
    response: { 201: 'Location', 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create project note',
      description: 'Create a new project note',
      operationId: 'private_project_notes_create',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .get('/account/projects/:project_id/notes/:note_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_noteParams,
    response: {
      200: 'ProjectNotePrivate',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Project note details',
      operationId: 'private_project_note',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .put('/account/projects/:project_id/notes/:note_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_note_updateParams,
    body: 'ProjectNoteCreate',
    response: { 205: t.Void(), 400: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Update project note',
      operationId: 'private_project_note_update',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .delete('/account/projects/:project_id/notes/:note_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_note_deleteParams,
    response: { 204: t.Void(), 403: 'ErrorMessage', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete project note',
      operationId: 'private_project_note_delete',
      security: [{ OAuth2: ['all'] }],
    },
  })
  .post('/account/projects/:project_id/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.private_project_publishParams,
    response: {
      200: 'ResponseMessage',
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Private Project Publish',
      description: 'Publish a project. Possible after all items inside it are public',
      operationId: 'private_project_publish',
      security: [{ OAuth2: ['all'] }],
    },
  })
