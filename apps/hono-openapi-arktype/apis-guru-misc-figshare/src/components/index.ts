import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Account' })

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
}).configure({ ref: 'AccountCreate' })

export type AccountCreate = typeof AccountCreateSchema.infer

export const AccountGroupRolesSchema = type({}).configure({ ref: 'AccountGroupRoles' })

export type AccountGroupRoles = typeof AccountGroupRolesSchema.infer

export const AccountGroupRolesCreateSchema = type({}).configure({ ref: 'AccountGroupRolesCreate' })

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
}).configure({ ref: 'AccountReport' })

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
}).configure({ ref: 'AccountUpdate' })

export type AccountUpdate = typeof AccountUpdateSchema.infer

export const TimelineUpdateSchema = type({
  'firstOnline?': type('string').describe('Online posted date'),
  'publisherAcceptance?': type('string').describe(
    'Date when the item was accepted for publication',
  ),
  'publisherPublication?': type('string').describe('Publish date'),
}).configure({ ref: 'TimelineUpdate' })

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
}).configure({ ref: 'Article' })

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
}).configure({ ref: 'Category' })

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
}).configure({ ref: 'License' })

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
}).configure({ ref: 'Author' })

export type Author = typeof AuthorSchema.infer

export const CustomArticleFieldSchema = type({
  is_mandatory: type('boolean | null').describe('True if field completion is mandatory'),
  name: type('string').describe('Custom  metadata name'),
  value: type('string').describe('Custom metadata value'),
}).configure({ ref: 'CustomArticleField' })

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
}).configure({ ref: 'GroupEmbargoOptions' })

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
}).configure({ ref: 'PublicFile' })

export type PublicFile = typeof PublicFileSchema.infer

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = typeof ArticleCompleteSchema.infer

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = typeof ArticleCompletePrivateSchema.infer

export const ArticleConfidentialitySchema = type({
  is_confidential: type('boolean').describe('True if article is confidential'),
  reason: type('string').describe('Reason for confidentiality'),
}).configure({ ref: 'ArticleConfidentiality' })

export type ArticleConfidentiality = typeof ArticleConfidentialitySchema.infer

export const CustomArticleFieldAddSchema = type({
  name: type('string').describe('Custom  metadata name'),
  value: type('unknown').describe('Custom metadata value'),
}).configure({ ref: 'CustomArticleFieldAdd' })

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
}).configure({ ref: 'FundingCreate' })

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
}).configure({ ref: 'ArticleCreate' })

export type ArticleCreate = typeof ArticleCreateSchema.infer

export const ArticleDOISchema = type({ doi: type('string').describe('Reserved DOI') }).configure({
  ref: 'ArticleDOI',
})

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
}).configure({ ref: 'ArticleEmbargo' })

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
}).configure({ ref: 'ArticleEmbargoUpdater' })

export type ArticleEmbargoUpdater = typeof ArticleEmbargoUpdaterSchema.infer

export const ArticleHandleSchema = type({
  handle: type('string').describe('Reserved Handle'),
}).configure({ ref: 'ArticleHandle' })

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
}).configure({ ref: 'ArticleProjectCreate' })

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
}).configure({ ref: 'CommonSearch' })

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
}).configure({ ref: 'ArticleUpdate' })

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
}).configure({ ref: 'ArticleVersions' })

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
}).configure({ ref: 'ArticlesCreator' })

export type ArticlesCreator = typeof ArticlesCreatorSchema.infer

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = typeof AuthorCompleteSchema.infer

export const AuthorsCreatorSchema = type({
  authors: type(type({}))
    .array()
    .describe(
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    ),
}).configure({ ref: 'AuthorsCreator' })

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
}).configure({ ref: 'CategoriesCreator' })

export type CategoriesCreator = typeof CategoriesCreatorSchema.infer

export const CollaboratorSchema = type({
  name: type('string').describe('Collaborator name'),
  role_name: type('string').describe('Collaborator role'),
  user_id: type('number.integer').describe('Collaborator id'),
}).configure({ ref: 'Collaborator' })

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
}).configure({ ref: 'Collection' })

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
}).configure({ ref: 'FundingInformation' })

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
}).configure({ ref: 'CollectionCreate' })

export type CollectionCreate = typeof CollectionCreateSchema.infer

export const CollectionDOISchema = type({ doi: type('string').describe('Reserved DOI') }).configure(
  { ref: 'CollectionDOI' },
)

export type CollectionDOI = typeof CollectionDOISchema.infer

export const CollectionHandleSchema = type({
  handle: type('string').describe('Reserved Handle'),
}).configure({ ref: 'CollectionHandle' })

export type CollectionHandle = typeof CollectionHandleSchema.infer

export const CollectionPrivateLinkCreatorSchema = type({
  'expires_date?': type('string').describe(
    'Date when this private link should expire - optional. By default private links expire in 365 days.',
  ),
  'read_only?': type('boolean').describe(
    'Optional, default true. Set to false to give private link users editing rights for this collection.',
  ),
}).configure({ ref: 'CollectionPrivateLinkCreator' })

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
}).configure({ ref: 'CollectionUpdate' })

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
}).configure({ ref: 'CollectionVersions' })

export type CollectionVersions = typeof CollectionVersionsSchema.infer

export const ConfidentialityCreatorSchema = type({
  reason: type('string').describe('Reason for confidentiality'),
}).configure({ ref: 'ConfidentialityCreator' })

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
}).configure({ ref: 'CreateProjectResponse' })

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
}).configure({ ref: 'Curation' })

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
}).configure({ ref: 'CurationComment' })

export type CurationComment = typeof CurationCommentSchema.infer

export const CurationCommentCreateSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The contents/value of the comment'),
}).configure({ ref: 'CurationCommentCreate' })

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
}).configure({ ref: 'ErrorMessage' })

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
}).configure({ ref: 'FileCreator' })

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
}).configure({ ref: 'FileId' })

export type FileId = typeof FileIdSchema.infer

export const FundingSearchSchema = type({
  'search_for?': type('string').describe('Search term'),
}).configure({ ref: 'FundingSearch' })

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
}).configure({ ref: 'Group' })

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
}).configure({ ref: 'Institution' })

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
}).configure({ ref: 'InstitutionAccountsSearch' })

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
}).configure({ ref: 'ItemType' })

export type ItemType = typeof ItemTypeSchema.infer

export const LocationSchema = type({
  location: type('string.url').describe('Url for item'),
}).configure({ ref: 'Location' })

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
}).configure({ ref: 'LocationWarnings' })

export type LocationWarnings = typeof LocationWarningsSchema.infer

export const LocationWarningsUpdateSchema = type({
  location: type('string.url').describe('Url for entity'),
  warnings: type('string[]').describe('Issues encountered during the operation'),
}).configure({ ref: 'LocationWarningsUpdate' })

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
}).configure({ ref: 'PrivateAuthorsSearch' })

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
}).configure({ ref: 'PrivateLink' })

export type PrivateLink = typeof PrivateLinkSchema.infer

export const PrivateLinkCreatorSchema = type({
  'expires_date?': type('string').describe(
    'Date when this private link should expire - optional. By default private links expire in 365 days.',
  ),
  'read_only?': type('boolean').describe(
    'Optional, default true. Set to false to give private link users editing rights for this collection.',
  ),
}).configure({ ref: 'PrivateLinkCreator' })

export type PrivateLinkCreator = typeof PrivateLinkCreatorSchema.infer

export const PrivateLinkResponseSchema = type({
  html_location: type('string.url').describe('HTML url for private link'),
  location: type('string.url').describe('Url for private link'),
  token: type('string').describe('Token for private link'),
}).configure({ ref: 'PrivateLinkResponse' })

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
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectCollaboratorSchema = type({
  name: type('string').describe('Collaborator name'),
  role_name: type('string').describe('Collaborator role'),
  status: type('string').describe('Status of collaborator invitation'),
  user_id: type('number.integer').describe('Collaborator id'),
}).configure({ ref: 'ProjectCollaborator' })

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
}).configure({ ref: 'ProjectCollaboratorInvite' })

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
}).configure({ ref: 'ProjectCreate' })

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
}).configure({ ref: 'ProjectNote' })

export type ProjectNote = typeof ProjectNoteSchema.infer

export const ProjectNoteCreateSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('Text of the note'),
}).configure({ ref: 'ProjectNoteCreate' })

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
}).configure({ ref: 'ProjectUpdate' })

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
}).configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResponseMessageSchema = type({
  message: type('string').describe('Response message text'),
}).configure({ ref: 'ResponseMessage' })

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
}).configure({ ref: 'Role' })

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
}).configure({ ref: 'ShortAccount' })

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
}).configure({ ref: 'ShortCustomField' })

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
}).configure({ ref: 'UploadFilePart' })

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
}).configure({ ref: 'UploadInfo' })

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
}).configure({ ref: 'User' })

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
  content: { 'application/json': { schema: resolver(ArticleUpdateSchema) } },
  description: 'Article description',
  required: true,
}
export const AuthorsCreatorRequestBody = {
  content: { 'application/json': { schema: resolver(AuthorsCreatorSchema) } },
  description: 'Authors description',
  required: true,
}
export const AuthorsCreator2RequestBody = {
  content: { 'application/json': { schema: resolver(AuthorsCreatorSchema) } },
  description: 'List of authors',
  required: true,
}
export const CategoriesCreatorRequestBody = {
  content: { 'application/json': { schema: resolver(CategoriesCreatorSchema) } },
  required: true,
}
export const CategoriesCreator2RequestBody = {
  content: { 'application/json': { schema: resolver(CategoriesCreatorSchema) } },
  description: 'Categories list',
  required: true,
}
export const CollectionPrivateLinkCreatorRequestBody = {
  content: { 'application/json': { schema: resolver(CollectionPrivateLinkCreatorSchema) } },
}
export const PrivateLinkCreatorRequestBody = {
  content: { 'application/json': { schema: resolver(PrivateLinkCreatorSchema) } },
}
export const ProjectNoteCreateRequestBody = {
  content: { 'application/json': { schema: resolver(ProjectNoteCreateSchema) } },
  description: 'Note message',
  required: true,
}
export const ProjectsSearchRequestBody = {
  content: { 'application/json': { schema: resolver(ProjectsSearchSchema) } },
  description: 'Search Parameters',
}
export const ResourceRequestBody = {
  content: { 'application/json': { schema: resolver(ResourceSchema) } },
  description: 'Resource data',
  required: true,
}
