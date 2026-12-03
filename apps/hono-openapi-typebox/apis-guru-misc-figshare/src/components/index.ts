import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Object(
  {
    active: Type.Integer({ description: 'Account activity status', examples: [0] }),
    created_date: Type.String({
      description: 'Date when account was created',
      examples: ['2018-05-22T04:04:04'],
    }),
    email: Type.String({ description: 'User email', examples: ['user@domain.com'] }),
    first_name: Type.String({ description: 'First Name', examples: ['Doe'] }),
    group_id: Type.Integer({ description: 'Account group id', examples: [0] }),
    id: Type.Integer({ description: 'Account id', examples: [1495682] }),
    institution_id: Type.Integer({ description: 'Account institution', examples: [1] }),
    institution_user_id: Type.String({
      description: 'Account institution user id',
      examples: ['djohn42'],
    }),
    last_name: Type.String({ description: 'Last Name', examples: ['John'] }),
    maximum_file_size: Type.Integer({
      description: 'Maximum upload size for account',
      examples: [0],
    }),
    modified_date: Type.String({
      description: 'Date of last account modification',
      examples: ['2018-05-22T04:04:04'],
    }),
    pending_quota_request: Type.Boolean({
      description: 'True if a quota request is pending',
      examples: [true],
    }),
    quota: Type.Integer({ description: 'Account quota', examples: [0] }),
    used_quota: Type.Integer({ description: 'Account total used quota', examples: [0] }),
    used_quota_private: Type.Integer({ description: 'Account used private quota', examples: [0] }),
    used_quota_public: Type.Integer({ description: 'Account public used quota', examples: [0] }),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountCreateSchema = Type.Object(
  {
    email: Type.String({
      minLength: 3,
      maxLength: 150,
      description: 'Email of account',
      examples: ['johndoe@example.com'],
    }),
    first_name: Type.Optional(
      Type.String({ maxLength: 30, description: 'First Name', examples: ['John'], default: '' }),
    ),
    group_id: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
    ),
    institution_user_id: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Institution user id',
        examples: ['johndoe'],
        default: '',
      }),
    ),
    is_active: Type.Optional(Type.Boolean({ description: 'Is account active' })),
    last_name: Type.Optional(
      Type.String({ maxLength: 30, description: 'Last Name', examples: ['Doe'], default: '' }),
    ),
    quota: Type.Optional(Type.Integer({ description: 'Account quota', examples: [1000] })),
    symplectic_user_id: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Symplectic user id',
        examples: ['johndoe'],
        default: '',
      }),
    ),
  },
  { ref: 'AccountCreate' },
)

export type AccountCreate = Static<typeof AccountCreateSchema>

export const AccountGroupRolesSchema = Type.Object(
  {},
  { ref: 'AccountGroupRoles', examples: [{ '2': [{ category: 'group', id: 7, name: 'User' }] }] },
)

export type AccountGroupRoles = Static<typeof AccountGroupRolesSchema>

export const AccountGroupRolesCreateSchema = Type.Object(
  {},
  { ref: 'AccountGroupRolesCreate', examples: [{ '2': [2, 7], '3': [7, 9] }] },
)

export type AccountGroupRolesCreate = Static<typeof AccountGroupRolesCreateSchema>

export const AccountReportSchema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The ID of the account which generated this report.' }),
    created_date: Type.String({
      description: 'Date when the AccountReport was requested',
      examples: ['2017-05-15T15:12:26Z'],
    }),
    download_url: Type.String({
      description: 'The download link for the generated XLSX',
      examples: ['https://some.com/storage/path/123/report-456.xlsx'],
    }),
    group_id: Type.Integer({
      description: 'The group ID that was used to filter the report, if any.',
    }),
    id: Type.Integer({ description: 'A unique ID for the AccountRecord' }),
    status: Type.Union([Type.Literal('missing'), Type.Literal('pending'), Type.Literal('done')], {
      description: 'Status of the report',
    }),
  },
  { ref: 'AccountReport' },
)

export type AccountReport = Static<typeof AccountReportSchema>

export const AccountUpdateSchema = Type.Object(
  {
    group_id: Type.Integer({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
    is_active: Type.Boolean({ description: 'Is account active' }),
  },
  { ref: 'AccountUpdate' },
)

export type AccountUpdate = Static<typeof AccountUpdateSchema>

export const TimelineUpdateSchema = Type.Object(
  {
    firstOnline: Type.Optional(
      Type.String({ description: 'Online posted date', examples: ['2015-12-31'] }),
    ),
    publisherAcceptance: Type.Optional(
      Type.String({
        description: 'Date when the item was accepted for publication',
        examples: ['2015-12-31'],
      }),
    ),
    publisherPublication: Type.Optional(
      Type.String({ description: 'Publish date', examples: ['2015-12-31'] }),
    ),
  },
  { ref: 'TimelineUpdate' },
)

export type TimelineUpdate = Static<typeof TimelineUpdateSchema>

export const TimelineSchema = TimelineUpdateSchema

export type Timeline = Static<typeof TimelineSchema>

export const ArticleSchema = Type.Object(
  {
    defined_type: Type.Integer({ description: 'Type of article identifier', examples: [3] }),
    defined_type_name: Type.String({
      description: 'Name of the article type identifier',
      examples: ['media'],
    }),
    doi: Type.String({ description: 'DOI', examples: ['10.6084/m9.figshare.1434614'] }),
    group_id: Type.Union([Type.Number({ description: 'Group ID', examples: [1234] }), Type.Null()]),
    handle: Type.String({ description: 'Handle', examples: ['111184/figshare.1234'] }),
    id: Type.Integer({ description: 'Unique identifier for article', examples: [1434614] }),
    published_date: Type.Union([
      Type.String({ description: 'Posted date', examples: ['2015-12-31T23:59:59.000Z'] }),
      Type.Null(),
    ]),
    thumb: Type.String({
      description: 'Thumbnail image',
      examples: ['https://ndownloader.figshare.com/files/123456789/preview/12345678/thumb.png'],
    }),
    timeline: TimelineSchema,
    title: Type.String({ description: 'Title of article', examples: ['Test article title'] }),
    url: Type.String({
      description: 'Api endpoint for article',
      examples: ['http://api.figshare.com/articles/1434614'],
    }),
    url_private_api: Type.String({
      description: 'Private Api endpoint for article',
      examples: ['https://api.figshare.com/account/articles/1434614'],
    }),
    url_private_html: Type.String({
      description: 'Private site endpoint for article',
      examples: ['https://figshare.com/account/articles/1434614'],
    }),
    url_public_api: Type.String({
      description: 'Public Api endpoint for article',
      examples: ['https://api.figshare.com/articles/1434614'],
    }),
    url_public_html: Type.String({
      description: 'Public site endpoint for article',
      examples: ['https://figshare.com/articles/media/Test_article_title/1434614'],
    }),
  },
  { ref: 'Article' },
)

export type Article = Static<typeof ArticleSchema>

export const CategorySchema = Type.Object(
  {
    id: Type.Integer({ description: 'Category id', examples: [11] }),
    parent_id: Type.Integer({ description: 'Parent category', examples: [1] }),
    path: Type.String({ description: 'Path to all ancestor ids', examples: ['/450/1024/6532'] }),
    source_id: Type.String({
      description: 'ID in original standard taxonomy',
      examples: ['300204'],
    }),
    taxonomy_id: Type.Integer({
      description: 'Internal id of taxonomy the category is part of',
      examples: [4],
    }),
    title: Type.String({ description: 'Category title', examples: ['Anatomy'] }),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const LicenseSchema = Type.Object(
  {
    name: Type.String({ description: 'License name', examples: ['CC BY'] }),
    url: Type.String({
      description: 'License url',
      examples: ['http://creativecommons.org/licenses/by/4.0/'],
    }),
    value: Type.Integer({ description: 'License value', examples: [1] }),
  },
  { ref: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const ProjectArticleSchema = ArticleSchema

export type ProjectArticle = Static<typeof ProjectArticleSchema>

export const AuthorSchema = Type.Object(
  {
    full_name: Type.String({ description: 'Author full name', examples: ['John Doe'] }),
    id: Type.Integer({ description: 'Author id', examples: [97657] }),
    is_active: Type.Boolean({ description: 'True if author has published items', examples: [1] }),
    orcid_id: Type.String({ description: 'Author Orcid', examples: ['1234-5678-9123-1234'] }),
    url_name: Type.String({ description: 'Author url name', examples: ['John_Doe'] }),
  },
  { ref: 'Author' },
)

export type Author = Static<typeof AuthorSchema>

export const CustomArticleFieldSchema = Type.Object(
  {
    is_mandatory: Type.Union([
      Type.Boolean({ description: 'True if field completion is mandatory', examples: [false] }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Custom  metadata name', examples: ['key'] }),
    value: Type.String({ description: 'Custom metadata value', examples: ['value'] }),
  },
  { ref: 'CustomArticleField' },
)

export type CustomArticleField = Static<typeof CustomArticleFieldSchema>

export const GroupEmbargoOptionsSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Embargo option id', examples: [364] }),
    ip_name: Type.String({
      description: 'IP range name; value appears if type is ip_range',
      examples: ['Figshare IP range'],
    }),
    type: Type.Union(
      [Type.Literal('logged_in'), Type.Literal('ip_range'), Type.Literal('administrator')],
      { description: 'Embargo permission type', examples: ['ip_range'] },
    ),
  },
  { ref: 'GroupEmbargoOptions' },
)

export type GroupEmbargoOptions = Static<typeof GroupEmbargoOptionsSchema>

export const PublicFileSchema = Type.Object(
  {
    computed_md5: Type.String({
      description: 'File computed md5',
      examples: ['043a51806d646e88cafbf19e7b82846f'],
    }),
    download_url: Type.String({
      description: 'Url for file download',
      examples: ['https://ndownloader.figshare.com/files/3000002'],
    }),
    id: Type.Integer({ description: 'File id', examples: [3000002] }),
    is_link_only: Type.Boolean({
      description: 'True if file is hosted somewhere else',
      examples: [false],
    }),
    name: Type.String({ description: 'File name', examples: ['test.xls'] }),
    size: Type.Integer({ description: 'File size', examples: [14848] }),
    supplied_md5: Type.String({
      description: 'File supplied md5',
      examples: ['043a51806d646e88cafbf19e7b82846f'],
    }),
  },
  { ref: 'PublicFile' },
)

export type PublicFile = Static<typeof PublicFileSchema>

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = Static<typeof ArticleCompleteSchema>

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = Static<typeof ArticleCompletePrivateSchema>

export const ArticleConfidentialitySchema = Type.Object(
  {
    is_confidential: Type.Boolean({
      description: 'True if article is confidential',
      examples: [true],
    }),
    reason: Type.String({ description: 'Reason for confidentiality', examples: ['need to'] }),
  },
  { ref: 'ArticleConfidentiality' },
)

export type ArticleConfidentiality = Static<typeof ArticleConfidentialitySchema>

export const CustomArticleFieldAddSchema = Type.Object(
  {
    name: Type.String({ description: 'Custom  metadata name', examples: ['key'] }),
    value: Type.Any({ description: 'Custom metadata value', examples: ['value'] }),
  },
  { ref: 'CustomArticleFieldAdd' },
)

export type CustomArticleFieldAdd = Static<typeof CustomArticleFieldAddSchema>

export const FundingCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'A funding ID as returned by the Funding Search endpoint' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the new user created funding' })),
  },
  { ref: 'FundingCreate' },
)

export type FundingCreate = Static<typeof FundingCreateSchema>

export const ArticleCreateSchema = Type.Object(
  {
    authors: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
        default: [],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
        examples: [[1, 10, 11]],
        default: [],
      }),
    ),
    categories_by_source_id: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of category source ids to be associated with the article, supersedes the categories property',
        examples: [['300204', '400207']],
        default: [],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the article',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    defined_type: Type.Optional(
      Type.String({
        description:
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        examples: ['media'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The article description. In a publisher case, usually this is the remote article description',
        examples: ['Test description of article'],
        default: '',
      }),
    ),
    doi: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    funding: Type.Optional(
      Type.String({ description: 'Grant number or funding authority', default: '' }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    group_id: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
    ),
    handle: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    is_metadata_record: Type.Optional(
      Type.Boolean({ description: 'True if article has no files', examples: [true] }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Tags can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    license: Type.Optional(
      Type.Integer({ description: 'License id for this article.', examples: [1], default: 0 }),
    ),
    metadata_reason: Type.Optional(
      Type.String({ description: 'Article metadata reason', examples: ['hosted somewhere else'] }),
    ),
    references: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
        examples: [['http://figshare.com', 'http://api.figshare.com']],
        default: [],
      }),
    ),
    resource_doi: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
        default: '',
      }),
    ),
    resource_title: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article title.',
        default: '',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Keywords can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    timeline: Type.Optional(TimelineUpdateSchema),
    title: Type.String({
      minLength: 3,
      maxLength: 1000,
      description: 'Title of article',
      examples: ['Test article title'],
    }),
  },
  { ref: 'ArticleCreate' },
)

export type ArticleCreate = Static<typeof ArticleCreateSchema>

export const ArticleDOISchema = Type.Object(
  { doi: Type.String({ description: 'Reserved DOI', examples: ['10.5072/FK2.FIGSHARE.20345'] }) },
  { ref: 'ArticleDOI' },
)

export type ArticleDOI = Static<typeof ArticleDOISchema>

export const ArticleEmbargoSchema = Type.Object(
  {
    embargo_date: Type.Union([
      Type.String({ description: 'Date when embargo lifts', examples: ['2018-05-22T04:04:04'] }),
      Type.Null(),
    ]),
    embargo_options: Type.Array(Type.Object({}), {
      description:
        'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
      examples: [
        [
          { group_ids: [], id: 13, ip_name: 'bacau', type: 'ip_range' },
          { group_ids: [550, 9448], id: 12, ip_name: '', type: 'logged_in' },
        ],
      ],
    }),
    embargo_reason: Type.String({ description: 'Reason for embargo', examples: [''] }),
    embargo_title: Type.String({
      description: 'Title for embargo',
      examples: ['File(s) under embargo'],
    }),
    embargo_type: Type.Union([
      Type.String({ description: 'Embargo type', examples: [''] }),
      Type.Null(),
    ]),
    is_embargoed: Type.Boolean({ description: 'True if embargoed', examples: [true] }),
  },
  { ref: 'ArticleEmbargo' },
)

export type ArticleEmbargo = Static<typeof ArticleEmbargoSchema>

export const ArticleEmbargoUpdaterSchema = Type.Object(
  {
    embargo_date: Type.String({
      description:
        "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
      examples: ['2018-05-22T04:04:04'],
    }),
    embargo_options: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
        examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
      }),
    ),
    embargo_reason: Type.Optional(
      Type.String({ description: 'Reason for setting embargo', examples: [''] }),
    ),
    embargo_title: Type.Optional(
      Type.String({ description: 'Title for embargo', examples: ['File(s) under embargo'] }),
    ),
    embargo_type: Type.Union([Type.Literal('article'), Type.Literal('file')], {
      description:
        'Embargo can be enabled at the article or the file level. Possible values: article, file',
      examples: ['file'],
    }),
    is_embargoed: Type.Boolean({ description: 'Embargo status', examples: [true] }),
  },
  { ref: 'ArticleEmbargoUpdater' },
)

export type ArticleEmbargoUpdater = Static<typeof ArticleEmbargoUpdaterSchema>

export const ArticleHandleSchema = Type.Object(
  {
    handle: Type.String({ description: 'Reserved Handle', examples: ['11172/FK2.FIGSHARE.20345'] }),
  },
  { ref: 'ArticleHandle' },
)

export type ArticleHandle = Static<typeof ArticleHandleSchema>

export const ArticleProjectCreateSchema = Type.Object(
  {
    authors: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
        default: [],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
        examples: [[1, 10, 11]],
        default: [],
      }),
    ),
    categories_by_source_id: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of category source ids to be associated with the article, supersedes the categories property',
        examples: [['300204', '400207']],
        default: [],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the article',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    defined_type: Type.Optional(
      Type.String({
        description:
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        examples: ['media'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The article description. In a publisher case, usually this is the remote article description',
        examples: ['Test description of article'],
        default: '',
      }),
    ),
    doi: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    funding: Type.Optional(
      Type.String({ description: 'Grant number or funding authority', default: '' }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    handle: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Tags can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    license: Type.Optional(
      Type.Integer({ description: 'License id for this article.', examples: [1], default: 0 }),
    ),
    references: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
        examples: [['http://figshare.com', 'http://api.figshare.com']],
        default: [],
      }),
    ),
    resource_doi: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
        default: '',
      }),
    ),
    resource_title: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article title.',
        default: '',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Keywords can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    timeline: Type.Optional(TimelineUpdateSchema),
    title: Type.String({
      minLength: 3,
      maxLength: 1000,
      description: 'Title of article',
      examples: ['Test article title'],
    }),
  },
  { ref: 'ArticleProjectCreate' },
)

export type ArticleProjectCreate = Static<typeof ArticleProjectCreateSchema>

export const CommonSearchSchema = Type.Object(
  {
    group: Type.Optional(
      Type.Integer({ description: 'only return collections from this group', examples: [2000013] }),
    ),
    institution: Type.Optional(
      Type.Integer({
        description: 'only return collections from this institution',
        examples: [2000013],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results included on a page. Used for pagination with query',
        examples: [10],
      }),
    ),
    modified_since: Type.Optional(
      Type.String({
        description:
          'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
        examples: ['2017-12-22'],
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5000,
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        examples: [0],
      }),
    ),
    order_direction: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description: 'Direction of ordering',
        examples: ['desc'],
        default: 'desc',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Page number. Used for pagination with page_size',
        examples: [1],
      }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The number of results included on a page. Used for pagination with page',
        examples: [10],
        default: 10,
      }),
    ),
    published_since: Type.Optional(
      Type.String({
        description:
          'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
        examples: ['2017-12-22'],
      }),
    ),
    search_for: Type.Optional(Type.String({ description: 'Search term', examples: ['figshare'] })),
  },
  { ref: 'CommonSearch' },
)

export type CommonSearch = Static<typeof CommonSearchSchema>

export const ArticleSearchSchema = CommonSearchSchema

export type ArticleSearch = Static<typeof ArticleSearchSchema>

export const ArticleUpdateSchema = Type.Object(
  {
    authors: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
        default: [],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
        examples: [[1, 10, 11]],
        default: [],
      }),
    ),
    categories_by_source_id: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of category source ids to be associated with the article, supersedes the categories property',
        examples: [['300204', '400207']],
        default: [],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the article',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    defined_type: Type.Optional(
      Type.String({
        description:
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        examples: ['media'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The article description. In a publisher case, usually this is the remote article description',
        examples: ['Test description of article'],
        default: '',
      }),
    ),
    doi: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    funding: Type.Optional(
      Type.String({ description: 'Grant number or funding authority', default: '' }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    group_id: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
    ),
    handle: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    is_metadata_record: Type.Optional(
      Type.Boolean({ description: 'True if article has no files', examples: [true] }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Tags can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    license: Type.Optional(
      Type.Integer({ description: 'License id for this article.', examples: [1], default: 0 }),
    ),
    metadata_reason: Type.Optional(
      Type.String({ description: 'Article metadata reason', examples: ['hosted somewhere else'] }),
    ),
    references: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
        examples: [['http://figshare.com', 'http://api.figshare.com']],
        default: [],
      }),
    ),
    resource_doi: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
        default: '',
      }),
    ),
    resource_title: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article title.',
        default: '',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the article. Keywords can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    timeline: Type.Optional(TimelineUpdateSchema),
    title: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 1000,
        description: 'Title of article',
        examples: ['Test article title'],
      }),
    ),
  },
  { ref: 'ArticleUpdate' },
)

export type ArticleUpdate = Static<typeof ArticleUpdateSchema>

export const ArticleVersionsSchema = Type.Object(
  {
    url: Type.String({
      description: 'Api endpoint for the item version',
      examples: ['https://api.figshare.com/v2/articles/2000005/versions/1'],
    }),
    version: Type.Integer({ description: 'Version number', examples: [1] }),
  },
  { ref: 'ArticleVersions' },
)

export type ArticleVersions = Static<typeof ArticleVersionsSchema>

export const ArticleWithProjectSchema = ArticleSchema

export type ArticleWithProject = Static<typeof ArticleWithProjectSchema>

export const ArticlesCreatorSchema = Type.Object(
  {
    articles: Type.Array(Type.Integer({ description: 'Id of article' }), {
      description: 'List of article ids',
      examples: [[2000003, 2000004]],
    }),
  },
  { ref: 'ArticlesCreator' },
)

export type ArticlesCreator = Static<typeof ArticlesCreatorSchema>

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = Static<typeof AuthorCompleteSchema>

export const AuthorsCreatorSchema = Type.Object(
  {
    authors: Type.Array(Type.Object({}), {
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
    }),
  },
  { ref: 'AuthorsCreator' },
)

export type AuthorsCreator = Static<typeof AuthorsCreatorSchema>

export const CategoriesCreatorSchema = Type.Object(
  {
    categories: Type.Array(Type.Integer({ description: 'Id of category' }), {
      description: 'List of category ids',
      examples: [[1, 10, 11]],
    }),
  },
  { ref: 'CategoriesCreator' },
)

export type CategoriesCreator = Static<typeof CategoriesCreatorSchema>

export const CollaboratorSchema = Type.Object(
  {
    name: Type.String({ description: 'Collaborator name', examples: ['name'] }),
    role_name: Type.String({ description: 'Collaborator role', examples: ['Owner'] }),
    user_id: Type.Integer({ description: 'Collaborator id', examples: [1] }),
  },
  { ref: 'Collaborator' },
)

export type Collaborator = Static<typeof CollaboratorSchema>

export const CollectionSchema = Type.Object(
  {
    doi: Type.String({ description: 'Collection DOI', examples: ['10.6084/m9.figshare.123'] }),
    handle: Type.String({ description: 'Collection Handle', examples: ['111184/figshare.1234'] }),
    id: Type.Integer({ description: 'Collection id', examples: [123] }),
    published_date: Type.Union([
      Type.String({
        description: 'Date when collection was published ',
        examples: ['2015-08-12T00:39:55'],
      }),
      Type.Null(),
    ]),
    timeline: TimelineSchema,
    title: Type.String({ description: 'Collection title', examples: ['Sample collection'] }),
    url: Type.String({
      description: 'Api endpoint',
      examples: ['https://api.figshare.com/v2/collections/123'],
    }),
  },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const FundingInformationSchema = Type.Object(
  {
    funder_name: Type.String({ description: "Funder's name" }),
    grant_code: Type.String({ description: 'The grant code' }),
    id: Type.Integer({ description: 'Funding id', examples: [1] }),
    is_user_defined: Type.Boolean({
      description: 'Return whether the grant has been introduced manually',
    }),
    title: Type.String({ description: 'The funding name', examples: ['Scholarly funding'] }),
    url: Type.String({
      description: 'The grant url',
      examples: ['https://app.dimensions.ai/details/grant/1'],
    }),
  },
  { ref: 'FundingInformation' },
)

export type FundingInformation = Static<typeof FundingInformationSchema>

export const CollectionCompleteSchema = CollectionSchema

export type CollectionComplete = Static<typeof CollectionCompleteSchema>

export const CollectionCompletePrivateSchema = CollectionSchema

export type CollectionCompletePrivate = Static<typeof CollectionCompletePrivateSchema>

export const CollectionCreateSchema = Type.Object(
  {
    articles: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of articles to be associated with the collection',
        examples: [[2000001, 2000005]],
      }),
    ),
    authors: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        examples: [[{ name: 'John Doe' }, { id: 20005 }]],
        default: [],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of category ids to be associated with the collection(e.g [1, 23, 33, 66])',
        examples: [[1, 10, 11]],
        default: [],
      }),
    ),
    categories_by_source_id: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of category source ids to be associated with the collection, supersedes the categories property',
        examples: [['300204', '400207']],
        default: [],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the collection',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The collection description. In a publisher case, usually this is the remote collection description',
        examples: ['Test description of article'],
        default: '',
      }),
    ),
    doi: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    funding: Type.Optional(
      Type.String({ description: 'Grant number or funding authority', default: '' }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    group_id: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
    ),
    handle: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the collection. Tags can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    references: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
        examples: [['http://figshare.com', 'http://api.figshare.com']],
        default: [],
      }),
    ),
    resource_doi: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
        default: '',
      }),
    ),
    resource_id: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article id',
      }),
    ),
    resource_link: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article link',
      }),
    ),
    resource_title: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article title.',
        default: '',
      }),
    ),
    resource_version: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article version',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of tags to be associated with the collection. Keywords can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    timeline: Type.Optional(TimelineUpdateSchema),
    title: Type.String({
      minLength: 3,
      maxLength: 1000,
      description: 'Title of collection',
      examples: ['Test collection title'],
    }),
  },
  { ref: 'CollectionCreate' },
)

export type CollectionCreate = Static<typeof CollectionCreateSchema>

export const CollectionDOISchema = Type.Object(
  { doi: Type.String({ description: 'Reserved DOI', examples: ['10.5072/FK2.FIGSHARE.20345'] }) },
  { ref: 'CollectionDOI' },
)

export type CollectionDOI = Static<typeof CollectionDOISchema>

export const CollectionHandleSchema = Type.Object(
  {
    handle: Type.String({ description: 'Reserved Handle', examples: ['11172/FK2.FIGSHARE.20345'] }),
  },
  { ref: 'CollectionHandle' },
)

export type CollectionHandle = Static<typeof CollectionHandleSchema>

export const CollectionPrivateLinkCreatorSchema = Type.Object(
  {
    expires_date: Type.Optional(
      Type.String({
        description:
          'Date when this private link should expire - optional. By default private links expire in 365 days.',
        examples: ['2018-02-22 22:22:22'],
      }),
    ),
    read_only: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default true. Set to false to give private link users editing rights for this collection.',
        examples: [true],
      }),
    ),
  },
  { ref: 'CollectionPrivateLinkCreator' },
)

export type CollectionPrivateLinkCreator = Static<typeof CollectionPrivateLinkCreatorSchema>

export const CollectionSearchSchema = CommonSearchSchema

export type CollectionSearch = Static<typeof CollectionSearchSchema>

export const CollectionUpdateSchema = Type.Object(
  {
    articles: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of articles to be associated with the collection',
        examples: [[2000001, 2000005]],
      }),
    ),
    authors: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        examples: [[{ name: 'John Doe' }, { id: 20005 }]],
        default: [],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
        examples: [[1, 10, 11]],
        default: [],
      }),
    ),
    categories_by_source_id: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of category source ids to be associated with the article, supersedes the categories property',
        examples: [['300204', '400207']],
        default: [],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the collection',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description:
          'The collection description. In a publisher case, usually this is the remote collection description',
        examples: ['Test description of collection'],
        default: '',
      }),
    ),
    doi: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    funding: Type.Optional(
      Type.String({ description: 'Grant number or funding authority', default: '' }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    group_id: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
    ),
    handle: Type.Optional(
      Type.String({
        description:
          'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
        default: '',
      }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tags to be associated with the collection. Tags can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    references: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
        examples: [['http://figshare.com', 'http://api.figshare.com']],
        default: [],
      }),
    ),
    resource_doi: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
        default: '',
      }),
    ),
    resource_id: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article id',
      }),
    ),
    resource_link: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article link',
      }),
    ),
    resource_title: Type.Optional(
      Type.String({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article title.',
        default: '',
      }),
    ),
    resource_version: Type.Optional(
      Type.Integer({
        description:
          'Not applicable to regular users. In a publisher case, this is the publisher article version',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of tags to be associated with the collection. Keywords can be used instead',
        examples: [['tag1', 'tag2']],
        default: [],
      }),
    ),
    timeline: Type.Optional(TimelineUpdateSchema),
    title: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 1000,
        description: 'Title of collection',
        examples: ['Test collection title'],
      }),
    ),
  },
  { ref: 'CollectionUpdate' },
)

export type CollectionUpdate = Static<typeof CollectionUpdateSchema>

export const CollectionVersionsSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Version number', examples: [1] }),
    url: Type.String({
      description: 'Api endpoint for the collection version',
      examples: ['https://api.figshare.com/v2/collections/2000005/versions/1'],
    }),
  },
  { ref: 'CollectionVersions' },
)

export type CollectionVersions = Static<typeof CollectionVersionsSchema>

export const ConfidentialityCreatorSchema = Type.Object(
  { reason: Type.String({ description: 'Reason for confidentiality' }) },
  { ref: 'ConfidentialityCreator' },
)

export type ConfidentialityCreator = Static<typeof ConfidentialityCreatorSchema>

export const CreateProjectResponseSchema = Type.Object(
  {
    entity_id: Type.Integer({ description: 'Figshare ID of the entity', examples: [33334444] }),
    location: Type.String({ description: 'Url for entity' }),
  },
  { ref: 'CreateProjectResponse' },
)

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const CurationSchema = Type.Object(
  {
    account_id: Type.Integer({
      description: 'The ID of the account of the owner of the article of this review.',
    }),
    article_id: Type.Integer({ description: 'The ID of the article of this review.' }),
    assigned_to: Type.Integer({
      description: 'The ID of the account to which this review is assigned.',
    }),
    comments_count: Type.Integer({ description: 'The number of comments in the review.' }),
    created_date: Type.String({ description: 'The creation date of the review.' }),
    group_id: Type.Integer({ description: 'The group in which the article is present.' }),
    id: Type.Integer({ description: 'The review id' }),
    modified_date: Type.String({ description: 'The date the review has been modified.' }),
    review_date: Type.Union([
      Type.String({ description: 'The last time a comment has been added to the review.' }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('approved'),
        Type.Literal('rejected'),
        Type.Literal('closed'),
      ],
      { description: 'The status of the review.' },
    ),
    version: Type.Integer({ description: 'The Version number of the article in review.' }),
  },
  { ref: 'Curation' },
)

export type Curation = Static<typeof CurationSchema>

export const CurationCommentSchema = Type.Object(
  {
    account_id: Type.Integer({
      description: 'The ID of the account which generated this comment.',
    }),
    id: Type.Integer({ description: 'The ID of the comment.' }),
    text: Type.String({ description: 'The value/content of the comment.' }),
    type: Type.Union(
      [
        Type.Literal('comment'),
        Type.Literal('approved'),
        Type.Literal('rejected'),
        Type.Literal('closed'),
      ],
      { description: 'The ID of the account which generated this comment.' },
    ),
  },
  { ref: 'CurationComment' },
)

export type CurationComment = Static<typeof CurationCommentSchema>

export const CurationCommentCreateSchema = Type.Object(
  {
    text: Type.String({
      minLength: 1,
      maxLength: 2000,
      description: 'The contents/value of the comment',
    }),
  },
  { ref: 'CurationCommentCreate' },
)

export type CurationCommentCreate = Static<typeof CurationCommentCreateSchema>

export const CurationDetailSchema = CurationSchema

export type CurationDetail = Static<typeof CurationDetailSchema>

export const ErrorMessageSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'A machine friendly error code, used by the dev team to identify the error.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A human friendly message explaining the error.' }),
    ),
  },
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const FileCreatorSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description: 'Url for an existing file that will not be uploaded to Figshare',
        examples: ['http://figshare.com/file.txt'],
      }),
    ),
    md5: Type.Optional(
      Type.String({
        description: 'MD5 sum pre-computed on client side.',
        examples: ['6c16e6e7d7587bd078e5117dda01d565'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'File name including the extension; can be omitted only for linked files.',
        examples: ['test.py'],
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description: 'File size in bytes; can be omitted only for linked files.',
        examples: [70],
      }),
    ),
  },
  { ref: 'FileCreator' },
)

export type FileCreator = Static<typeof FileCreatorSchema>

export const FileIdSchema = Type.Object(
  { file_id: Type.Optional(Type.Integer({ description: 'File ID', examples: [123] })) },
  { ref: 'FileId' },
)

export type FileId = Static<typeof FileIdSchema>

export const FundingSearchSchema = Type.Object(
  { search_for: Type.Optional(Type.String({ description: 'Search term' })) },
  { ref: 'FundingSearch' },
)

export type FundingSearch = Static<typeof FundingSearchSchema>

export const GroupSchema = Type.Object(
  {
    association_criteria: Type.String({
      description: 'HR code associated with group, if code exists',
      examples: ['IT'],
    }),
    id: Type.Integer({ description: 'Group id', examples: [1] }),
    name: Type.String({ description: 'Group name', examples: ['Materials'] }),
    parent_id: Type.Integer({ description: 'Parent group if any', examples: [0] }),
    resource_id: Type.String({ description: 'Group resource id', examples: [''] }),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const InstitutionSchema = Type.Object(
  {
    domain: Type.Union([
      Type.String({ description: 'Institution domain', examples: [null] }),
      Type.Null(),
    ]),
    id: Type.Integer({ description: 'Institution id', examples: [0] }),
    name: Type.String({ description: 'Institution name', examples: ['Institution'] }),
  },
  { ref: 'Institution' },
)

export type Institution = Static<typeof InstitutionSchema>

export const InstitutionAccountsSearchSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'filter by email', examples: ['alan@institution.com'] }),
    ),
    institution_user_id: Type.Optional(
      Type.String({ description: 'filter by institution_user_id', examples: ['alan'] }),
    ),
    is_active: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1, description: 'Filter by active status' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results included on a page. Used for pagination with query',
        examples: [10],
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5000,
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        examples: [0],
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Page number. Used for pagination with page_size',
        examples: [1],
      }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The number of results included on a page. Used for pagination with page',
        examples: [10],
        default: 10,
      }),
    ),
    search_for: Type.Optional(Type.String({ description: 'Search term', examples: ['figshare'] })),
  },
  { ref: 'InstitutionAccountsSearch' },
)

export type InstitutionAccountsSearch = Static<typeof InstitutionAccountsSearchSchema>

export const ItemTypeSchema = Type.Object(
  {
    icon: Type.String({
      description: 'The string identifying the icon of the item type.',
      examples: ['paper'],
    }),
    id: Type.Integer({ minimum: 1, description: 'The ID of the item type.' }),
    is_selectable: Type.Boolean({ description: 'The selectable status', examples: [true] }),
    name: Type.String({
      description: 'The name of the item type',
      examples: ['journal contribution'],
    }),
    public_description: Type.String({
      description: 'The description of the item type.',
      examples: ['This is the description of an item type'],
    }),
    string_id: Type.String({
      description: 'The string identifier of the item type.',
      examples: ['journal_contribution'],
    }),
    url_name: Type.String({
      description: 'The URL name of the item type.',
      examples: ['journal_contribution'],
    }),
  },
  { ref: 'ItemType' },
)

export type ItemType = Static<typeof ItemTypeSchema>

export const LocationSchema = Type.Object(
  { location: Type.String({ description: 'Url for item' }) },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const LocationWarningsSchema = Type.Object(
  {
    entity_id: Type.Integer({ description: 'Figshare ID of the entity', examples: [33334444] }),
    location: Type.String({ description: 'Url for entity' }),
    warnings: Type.Array(Type.String(), { description: 'Issues encountered during the operation' }),
  },
  { ref: 'LocationWarnings' },
)

export type LocationWarnings = Static<typeof LocationWarningsSchema>

export const LocationWarningsUpdateSchema = Type.Object(
  {
    location: Type.String({ description: 'Url for entity' }),
    warnings: Type.Array(Type.String(), { description: 'Issues encountered during the operation' }),
  },
  { ref: 'LocationWarningsUpdate' },
)

export type LocationWarningsUpdate = Static<typeof LocationWarningsUpdateSchema>

export const PrivateArticleSearchSchema = ArticleSearchSchema

export type PrivateArticleSearch = Static<typeof PrivateArticleSearchSchema>

export const PrivateAuthorsSearchSchema = Type.Object(
  {
    group_id: Type.Optional(
      Type.Integer({ description: 'Return only authors in this group or subgroups of the group' }),
    ),
    institution_id: Type.Optional(
      Type.Integer({
        description: 'Return only authors associated to this institution',
        examples: [1],
      }),
    ),
    is_active: Type.Optional(Type.Boolean({ description: 'Return only active authors if True' })),
    is_public: Type.Optional(
      Type.Boolean({ description: 'Return only authors that have published items if True' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of results included on a page. Used for pagination with query',
        examples: [10],
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5000,
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        examples: [0],
      }),
    ),
    orcid: Type.Optional(Type.String({ description: 'Orcid of author' })),
    order: Type.Optional(
      Type.Union(
        [
          Type.Literal('published_date'),
          Type.Literal('modified_date'),
          Type.Literal('views'),
          Type.Literal('shares'),
          Type.Literal('downloads'),
          Type.Literal('cites'),
        ],
        {
          description: 'The field by which to order. Default varies by endpoint/resource.',
          examples: ['published_date'],
          default: 'published_date',
        },
      ),
    ),
    order_direction: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description: 'Direction of ordering',
        examples: ['desc'],
        default: 'desc',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Page number. Used for pagination with page_size',
        examples: [1],
      }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The number of results included on a page. Used for pagination with page',
        examples: [10],
        default: 10,
      }),
    ),
    search_for: Type.Optional(Type.String({ description: 'Search term', examples: ['figshare'] })),
  },
  { ref: 'PrivateAuthorsSearch' },
)

export type PrivateAuthorsSearch = Static<typeof PrivateAuthorsSearchSchema>

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export type PrivateCollectionSearch = Static<typeof PrivateCollectionSearchSchema>

export const PrivateFileSchema = PublicFileSchema

export type PrivateFile = Static<typeof PrivateFileSchema>

export const PrivateLinkSchema = Type.Object(
  {
    expires_date: Type.String({
      description: 'Date when link will expire',
      examples: ['2015-07-03T00:00:00'],
    }),
    html_location: Type.String({
      description: 'HTML url for private link',
      examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
    }),
    id: Type.String({
      description: 'Private link id',
      examples: [
        '0cfb0dbeac92df445df4aba45f63fdc85fa0b9a888b64e157ce3c93b576aa300fb3621ef3a219515dd482',
      ],
    }),
    is_active: Type.Boolean({ description: 'True if private link is active', examples: [true] }),
  },
  { ref: 'PrivateLink' },
)

export type PrivateLink = Static<typeof PrivateLinkSchema>

export const PrivateLinkCreatorSchema = Type.Object(
  {
    expires_date: Type.Optional(
      Type.String({
        description:
          'Date when this private link should expire - optional. By default private links expire in 365 days.',
        examples: ['2018-02-22 22:22:22'],
      }),
    ),
    read_only: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default true. Set to false to give private link users editing rights for this collection.',
        examples: [true],
      }),
    ),
  },
  { ref: 'PrivateLinkCreator' },
)

export type PrivateLinkCreator = Static<typeof PrivateLinkCreatorSchema>

export const PrivateLinkResponseSchema = Type.Object(
  {
    html_location: Type.String({
      description: 'HTML url for private link',
      examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
    }),
    location: Type.String({ description: 'Url for private link' }),
    token: Type.String({
      description: 'Token for private link',
      examples: ['d5ec7a85bcd6dbe9d9b2'],
    }),
  },
  { ref: 'PrivateLinkResponse' },
)

export type PrivateLinkResponse = Static<typeof PrivateLinkResponseSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Project id', examples: [1] }),
    published_date: Type.Union([
      Type.String({
        description: 'Date when project was published',
        examples: ['2017-05-16T14:55:08Z'],
      }),
      Type.Null(),
    ]),
    title: Type.String({ description: 'Project title', examples: ['project'] }),
    url: Type.String({
      description: 'Api endpoint',
      examples: ['http://api.figshare.com/v2/account/projects/1'],
    }),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectCollaboratorSchema = Type.Object(
  {
    name: Type.String({ description: 'Collaborator name', examples: ['name'] }),
    role_name: Type.String({ description: 'Collaborator role', examples: ['Owner'] }),
    status: Type.String({
      description: 'Status of collaborator invitation',
      examples: ['invited'],
    }),
    user_id: Type.Integer({ description: 'Collaborator id', examples: [1] }),
  },
  { ref: 'ProjectCollaborator' },
)

export type ProjectCollaborator = Static<typeof ProjectCollaboratorSchema>

export const ProjectCollaboratorInviteSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description: 'Text sent when inviting the user to the project',
        examples: ['hey'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Collaborator email', examples: ['user@domain.com'] }),
    ),
    role_name: Type.Union([Type.Literal('viewer'), Type.Literal('collaborator')], {
      description: 'Role of the the collaborator inside the project',
      examples: ['viewer'],
    }),
    user_id: Type.Optional(
      Type.Integer({ description: 'User id of the collaborator', examples: [100008] }),
    ),
  },
  { ref: 'ProjectCollaboratorInvite' },
)

export type ProjectCollaboratorInvite = Static<typeof ProjectCollaboratorInviteSchema>

export const ProjectCompleteSchema = ProjectSchema

export type ProjectComplete = Static<typeof ProjectCompleteSchema>

export const ProjectPrivateSchema = ProjectSchema

export type ProjectPrivate = Static<typeof ProjectPrivateSchema>

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export type ProjectCompletePrivate = Static<typeof ProjectCompletePrivateSchema>

export const ProjectCreateSchema = Type.Object(
  {
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the project',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description: 'Project description',
        examples: ['project description'],
      }),
    ),
    funding: Type.Optional(
      Type.String({
        description:
          'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
        examples: [''],
      }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    group_id: Type.Optional(
      Type.Integer({ description: 'Only if project type is group.', examples: [0] }),
    ),
    title: Type.String({
      minLength: 3,
      maxLength: 1000,
      description: 'The title for this project - mandatory. 3 - 1000 characters.',
      examples: ['project title'],
    }),
  },
  { ref: 'ProjectCreate' },
)

export type ProjectCreate = Static<typeof ProjectCreateSchema>

export const ProjectNoteSchema = Type.Object(
  {
    abstract: Type.String({
      description: 'Note Abstract - short/truncated content',
      examples: ['text'],
    }),
    created_date: Type.String({
      description: 'Date when note was created',
      examples: ['2017-05-16T16:49:11Z'],
    }),
    id: Type.Integer({ description: 'Project note id', examples: [1] }),
    modified_date: Type.String({
      description: 'Date when note was last modified',
      examples: ['2017-05-16T16:49:11Z'],
    }),
    user_id: Type.Integer({ description: 'User who wrote the note', examples: [100008] }),
    user_name: Type.String({
      description: 'Username of the one who wrote the note',
      examples: ['user'],
    }),
  },
  { ref: 'ProjectNote' },
)

export type ProjectNote = Static<typeof ProjectNoteSchema>

export const ProjectNoteCreateSchema = Type.Object(
  {
    text: Type.String({
      minLength: 3,
      description: 'Text of the note',
      examples: ['note to remember'],
    }),
  },
  { ref: 'ProjectNoteCreate' },
)

export type ProjectNoteCreate = Static<typeof ProjectNoteCreateSchema>

export const ProjectNotePrivateSchema = ProjectNoteSchema

export type ProjectNotePrivate = Static<typeof ProjectNotePrivateSchema>

export const ProjectUpdateSchema = Type.Object(
  {
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description: 'List of key, values pairs to be associated with the project',
          examples: [{ defined_key: 'value for it' }],
        },
      ),
    ),
    custom_fields_list: Type.Optional(
      Type.Array(CustomArticleFieldAddSchema, {
        description: 'List of custom fields values, supersedes custom_fields parameter',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description: 'Project description',
        examples: ['project description'],
      }),
    ),
    funding: Type.Optional(
      Type.String({
        description:
          'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
        examples: [''],
      }),
    ),
    funding_list: Type.Optional(
      Type.Array(FundingCreateSchema, { description: 'Funding creation / update items' }),
    ),
    title: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 1000,
        description: 'The title for this project - mandatory. 3 - 1000 characters.',
        examples: ['project title'],
      }),
    ),
  },
  { ref: 'ProjectUpdate' },
)

export type ProjectUpdate = Static<typeof ProjectUpdateSchema>

export const ProjectsSearchSchema = CommonSearchSchema

export type ProjectsSearch = Static<typeof ProjectsSearchSchema>

export const ResourceSchema = Type.Object(
  {
    doi: Type.Optional(Type.String({ description: 'DOI of resource item', default: '' })),
    id: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'ID of resource item',
        examples: ['aaaa23512'],
        default: '',
      }),
    ),
    link: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Link of resource item',
        examples: ['https://docs.figshare.com'],
        default: '',
      }),
    ),
    status: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Status of resource item',
        examples: ['frozen'],
        default: '',
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 1000,
        description: 'Title of resource item',
        examples: ['Test title'],
        default: '',
      }),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'Version of resource item', examples: [1], default: 0 }),
    ),
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResponseMessageSchema = Type.Object(
  {
    message: Type.String({
      description: 'Response message text',
      examples: ['Project 1 has been published'],
    }),
  },
  { ref: 'ResponseMessage' },
)

export type ResponseMessage = Static<typeof ResponseMessageSchema>

export const RoleSchema = Type.Object(
  {
    category: Type.String({ description: 'Role category', examples: ['group'] }),
    description: Type.String({ description: 'Role description' }),
    id: Type.Integer({ description: 'Role id', examples: [1] }),
    name: Type.String({ description: 'Role name', examples: ['Curator'] }),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const ShortAccountSchema = Type.Object(
  {
    active: Type.Integer({ description: 'Account activity status', examples: [0] }),
    email: Type.String({ description: 'User email', examples: ['user@domain.com'] }),
    first_name: Type.String({ description: 'First Name', examples: ['Doe'] }),
    id: Type.Integer({ description: 'Account id', examples: [1495682] }),
    institution_id: Type.Integer({ description: 'Account institution', examples: [1] }),
    institution_user_id: Type.String({ description: 'Account institution user id', examples: [1] }),
    last_name: Type.String({ description: 'Last Name', examples: ['John'] }),
    orcid_id: Type.String({
      description: 'ORCID iD associated to account',
      examples: ['0000-0001-2345-6789'],
    }),
    quota: Type.Integer({
      description: 'Total storage available to account, in bytes',
      examples: [1074000000],
    }),
    used_quota: Type.Integer({
      description: 'Storage used by the account, in bytes',
      examples: [1074000000],
    }),
    user_id: Type.Integer({
      description:
        'User id associated with account, useful for example for adding the account as an author to an item',
      examples: [1000001],
    }),
  },
  { ref: 'ShortAccount' },
)

export type ShortAccount = Static<typeof ShortAccountSchema>

export const ShortCustomFieldSchema = Type.Object(
  {
    field_type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('textarea'),
        Type.Literal('dropdown'),
        Type.Literal('url'),
        Type.Literal('email'),
        Type.Literal('date'),
        Type.Literal('dropdown_large_list'),
      ],
      { description: 'Custom field type', examples: ['textarea'] },
    ),
    id: Type.Integer({ description: 'Custom field id', examples: [365] }),
    name: Type.String({ description: 'Custom field name', examples: ['my custom field'] }),
  },
  { ref: 'ShortCustomField' },
)

export type ShortCustomField = Static<typeof ShortCustomFieldSchema>

export const UploadFilePartSchema = Type.Object(
  {
    endOffset: Type.Optional(
      Type.Integer({
        description: 'Indexes on byte range. zero-based and inclusive',
        examples: [69],
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
      }),
    ),
    partNo: Type.Optional(Type.Integer({ description: 'File part id', examples: [1] })),
    startOffset: Type.Optional(
      Type.Integer({
        description: 'Indexes on byte range. zero-based and inclusive',
        examples: [0],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('COMPLETE')], {
        description: 'part status',
      }),
    ),
  },
  { ref: 'UploadFilePart' },
)

export type UploadFilePart = Static<typeof UploadFilePartSchema>

export const UploadInfoSchema = Type.Object(
  {
    md5: Type.Optional(
      Type.String({
        description: 'md5 provided on upload initialization',
        examples: ['3a7f451c068f4e13260034c611378140'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name of file on upload server', examples: ['3000017/test.py'] }),
    ),
    parts: Type.Optional(Type.Array(UploadFilePartSchema, { description: 'Uploads parts' })),
    size: Type.Optional(Type.Integer({ description: 'size of file in bytes', examples: [70] })),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('COMPLETED'), Type.Literal('ABORTED')], {
        description: 'Upload status',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'token received after initializing a file upload',
        examples: ['693a2802-cd61-430d-b89f-507f0f6d8fd3'],
      }),
    ),
  },
  { ref: 'UploadInfo' },
)

export type UploadInfo = Static<typeof UploadInfoSchema>

export const UserSchema = Type.Object(
  {
    first_name: Type.String({ description: 'First Name', examples: ['Doe'] }),
    id: Type.Integer({ description: 'User id', examples: [1495682] }),
    is_active: Type.Boolean({ description: 'Account activity status', examples: [true] }),
    is_public: Type.Boolean({ description: 'Account public status', examples: [true] }),
    job_title: Type.String({ description: 'User Job title', examples: ['programmer'] }),
    last_name: Type.String({ description: 'Last Name', examples: ['John'] }),
    name: Type.String({ description: 'Full Name', examples: ['John Doe'] }),
    orcid_id: Type.String({
      description: 'Orcid associated to this User',
      examples: ['1234-5678-9123-1234'],
    }),
    url_name: Type.String({
      description: 'Name that appears in website url',
      examples: ['John_Doe'],
    }),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArticleUpdateSchema)) } },
  description: 'Article description',
  required: true,
}
export const AuthorsCreatorRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AuthorsCreatorSchema)) } },
  description: 'Authors description',
  required: true,
}
export const AuthorsCreator2RequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AuthorsCreatorSchema)) } },
  description: 'List of authors',
  required: true,
}
export const CategoriesCreatorRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CategoriesCreatorSchema)) },
  },
  required: true,
}
export const CategoriesCreator2RequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CategoriesCreatorSchema)) },
  },
  description: 'Categories list',
  required: true,
}
export const CollectionPrivateLinkCreatorRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CollectionPrivateLinkCreatorSchema)),
    },
  },
}
export const PrivateLinkCreatorRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PrivateLinkCreatorSchema)) },
  },
}
export const ProjectNoteCreateRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ProjectNoteCreateSchema)) },
  },
  description: 'Note message',
  required: true,
}
export const ProjectsSearchRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectsSearchSchema)) } },
  description: 'Search Parameters',
}
export const ResourceRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResourceSchema)) } },
  description: 'Resource data',
  required: true,
}
