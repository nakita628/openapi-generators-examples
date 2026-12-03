import { t, type UnwrapSchema } from 'elysia'
import {
  AccountReportSchema,
  ArticleSchema,
  ArticleWithProjectSchema,
  AuthorSchema,
  CategorySchema,
  CollectionSchema,
  FundingInformationSchema,
  GroupSchema,
  GroupEmbargoOptionsSchema,
  LicenseSchema,
  PrivateFileSchema,
  PrivateLinkSchema,
  ProjectCollaboratorSchema,
  ProjectNoteSchema,
  ProjectPrivateSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
} from '../../components/schemas'

export const AccountModel = {
  private_articles_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_articles_listResponse200: t.Array(ArticleSchema),
  account_article_reportQuery: t.Object({
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  account_article_reportResponse200: t.Array(AccountReportSchema),
  private_articles_searchResponse200: t.Array(ArticleWithProjectSchema),
  private_article_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_updateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_authors_listParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_authors_listResponse200: t.Array(AuthorSchema),
  private_article_authors_replaceParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_authors_addParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_author_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    author_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_categories_listParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_categories_listResponse200: t.Array(CategorySchema),
  private_article_categories_replaceParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_categories_addParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_category_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    category_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_confidentiality_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_confidentiality_updateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_confidentiality_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_embargo_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_embargo_updateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_embargo_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_files_listParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_files_listResponse200: t.Array(PrivateFileSchema),
  private_article_upload_initiateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_fileParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_upload_completeParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_file_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_private_linkParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_private_linkResponse200: t.Array(PrivateLinkSchema),
  private_article_private_link_createParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_private_link_updateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    link_id: t.String(),
  }),
  private_article_private_link_deleteParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    link_id: t.String(),
  }),
  private_article_publishParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_reserve_doiParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_reserve_handleParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_article_resourceParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_version_updateParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    version_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_version_update_thumbParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    version_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_authors_searchResponse200: t.Array(AuthorSchema),
  private_author_detailsParams: t.Object({
    author_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_categories_listResponse200: t.Array(CategorySchema),
  private_collections_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views', 'shares', 'cites'], {
        default: 'published_date',
      }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  private_collections_listResponse200: t.Array(CollectionSchema),
  private_collections_searchResponse200: t.Array(CollectionSchema),
  private_collection_detailsParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_updateParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_deleteParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_articles_listParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_articles_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_collection_articles_listResponse200: t.Array(ArticleSchema),
  private_collection_articles_replaceParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_articles_addParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_article_deleteParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_authors_listParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_authors_listResponse200: t.Array(AuthorSchema),
  private_collection_authors_replaceParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_authors_addParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_author_deleteParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    author_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_categories_listParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_categories_listResponse200: t.Array(CategorySchema),
  private_collection_categories_replaceParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_categories_addParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_category_deleteParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    category_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_private_links_listParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_private_links_listResponse200: t.Array(PrivateLinkSchema),
  private_collection_private_link_createParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_private_link_updateParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    link_id: t.String(),
  }),
  private_collection_private_link_deleteParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    link_id: t.String(),
  }),
  private_collection_publishParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_reserve_doiParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_reserve_handleParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_collection_resourceParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_funding_searchResponse200: t.Array(FundingInformationSchema),
  private_institution_accounts_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    is_active: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 1 })),
    institution_user_id: t.Optional(t.String()),
    email: t.Optional(t.String()),
    id_lte: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    id_gte: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  }),
  private_institution_accounts_listResponse200: t.Array(ShortAccountSchema),
  private_institution_accounts_searchResponse200: t.Array(ShortAccountSchema),
  private_institution_accounts_updateParams: t.Object({
    account_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_institution_articlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'], {
        default: 'published_date',
      }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    published_since: t.Optional(t.String()),
    modified_since: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    resource_doi: t.Optional(t.String()),
    item_type: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  private_institution_articlesResponse200: t.Array(ArticleSchema),
  custom_fields_listQuery: t.Object({
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  custom_fields_listResponse200: t.Array(ShortCustomFieldSchema),
  custom_fields_uploadParams: t.Object({
    custom_field_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  custom_fields_uploadBody: t.Form({
    external_file: t.Optional(t.File({ description: 'CSV file to be uploaded' })),
  }),
  custom_fields_uploadResponse200: t.Object({}, { example: { code: 200, message: 'OK' } }),
  private_institution_embargo_options_detailsResponse200: t.Array(GroupEmbargoOptionsSchema),
  private_institution_groups_listResponse200: t.Array(GroupSchema),
  private_group_embargo_options_detailsParams: t.Object({
    group_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_group_embargo_options_detailsResponse200: t.Array(GroupEmbargoOptionsSchema),
  account_institution_curationParams: t.Object({
    curation_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  account_institution_curation_commentsParams: t.Object({
    curation_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  account_institution_curation_commentsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  postAccountInstitutionReviewByCuration_idCommentsParams: t.Object({
    curation_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  account_institution_curationsQuery: t.Object({
    group_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    article_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    status: t.Optional(
      t.UnionEnum(['pending', 'approved', 'rejected', 'closed'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_institution_roles_listResponse200: t.Array(RoleSchema),
  private_institution_account_group_rolesParams: t.Object({
    account_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_institution_account_group_roles_createParams: t.Object({
    account_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_institution_account_group_role_deleteParams: t.Object({
    account_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    group_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    role_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_account_institution_userParams: t.Object({
    account_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_licenses_listResponse200: t.Array(LicenseSchema),
  private_projects_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views'], { default: 'published_date' }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    storage: t.Optional(t.UnionEnum(['group', 'individual'], { default: undefined })),
    roles: t.Optional(t.String()),
  }),
  private_projects_listResponse200: t.Array(ProjectPrivateSchema),
  private_projects_searchResponse200: t.Array(ProjectPrivateSchema),
  private_project_detailsParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_updateParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_deleteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_articles_listParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_articles_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_project_articles_listResponse200: t.Array(ArticleSchema),
  private_project_articles_createParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_articles_createQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_project_article_detailsParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_article_deleteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_article_filesParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_article_filesResponse200: t.Array(PrivateFileSchema),
  private_project_article_fileParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_collaborators_listParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_collaborators_listResponse200: t.Array(ProjectCollaboratorSchema),
  private_project_collaborators_inviteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_collaborator__DeleteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_leaveParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_notes_listParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_notes_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  private_project_notes_listResponse200: t.Array(ProjectNoteSchema),
  private_project_notes_createParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_noteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    note_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_note_updateParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    note_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_note_deleteParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    note_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  private_project_publishParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
