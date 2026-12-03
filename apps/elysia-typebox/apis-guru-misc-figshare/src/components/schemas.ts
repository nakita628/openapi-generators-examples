import { t } from 'elysia'

export const AccountSchema = t.Object({
  active: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account activity status',
  }),
  created_date: t.String({
    example: '2018-05-22T04:04:04',
    description: 'Date when account was created',
  }),
  email: t.String({ example: 'user@domain.com', description: 'User email' }),
  first_name: t.String({ example: 'Doe', description: 'First Name' }),
  group_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account group id',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1495682,
    description: 'Account id',
  }),
  institution_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Account institution',
  }),
  institution_user_id: t.String({ example: 'djohn42', description: 'Account institution user id' }),
  last_name: t.String({ example: 'John', description: 'Last Name' }),
  maximum_file_size: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Maximum upload size for account',
  }),
  modified_date: t.String({
    example: '2018-05-22T04:04:04',
    description: 'Date of last account modification',
  }),
  pending_quota_request: t.Boolean({
    example: true,
    description: 'True if a quota request is pending',
  }),
  quota: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account quota',
  }),
  used_quota: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account total used quota',
  }),
  used_quota_private: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account used private quota',
  }),
  used_quota_public: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account public used quota',
  }),
})

export const AccountCreateSchema = t.Object({
  email: t.String({
    minLength: 3,
    maxLength: 150,
    example: 'johndoe@example.com',
    description: 'Email of account',
  }),
  first_name: t.String({ maxLength: 30, example: 'John', description: 'First Name', default: '' }),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  ),
  institution_user_id: t.Optional(
    t.String({
      maxLength: 50,
      example: 'johndoe',
      description: 'Institution user id',
      default: '',
    }),
  ),
  is_active: t.Optional(t.Boolean({ description: 'Is account active' })),
  last_name: t.Optional(
    t.String({ maxLength: 30, example: 'Doe', description: 'Last Name', default: '' }),
  ),
  quota: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1000,
      description: 'Account quota',
    }),
  ),
  symplectic_user_id: t.Optional(
    t.String({ maxLength: 50, example: 'johndoe', description: 'Symplectic user id', default: '' }),
  ),
})

export const AccountGroupRolesSchema = t.Object(
  {},
  { example: { '2': [{ category: 'group', id: 7, name: 'User' }] } },
)

export const AccountGroupRolesCreateSchema = t.Object({}, { example: { '2': [2, 7], '3': [7, 9] } })

export const AccountReportSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the account which generated this report.',
  }),
  created_date: t.String({
    example: '2017-05-15T15:12:26Z',
    description: 'Date when the AccountReport was requested',
  }),
  download_url: t.String({
    format: 'url',
    example: 'https://some.com/storage/path/123/report-456.xlsx',
    description: 'The download link for the generated XLSX',
  }),
  group_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The group ID that was used to filter the report, if any.',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'A unique ID for the AccountRecord',
  }),
  status: t.UnionEnum(['missing', 'pending', 'done'], {
    description: 'Status of the report',
    default: undefined,
  }),
})

export const AccountUpdateSchema = t.Object({
  group_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
  }),
  is_active: t.Boolean({ description: 'Is account active' }),
})

export const TimelineUpdateSchema = t.Object({
  firstOnline: t.Optional(t.String({ example: '2015-12-31', description: 'Online posted date' })),
  publisherAcceptance: t.Optional(
    t.String({
      example: '2015-12-31',
      description: 'Date when the item was accepted for publication',
    }),
  ),
  publisherPublication: t.Optional(
    t.String({ example: '2015-12-31', description: 'Publish date' }),
  ),
})

export const TimelineSchema = TimelineUpdateSchema

export const ArticleSchema = t.Object({
  defined_type: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3,
    description: 'Type of article identifier',
  }),
  defined_type_name: t.String({
    example: 'media',
    description: 'Name of the article type identifier',
  }),
  doi: t.String({ example: '10.6084/m9.figshare.1434614', description: 'DOI' }),
  group_id: t.Union([t.Number({ example: 1234, description: 'Group ID' }), t.Null()]),
  handle: t.String({ example: '111184/figshare.1234', description: 'Handle' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1434614,
    description: 'Unique identifier for article',
  }),
  published_date: t.Union([
    t.String({ example: '2015-12-31T23:59:59.000Z', description: 'Posted date' }),
    t.Null(),
  ]),
  thumb: t.String({
    format: 'url',
    example: 'https://ndownloader.figshare.com/files/123456789/preview/12345678/thumb.png',
    description: 'Thumbnail image',
  }),
  timeline: TimelineSchema,
  title: t.String({ example: 'Test article title', description: 'Title of article' }),
  url: t.String({
    format: 'url',
    example: 'http://api.figshare.com/articles/1434614',
    description: 'Api endpoint for article',
  }),
  url_private_api: t.String({
    format: 'url',
    example: 'https://api.figshare.com/account/articles/1434614',
    description: 'Private Api endpoint for article',
  }),
  url_private_html: t.String({
    format: 'url',
    example: 'https://figshare.com/account/articles/1434614',
    description: 'Private site endpoint for article',
  }),
  url_public_api: t.String({
    format: 'url',
    example: 'https://api.figshare.com/articles/1434614',
    description: 'Public Api endpoint for article',
  }),
  url_public_html: t.String({
    format: 'url',
    example: 'https://figshare.com/articles/media/Test_article_title/1434614',
    description: 'Public site endpoint for article',
  }),
})

export const AuthorSchema = t.Object({
  full_name: t.String({ example: 'John Doe', description: 'Author full name' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 97657,
    description: 'Author id',
  }),
  is_active: t.Boolean({ example: 1, description: 'True if author has published items' }),
  orcid_id: t.String({ example: '1234-5678-9123-1234', description: 'Author Orcid' }),
  url_name: t.String({ example: 'John_Doe', description: 'Author url name' }),
})

export const CustomArticleFieldSchema = t.Object({
  is_mandatory: t.Union([
    t.Boolean({ example: false, description: 'True if field completion is mandatory' }),
    t.Null(),
  ]),
  name: t.String({ example: 'key', description: 'Custom  metadata name' }),
  value: t.String({ example: 'value', description: 'Custom metadata value' }),
})

export const GroupEmbargoOptionsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 364,
    description: 'Embargo option id',
  }),
  ip_name: t.String({
    example: 'Figshare IP range',
    description: 'IP range name; value appears if type is ip_range',
  }),
  type: t.UnionEnum(['logged_in', 'ip_range', 'administrator'], {
    example: 'ip_range',
    description: 'Embargo permission type',
    default: undefined,
  }),
})

export const PublicFileSchema = t.Object({
  computed_md5: t.String({
    example: '043a51806d646e88cafbf19e7b82846f',
    description: 'File computed md5',
  }),
  download_url: t.String({
    format: 'url',
    example: 'https://ndownloader.figshare.com/files/3000002',
    description: 'Url for file download',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3000002,
    description: 'File id',
  }),
  is_link_only: t.Boolean({ example: false, description: 'True if file is hosted somewhere else' }),
  name: t.String({ example: 'test.xls', description: 'File name' }),
  size: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 14848,
    description: 'File size',
  }),
  supplied_md5: t.String({
    example: '043a51806d646e88cafbf19e7b82846f',
    description: 'File supplied md5',
  }),
})

export const CategorySchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 11,
    description: 'Category id',
  }),
  parent_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Parent category',
  }),
  path: t.String({ example: '/450/1024/6532', description: 'Path to all ancestor ids' }),
  source_id: t.String({ example: '300204', description: 'ID in original standard taxonomy' }),
  taxonomy_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 4,
    description: 'Internal id of taxonomy the category is part of',
  }),
  title: t.String({ example: 'Anatomy', description: 'Category title' }),
})

export const LicenseSchema = t.Object({
  name: t.String({ example: 'CC BY', description: 'License name' }),
  url: t.String({
    format: 'url',
    example: 'http://creativecommons.org/licenses/by/4.0/',
    description: 'License url',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'License value',
  }),
})

export const ProjectArticleSchema = ArticleSchema

export const ArticleCompleteSchema = ProjectArticleSchema

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export const ArticleConfidentialitySchema = t.Object({
  is_confidential: t.Boolean({ example: true, description: 'True if article is confidential' }),
  reason: t.String({ example: 'need to', description: 'Reason for confidentiality' }),
})

export const CustomArticleFieldAddSchema = t.Object({
  name: t.String({ example: 'key', description: 'Custom  metadata name' }),
  value: t.Unknown(),
})

export const FundingCreateSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A funding ID as returned by the Funding Search endpoint',
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the new user created funding' })),
})

export const ArticleCreateSchema = t.Object({
  authors: t.Optional(
    t.Array(t.Object({}), {
      example: [{ name: 'John Doe' }, { id: 1000008 }],
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      default: [],
    }),
  ),
  categories: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1, 10, 11],
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      default: [],
    }),
  ),
  categories_by_source_id: t.Optional(
    t.Array(t.String(), {
      example: ['300204', '400207'],
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      default: [],
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the article',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: t.Optional(
    t.String({
      example: 'media',
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'Test description of article',
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      default: '',
    }),
  ),
  doi: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  funding: t.Optional(t.String({ description: 'Grant number or funding authority', default: '' })),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  ),
  handle: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  is_metadata_record: t.Optional(
    t.Boolean({ example: true, description: 'True if article has no files' }),
  ),
  keywords: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Tags can be used instead',
      default: [],
    }),
  ),
  license: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'License id for this article.',
      default: 0,
    }),
  ),
  metadata_reason: t.Optional(
    t.String({ example: 'hosted somewhere else', description: 'Article metadata reason' }),
  ),
  references: t.Optional(
    t.Array(t.String(), {
      example: ['http://figshare.com', 'http://api.figshare.com'],
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      default: [],
    }),
  ),
  resource_doi: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      default: '',
    }),
  ),
  resource_title: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      default: '',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      default: [],
    }),
  ),
  timeline: t.Optional(TimelineUpdateSchema),
  title: t.String({
    minLength: 3,
    maxLength: 1000,
    example: 'Test article title',
    description: 'Title of article',
  }),
})

export const ArticleDOISchema = t.Object({
  doi: t.String({ example: '10.5072/FK2.FIGSHARE.20345', description: 'Reserved DOI' }),
})

export const ArticleEmbargoSchema = t.Object({
  embargo_date: t.Union([
    t.String({ example: '2018-05-22T04:04:04', description: 'Date when embargo lifts' }),
    t.Null(),
  ]),
  embargo_options: t.Array(t.Object({}), {
    example: [
      { group_ids: [], id: 13, ip_name: 'bacau', type: 'ip_range' },
      { group_ids: [550, 9448], id: 12, ip_name: '', type: 'logged_in' },
    ],
    description:
      'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
  }),
  embargo_reason: t.String({ example: '', description: 'Reason for embargo' }),
  embargo_title: t.String({ example: 'File(s) under embargo', description: 'Title for embargo' }),
  embargo_type: t.Union([t.String({ example: '', description: 'Embargo type' }), t.Null()]),
  is_embargoed: t.Boolean({ example: true, description: 'True if embargoed' }),
})

export const ArticleEmbargoUpdaterSchema = t.Object({
  embargo_date: t.String({
    example: '2018-05-22T04:04:04',
    description:
      "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
  }),
  embargo_options: t.Optional(
    t.Array(t.Object({}), {
      example: [{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }],
      description:
        "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
    }),
  ),
  embargo_reason: t.Optional(t.String({ example: '', description: 'Reason for setting embargo' })),
  embargo_title: t.Optional(
    t.String({ example: 'File(s) under embargo', description: 'Title for embargo' }),
  ),
  embargo_type: t.UnionEnum(['article', 'file'], {
    example: 'file',
    description:
      'Embargo can be enabled at the article or the file level. Possible values: article, file',
    default: undefined,
  }),
  is_embargoed: t.Boolean({ example: true, description: 'Embargo status' }),
})

export const ArticleHandleSchema = t.Object({
  handle: t.String({ example: '11172/FK2.FIGSHARE.20345', description: 'Reserved Handle' }),
})

export const ArticleProjectCreateSchema = t.Object({
  authors: t.Optional(
    t.Array(t.Object({}), {
      example: [{ name: 'John Doe' }, { id: 1000008 }],
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      default: [],
    }),
  ),
  categories: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1, 10, 11],
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      default: [],
    }),
  ),
  categories_by_source_id: t.Optional(
    t.Array(t.String(), {
      example: ['300204', '400207'],
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      default: [],
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the article',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: t.Optional(
    t.String({
      example: 'media',
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'Test description of article',
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      default: '',
    }),
  ),
  doi: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  funding: t.Optional(t.String({ description: 'Grant number or funding authority', default: '' })),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  handle: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  keywords: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Tags can be used instead',
      default: [],
    }),
  ),
  license: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'License id for this article.',
      default: 0,
    }),
  ),
  references: t.Optional(
    t.Array(t.String(), {
      example: ['http://figshare.com', 'http://api.figshare.com'],
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      default: [],
    }),
  ),
  resource_doi: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      default: '',
    }),
  ),
  resource_title: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      default: '',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      default: [],
    }),
  ),
  timeline: t.Optional(TimelineUpdateSchema),
  title: t.String({
    minLength: 3,
    maxLength: 1000,
    example: 'Test article title',
    description: 'Title of article',
  }),
})

export const CommonSearchSchema = t.Object({
  group: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2000013,
      description: 'only return collections from this group',
    }),
  ),
  institution: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2000013,
      description: 'only return collections from this institution',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'Number of results included on a page. Used for pagination with query',
    }),
  ),
  modified_since: t.Optional(
    t.String({
      example: '2017-12-22',
      description:
        'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 5000,
      example: 0,
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
    }),
  ),
  order_direction: t.Optional(
    t.UnionEnum(['asc', 'desc'], {
      example: 'desc',
      description: 'Direction of ordering',
      default: 'desc',
    }),
  ),
  page: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 5000,
      example: 1,
      description: 'Page number. Used for pagination with page_size',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'The number of results included on a page. Used for pagination with page',
      default: 10,
    }),
  ),
  published_since: t.Optional(
    t.String({
      example: '2017-12-22',
      description:
        'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
    }),
  ),
  search_for: t.Optional(t.String({ example: 'figshare', description: 'Search term' })),
})

export const ArticleSearchSchema = CommonSearchSchema

export const ArticleUpdateSchema = t.Object({
  authors: t.Optional(
    t.Array(t.Object({}), {
      example: [{ name: 'John Doe' }, { id: 1000008 }],
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      default: [],
    }),
  ),
  categories: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1, 10, 11],
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      default: [],
    }),
  ),
  categories_by_source_id: t.Optional(
    t.Array(t.String(), {
      example: ['300204', '400207'],
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      default: [],
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the article',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: t.Optional(
    t.String({
      example: 'media',
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'Test description of article',
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      default: '',
    }),
  ),
  doi: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  funding: t.Optional(t.String({ description: 'Grant number or funding authority', default: '' })),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  ),
  handle: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  is_metadata_record: t.Optional(
    t.Boolean({ example: true, description: 'True if article has no files' }),
  ),
  keywords: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Tags can be used instead',
      default: [],
    }),
  ),
  license: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'License id for this article.',
      default: 0,
    }),
  ),
  metadata_reason: t.Optional(
    t.String({ example: 'hosted somewhere else', description: 'Article metadata reason' }),
  ),
  references: t.Optional(
    t.Array(t.String(), {
      example: ['http://figshare.com', 'http://api.figshare.com'],
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      default: [],
    }),
  ),
  resource_doi: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      default: '',
    }),
  ),
  resource_title: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      default: '',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      default: [],
    }),
  ),
  timeline: t.Optional(TimelineUpdateSchema),
  title: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 1000,
      example: 'Test article title',
      description: 'Title of article',
    }),
  ),
})

export const ArticleVersionsSchema = t.Object({
  url: t.String({
    format: 'url',
    example: 'https://api.figshare.com/v2/articles/2000005/versions/1',
    description: 'Api endpoint for the item version',
  }),
  version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Version number',
  }),
})

export const ArticleWithProjectSchema = ArticleSchema

export const ArticlesCreatorSchema = t.Object({
  articles: t.Array(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Id of article' }),
    { example: [2000003, 2000004], description: 'List of article ids' },
  ),
})

export const AuthorCompleteSchema = AuthorSchema

export const AuthorsCreatorSchema = t.Object({
  authors: t.Array(t.Object({}), {
    example: [{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }],
    description:
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
  }),
})

export const CategoriesCreatorSchema = t.Object({
  categories: t.Array(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Id of category' }),
    { example: [1, 10, 11], description: 'List of category ids' },
  ),
})

export const CollaboratorSchema = t.Object({
  name: t.String({ example: 'name', description: 'Collaborator name' }),
  role_name: t.String({ example: 'Owner', description: 'Collaborator role' }),
  user_id: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Collaborator id' }),
})

export const CollectionSchema = t.Object({
  doi: t.String({ example: '10.6084/m9.figshare.123', description: 'Collection DOI' }),
  handle: t.String({ example: '111184/figshare.1234', description: 'Collection Handle' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 123,
    description: 'Collection id',
  }),
  published_date: t.Union([
    t.String({
      example: '2015-08-12T00:39:55',
      description: 'Date when collection was published ',
    }),
    t.Null(),
  ]),
  timeline: TimelineSchema,
  title: t.String({ example: 'Sample collection', description: 'Collection title' }),
  url: t.String({
    example: 'https://api.figshare.com/v2/collections/123',
    description: 'Api endpoint',
  }),
})

export const FundingInformationSchema = t.Object({
  funder_name: t.String({ description: "Funder's name" }),
  grant_code: t.String({ description: 'The grant code' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Funding id',
  }),
  is_user_defined: t.Boolean({
    description: 'Return whether the grant has been introduced manually',
  }),
  title: t.String({ example: 'Scholarly funding', description: 'The funding name' }),
  url: t.String({
    format: 'url',
    example: 'https://app.dimensions.ai/details/grant/1',
    description: 'The grant url',
  }),
})

export const CollectionCompleteSchema = CollectionSchema

export const CollectionCompletePrivateSchema = CollectionSchema

export const CollectionCreateSchema = t.Object({
  articles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [2000001, 2000005],
      description: 'List of articles to be associated with the collection',
    }),
  ),
  authors: t.Optional(
    t.Array(t.Object({}), {
      example: [{ name: 'John Doe' }, { id: 20005 }],
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      default: [],
    }),
  ),
  categories: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1, 10, 11],
      description: 'List of category ids to be associated with the collection(e.g [1, 23, 33, 66])',
      default: [],
    }),
  ),
  categories_by_source_id: t.Optional(
    t.Array(t.String(), {
      example: ['300204', '400207'],
      description:
        'List of category source ids to be associated with the collection, supersedes the categories property',
      default: [],
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the collection',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'Test description of article',
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      default: '',
    }),
  ),
  doi: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  funding: t.Optional(t.String({ description: 'Grant number or funding authority', default: '' })),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  ),
  handle: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  keywords: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      default: [],
    }),
  ),
  references: t.Optional(
    t.Array(t.String(), {
      example: ['http://figshare.com', 'http://api.figshare.com'],
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      default: [],
    }),
  ),
  resource_doi: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      default: '',
    }),
  ),
  resource_id: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    }),
  ),
  resource_link: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    }),
  ),
  resource_title: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      default: '',
    }),
  ),
  resource_version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      default: [],
    }),
  ),
  timeline: t.Optional(TimelineUpdateSchema),
  title: t.String({
    minLength: 3,
    maxLength: 1000,
    example: 'Test collection title',
    description: 'Title of collection',
  }),
})

export const CollectionDOISchema = t.Object({
  doi: t.String({ example: '10.5072/FK2.FIGSHARE.20345', description: 'Reserved DOI' }),
})

export const CollectionHandleSchema = t.Object({
  handle: t.String({ example: '11172/FK2.FIGSHARE.20345', description: 'Reserved Handle' }),
})

export const CollectionPrivateLinkCreatorSchema = t.Object({
  expires_date: t.Optional(
    t.String({
      example: '2018-02-22 22:22:22',
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
    }),
  ),
  read_only: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
    }),
  ),
})

export const CollectionSearchSchema = CommonSearchSchema

export const CollectionUpdateSchema = t.Object({
  articles: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [2000001, 2000005],
      description: 'List of articles to be associated with the collection',
    }),
  ),
  authors: t.Optional(
    t.Array(t.Object({}), {
      example: [{ name: 'John Doe' }, { id: 20005 }],
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      default: [],
    }),
  ),
  categories: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1, 10, 11],
      description:
        'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
      default: [],
    }),
  ),
  categories_by_source_id: t.Optional(
    t.Array(t.String(), {
      example: ['300204', '400207'],
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      default: [],
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the collection',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'Test description of collection',
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      default: '',
    }),
  ),
  doi: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  funding: t.Optional(t.String({ description: 'Grant number or funding authority', default: '' })),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  ),
  handle: t.Optional(
    t.String({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      default: '',
    }),
  ),
  keywords: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      default: [],
    }),
  ),
  references: t.Optional(
    t.Array(t.String(), {
      example: ['http://figshare.com', 'http://api.figshare.com'],
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      default: [],
    }),
  ),
  resource_doi: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      default: '',
    }),
  ),
  resource_id: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    }),
  ),
  resource_link: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    }),
  ),
  resource_title: t.Optional(
    t.String({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      default: '',
    }),
  ),
  resource_version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['tag1', 'tag2'],
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      default: [],
    }),
  ),
  timeline: t.Optional(TimelineUpdateSchema),
  title: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 1000,
      example: 'Test collection title',
      description: 'Title of collection',
    }),
  ),
})

export const CollectionVersionsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Version number',
  }),
  url: t.String({
    format: 'url',
    example: 'https://api.figshare.com/v2/collections/2000005/versions/1',
    description: 'Api endpoint for the collection version',
  }),
})

export const ConfidentialityCreatorSchema = t.Object({
  reason: t.String({ description: 'Reason for confidentiality' }),
})

export const CreateProjectResponseSchema = t.Object({
  entity_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 33334444,
    description: 'Figshare ID of the entity',
  }),
  location: t.String({ format: 'url', description: 'Url for entity' }),
})

export const CurationSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the account of the owner of the article of this review.',
  }),
  article_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the article of this review.',
  }),
  assigned_to: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the account to which this review is assigned.',
  }),
  comments_count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of comments in the review.',
  }),
  created_date: t.String({ description: 'The creation date of the review.' }),
  group_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The group in which the article is present.',
  }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The review id' }),
  modified_date: t.String({ description: 'The date the review has been modified.' }),
  review_date: t.Union([
    t.String({ description: 'The last time a comment has been added to the review.' }),
    t.Null(),
  ]),
  status: t.UnionEnum(['pending', 'approved', 'rejected', 'closed'], {
    description: 'The status of the review.',
    default: undefined,
  }),
  version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The Version number of the article in review.',
  }),
})

export const CurationCommentSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the account which generated this comment.',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The ID of the comment.',
  }),
  text: t.String({ description: 'The value/content of the comment.' }),
  type: t.UnionEnum(['comment', 'approved', 'rejected', 'closed'], {
    description: 'The ID of the account which generated this comment.',
    default: undefined,
  }),
})

export const CurationCommentCreateSchema = t.Object({
  text: t.String({
    minLength: 1,
    maxLength: 2000,
    description: 'The contents/value of the comment',
  }),
})

export const CurationDetailSchema = CurationSchema

export const ErrorMessageSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A machine friendly error code, used by the dev team to identify the error.',
    }),
  ),
  message: t.Optional(t.String({ description: 'A human friendly message explaining the error.' })),
})

export const FileCreatorSchema = t.Object({
  link: t.Optional(
    t.String({
      example: 'http://figshare.com/file.txt',
      description: 'Url for an existing file that will not be uploaded to Figshare',
    }),
  ),
  md5: t.Optional(
    t.String({
      example: '6c16e6e7d7587bd078e5117dda01d565',
      description: 'MD5 sum pre-computed on client side.',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'test.py',
      description: 'File name including the extension; can be omitted only for linked files.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 70,
      description: 'File size in bytes; can be omitted only for linked files.',
    }),
  ),
})

export const FileIdSchema = t.Object({
  file_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123, description: 'File ID' }),
  ),
})

export const FundingSearchSchema = t.Object({
  search_for: t.Optional(t.String({ description: 'Search term' })),
})

export const GroupSchema = t.Object({
  association_criteria: t.String({
    example: 'IT',
    description: 'HR code associated with group, if code exists',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Group id',
  }),
  name: t.String({ example: 'Materials', description: 'Group name' }),
  parent_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Parent group if any',
  }),
  resource_id: t.String({ example: '', description: 'Group resource id' }),
})

export const InstitutionSchema = t.Object({
  domain: t.Union([t.String({ example: null, description: 'Institution domain' }), t.Null()]),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Institution id',
  }),
  name: t.String({ example: 'Institution', description: 'Institution name' }),
})

export const InstitutionAccountsSearchSchema = t.Object({
  email: t.Optional(t.String({ example: 'alan@institution.com', description: 'filter by email' })),
  institution_user_id: t.Optional(
    t.String({ example: 'alan', description: 'filter by institution_user_id' }),
  ),
  is_active: t.Optional(
    t.Integer({ format: 'int64', minimum: 0, maximum: 1, description: 'Filter by active status' }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'Number of results included on a page. Used for pagination with query',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 5000,
      example: 0,
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
    }),
  ),
  page: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 5000,
      example: 1,
      description: 'Page number. Used for pagination with page_size',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'The number of results included on a page. Used for pagination with page',
      default: 10,
    }),
  ),
  search_for: t.Optional(t.String({ example: 'figshare', description: 'Search term' })),
})

export const ItemTypeSchema = t.Object({
  icon: t.String({
    example: 'paper',
    description: 'The string identifying the icon of the item type.',
  }),
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    description: 'The ID of the item type.',
  }),
  is_selectable: t.Boolean({ example: true, description: 'The selectable status' }),
  name: t.String({ example: 'journal contribution', description: 'The name of the item type' }),
  public_description: t.String({
    example: 'This is the description of an item type',
    description: 'The description of the item type.',
  }),
  string_id: t.String({
    example: 'journal_contribution',
    description: 'The string identifier of the item type.',
  }),
  url_name: t.String({
    example: 'journal_contribution',
    description: 'The URL name of the item type.',
  }),
})

export const LocationSchema = t.Object({
  location: t.String({ format: 'url', description: 'Url for item' }),
})

export const LocationWarningsSchema = t.Object({
  entity_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 33334444,
    description: 'Figshare ID of the entity',
  }),
  location: t.String({ format: 'url', description: 'Url for entity' }),
  warnings: t.Array(t.String(), { description: 'Issues encountered during the operation' }),
})

export const LocationWarningsUpdateSchema = t.Object({
  location: t.String({ format: 'url', description: 'Url for entity' }),
  warnings: t.Array(t.String(), { description: 'Issues encountered during the operation' }),
})

export const PrivateArticleSearchSchema = ArticleSearchSchema

export const PrivateAuthorsSearchSchema = t.Object({
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Return only authors in this group or subgroups of the group',
    }),
  ),
  institution_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'Return only authors associated to this institution',
    }),
  ),
  is_active: t.Optional(t.Boolean({ description: 'Return only active authors if True' })),
  is_public: t.Optional(
    t.Boolean({ description: 'Return only authors that have published items if True' }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'Number of results included on a page. Used for pagination with query',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 5000,
      example: 0,
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
    }),
  ),
  orcid: t.Optional(t.String({ description: 'Orcid of author' })),
  order: t.Optional(
    t.UnionEnum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'], {
      example: 'published_date',
      description: 'The field by which to order. Default varies by endpoint/resource.',
      default: 'published_date',
    }),
  ),
  order_direction: t.Optional(
    t.UnionEnum(['asc', 'desc'], {
      example: 'desc',
      description: 'Direction of ordering',
      default: 'desc',
    }),
  ),
  page: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 5000,
      example: 1,
      description: 'Page number. Used for pagination with page_size',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      example: 10,
      description: 'The number of results included on a page. Used for pagination with page',
      default: 10,
    }),
  ),
  search_for: t.Optional(t.String({ example: 'figshare', description: 'Search term' })),
})

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export const PrivateFileSchema = PublicFileSchema

export const PrivateLinkSchema = t.Object({
  expires_date: t.String({
    example: '2015-07-03T00:00:00',
    description: 'Date when link will expire',
  }),
  html_location: t.String({
    format: 'url',
    example: 'https://figshare.com/s/d5ec7a85bcd6dbe9d9b2',
    description: 'HTML url for private link',
  }),
  id: t.String({
    example:
      '0cfb0dbeac92df445df4aba45f63fdc85fa0b9a888b64e157ce3c93b576aa300fb3621ef3a219515dd482',
    description: 'Private link id',
  }),
  is_active: t.Boolean({ example: true, description: 'True if private link is active' }),
})

export const PrivateLinkCreatorSchema = t.Object({
  expires_date: t.Optional(
    t.String({
      example: '2018-02-22 22:22:22',
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
    }),
  ),
  read_only: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
    }),
  ),
})

export const PrivateLinkResponseSchema = t.Object({
  html_location: t.String({
    format: 'url',
    example: 'https://figshare.com/s/d5ec7a85bcd6dbe9d9b2',
    description: 'HTML url for private link',
  }),
  location: t.String({ format: 'url', description: 'Url for private link' }),
  token: t.String({ example: 'd5ec7a85bcd6dbe9d9b2', description: 'Token for private link' }),
})

export const ProjectSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Project id',
  }),
  published_date: t.Union([
    t.String({ example: '2017-05-16T14:55:08Z', description: 'Date when project was published' }),
    t.Null(),
  ]),
  title: t.String({ example: 'project', description: 'Project title' }),
  url: t.String({
    example: 'http://api.figshare.com/v2/account/projects/1',
    description: 'Api endpoint',
  }),
})

export const ProjectCollaboratorSchema = t.Object({
  name: t.String({ example: 'name', description: 'Collaborator name' }),
  role_name: t.String({ example: 'Owner', description: 'Collaborator role' }),
  status: t.String({ example: 'invited', description: 'Status of collaborator invitation' }),
  user_id: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Collaborator id' }),
})

export const ProjectCollaboratorInviteSchema = t.Object({
  comment: t.Optional(
    t.String({ example: 'hey', description: 'Text sent when inviting the user to the project' }),
  ),
  email: t.Optional(t.String({ example: 'user@domain.com', description: 'Collaborator email' })),
  role_name: t.UnionEnum(['viewer', 'collaborator'], {
    example: 'viewer',
    description: 'Role of the the collaborator inside the project',
    default: undefined,
  }),
  user_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100008,
      description: 'User id of the collaborator',
    }),
  ),
})

export const ProjectCompleteSchema = ProjectSchema

export const ProjectPrivateSchema = ProjectSchema

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export const ProjectCreateSchema = t.Object({
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the project',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'project description',
      description: 'Project description',
    }),
  ),
  funding: t.Optional(
    t.String({
      example: '',
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
    }),
  ),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  group_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description: 'Only if project type is group.',
    }),
  ),
  title: t.String({
    minLength: 3,
    maxLength: 1000,
    example: 'project title',
    description: 'The title for this project - mandatory. 3 - 1000 characters.',
  }),
})

export const ProjectNoteSchema = t.Object({
  abstract: t.String({ example: 'text', description: 'Note Abstract - short/truncated content' }),
  created_date: t.String({
    example: '2017-05-16T16:49:11Z',
    description: 'Date when note was created',
  }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Project note id',
  }),
  modified_date: t.String({
    example: '2017-05-16T16:49:11Z',
    description: 'Date when note was last modified',
  }),
  user_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 100008,
    description: 'User who wrote the note',
  }),
  user_name: t.String({ example: 'user', description: 'Username of the one who wrote the note' }),
})

export const ProjectNoteCreateSchema = t.Object({
  text: t.String({ minLength: 3, example: 'note to remember', description: 'Text of the note' }),
})

export const ProjectNotePrivateSchema = ProjectNoteSchema

export const ProjectUpdateSchema = t.Object({
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        example: { defined_key: 'value for it' },
        description: 'List of key, values pairs to be associated with the project',
      },
    ),
  ),
  custom_fields_list: t.Optional(
    t.Array(CustomArticleFieldAddSchema, {
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: 'project description',
      description: 'Project description',
    }),
  ),
  funding: t.Optional(
    t.String({
      example: '',
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
    }),
  ),
  funding_list: t.Optional(
    t.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
  ),
  title: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 1000,
      example: 'project title',
      description: 'The title for this project - mandatory. 3 - 1000 characters.',
    }),
  ),
})

export const ProjectsSearchSchema = CommonSearchSchema

export const ResourceSchema = t.Object({
  doi: t.Optional(t.String({ description: 'DOI of resource item', default: '' })),
  id: t.Optional(
    t.String({
      maxLength: 255,
      example: 'aaaa23512',
      description: 'ID of resource item',
      default: '',
    }),
  ),
  link: t.Optional(
    t.String({
      maxLength: 255,
      example: 'https://docs.figshare.com',
      description: 'Link of resource item',
      default: '',
    }),
  ),
  status: t.Optional(
    t.String({
      maxLength: 100,
      example: 'frozen',
      description: 'Status of resource item',
      default: '',
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 1000,
      example: 'Test title',
      description: 'Title of resource item',
      default: '',
    }),
  ),
  version: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'Version of resource item',
      default: 0,
    }),
  ),
})

export const ResponseMessageSchema = t.Object({
  message: t.String({
    example: 'Project 1 has been published',
    description: 'Response message text',
  }),
})

export const RoleSchema = t.Object({
  category: t.String({ example: 'group', description: 'Role category' }),
  description: t.String({ description: 'Role description' }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1, description: 'Role id' }),
  name: t.String({ example: 'Curator', description: 'Role name' }),
})

export const ShortAccountSchema = t.Object({
  active: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Account activity status',
  }),
  email: t.String({ example: 'user@domain.com', description: 'User email' }),
  first_name: t.String({ example: 'Doe', description: 'First Name' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1495682,
    description: 'Account id',
  }),
  institution_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'Account institution',
  }),
  institution_user_id: t.String({ example: 1, description: 'Account institution user id' }),
  last_name: t.String({ example: 'John', description: 'Last Name' }),
  orcid_id: t.String({
    example: '0000-0001-2345-6789',
    description: 'ORCID iD associated to account',
  }),
  quota: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1074000000,
    description: 'Total storage available to account, in bytes',
  }),
  used_quota: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1074000000,
    description: 'Storage used by the account, in bytes',
  }),
  user_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1000001,
    description:
      'User id associated with account, useful for example for adding the account as an author to an item',
  }),
})

export const ShortCustomFieldSchema = t.Object({
  field_type: t.UnionEnum(
    ['text', 'textarea', 'dropdown', 'url', 'email', 'date', 'dropdown_large_list'],
    { example: 'textarea', description: 'Custom field type', default: undefined },
  ),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 365,
    description: 'Custom field id',
  }),
  name: t.String({ example: 'my custom field', description: 'Custom field name' }),
})

export const UploadFilePartSchema = t.Object({
  endOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 69,
      description: 'Indexes on byte range. zero-based and inclusive',
    }),
  ),
  locked: t.Optional(
    t.Boolean({
      description:
        'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
    }),
  ),
  partNo: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: 'File part id',
    }),
  ),
  startOffset: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description: 'Indexes on byte range. zero-based and inclusive',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETE'], { description: 'part status', default: undefined }),
  ),
})

export const UploadInfoSchema = t.Object({
  md5: t.Optional(
    t.String({
      example: '3a7f451c068f4e13260034c611378140',
      description: 'md5 provided on upload initialization',
    }),
  ),
  name: t.Optional(
    t.String({ example: '3000017/test.py', description: 'name of file on upload server' }),
  ),
  parts: t.Optional(t.Array(UploadFilePartSchema, { description: 'Uploads parts' })),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 70,
      description: 'size of file in bytes',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['PENDING', 'COMPLETED', 'ABORTED'], {
      description: 'Upload status',
      default: undefined,
    }),
  ),
  token: t.Optional(
    t.String({
      example: '693a2802-cd61-430d-b89f-507f0f6d8fd3',
      description: 'token received after initializing a file upload',
    }),
  ),
})

export const UserSchema = t.Object({
  first_name: t.String({ example: 'Doe', description: 'First Name' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1495682,
    description: 'User id',
  }),
  is_active: t.Boolean({ example: true, description: 'Account activity status' }),
  is_public: t.Boolean({ example: true, description: 'Account public status' }),
  job_title: t.String({ example: 'programmer', description: 'User Job title' }),
  last_name: t.String({ example: 'John', description: 'Last Name' }),
  name: t.String({ example: 'John Doe', description: 'Full Name' }),
  orcid_id: t.String({
    example: '1234-5678-9123-1234',
    description: 'Orcid associated to this User',
  }),
  url_name: t.String({ example: 'John_Doe', description: 'Name that appears in website url' }),
})
