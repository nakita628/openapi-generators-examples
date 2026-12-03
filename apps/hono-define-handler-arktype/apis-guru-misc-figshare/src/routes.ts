import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  active: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account activity status'),
  created_date: type('string').describe('Date when account was created'),
  email: type('string').describe('User email'),
  first_name: type('string').describe('First Name'),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account group id'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account id'),
  institution_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account institution'),
  institution_user_id: type('string').describe('Account institution user id'),
  last_name: type('string').describe('Last Name'),
  maximum_file_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum upload size for account'),
  modified_date: type('string').describe('Date of last account modification'),
  pending_quota_request: type('boolean').describe('True if a quota request is pending'),
  quota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account quota'),
  used_quota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account total used quota'),
  used_quota_private: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account used private quota'),
  used_quota_public: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account public used quota'),
})

export type Account = typeof AccountSchema.infer

export const AccountCreateSchema = type({
  email: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Email of account'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('First Name'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  'institution_user_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Institution user id'),
  'is_active?': type('boolean').describe('Is account active'),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Last Name'),
  'quota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account quota'),
  'symplectic_user_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Symplectic user id'),
})

export type AccountCreate = typeof AccountCreateSchema.infer

export const AccountGroupRolesSchema = type({})

export type AccountGroupRoles = typeof AccountGroupRolesSchema.infer

export const AccountGroupRolesCreateSchema = type({})

export type AccountGroupRolesCreate = typeof AccountGroupRolesCreateSchema.infer

export const AccountReportSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account which generated this report.'),
  created_date: type('string').describe('Date when the AccountReport was requested'),
  download_url: type('string.url').describe('The download link for the generated XLSX'),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The group ID that was used to filter the report, if any.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A unique ID for the AccountRecord'),
  status: type("'missing' | 'pending' | 'done'").describe('Status of the report'),
})

export type AccountReport = typeof AccountReportSchema.infer

export const AccountUpdateSchema = type({
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  is_active: type('boolean').describe('Is account active'),
})

export type AccountUpdate = typeof AccountUpdateSchema.infer

export const TimelineUpdateSchema = type({
  'firstOnline?': type('string').describe('Online posted date'),
  'publisherAcceptance?': type('string').describe(
    'Date when the item was accepted for publication',
  ),
  'publisherPublication?': type('string').describe('Publish date'),
})

export type TimelineUpdate = typeof TimelineUpdateSchema.infer

export const TimelineSchema = TimelineUpdateSchema

export type Timeline = typeof TimelineSchema.infer

export const ArticleSchema = type({
  defined_type: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Type of article identifier'),
  defined_type_name: type('string').describe('Name of the article type identifier'),
  doi: type('string').describe('DOI'),
  group_id: type('number | null').describe('Group ID'),
  handle: type('string').describe('Handle'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for article'),
  published_date: type('string | null').describe('Posted date'),
  thumb: type('string.url').describe('Thumbnail image'),
  timeline: TimelineSchema,
  title: type('string').describe('Title of article'),
  url: type('string.url').describe('Api endpoint for article'),
  url_private_api: type('string.url').describe('Private Api endpoint for article'),
  url_private_html: type('string.url').describe('Private site endpoint for article'),
  url_public_api: type('string.url').describe('Public Api endpoint for article'),
  url_public_html: type('string.url').describe('Public site endpoint for article'),
})

export type Article = typeof ArticleSchema.infer

export const CategorySchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Category id'),
  parent_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent category'),
  path: type('string').describe('Path to all ancestor ids'),
  source_id: type('string').describe('ID in original standard taxonomy'),
  taxonomy_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal id of taxonomy the category is part of'),
  title: type('string').describe('Category title'),
})

export type Category = typeof CategorySchema.infer

export const LicenseSchema = type({
  name: type('string').describe('License name'),
  url: type('string.url').describe('License url'),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('License value'),
})

export type License = typeof LicenseSchema.infer

export const ProjectArticleSchema = ArticleSchema

export type ProjectArticle = typeof ProjectArticleSchema.infer

export const AuthorSchema = type({
  full_name: type('string').describe('Author full name'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Author id'),
  is_active: type('boolean').describe('True if author has published items'),
  orcid_id: type('string').describe('Author Orcid'),
  url_name: type('string').describe('Author url name'),
})

export type Author = typeof AuthorSchema.infer

export const CustomArticleFieldSchema = type({
  is_mandatory: type('boolean | null').describe('True if field completion is mandatory'),
  name: type('string').describe('Custom  metadata name'),
  value: type('string').describe('Custom metadata value'),
})

export type CustomArticleField = typeof CustomArticleFieldSchema.infer

export const GroupEmbargoOptionsSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Embargo option id'),
  ip_name: type('string').describe('IP range name; value appears if type is ip_range'),
  type: type("'logged_in' | 'ip_range' | 'administrator'").describe('Embargo permission type'),
})

export type GroupEmbargoOptions = typeof GroupEmbargoOptionsSchema.infer

export const PublicFileSchema = type({
  computed_md5: type('string').describe('File computed md5'),
  download_url: type('string.url').describe('Url for file download'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File id'),
  is_link_only: type('boolean').describe('True if file is hosted somewhere else'),
  name: type('string').describe('File name'),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size'),
  supplied_md5: type('string').describe('File supplied md5'),
})

export type PublicFile = typeof PublicFileSchema.infer

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = typeof ArticleCompleteSchema.infer

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = typeof ArticleCompletePrivateSchema.infer

export const ArticleConfidentialitySchema = type({
  is_confidential: type('boolean').describe('True if article is confidential'),
  reason: type('string').describe('Reason for confidentiality'),
})

export type ArticleConfidentiality = typeof ArticleConfidentialitySchema.infer

export const CustomArticleFieldAddSchema = type({
  name: type('string').describe('Custom  metadata name'),
  value: type('unknown').describe('Custom metadata value'),
})

export type CustomArticleFieldAdd = typeof CustomArticleFieldAddSchema.infer

export const FundingCreateSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A funding ID as returned by the Funding Search endpoint'),
  'title?': type('string').describe('The title of the new user created funding'),
})

export type FundingCreate = typeof FundingCreateSchema.infer

export const ArticleCreateSchema = type({
  'authors?': type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
  'categories?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
  'categories_by_source_id?': type('string[]').describe(
    'List of category source ids to be associated with the article, supersedes the categories property',
  ),
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the article',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'defined_type?': type('string').describe(
    '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The article description. In a publisher case, usually this is the remote article description',
    ),
  'doi?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'funding?': type('string').describe('Grant number or funding authority'),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  'handle?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'is_metadata_record?': type('boolean').describe('True if article has no files'),
  'keywords?': type('string[]').describe(
    'List of tags to be associated with the article. Tags can be used instead',
  ),
  'license?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('License id for this article.'),
  'metadata_reason?': type('string').describe('Article metadata reason'),
  'references?': type('string[]').describe(
    'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
  ),
  'resource_doi?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  ),
  'resource_title?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  ),
  'tags?': type('string[]').describe(
    'List of tags to be associated with the article. Keywords can be used instead',
  ),
  'timeline?': TimelineUpdateSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of article'),
})

export type ArticleCreate = typeof ArticleCreateSchema.infer

export const ArticleDOISchema = type({ doi: type('string').describe('Reserved DOI') })

export type ArticleDOI = typeof ArticleDOISchema.infer

export const ArticleEmbargoSchema = type({
  embargo_date: type('string | null').describe('Date when embargo lifts'),
  embargo_options: type(type({}))
    .array()
    .describe(
      'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
    ),
  embargo_reason: type('string').describe('Reason for embargo'),
  embargo_title: type('string').describe('Title for embargo'),
  embargo_type: type('string | null').describe('Embargo type'),
  is_embargoed: type('boolean').describe('True if embargoed'),
})

export type ArticleEmbargo = typeof ArticleEmbargoSchema.infer

export const ArticleEmbargoUpdaterSchema = type({
  embargo_date: type('string').describe(
    "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
  ),
  'embargo_options?': type(type({}))
    .array()
    .describe(
      "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
    ),
  'embargo_reason?': type('string').describe('Reason for setting embargo'),
  'embargo_title?': type('string').describe('Title for embargo'),
  embargo_type: type("'article' | 'file'").describe(
    'Embargo can be enabled at the article or the file level. Possible values: article, file',
  ),
  is_embargoed: type('boolean').describe('Embargo status'),
})

export type ArticleEmbargoUpdater = typeof ArticleEmbargoUpdaterSchema.infer

export const ArticleHandleSchema = type({ handle: type('string').describe('Reserved Handle') })

export type ArticleHandle = typeof ArticleHandleSchema.infer

export const ArticleProjectCreateSchema = type({
  'authors?': type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
  'categories?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
  'categories_by_source_id?': type('string[]').describe(
    'List of category source ids to be associated with the article, supersedes the categories property',
  ),
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the article',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'defined_type?': type('string').describe(
    '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The article description. In a publisher case, usually this is the remote article description',
    ),
  'doi?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'funding?': type('string').describe('Grant number or funding authority'),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'handle?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'keywords?': type('string[]').describe(
    'List of tags to be associated with the article. Tags can be used instead',
  ),
  'license?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('License id for this article.'),
  'references?': type('string[]').describe(
    'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
  ),
  'resource_doi?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  ),
  'resource_title?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  ),
  'tags?': type('string[]').describe(
    'List of tags to be associated with the article. Keywords can be used instead',
  ),
  'timeline?': TimelineUpdateSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of article'),
})

export type ArticleProjectCreate = typeof ArticleProjectCreateSchema.infer

export const CommonSearchSchema = type({
  'group?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'only return collections from this group',
  ),
  'institution?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'only return collections from this institution',
  ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('Number of results included on a page. Used for pagination with query'),
  'modified_since?': type('string').describe(
    'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe(
      'Where to start the listing(the offset of the first result). Used for pagination with limit',
    ),
  'order_direction?': type("'asc' | 'desc'").describe('Direction of ordering'),
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe('Page number. Used for pagination with page_size'),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('The number of results included on a page. Used for pagination with page'),
  'published_since?': type('string').describe(
    'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
  ),
  'search_for?': type('string').describe('Search term'),
})

export type CommonSearch = typeof CommonSearchSchema.infer

export const ArticleSearchSchema = CommonSearchSchema

export type ArticleSearch = typeof ArticleSearchSchema.infer

export const ArticleUpdateSchema = type({
  'authors?': type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
  'categories?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
  'categories_by_source_id?': type('string[]').describe(
    'List of category source ids to be associated with the article, supersedes the categories property',
  ),
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the article',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'defined_type?': type('string').describe(
    '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The article description. In a publisher case, usually this is the remote article description',
    ),
  'doi?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'funding?': type('string').describe('Grant number or funding authority'),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  'handle?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'is_metadata_record?': type('boolean').describe('True if article has no files'),
  'keywords?': type('string[]').describe(
    'List of tags to be associated with the article. Tags can be used instead',
  ),
  'license?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('License id for this article.'),
  'metadata_reason?': type('string').describe('Article metadata reason'),
  'references?': type('string[]').describe(
    'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
  ),
  'resource_doi?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  ),
  'resource_title?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  ),
  'tags?': type('string[]').describe(
    'List of tags to be associated with the article. Keywords can be used instead',
  ),
  'timeline?': TimelineUpdateSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of article'),
})

export type ArticleUpdate = typeof ArticleUpdateSchema.infer

export const ArticleVersionsSchema = type({
  url: type('string.url').describe('Api endpoint for the item version'),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version number'),
})

export type ArticleVersions = typeof ArticleVersionsSchema.infer

export const ArticleWithProjectSchema = ArticleSchema

export type ArticleWithProject = typeof ArticleWithProjectSchema.infer

export const ArticlesCreatorSchema = type({
  articles: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Id of article'),
  )
    .array()
    .describe('List of article ids'),
})

export type ArticlesCreator = typeof ArticlesCreatorSchema.infer

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = typeof AuthorCompleteSchema.infer

export const AuthorsCreatorSchema = type({
  authors: type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
})

export type AuthorsCreator = typeof AuthorsCreatorSchema.infer

export const CategoriesCreatorSchema = type({
  categories: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Id of category'),
  )
    .array()
    .describe('List of category ids'),
})

export type CategoriesCreator = typeof CategoriesCreatorSchema.infer

export const CollaboratorSchema = type({
  name: type('string').describe('Collaborator name'),
  role_name: type('string').describe('Collaborator role'),
  user_id: type('number.integer').describe('Collaborator id'),
})

export type Collaborator = typeof CollaboratorSchema.infer

export const CollectionSchema = type({
  doi: type('string').describe('Collection DOI'),
  handle: type('string').describe('Collection Handle'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Collection id'),
  published_date: type('string | null').describe('Date when collection was published '),
  timeline: TimelineSchema,
  title: type('string').describe('Collection title'),
  url: type('string').describe('Api endpoint'),
})

export type Collection = typeof CollectionSchema.infer

export const FundingInformationSchema = type({
  funder_name: type('string').describe("Funder's name"),
  grant_code: type('string').describe('The grant code'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Funding id'),
  is_user_defined: type('boolean').describe(
    'Return whether the grant has been introduced manually',
  ),
  title: type('string').describe('The funding name'),
  url: type('string.url').describe('The grant url'),
})

export type FundingInformation = typeof FundingInformationSchema.infer

export const CollectionCompleteSchema = CollectionSchema

export type CollectionComplete = typeof CollectionCompleteSchema.infer

export const CollectionCompletePrivateSchema = CollectionSchema

export type CollectionCompletePrivate = typeof CollectionCompletePrivateSchema.infer

export const CollectionCreateSchema = type({
  'articles?': type('number.integer[]').describe(
    'List of articles to be associated with the collection',
  ),
  'authors?': type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
  'categories?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of category ids to be associated with the collection(e.g [1, 23, 33, 66])'),
  'categories_by_source_id?': type('string[]').describe(
    'List of category source ids to be associated with the collection, supersedes the categories property',
  ),
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the collection',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The collection description. In a publisher case, usually this is the remote collection description',
    ),
  'doi?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'funding?': type('string').describe('Grant number or funding authority'),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  'handle?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'keywords?': type('string[]').describe(
    'List of tags to be associated with the collection. Tags can be used instead',
  ),
  'references?': type('string[]').describe(
    'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
  ),
  'resource_doi?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  ),
  'resource_id?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article id',
  ),
  'resource_link?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article link',
  ),
  'resource_title?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  ),
  'resource_version?': type('number.integer').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article version',
  ),
  'tags?': type('string[]').describe(
    'List of tags to be associated with the collection. Keywords can be used instead',
  ),
  'timeline?': TimelineUpdateSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of collection'),
})

export type CollectionCreate = typeof CollectionCreateSchema.infer

export const CollectionDOISchema = type({ doi: type('string').describe('Reserved DOI') })

export type CollectionDOI = typeof CollectionDOISchema.infer

export const CollectionHandleSchema = type({ handle: type('string').describe('Reserved Handle') })

export type CollectionHandle = typeof CollectionHandleSchema.infer

export const CollectionPrivateLinkCreatorSchema = type({
  'expires_date?': type('string').describe(
    'Date when this private link should expire - optional. By default private links expire in 365 days.',
  ),
  'read_only?': type('boolean').describe(
    'Optional, default true. Set to false to give private link users editing rights for this collection.',
  ),
})

export type CollectionPrivateLinkCreator = typeof CollectionPrivateLinkCreatorSchema.infer

export const CollectionSearchSchema = CommonSearchSchema

export type CollectionSearch = typeof CollectionSearchSchema.infer

export const CollectionUpdateSchema = type({
  'articles?': type('number.integer[]').describe(
    'List of articles to be associated with the collection',
  ),
  'authors?': type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
  'categories?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of category ids to be associated with the collection (e.g [1, 23, 33, 66])'),
  'categories_by_source_id?': type('string[]').describe(
    'List of category source ids to be associated with the article, supersedes the categories property',
  ),
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the collection',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The collection description. In a publisher case, usually this is the remote collection description',
    ),
  'doi?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'funding?': type('string').describe('Grant number or funding authority'),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    ),
  'handle?': type('string').describe(
    'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  ),
  'keywords?': type('string[]').describe(
    'List of tags to be associated with the collection. Tags can be used instead',
  ),
  'references?': type('string[]').describe(
    'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
  ),
  'resource_doi?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  ),
  'resource_id?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article id',
  ),
  'resource_link?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article link',
  ),
  'resource_title?': type('string').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  ),
  'resource_version?': type('number.integer').describe(
    'Not applicable to regular users. In a publisher case, this is the publisher article version',
  ),
  'tags?': type('string[]').describe(
    'List of tags to be associated with the collection. Keywords can be used instead',
  ),
  'timeline?': TimelineUpdateSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of collection'),
})

export type CollectionUpdate = typeof CollectionUpdateSchema.infer

export const CollectionVersionsSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version number'),
  url: type('string.url').describe('Api endpoint for the collection version'),
})

export type CollectionVersions = typeof CollectionVersionsSchema.infer

export const ConfidentialityCreatorSchema = type({
  reason: type('string').describe('Reason for confidentiality'),
})

export type ConfidentialityCreator = typeof ConfidentialityCreatorSchema.infer

export const CreateProjectResponseSchema = type({
  entity_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Figshare ID of the entity'),
  location: type('string.url').describe('Url for entity'),
})

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const CurationSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account of the owner of the article of this review.'),
  article_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the article of this review.'),
  assigned_to: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account to which this review is assigned.'),
  comments_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of comments in the review.'),
  created_date: type('string').describe('The creation date of the review.'),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The group in which the article is present.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The review id'),
  modified_date: type('string').describe('The date the review has been modified.'),
  review_date: type('string | null').describe(
    'The last time a comment has been added to the review.',
  ),
  status: type("'pending' | 'approved' | 'rejected' | 'closed'").describe(
    'The status of the review.',
  ),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Version number of the article in review.'),
})

export type Curation = typeof CurationSchema.infer

export const CurationCommentSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account which generated this comment.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the comment.'),
  text: type('string').describe('The value/content of the comment.'),
  type: type("'comment' | 'approved' | 'rejected' | 'closed'").describe(
    'The ID of the account which generated this comment.',
  ),
})

export type CurationComment = typeof CurationCommentSchema.infer

export const CurationCommentCreateSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The contents/value of the comment'),
})

export type CurationCommentCreate = typeof CurationCommentCreateSchema.infer

export const CurationDetailSchema = CurationSchema

export type CurationDetail = typeof CurationDetailSchema.infer

export const ErrorMessageSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A machine friendly error code, used by the dev team to identify the error.'),
  'message?': type('string').describe('A human friendly message explaining the error.'),
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const FileCreatorSchema = type({
  'link?': type('string').describe(
    'Url for an existing file that will not be uploaded to Figshare',
  ),
  'md5?': type('string').describe('MD5 sum pre-computed on client side.'),
  'name?': type('string').describe(
    'File name including the extension; can be omitted only for linked files.',
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size in bytes; can be omitted only for linked files.'),
})

export type FileCreator = typeof FileCreatorSchema.infer

export const FileIdSchema = type({
  'file_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File ID'),
})

export type FileId = typeof FileIdSchema.infer

export const FundingSearchSchema = type({ 'search_for?': type('string').describe('Search term') })

export type FundingSearch = typeof FundingSearchSchema.infer

export const GroupSchema = type({
  association_criteria: type('string').describe('HR code associated with group, if code exists'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Group id'),
  name: type('string').describe('Group name'),
  parent_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parent group if any'),
  resource_id: type('string').describe('Group resource id'),
})

export type Group = typeof GroupSchema.infer

export const InstitutionSchema = type({
  domain: type('string | null').describe('Institution domain'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Institution id'),
  name: type('string').describe('Institution name'),
})

export type Institution = typeof InstitutionSchema.infer

export const InstitutionAccountsSearchSchema = type({
  'email?': type('string').describe('filter by email'),
  'institution_user_id?': type('string').describe('filter by institution_user_id'),
  'is_active?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 1n || ctx.mustBe('at most 1'))
    .describe('Filter by active status'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('Number of results included on a page. Used for pagination with query'),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe(
      'Where to start the listing(the offset of the first result). Used for pagination with limit',
    ),
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe('Page number. Used for pagination with page_size'),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('The number of results included on a page. Used for pagination with page'),
  'search_for?': type('string').describe('Search term'),
})

export type InstitutionAccountsSearch = typeof InstitutionAccountsSearchSchema.infer

export const ItemTypeSchema = type({
  icon: type('string').describe('The string identifying the icon of the item type.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('The ID of the item type.'),
  is_selectable: type('boolean').describe('The selectable status'),
  name: type('string').describe('The name of the item type'),
  public_description: type('string').describe('The description of the item type.'),
  string_id: type('string').describe('The string identifier of the item type.'),
  url_name: type('string').describe('The URL name of the item type.'),
})

export type ItemType = typeof ItemTypeSchema.infer

export const LocationSchema = type({ location: type('string.url').describe('Url for item') })

export type Location = typeof LocationSchema.infer

export const LocationWarningsSchema = type({
  entity_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Figshare ID of the entity'),
  location: type('string.url').describe('Url for entity'),
  warnings: type('string[]').describe('Issues encountered during the operation'),
})

export type LocationWarnings = typeof LocationWarningsSchema.infer

export const LocationWarningsUpdateSchema = type({
  location: type('string.url').describe('Url for entity'),
  warnings: type('string[]').describe('Issues encountered during the operation'),
})

export type LocationWarningsUpdate = typeof LocationWarningsUpdateSchema.infer

export const PrivateArticleSearchSchema = ArticleSearchSchema

export type PrivateArticleSearch = typeof PrivateArticleSearchSchema.infer

export const PrivateAuthorsSearchSchema = type({
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Return only authors in this group or subgroups of the group'),
  'institution_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Return only authors associated to this institution'),
  'is_active?': type('boolean').describe('Return only active authors if True'),
  'is_public?': type('boolean').describe('Return only authors that have published items if True'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('Number of results included on a page. Used for pagination with query'),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe(
      'Where to start the listing(the offset of the first result). Used for pagination with limit',
    ),
  'orcid?': type('string').describe('Orcid of author'),
  'order?': type(
    "'published_date' | 'modified_date' | 'views' | 'shares' | 'downloads' | 'cites'",
  ).describe('The field by which to order. Default varies by endpoint/resource.'),
  'order_direction?': type("'asc' | 'desc'").describe('Direction of ordering'),
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000'))
    .describe('Page number. Used for pagination with page_size'),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe('The number of results included on a page. Used for pagination with page'),
  'search_for?': type('string').describe('Search term'),
})

export type PrivateAuthorsSearch = typeof PrivateAuthorsSearchSchema.infer

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export type PrivateCollectionSearch = typeof PrivateCollectionSearchSchema.infer

export const PrivateFileSchema = PublicFileSchema

export type PrivateFile = typeof PrivateFileSchema.infer

export const PrivateLinkSchema = type({
  expires_date: type('string').describe('Date when link will expire'),
  html_location: type('string.url').describe('HTML url for private link'),
  id: type('string').describe('Private link id'),
  is_active: type('boolean').describe('True if private link is active'),
})

export type PrivateLink = typeof PrivateLinkSchema.infer

export const PrivateLinkCreatorSchema = type({
  'expires_date?': type('string').describe(
    'Date when this private link should expire - optional. By default private links expire in 365 days.',
  ),
  'read_only?': type('boolean').describe(
    'Optional, default true. Set to false to give private link users editing rights for this collection.',
  ),
})

export type PrivateLinkCreator = typeof PrivateLinkCreatorSchema.infer

export const PrivateLinkResponseSchema = type({
  html_location: type('string.url').describe('HTML url for private link'),
  location: type('string.url').describe('Url for private link'),
  token: type('string').describe('Token for private link'),
})

export type PrivateLinkResponse = typeof PrivateLinkResponseSchema.infer

export const ProjectSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Project id'),
  published_date: type('string | null').describe('Date when project was published'),
  title: type('string').describe('Project title'),
  url: type('string').describe('Api endpoint'),
})

export type Project = typeof ProjectSchema.infer

export const ProjectCollaboratorSchema = type({
  name: type('string').describe('Collaborator name'),
  role_name: type('string').describe('Collaborator role'),
  status: type('string').describe('Status of collaborator invitation'),
  user_id: type('number.integer').describe('Collaborator id'),
})

export type ProjectCollaborator = typeof ProjectCollaboratorSchema.infer

export const ProjectCollaboratorInviteSchema = type({
  'comment?': type('string').describe('Text sent when inviting the user to the project'),
  'email?': type('string').describe('Collaborator email'),
  role_name: type("'viewer' | 'collaborator'").describe(
    'Role of the the collaborator inside the project',
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('User id of the collaborator'),
})

export type ProjectCollaboratorInvite = typeof ProjectCollaboratorInviteSchema.infer

export const ProjectCompleteSchema = ProjectSchema

export type ProjectComplete = typeof ProjectCompleteSchema.infer

export const ProjectPrivateSchema = ProjectSchema

export type ProjectPrivate = typeof ProjectPrivateSchema.infer

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export type ProjectCompletePrivate = typeof ProjectCompletePrivateSchema.infer

export const ProjectCreateSchema = type({
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the project',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('Project description'),
  'funding?': type('string').describe(
    'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
  ),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Only if project type is group.'),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The title for this project - mandatory. 3 - 1000 characters.'),
})

export type ProjectCreate = typeof ProjectCreateSchema.infer

export const ProjectNoteSchema = type({
  abstract: type('string').describe('Note Abstract - short/truncated content'),
  created_date: type('string').describe('Date when note was created'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Project note id'),
  modified_date: type('string').describe('Date when note was last modified'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('User who wrote the note'),
  user_name: type('string').describe('Username of the one who wrote the note'),
})

export type ProjectNote = typeof ProjectNoteSchema.infer

export const ProjectNoteCreateSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('Text of the note'),
})

export type ProjectNoteCreate = typeof ProjectNoteCreateSchema.infer

export const ProjectNotePrivateSchema = ProjectNoteSchema

export type ProjectNotePrivate = typeof ProjectNotePrivateSchema.infer

export const ProjectUpdateSchema = type({
  'custom_fields?': type({}).describe(
    'List of key, values pairs to be associated with the project',
  ),
  'custom_fields_list?': type(CustomArticleFieldAddSchema)
    .array()
    .describe('List of custom fields values, supersedes custom_fields parameter'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('Project description'),
  'funding?': type('string').describe(
    'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
  ),
  'funding_list?': type(FundingCreateSchema).array().describe('Funding creation / update items'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The title for this project - mandatory. 3 - 1000 characters.'),
})

export type ProjectUpdate = typeof ProjectUpdateSchema.infer

export const ProjectsSearchSchema = CommonSearchSchema

export type ProjectsSearch = typeof ProjectsSearchSchema.infer

export const ResourceSchema = type({
  'doi?': type('string').describe('DOI of resource item'),
  'id?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('ID of resource item'),
  'link?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link of resource item'),
  'status?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Status of resource item'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Title of resource item'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Version of resource item'),
})

export type Resource = typeof ResourceSchema.infer

export const ResponseMessageSchema = type({
  message: type('string').describe('Response message text'),
})

export type ResponseMessage = typeof ResponseMessageSchema.infer

export const RoleSchema = type({
  category: type('string').describe('Role category'),
  description: type('string').describe('Role description'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Role id'),
  name: type('string').describe('Role name'),
})

export type Role = typeof RoleSchema.infer

export const ShortAccountSchema = type({
  active: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account activity status'),
  email: type('string').describe('User email'),
  first_name: type('string').describe('First Name'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account id'),
  institution_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Account institution'),
  institution_user_id: type('string').describe('Account institution user id'),
  last_name: type('string').describe('Last Name'),
  orcid_id: type('string').describe('ORCID iD associated to account'),
  quota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total storage available to account, in bytes'),
  used_quota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Storage used by the account, in bytes'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'User id associated with account, useful for example for adding the account as an author to an item',
    ),
})

export type ShortAccount = typeof ShortAccountSchema.infer

export const ShortCustomFieldSchema = type({
  field_type: type(
    "'text' | 'textarea' | 'dropdown' | 'url' | 'email' | 'date' | 'dropdown_large_list'",
  ).describe('Custom field type'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Custom field id'),
  name: type('string').describe('Custom field name'),
})

export type ShortCustomField = typeof ShortCustomFieldSchema.infer

export const UploadFilePartSchema = type({
  'endOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indexes on byte range. zero-based and inclusive'),
  'locked?': type('boolean').describe(
    'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
  ),
  'partNo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File part id'),
  'startOffset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indexes on byte range. zero-based and inclusive'),
  'status?': type("'PENDING' | 'COMPLETE'").describe('part status'),
})

export type UploadFilePart = typeof UploadFilePartSchema.infer

export const UploadInfoSchema = type({
  'md5?': type('string').describe('md5 provided on upload initialization'),
  'name?': type('string').describe('name of file on upload server'),
  'parts?': type(UploadFilePartSchema).array().describe('Uploads parts'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('size of file in bytes'),
  'status?': type("'PENDING' | 'COMPLETED' | 'ABORTED'").describe('Upload status'),
  'token?': type('string').describe('token received after initializing a file upload'),
})

export type UploadInfo = typeof UploadInfoSchema.infer

export const UserSchema = type({
  first_name: type('string').describe('First Name'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('User id'),
  is_active: type('boolean').describe('Account activity status'),
  is_public: type('boolean').describe('Account public status'),
  job_title: type('string').describe('User Job title'),
  last_name: type('string').describe('Last Name'),
  name: type('string').describe('Full Name'),
  orcid_id: type('string').describe('Orcid associated to this User'),
  url_name: type('string').describe('Name that appears in website url'),
})

export type User = typeof UserSchema.infer

export const OAuth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://figshare.com/account/applications/authorize',
      scopes: { all: 'Grants all access' },
      tokenUrl: 'https://api.figshare.com/v2/token',
    },
  },
  type: 'oauth2',
}

export const ArticleUpdateRequestBody = {
  content: { 'application/json': { schema: ArticleUpdateSchema } },
  description: 'Article description',
  required: true,
}
export const AuthorsCreatorRequestBody = {
  content: { 'application/json': { schema: AuthorsCreatorSchema } },
  description: 'Authors description',
  required: true,
}
export const AuthorsCreator2RequestBody = {
  content: { 'application/json': { schema: AuthorsCreatorSchema } },
  description: 'List of authors',
  required: true,
}
export const CategoriesCreatorRequestBody = {
  content: { 'application/json': { schema: CategoriesCreatorSchema } },
  required: true,
}
export const CategoriesCreator2RequestBody = {
  content: { 'application/json': { schema: CategoriesCreatorSchema } },
  description: 'Categories list',
  required: true,
}
export const CollectionPrivateLinkCreatorRequestBody = {
  content: { 'application/json': { schema: CollectionPrivateLinkCreatorSchema } },
}
export const PrivateLinkCreatorRequestBody = {
  content: { 'application/json': { schema: PrivateLinkCreatorSchema } },
}
export const ProjectNoteCreateRequestBody = {
  content: { 'application/json': { schema: ProjectNoteCreateSchema } },
  description: 'Note message',
  required: true,
}
export const ProjectsSearchRequestBody = {
  content: { 'application/json': { schema: ProjectsSearchSchema } },
  description: 'Search Parameters',
}
export const ResourceRequestBody = {
  content: { 'application/json': { schema: ResourceSchema } },
  description: 'Resource data',
  required: true,
}

export const getAccountHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAccountArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const postAccountArticlesHandler = defineHandler({
  json: { '~standard': ArticleCreateSchema['~standard'] },
  response: { '~standard': LocationWarningsSchema['~standard'] },
})

export const getAccountArticlesExportHandler = defineHandler({
  query: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(AccountReportSchema).array()['~standard'] },
})

export const postAccountArticlesExportHandler = defineHandler({
  response: { '~standard': AccountReportSchema['~standard'] },
})

export const postAccountArticlesSearchHandler = defineHandler({
  json: { '~standard': PrivateArticleSearchSchema['~standard'] },
  response: { '~standard': type(ArticleWithProjectSchema).array()['~standard'] },
})

export const getAccountArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleCompletePrivateSchema['~standard'] },
})

export const putAccountArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ArticleUpdateSchema['~standard'] },
  response: { '~standard': LocationWarningsUpdateSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(AuthorSchema).array()['~standard'] },
})

export const putAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AuthorsCreatorSchema['~standard'] },
})

export const postAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AuthorsCreatorSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdAuthorsAuthorIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(CategorySchema).array()['~standard'] },
})

export const putAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CategoriesCreatorSchema['~standard'] },
})

export const postAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CategoriesCreatorSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      category_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleConfidentialitySchema['~standard'] },
})

export const putAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ConfidentialityCreatorSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleEmbargoSchema['~standard'] },
})

export const putAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ArticleEmbargoUpdaterSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdFilesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(PrivateFileSchema).array()['~standard'] },
})

export const postAccountArticlesArticleIdFilesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': FileCreatorSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const getAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': PrivateFileSchema['~standard'] },
})

export const postAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const deleteAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(PrivateLinkSchema).array()['~standard'] },
})

export const postAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': PrivateLinkCreatorSchema['~standard'] },
  response: { '~standard': PrivateLinkResponseSchema['~standard'] },
})

export const putAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: 'string',
    })['~standard'],
  },
  json: { '~standard': PrivateLinkCreatorSchema['~standard'] },
})

export const deleteAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: 'string',
    })['~standard'],
  },
})

export const postAccountArticlesArticleIdPublishHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postAccountArticlesArticleIdReserveDoiHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleDOISchema['~standard'] },
})

export const postAccountArticlesArticleIdReserveHandleHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleHandleSchema['~standard'] },
})

export const postAccountArticlesArticleIdResourceHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ResourceSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const putAccountArticlesArticleIdVersionsVersionIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ArticleUpdateSchema['~standard'] },
  response: { '~standard': LocationWarningsUpdateSchema['~standard'] },
})

export const putAccountArticlesArticleIdVersionsVersionIdUpdateThumbHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': FileIdSchema['~standard'] },
})

export const postAccountAuthorsSearchHandler = defineHandler({
  json: { '~standard': PrivateAuthorsSearchSchema['~standard'] },
  response: { '~standard': type(AuthorSchema).array()['~standard'] },
})

export const getAccountAuthorsAuthorIdHandler = defineHandler({
  param: {
    '~standard': type({
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': AuthorCompleteSchema['~standard'] },
})

export const getAccountCategoriesHandler = defineHandler({
  response: { '~standard': type(CategorySchema).array()['~standard'] },
})

export const getAccountCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views' | 'shares' | 'cites'",
      'order_direction?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': type(CollectionSchema).array()['~standard'] },
})

export const postAccountCollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreateSchema['~standard'] },
  response: { '~standard': LocationWarningsSchema['~standard'] },
})

export const postAccountCollectionsSearchHandler = defineHandler({
  json: { '~standard': PrivateCollectionSearchSchema['~standard'] },
  response: { '~standard': type(CollectionSchema).array()['~standard'] },
})

export const getAccountCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CollectionCompletePrivateSchema['~standard'] },
})

export const putAccountCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CollectionUpdateSchema['~standard'] },
  response: { '~standard': LocationWarningsUpdateSchema['~standard'] },
})

export const deleteAccountCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const putAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ArticlesCreatorSchema['~standard'] },
})

export const postAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ArticlesCreatorSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteAccountCollectionsCollectionIdArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(AuthorSchema).array()['~standard'] },
})

export const putAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AuthorsCreatorSchema['~standard'] },
})

export const postAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AuthorsCreatorSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteAccountCollectionsCollectionIdAuthorsAuthorIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(CategorySchema).array()['~standard'] },
})

export const putAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CategoriesCreatorSchema['~standard'] },
})

export const postAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CategoriesCreatorSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteAccountCollectionsCollectionIdCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      category_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(PrivateLinkSchema).array()['~standard'] },
})

export const postAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CollectionPrivateLinkCreatorSchema['~standard'] },
  response: { '~standard': PrivateLinkResponseSchema['~standard'] },
})

export const putAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: 'string',
    })['~standard'],
  },
  json: { '~standard': CollectionPrivateLinkCreatorSchema['~standard'] },
})

export const deleteAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: 'string',
    })['~standard'],
  },
})

export const postAccountCollectionsCollectionIdPublishHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postAccountCollectionsCollectionIdReserveDoiHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CollectionDOISchema['~standard'] },
})

export const postAccountCollectionsCollectionIdReserveHandleHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CollectionHandleSchema['~standard'] },
})

export const postAccountCollectionsCollectionIdResourceHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ResourceSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postAccountFundingSearchHandler = defineHandler({
  json: { '~standard': FundingSearchSchema['~standard'] },
  response: { '~standard': type(FundingInformationSchema).array()['~standard'] },
})

export const getAccountInstitutionHandler = defineHandler({
  response: { '~standard': InstitutionSchema['~standard'] },
})

export const getAccountInstitutionAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'is_active?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 1n || ctx.mustBe('at most 1')),
      'institution_user_id?': 'string',
      'email?': 'string',
      'id_lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id_gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  response: { '~standard': type(ShortAccountSchema).array()['~standard'] },
})

export const postAccountInstitutionAccountsHandler = defineHandler({
  json: { '~standard': AccountCreateSchema['~standard'] },
})

export const postAccountInstitutionAccountsSearchHandler = defineHandler({
  json: { '~standard': InstitutionAccountsSearchSchema['~standard'] },
  response: { '~standard': type(ShortAccountSchema).array()['~standard'] },
})

export const putAccountInstitutionAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AccountUpdateSchema['~standard'] },
})

export const getAccountInstitutionArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views' | 'shares' | 'downloads' | 'cites'",
      'order_direction?': "'asc' | 'desc'",
      'published_since?': 'string',
      'modified_since?': 'string',
      'status?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': 'string',
      'item_type?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const getAccountInstitutionCustomFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(ShortCustomFieldSchema).array()['~standard'] },
})

export const postAccountInstitutionCustomFieldsCustomFieldIdItemsUploadHandler = defineHandler({
  param: {
    '~standard': type({
      custom_field_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'external_file?': type('File').describe('CSV file to be uploaded') })[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAccountInstitutionEmbargoOptionsHandler = defineHandler({
  response: { '~standard': type(GroupEmbargoOptionsSchema).array()['~standard'] },
})

export const getAccountInstitutionGroupsHandler = defineHandler({
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const getAccountInstitutionGroupsGroupIdEmbargoOptionsHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(GroupEmbargoOptionsSchema).array()['~standard'] },
})

export const getAccountInstitutionReviewCurationIdHandler = defineHandler({
  param: {
    '~standard': type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CurationDetailSchema['~standard'] },
})

export const getAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': CurationCommentSchema['~standard'] },
})

export const postAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': CurationCommentCreateSchema['~standard'] },
})

export const getAccountInstitutionReviewsHandler = defineHandler({
  query: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'article_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'status?': "'pending' | 'approved' | 'rejected' | 'closed'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': CurationSchema['~standard'] },
})

export const getAccountInstitutionRolesHandler = defineHandler({
  response: { '~standard': type(RoleSchema).array()['~standard'] },
})

export const getAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': AccountGroupRolesSchema['~standard'] },
})

export const postAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': AccountGroupRolesCreateSchema['~standard'] },
})

export const deleteAccountInstitutionRolesAccountIdGroupIdRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      role_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountInstitutionUsersAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getAccountLicensesHandler = defineHandler({
  response: { '~standard': type(LicenseSchema).array()['~standard'] },
})

export const getAccountProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views'",
      'order_direction?': "'asc' | 'desc'",
      'storage?': "'group' | 'individual'",
      'roles?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ProjectPrivateSchema).array()['~standard'] },
})

export const postAccountProjectsHandler = defineHandler({
  json: { '~standard': ProjectCreateSchema['~standard'] },
  response: { '~standard': CreateProjectResponseSchema['~standard'] },
})

export const postAccountProjectsSearchHandler = defineHandler({
  json: { '~standard': ProjectsSearchSchema['~standard'] },
  response: { '~standard': type(ProjectPrivateSchema).array()['~standard'] },
})

export const getAccountProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectCompletePrivateSchema['~standard'] },
})

export const putAccountProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ProjectUpdateSchema['~standard'] },
})

export const deleteAccountProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const postAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  json: { '~standard': ArticleProjectCreateSchema['~standard'] },
  response: { '~standard': LocationWarningsSchema['~standard'] },
})

export const getAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectArticleSchema['~standard'] },
})

export const deleteAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(PrivateFileSchema).array()['~standard'] },
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': PrivateFileSchema['~standard'] },
})

export const getAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(ProjectCollaboratorSchema).array()['~standard'] },
})

export const postAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ProjectCollaboratorInviteSchema['~standard'] },
  response: { '~standard': ResponseMessageSchema['~standard'] },
})

export const deleteAccountProjectsProjectIdCollaboratorsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postAccountProjectsProjectIdLeaveHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getAccountProjectsProjectIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': type(ProjectNoteSchema).array()['~standard'] },
})

export const postAccountProjectsProjectIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ProjectNoteCreateSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const getAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectNotePrivateSchema['~standard'] },
})

export const putAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  json: { '~standard': ProjectNoteCreateSchema['~standard'] },
})

export const deleteAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postAccountProjectsProjectIdPublishHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ResponseMessageSchema['~standard'] },
})

export const getArticlesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views' | 'shares' | 'downloads' | 'cites'",
      'order_direction?': "'asc' | 'desc'",
      'institution?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'published_since?': 'string',
      'modified_since?': 'string',
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': 'string',
      'item_type?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'doi?': 'string',
      'handle?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const postArticlesSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  json: { '~standard': ArticleSearchSchema['~standard'] },
  response: { '~standard': type(ArticleWithProjectSchema).array()['~standard'] },
})

export const getArticlesArticleIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleCompleteSchema['~standard'] },
})

export const getArticlesArticleIdFilesHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(PublicFileSchema).array()['~standard'] },
})

export const getArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': PublicFileSchema['~standard'] },
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleVersionsSchema).array()['~standard'] },
})

export const getArticlesArticleIdVersionsVNumberHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleCompleteSchema['~standard'] },
})

export const getArticlesArticleIdVersionsVNumberConfidentialityHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleConfidentialitySchema['~standard'] },
})

export const getArticlesArticleIdVersionsVNumberEmbargoHandler = defineHandler({
  param: {
    '~standard': type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ArticleEmbargoSchema['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  response: { '~standard': type(CategorySchema).array()['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views' | 'shares' | 'cites'",
      'order_direction?': "'asc' | 'desc'",
      'institution?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'published_since?': 'string',
      'modified_since?': 'string',
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': 'string',
      'doi?': 'string',
      'handle?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(CollectionSchema).array()['~standard'] },
})

export const postCollectionsSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  json: { '~standard': CollectionSearchSchema['~standard'] },
  response: { '~standard': type(CollectionSchema).array()['~standard'] },
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CollectionCompleteSchema['~standard'] },
})

export const getCollectionsCollectionIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const getCollectionsCollectionIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(CollectionVersionsSchema).array()['~standard'] },
})

export const getCollectionsCollectionIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': CollectionCompleteSchema['~standard'] },
})

export const getFileDownloadFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postInstitutionHrfeedUploadHandler = defineHandler({
  form: {
    '~standard': type({
      'hrfeed?': type('File').describe('You can find an example in the Hr Feed section'),
    })['~standard'],
  },
  response: { '~standard': ResponseMessageSchema['~standard'] },
})

export const getInstitutionsInstitutionStringIdArticlesFilterByHandler = defineHandler({
  param: { '~standard': type({ institution_string_id: 'string' })['~standard'] },
  query: { '~standard': type({ resource_id: 'string', filename: 'string' })['~standard'] },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})

export const getItemTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    })['~standard'],
  },
  response: { '~standard': type(ItemTypeSchema).array()['~standard'] },
})

export const getLicensesHandler = defineHandler({
  response: { '~standard': type(LicenseSchema).array()['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': "'published_date' | 'modified_date' | 'views'",
      'order_direction?': "'asc' | 'desc'",
      'institution?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'published_since?': 'string',
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(ProjectSchema).array()['~standard'] },
})

export const postProjectsSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-cursor?': 'string.uuid' })['~standard'] },
  json: { '~standard': ProjectsSearchSchema['~standard'] },
  response: { '~standard': type(ProjectSchema).array()['~standard'] },
})

export const getProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ProjectCompleteSchema['~standard'] },
})

export const getProjectsProjectIdArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': type(ArticleSchema).array()['~standard'] },
})
