import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account activity status'),
      v.metadata({ examples: [0] }),
    ),
    created_date: v.pipe(
      v.string(),
      v.description('Date when account was created'),
      v.metadata({ examples: ['2018-05-22T04:04:04'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('User email'),
      v.metadata({ examples: ['user@domain.com'] }),
    ),
    first_name: v.pipe(v.string(), v.description('First Name'), v.metadata({ examples: ['Doe'] })),
    group_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account group id'),
      v.metadata({ examples: [0] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account id'),
      v.metadata({ examples: [1495682] }),
    ),
    institution_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account institution'),
      v.metadata({ examples: [1] }),
    ),
    institution_user_id: v.pipe(
      v.string(),
      v.description('Account institution user id'),
      v.metadata({ examples: ['djohn42'] }),
    ),
    last_name: v.pipe(v.string(), v.description('Last Name'), v.metadata({ examples: ['John'] })),
    maximum_file_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Maximum upload size for account'),
      v.metadata({ examples: [0] }),
    ),
    modified_date: v.pipe(
      v.string(),
      v.description('Date of last account modification'),
      v.metadata({ examples: ['2018-05-22T04:04:04'] }),
    ),
    pending_quota_request: v.pipe(
      v.boolean(),
      v.description('True if a quota request is pending'),
      v.metadata({ examples: [true] }),
    ),
    quota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account quota'),
      v.metadata({ examples: [0] }),
    ),
    used_quota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account total used quota'),
      v.metadata({ examples: [0] }),
    ),
    used_quota_private: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account used private quota'),
      v.metadata({ examples: [0] }),
    ),
    used_quota_public: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account public used quota'),
      v.metadata({ examples: [0] }),
    ),
  }),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCreateSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(150)),
      v.description('Email of account'),
      v.metadata({ examples: ['johndoe@example.com'] }),
    ),
    first_name: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(30)), ''),
      v.description('First Name'),
      v.metadata({ examples: ['John'] }),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
    ),
    institution_user_id: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(50)), ''),
      v.description('Institution user id'),
      v.metadata({ examples: ['johndoe'] }),
    ),
    is_active: v.optional(v.pipe(v.boolean(), v.description('Is account active'))),
    last_name: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(30)), ''),
      v.description('Last Name'),
      v.metadata({ examples: ['Doe'] }),
    ),
    quota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Account quota'),
        v.metadata({ examples: [1000] }),
      ),
    ),
    symplectic_user_id: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(50)), ''),
      v.description('Symplectic user id'),
      v.metadata({ examples: ['johndoe'] }),
    ),
  }),
  v.metadata({ ref: 'AccountCreate' }),
)

export type AccountCreate = v.InferOutput<typeof AccountCreateSchema>

export const AccountGroupRolesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.metadata({ examples: [{ '2': [{ category: 'group', id: 7, name: 'User' }] }] }),
  ),
  v.metadata({ ref: 'AccountGroupRoles' }),
)

export type AccountGroupRoles = v.InferOutput<typeof AccountGroupRolesSchema>

export const AccountGroupRolesCreateSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{ '2': [2, 7], '3': [7, 9] }] })),
  v.metadata({ ref: 'AccountGroupRolesCreate' }),
)

export type AccountGroupRolesCreate = v.InferOutput<typeof AccountGroupRolesCreateSchema>

export const AccountReportSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the account which generated this report.'),
    ),
    created_date: v.pipe(
      v.string(),
      v.description('Date when the AccountReport was requested'),
      v.metadata({ examples: ['2017-05-15T15:12:26Z'] }),
    ),
    download_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The download link for the generated XLSX'),
      v.metadata({ examples: ['https://some.com/storage/path/123/report-456.xlsx'] }),
    ),
    group_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The group ID that was used to filter the report, if any.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A unique ID for the AccountRecord'),
    ),
    status: v.pipe(
      v.picklist(['missing', 'pending', 'done']),
      v.description('Status of the report'),
    ),
  }),
  v.metadata({ ref: 'AccountReport' }),
)

export type AccountReport = v.InferOutput<typeof AccountReportSchema>

export const AccountUpdateSchema = v.pipe(
  v.object({
    group_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      ),
    ),
    is_active: v.pipe(v.boolean(), v.description('Is account active')),
  }),
  v.metadata({ ref: 'AccountUpdate' }),
)

export type AccountUpdate = v.InferOutput<typeof AccountUpdateSchema>

export const TimelineUpdateSchema = v.pipe(
  v.partial(
    v.object({
      firstOnline: v.pipe(
        v.string(),
        v.description('Online posted date'),
        v.metadata({ examples: ['2015-12-31'] }),
      ),
      publisherAcceptance: v.pipe(
        v.string(),
        v.description('Date when the item was accepted for publication'),
        v.metadata({ examples: ['2015-12-31'] }),
      ),
      publisherPublication: v.pipe(
        v.string(),
        v.description('Publish date'),
        v.metadata({ examples: ['2015-12-31'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TimelineUpdate' }),
)

export type TimelineUpdate = v.InferOutput<typeof TimelineUpdateSchema>

export const TimelineSchema = TimelineUpdateSchema

export type Timeline = v.InferOutput<typeof TimelineSchema>

export const ArticleSchema = v.pipe(
  v.object({
    defined_type: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Type of article identifier'),
      v.metadata({ examples: [3] }),
    ),
    defined_type_name: v.pipe(
      v.string(),
      v.description('Name of the article type identifier'),
      v.metadata({ examples: ['media'] }),
    ),
    doi: v.pipe(
      v.string(),
      v.description('DOI'),
      v.metadata({ examples: ['10.6084/m9.figshare.1434614'] }),
    ),
    group_id: v.pipe(
      v.nullable(v.number()),
      v.description('Group ID'),
      v.metadata({ examples: [1234] }),
    ),
    handle: v.pipe(
      v.string(),
      v.description('Handle'),
      v.metadata({ examples: ['111184/figshare.1234'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique identifier for article'),
      v.metadata({ examples: [1434614] }),
    ),
    published_date: v.pipe(
      v.nullable(v.string()),
      v.description('Posted date'),
      v.metadata({ examples: ['2015-12-31T23:59:59.000Z'] }),
    ),
    thumb: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Thumbnail image'),
      v.metadata({
        examples: ['https://ndownloader.figshare.com/files/123456789/preview/12345678/thumb.png'],
      }),
    ),
    timeline: TimelineSchema,
    title: v.pipe(
      v.string(),
      v.description('Title of article'),
      v.metadata({ examples: ['Test article title'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Api endpoint for article'),
      v.metadata({ examples: ['http://api.figshare.com/articles/1434614'] }),
    ),
    url_private_api: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Private Api endpoint for article'),
      v.metadata({ examples: ['https://api.figshare.com/account/articles/1434614'] }),
    ),
    url_private_html: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Private site endpoint for article'),
      v.metadata({ examples: ['https://figshare.com/account/articles/1434614'] }),
    ),
    url_public_api: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Public Api endpoint for article'),
      v.metadata({ examples: ['https://api.figshare.com/articles/1434614'] }),
    ),
    url_public_html: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Public site endpoint for article'),
      v.metadata({ examples: ['https://figshare.com/articles/media/Test_article_title/1434614'] }),
    ),
  }),
  v.metadata({ ref: 'Article' }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const CategorySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Category id'),
      v.metadata({ examples: [11] }),
    ),
    parent_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent category'),
      v.metadata({ examples: [1] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('Path to all ancestor ids'),
      v.metadata({ examples: ['/450/1024/6532'] }),
    ),
    source_id: v.pipe(
      v.string(),
      v.description('ID in original standard taxonomy'),
      v.metadata({ examples: ['300204'] }),
    ),
    taxonomy_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Internal id of taxonomy the category is part of'),
      v.metadata({ examples: [4] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Category title'),
      v.metadata({ examples: ['Anatomy'] }),
    ),
  }),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const LicenseSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('License name'), v.metadata({ examples: ['CC BY'] })),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('License url'),
      v.metadata({ examples: ['http://creativecommons.org/licenses/by/4.0/'] }),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('License value'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'License' }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const ProjectArticleSchema = ArticleSchema

export type ProjectArticle = v.InferOutput<typeof ProjectArticleSchema>

export const AuthorSchema = v.pipe(
  v.object({
    full_name: v.pipe(
      v.string(),
      v.description('Author full name'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Author id'),
      v.metadata({ examples: [97657] }),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description('True if author has published items'),
      v.metadata({ examples: [1] }),
    ),
    orcid_id: v.pipe(
      v.string(),
      v.description('Author Orcid'),
      v.metadata({ examples: ['1234-5678-9123-1234'] }),
    ),
    url_name: v.pipe(
      v.string(),
      v.description('Author url name'),
      v.metadata({ examples: ['John_Doe'] }),
    ),
  }),
  v.metadata({ ref: 'Author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const CustomArticleFieldSchema = v.pipe(
  v.object({
    is_mandatory: v.pipe(
      v.nullable(v.boolean()),
      v.description('True if field completion is mandatory'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Custom  metadata name'),
      v.metadata({ examples: ['key'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('Custom metadata value'),
      v.metadata({ examples: ['value'] }),
    ),
  }),
  v.metadata({ ref: 'CustomArticleField' }),
)

export type CustomArticleField = v.InferOutput<typeof CustomArticleFieldSchema>

export const GroupEmbargoOptionsSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Embargo option id'),
      v.metadata({ examples: [364] }),
    ),
    ip_name: v.pipe(
      v.string(),
      v.description('IP range name; value appears if type is ip_range'),
      v.metadata({ examples: ['Figshare IP range'] }),
    ),
    type: v.pipe(
      v.picklist(['logged_in', 'ip_range', 'administrator']),
      v.description('Embargo permission type'),
      v.metadata({ examples: ['ip_range'] }),
    ),
  }),
  v.metadata({ ref: 'GroupEmbargoOptions' }),
)

export type GroupEmbargoOptions = v.InferOutput<typeof GroupEmbargoOptionsSchema>

export const PublicFileSchema = v.pipe(
  v.object({
    computed_md5: v.pipe(
      v.string(),
      v.description('File computed md5'),
      v.metadata({ examples: ['043a51806d646e88cafbf19e7b82846f'] }),
    ),
    download_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Url for file download'),
      v.metadata({ examples: ['https://ndownloader.figshare.com/files/3000002'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File id'),
      v.metadata({ examples: [3000002] }),
    ),
    is_link_only: v.pipe(
      v.boolean(),
      v.description('True if file is hosted somewhere else'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(v.string(), v.description('File name'), v.metadata({ examples: ['test.xls'] })),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size'),
      v.metadata({ examples: [14848] }),
    ),
    supplied_md5: v.pipe(
      v.string(),
      v.description('File supplied md5'),
      v.metadata({ examples: ['043a51806d646e88cafbf19e7b82846f'] }),
    ),
  }),
  v.metadata({ ref: 'PublicFile' }),
)

export type PublicFile = v.InferOutput<typeof PublicFileSchema>

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = v.InferOutput<typeof ArticleCompleteSchema>

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = v.InferOutput<typeof ArticleCompletePrivateSchema>

export const ArticleConfidentialitySchema = v.pipe(
  v.object({
    is_confidential: v.pipe(
      v.boolean(),
      v.description('True if article is confidential'),
      v.metadata({ examples: [true] }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('Reason for confidentiality'),
      v.metadata({ examples: ['need to'] }),
    ),
  }),
  v.metadata({ ref: 'ArticleConfidentiality' }),
)

export type ArticleConfidentiality = v.InferOutput<typeof ArticleConfidentialitySchema>

export const CustomArticleFieldAddSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Custom  metadata name'),
      v.metadata({ examples: ['key'] }),
    ),
    value: v.pipe(
      v.any(),
      v.description('Custom metadata value'),
      v.metadata({ examples: ['value'] }),
    ),
  }),
  v.metadata({ ref: 'CustomArticleFieldAdd' }),
)

export type CustomArticleFieldAdd = v.InferOutput<typeof CustomArticleFieldAddSchema>

export const FundingCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A funding ID as returned by the Funding Search endpoint'),
      ),
      title: v.pipe(v.string(), v.description('The title of the new user created funding')),
    }),
  ),
  v.metadata({ ref: 'FundingCreate' }),
)

export type FundingCreate = v.InferOutput<typeof FundingCreateSchema>

export const ArticleCreateSchema = v.pipe(
  v.object({
    authors: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description(
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
    ),
    categories: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        [],
      ),
      v.description('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
    categories_by_source_id: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      v.metadata({ examples: [['300204', '400207']] }),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the article'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    defined_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        ),
        v.metadata({ examples: ['media'] }),
      ),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
      v.description(
        'The article description. In a publisher case, usually this is the remote article description',
      ),
      v.metadata({ examples: ['Test description of article'] }),
    ),
    doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    funding: v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
    ),
    handle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    is_metadata_record: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if article has no files'),
        v.metadata({ examples: [true] }),
      ),
    ),
    keywords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Tags can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    license: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        0n,
      ),
      v.description('License id for this article.'),
      v.metadata({ examples: [1] }),
    ),
    metadata_reason: v.optional(
      v.pipe(
        v.string(),
        v.description('Article metadata reason'),
        v.metadata({ examples: ['hosted somewhere else'] }),
      ),
    ),
    references: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
    ),
    resource_doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
    ),
    resource_title: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
    ),
    tags: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Keywords can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    timeline: v.optional(TimelineUpdateSchema),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
      v.description('Title of article'),
      v.metadata({ examples: ['Test article title'] }),
    ),
  }),
  v.metadata({ ref: 'ArticleCreate' }),
)

export type ArticleCreate = v.InferOutput<typeof ArticleCreateSchema>

export const ArticleDOISchema = v.pipe(
  v.object({
    doi: v.pipe(
      v.string(),
      v.description('Reserved DOI'),
      v.metadata({ examples: ['10.5072/FK2.FIGSHARE.20345'] }),
    ),
  }),
  v.metadata({ ref: 'ArticleDOI' }),
)

export type ArticleDOI = v.InferOutput<typeof ArticleDOISchema>

export const ArticleEmbargoSchema = v.pipe(
  v.object({
    embargo_date: v.pipe(
      v.nullable(v.string()),
      v.description('Date when embargo lifts'),
      v.metadata({ examples: ['2018-05-22T04:04:04'] }),
    ),
    embargo_options: v.pipe(
      v.array(v.object({})),
      v.description(
        'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
      ),
      v.metadata({
        examples: [
          [
            { group_ids: [], id: 13, ip_name: 'bacau', type: 'ip_range' },
            { group_ids: [550, 9448], id: 12, ip_name: '', type: 'logged_in' },
          ],
        ],
      }),
    ),
    embargo_reason: v.pipe(
      v.string(),
      v.description('Reason for embargo'),
      v.metadata({ examples: [''] }),
    ),
    embargo_title: v.pipe(
      v.string(),
      v.description('Title for embargo'),
      v.metadata({ examples: ['File(s) under embargo'] }),
    ),
    embargo_type: v.pipe(
      v.nullable(v.string()),
      v.description('Embargo type'),
      v.metadata({ examples: [''] }),
    ),
    is_embargoed: v.pipe(
      v.boolean(),
      v.description('True if embargoed'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'ArticleEmbargo' }),
)

export type ArticleEmbargo = v.InferOutput<typeof ArticleEmbargoSchema>

export const ArticleEmbargoUpdaterSchema = v.pipe(
  v.object({
    embargo_date: v.pipe(
      v.string(),
      v.description(
        "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
      ),
      v.metadata({ examples: ['2018-05-22T04:04:04'] }),
    ),
    embargo_options: v.optional(
      v.pipe(
        v.array(v.object({})),
        v.description(
          "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
        ),
        v.metadata({
          examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
        }),
      ),
    ),
    embargo_reason: v.optional(
      v.pipe(
        v.string(),
        v.description('Reason for setting embargo'),
        v.metadata({ examples: [''] }),
      ),
    ),
    embargo_title: v.optional(
      v.pipe(
        v.string(),
        v.description('Title for embargo'),
        v.metadata({ examples: ['File(s) under embargo'] }),
      ),
    ),
    embargo_type: v.pipe(
      v.picklist(['article', 'file']),
      v.description(
        'Embargo can be enabled at the article or the file level. Possible values: article, file',
      ),
      v.metadata({ examples: ['file'] }),
    ),
    is_embargoed: v.pipe(
      v.boolean(),
      v.description('Embargo status'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'ArticleEmbargoUpdater' }),
)

export type ArticleEmbargoUpdater = v.InferOutput<typeof ArticleEmbargoUpdaterSchema>

export const ArticleHandleSchema = v.pipe(
  v.object({
    handle: v.pipe(
      v.string(),
      v.description('Reserved Handle'),
      v.metadata({ examples: ['11172/FK2.FIGSHARE.20345'] }),
    ),
  }),
  v.metadata({ ref: 'ArticleHandle' }),
)

export type ArticleHandle = v.InferOutput<typeof ArticleHandleSchema>

export const ArticleProjectCreateSchema = v.pipe(
  v.object({
    authors: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description(
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
    ),
    categories: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        [],
      ),
      v.description('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
    categories_by_source_id: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      v.metadata({ examples: [['300204', '400207']] }),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the article'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    defined_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        ),
        v.metadata({ examples: ['media'] }),
      ),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
      v.description(
        'The article description. In a publisher case, usually this is the remote article description',
      ),
      v.metadata({ examples: ['Test description of article'] }),
    ),
    doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    funding: v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    handle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    keywords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Tags can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    license: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        0n,
      ),
      v.description('License id for this article.'),
      v.metadata({ examples: [1] }),
    ),
    references: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
    ),
    resource_doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
    ),
    resource_title: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
    ),
    tags: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Keywords can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    timeline: v.optional(TimelineUpdateSchema),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
      v.description('Title of article'),
      v.metadata({ examples: ['Test article title'] }),
    ),
  }),
  v.metadata({ ref: 'ArticleProjectCreate' }),
)

export type ArticleProjectCreate = v.InferOutput<typeof ArticleProjectCreateSchema>

export const CommonSearchSchema = v.pipe(
  v.object({
    group: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('only return collections from this group'),
        v.metadata({ examples: [2000013] }),
      ),
    ),
    institution: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('only return collections from this institution'),
        v.metadata({ examples: [2000013] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        v.description('Number of results included on a page. Used for pagination with query'),
        v.metadata({ examples: [10] }),
      ),
    ),
    modified_since: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
        ),
        v.metadata({ examples: ['2017-12-22'] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
        v.description(
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    order_direction: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description('Direction of ordering'),
      v.metadata({ examples: ['desc'] }),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
        v.description('Page number. Used for pagination with page_size'),
        v.metadata({ examples: [1] }),
      ),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        10n,
      ),
      v.description('The number of results included on a page. Used for pagination with page'),
      v.metadata({ examples: [10] }),
    ),
    published_since: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
        ),
        v.metadata({ examples: ['2017-12-22'] }),
      ),
    ),
    search_for: v.optional(
      v.pipe(v.string(), v.description('Search term'), v.metadata({ examples: ['figshare'] })),
    ),
  }),
  v.metadata({ ref: 'CommonSearch' }),
)

export type CommonSearch = v.InferOutput<typeof CommonSearchSchema>

export const ArticleSearchSchema = CommonSearchSchema

export type ArticleSearch = v.InferOutput<typeof ArticleSearchSchema>

export const ArticleUpdateSchema = v.pipe(
  v.object({
    authors: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description(
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
    ),
    categories: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        [],
      ),
      v.description('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
    categories_by_source_id: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      v.metadata({ examples: [['300204', '400207']] }),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the article'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    defined_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
        ),
        v.metadata({ examples: ['media'] }),
      ),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
      v.description(
        'The article description. In a publisher case, usually this is the remote article description',
      ),
      v.metadata({ examples: ['Test description of article'] }),
    ),
    doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    funding: v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
    ),
    handle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    is_metadata_record: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if article has no files'),
        v.metadata({ examples: [true] }),
      ),
    ),
    keywords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Tags can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    license: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        0n,
      ),
      v.description('License id for this article.'),
      v.metadata({ examples: [1] }),
    ),
    metadata_reason: v.optional(
      v.pipe(
        v.string(),
        v.description('Article metadata reason'),
        v.metadata({ examples: ['hosted somewhere else'] }),
      ),
    ),
    references: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
    ),
    resource_doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
    ),
    resource_title: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
    ),
    tags: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the article. Keywords can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    timeline: v.optional(TimelineUpdateSchema),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('Title of article'),
        v.metadata({ examples: ['Test article title'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ArticleUpdate' }),
)

export type ArticleUpdate = v.InferOutput<typeof ArticleUpdateSchema>

export const ArticleVersionsSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Api endpoint for the item version'),
      v.metadata({ examples: ['https://api.figshare.com/v2/articles/2000005/versions/1'] }),
    ),
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Version number'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'ArticleVersions' }),
)

export type ArticleVersions = v.InferOutput<typeof ArticleVersionsSchema>

export const ArticleWithProjectSchema = ArticleSchema

export type ArticleWithProject = v.InferOutput<typeof ArticleWithProjectSchema>

export const ArticlesCreatorSchema = v.pipe(
  v.object({
    articles: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of article'),
        ),
      ),
      v.description('List of article ids'),
      v.metadata({ examples: [[2000003, 2000004]] }),
    ),
  }),
  v.metadata({ ref: 'ArticlesCreator' }),
)

export type ArticlesCreator = v.InferOutput<typeof ArticlesCreatorSchema>

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = v.InferOutput<typeof AuthorCompleteSchema>

export const AuthorsCreatorSchema = v.pipe(
  v.object({
    authors: v.pipe(
      v.array(v.object({})),
      v.description(
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]] }),
    ),
  }),
  v.metadata({ ref: 'AuthorsCreator' }),
)

export type AuthorsCreator = v.InferOutput<typeof AuthorsCreatorSchema>

export const CategoriesCreatorSchema = v.pipe(
  v.object({
    categories: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of category'),
        ),
      ),
      v.description('List of category ids'),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
  }),
  v.metadata({ ref: 'CategoriesCreator' }),
)

export type CategoriesCreator = v.InferOutput<typeof CategoriesCreatorSchema>

export const CollaboratorSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Collaborator name'),
      v.metadata({ examples: ['name'] }),
    ),
    role_name: v.pipe(
      v.string(),
      v.description('Collaborator role'),
      v.metadata({ examples: ['Owner'] }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Collaborator id'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'Collaborator' }),
)

export type Collaborator = v.InferOutput<typeof CollaboratorSchema>

export const CollectionSchema = v.pipe(
  v.object({
    doi: v.pipe(
      v.string(),
      v.description('Collection DOI'),
      v.metadata({ examples: ['10.6084/m9.figshare.123'] }),
    ),
    handle: v.pipe(
      v.string(),
      v.description('Collection Handle'),
      v.metadata({ examples: ['111184/figshare.1234'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Collection id'),
      v.metadata({ examples: [123] }),
    ),
    published_date: v.pipe(
      v.nullable(v.string()),
      v.description('Date when collection was published '),
      v.metadata({ examples: ['2015-08-12T00:39:55'] }),
    ),
    timeline: TimelineSchema,
    title: v.pipe(
      v.string(),
      v.description('Collection title'),
      v.metadata({ examples: ['Sample collection'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Api endpoint'),
      v.metadata({ examples: ['https://api.figshare.com/v2/collections/123'] }),
    ),
  }),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const FundingInformationSchema = v.pipe(
  v.object({
    funder_name: v.pipe(v.string(), v.description("Funder's name")),
    grant_code: v.pipe(v.string(), v.description('The grant code')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Funding id'),
      v.metadata({ examples: [1] }),
    ),
    is_user_defined: v.pipe(
      v.boolean(),
      v.description('Return whether the grant has been introduced manually'),
    ),
    title: v.pipe(
      v.string(),
      v.description('The funding name'),
      v.metadata({ examples: ['Scholarly funding'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The grant url'),
      v.metadata({ examples: ['https://app.dimensions.ai/details/grant/1'] }),
    ),
  }),
  v.metadata({ ref: 'FundingInformation' }),
)

export type FundingInformation = v.InferOutput<typeof FundingInformationSchema>

export const CollectionCompleteSchema = CollectionSchema

export type CollectionComplete = v.InferOutput<typeof CollectionCompleteSchema>

export const CollectionCompletePrivateSchema = CollectionSchema

export type CollectionCompletePrivate = v.InferOutput<typeof CollectionCompletePrivateSchema>

export const CollectionCreateSchema = v.pipe(
  v.object({
    articles: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of articles to be associated with the collection'),
        v.metadata({ examples: [[2000001, 2000005]] }),
      ),
    ),
    authors: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description(
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ name: 'John Doe' }, { id: 20005 }]] }),
    ),
    categories: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        [],
      ),
      v.description(
        'List of category ids to be associated with the collection(e.g [1, 23, 33, 66])',
      ),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
    categories_by_source_id: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of category source ids to be associated with the collection, supersedes the categories property',
      ),
      v.metadata({ examples: [['300204', '400207']] }),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the collection'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
      v.description(
        'The collection description. In a publisher case, usually this is the remote collection description',
      ),
      v.metadata({ examples: ['Test description of article'] }),
    ),
    doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    funding: v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
    ),
    handle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    keywords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the collection. Tags can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    references: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
    ),
    resource_doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
    ),
    resource_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article id',
        ),
      ),
    ),
    resource_link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article link',
        ),
      ),
    ),
    resource_title: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
    ),
    resource_version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article version',
        ),
      ),
    ),
    tags: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of tags to be associated with the collection. Keywords can be used instead',
      ),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    timeline: v.optional(TimelineUpdateSchema),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
      v.description('Title of collection'),
      v.metadata({ examples: ['Test collection title'] }),
    ),
  }),
  v.metadata({ ref: 'CollectionCreate' }),
)

export type CollectionCreate = v.InferOutput<typeof CollectionCreateSchema>

export const CollectionDOISchema = v.pipe(
  v.object({
    doi: v.pipe(
      v.string(),
      v.description('Reserved DOI'),
      v.metadata({ examples: ['10.5072/FK2.FIGSHARE.20345'] }),
    ),
  }),
  v.metadata({ ref: 'CollectionDOI' }),
)

export type CollectionDOI = v.InferOutput<typeof CollectionDOISchema>

export const CollectionHandleSchema = v.pipe(
  v.object({
    handle: v.pipe(
      v.string(),
      v.description('Reserved Handle'),
      v.metadata({ examples: ['11172/FK2.FIGSHARE.20345'] }),
    ),
  }),
  v.metadata({ ref: 'CollectionHandle' }),
)

export type CollectionHandle = v.InferOutput<typeof CollectionHandleSchema>

export const CollectionPrivateLinkCreatorSchema = v.pipe(
  v.partial(
    v.object({
      expires_date: v.pipe(
        v.string(),
        v.description(
          'Date when this private link should expire - optional. By default private links expire in 365 days.',
        ),
        v.metadata({ examples: ['2018-02-22 22:22:22'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description(
          'Optional, default true. Set to false to give private link users editing rights for this collection.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CollectionPrivateLinkCreator' }),
)

export type CollectionPrivateLinkCreator = v.InferOutput<typeof CollectionPrivateLinkCreatorSchema>

export const CollectionSearchSchema = CommonSearchSchema

export type CollectionSearch = v.InferOutput<typeof CollectionSearchSchema>

export const CollectionUpdateSchema = v.pipe(
  v.object({
    articles: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of articles to be associated with the collection'),
        v.metadata({ examples: [[2000001, 2000005]] }),
      ),
    ),
    authors: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description(
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      ),
      v.metadata({ examples: [[{ name: 'John Doe' }, { id: 20005 }]] }),
    ),
    categories: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        [],
      ),
      v.description(
        'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
      ),
      v.metadata({ examples: [[1, 10, 11]] }),
    ),
    categories_by_source_id: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      v.metadata({ examples: [['300204', '400207']] }),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the collection'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
      v.description(
        'The collection description. In a publisher case, usually this is the remote collection description',
      ),
      v.metadata({ examples: ['Test description of collection'] }),
    ),
    doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    funding: v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
    ),
    handle: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
    ),
    keywords: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('List of tags to be associated with the collection. Tags can be used instead'),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    references: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
    ),
    resource_doi: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
    ),
    resource_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article id',
        ),
      ),
    ),
    resource_link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article link',
        ),
      ),
    ),
    resource_title: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
    ),
    resource_version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Not applicable to regular users. In a publisher case, this is the publisher article version',
        ),
      ),
    ),
    tags: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description(
        'List of tags to be associated with the collection. Keywords can be used instead',
      ),
      v.metadata({ examples: [['tag1', 'tag2']] }),
    ),
    timeline: v.optional(TimelineUpdateSchema),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('Title of collection'),
        v.metadata({ examples: ['Test collection title'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CollectionUpdate' }),
)

export type CollectionUpdate = v.InferOutput<typeof CollectionUpdateSchema>

export const CollectionVersionsSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Version number'),
      v.metadata({ examples: [1] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Api endpoint for the collection version'),
      v.metadata({ examples: ['https://api.figshare.com/v2/collections/2000005/versions/1'] }),
    ),
  }),
  v.metadata({ ref: 'CollectionVersions' }),
)

export type CollectionVersions = v.InferOutput<typeof CollectionVersionsSchema>

export const ConfidentialityCreatorSchema = v.pipe(
  v.object({ reason: v.pipe(v.string(), v.description('Reason for confidentiality')) }),
  v.metadata({ ref: 'ConfidentialityCreator' }),
)

export type ConfidentialityCreator = v.InferOutput<typeof ConfidentialityCreatorSchema>

export const CreateProjectResponseSchema = v.pipe(
  v.object({
    entity_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Figshare ID of the entity'),
      v.metadata({ examples: [33334444] }),
    ),
    location: v.pipe(v.pipe(v.string(), v.url()), v.description('Url for entity')),
  }),
  v.metadata({ ref: 'CreateProjectResponse' }),
)

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const CurationSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the account of the owner of the article of this review.'),
    ),
    article_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the article of this review.'),
    ),
    assigned_to: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the account to which this review is assigned.'),
    ),
    comments_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of comments in the review.'),
    ),
    created_date: v.pipe(v.string(), v.description('The creation date of the review.')),
    group_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The group in which the article is present.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The review id'),
    ),
    modified_date: v.pipe(v.string(), v.description('The date the review has been modified.')),
    review_date: v.pipe(
      v.nullable(v.string()),
      v.description('The last time a comment has been added to the review.'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'approved', 'rejected', 'closed']),
      v.description('The status of the review.'),
    ),
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Version number of the article in review.'),
    ),
  }),
  v.metadata({ ref: 'Curation' }),
)

export type Curation = v.InferOutput<typeof CurationSchema>

export const CurationCommentSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the account which generated this comment.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the comment.'),
    ),
    text: v.pipe(v.string(), v.description('The value/content of the comment.')),
    type: v.pipe(
      v.picklist(['comment', 'approved', 'rejected', 'closed']),
      v.description('The ID of the account which generated this comment.'),
    ),
  }),
  v.metadata({ ref: 'CurationComment' }),
)

export type CurationComment = v.InferOutput<typeof CurationCommentSchema>

export const CurationCommentCreateSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('The contents/value of the comment'),
    ),
  }),
  v.metadata({ ref: 'CurationCommentCreate' }),
)

export type CurationCommentCreate = v.InferOutput<typeof CurationCommentCreateSchema>

export const CurationDetailSchema = CurationSchema

export type CurationDetail = v.InferOutput<typeof CurationDetailSchema>

export const ErrorMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('A machine friendly error code, used by the dev team to identify the error.'),
      ),
      message: v.pipe(v.string(), v.description('A human friendly message explaining the error.')),
    }),
  ),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const FileCreatorSchema = v.pipe(
  v.partial(
    v.object({
      link: v.pipe(
        v.string(),
        v.description('Url for an existing file that will not be uploaded to Figshare'),
        v.metadata({ examples: ['http://figshare.com/file.txt'] }),
      ),
      md5: v.pipe(
        v.string(),
        v.description('MD5 sum pre-computed on client side.'),
        v.metadata({ examples: ['6c16e6e7d7587bd078e5117dda01d565'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('File name including the extension; can be omitted only for linked files.'),
        v.metadata({ examples: ['test.py'] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File size in bytes; can be omitted only for linked files.'),
        v.metadata({ examples: [70] }),
      ),
    }),
  ),
  v.metadata({ ref: 'FileCreator' }),
)

export type FileCreator = v.InferOutput<typeof FileCreatorSchema>

export const FileIdSchema = v.pipe(
  v.partial(
    v.object({
      file_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File ID'),
        v.metadata({ examples: [123] }),
      ),
    }),
  ),
  v.metadata({ ref: 'FileId' }),
)

export type FileId = v.InferOutput<typeof FileIdSchema>

export const FundingSearchSchema = v.pipe(
  v.partial(v.object({ search_for: v.pipe(v.string(), v.description('Search term')) })),
  v.metadata({ ref: 'FundingSearch' }),
)

export type FundingSearch = v.InferOutput<typeof FundingSearchSchema>

export const GroupSchema = v.pipe(
  v.object({
    association_criteria: v.pipe(
      v.string(),
      v.description('HR code associated with group, if code exists'),
      v.metadata({ examples: ['IT'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Group id'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.description('Group name'), v.metadata({ examples: ['Materials'] })),
    parent_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parent group if any'),
      v.metadata({ examples: [0] }),
    ),
    resource_id: v.pipe(
      v.string(),
      v.description('Group resource id'),
      v.metadata({ examples: [''] }),
    ),
  }),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const InstitutionSchema = v.pipe(
  v.object({
    domain: v.pipe(
      v.nullable(v.string()),
      v.description('Institution domain'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Institution id'),
      v.metadata({ examples: [0] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Institution name'),
      v.metadata({ examples: ['Institution'] }),
    ),
  }),
  v.metadata({ ref: 'Institution' }),
)

export type Institution = v.InferOutput<typeof InstitutionSchema>

export const InstitutionAccountsSearchSchema = v.pipe(
  v.object({
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('filter by email'),
        v.metadata({ examples: ['alan@institution.com'] }),
      ),
    ),
    institution_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description('filter by institution_user_id'),
        v.metadata({ examples: ['alan'] }),
      ),
    ),
    is_active: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(1n),
        ),
        v.description('Filter by active status'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        v.description('Number of results included on a page. Used for pagination with query'),
        v.metadata({ examples: [10] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
        v.description(
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
        v.description('Page number. Used for pagination with page_size'),
        v.metadata({ examples: [1] }),
      ),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        10n,
      ),
      v.description('The number of results included on a page. Used for pagination with page'),
      v.metadata({ examples: [10] }),
    ),
    search_for: v.optional(
      v.pipe(v.string(), v.description('Search term'), v.metadata({ examples: ['figshare'] })),
    ),
  }),
  v.metadata({ ref: 'InstitutionAccountsSearch' }),
)

export type InstitutionAccountsSearch = v.InferOutput<typeof InstitutionAccountsSearchSchema>

export const ItemTypeSchema = v.pipe(
  v.object({
    icon: v.pipe(
      v.string(),
      v.description('The string identifying the icon of the item type.'),
      v.metadata({ examples: ['paper'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('The ID of the item type.'),
    ),
    is_selectable: v.pipe(
      v.boolean(),
      v.description('The selectable status'),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the item type'),
      v.metadata({ examples: ['journal contribution'] }),
    ),
    public_description: v.pipe(
      v.string(),
      v.description('The description of the item type.'),
      v.metadata({ examples: ['This is the description of an item type'] }),
    ),
    string_id: v.pipe(
      v.string(),
      v.description('The string identifier of the item type.'),
      v.metadata({ examples: ['journal_contribution'] }),
    ),
    url_name: v.pipe(
      v.string(),
      v.description('The URL name of the item type.'),
      v.metadata({ examples: ['journal_contribution'] }),
    ),
  }),
  v.metadata({ ref: 'ItemType' }),
)

export type ItemType = v.InferOutput<typeof ItemTypeSchema>

export const LocationSchema = v.pipe(
  v.object({ location: v.pipe(v.pipe(v.string(), v.url()), v.description('Url for item')) }),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const LocationWarningsSchema = v.pipe(
  v.object({
    entity_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Figshare ID of the entity'),
      v.metadata({ examples: [33334444] }),
    ),
    location: v.pipe(v.pipe(v.string(), v.url()), v.description('Url for entity')),
    warnings: v.pipe(v.array(v.string()), v.description('Issues encountered during the operation')),
  }),
  v.metadata({ ref: 'LocationWarnings' }),
)

export type LocationWarnings = v.InferOutput<typeof LocationWarningsSchema>

export const LocationWarningsUpdateSchema = v.pipe(
  v.object({
    location: v.pipe(v.pipe(v.string(), v.url()), v.description('Url for entity')),
    warnings: v.pipe(v.array(v.string()), v.description('Issues encountered during the operation')),
  }),
  v.metadata({ ref: 'LocationWarningsUpdate' }),
)

export type LocationWarningsUpdate = v.InferOutput<typeof LocationWarningsUpdateSchema>

export const PrivateArticleSearchSchema = ArticleSearchSchema

export type PrivateArticleSearch = v.InferOutput<typeof PrivateArticleSearchSchema>

export const PrivateAuthorsSearchSchema = v.pipe(
  v.object({
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Return only authors in this group or subgroups of the group'),
      ),
    ),
    institution_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Return only authors associated to this institution'),
        v.metadata({ examples: [1] }),
      ),
    ),
    is_active: v.optional(v.pipe(v.boolean(), v.description('Return only active authors if True'))),
    is_public: v.optional(
      v.pipe(v.boolean(), v.description('Return only authors that have published items if True')),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        v.description('Number of results included on a page. Used for pagination with query'),
        v.metadata({ examples: [10] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
        v.description(
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    orcid: v.optional(v.pipe(v.string(), v.description('Orcid of author'))),
    order: v.pipe(
      v.optional(
        v.picklist(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites']),
        'published_date',
      ),
      v.description('The field by which to order. Default varies by endpoint/resource.'),
      v.metadata({ examples: ['published_date'] }),
    ),
    order_direction: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description('Direction of ordering'),
      v.metadata({ examples: ['desc'] }),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
        v.description('Page number. Used for pagination with page_size'),
        v.metadata({ examples: [1] }),
      ),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        10n,
      ),
      v.description('The number of results included on a page. Used for pagination with page'),
      v.metadata({ examples: [10] }),
    ),
    search_for: v.optional(
      v.pipe(v.string(), v.description('Search term'), v.metadata({ examples: ['figshare'] })),
    ),
  }),
  v.metadata({ ref: 'PrivateAuthorsSearch' }),
)

export type PrivateAuthorsSearch = v.InferOutput<typeof PrivateAuthorsSearchSchema>

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export type PrivateCollectionSearch = v.InferOutput<typeof PrivateCollectionSearchSchema>

export const PrivateFileSchema = PublicFileSchema

export type PrivateFile = v.InferOutput<typeof PrivateFileSchema>

export const PrivateLinkSchema = v.pipe(
  v.object({
    expires_date: v.pipe(
      v.string(),
      v.description('Date when link will expire'),
      v.metadata({ examples: ['2015-07-03T00:00:00'] }),
    ),
    html_location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('HTML url for private link'),
      v.metadata({ examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Private link id'),
      v.metadata({
        examples: [
          '0cfb0dbeac92df445df4aba45f63fdc85fa0b9a888b64e157ce3c93b576aa300fb3621ef3a219515dd482',
        ],
      }),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description('True if private link is active'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'PrivateLink' }),
)

export type PrivateLink = v.InferOutput<typeof PrivateLinkSchema>

export const PrivateLinkCreatorSchema = v.pipe(
  v.partial(
    v.object({
      expires_date: v.pipe(
        v.string(),
        v.description(
          'Date when this private link should expire - optional. By default private links expire in 365 days.',
        ),
        v.metadata({ examples: ['2018-02-22 22:22:22'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description(
          'Optional, default true. Set to false to give private link users editing rights for this collection.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PrivateLinkCreator' }),
)

export type PrivateLinkCreator = v.InferOutput<typeof PrivateLinkCreatorSchema>

export const PrivateLinkResponseSchema = v.pipe(
  v.object({
    html_location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('HTML url for private link'),
      v.metadata({ examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'] }),
    ),
    location: v.pipe(v.pipe(v.string(), v.url()), v.description('Url for private link')),
    token: v.pipe(
      v.string(),
      v.description('Token for private link'),
      v.metadata({ examples: ['d5ec7a85bcd6dbe9d9b2'] }),
    ),
  }),
  v.metadata({ ref: 'PrivateLinkResponse' }),
)

export type PrivateLinkResponse = v.InferOutput<typeof PrivateLinkResponseSchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Project id'),
      v.metadata({ examples: [1] }),
    ),
    published_date: v.pipe(
      v.nullable(v.string()),
      v.description('Date when project was published'),
      v.metadata({ examples: ['2017-05-16T14:55:08Z'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Project title'),
      v.metadata({ examples: ['project'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Api endpoint'),
      v.metadata({ examples: ['http://api.figshare.com/v2/account/projects/1'] }),
    ),
  }),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectCollaboratorSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Collaborator name'),
      v.metadata({ examples: ['name'] }),
    ),
    role_name: v.pipe(
      v.string(),
      v.description('Collaborator role'),
      v.metadata({ examples: ['Owner'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of collaborator invitation'),
      v.metadata({ examples: ['invited'] }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Collaborator id'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'ProjectCollaborator' }),
)

export type ProjectCollaborator = v.InferOutput<typeof ProjectCollaboratorSchema>

export const ProjectCollaboratorInviteSchema = v.pipe(
  v.object({
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description('Text sent when inviting the user to the project'),
        v.metadata({ examples: ['hey'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('Collaborator email'),
        v.metadata({ examples: ['user@domain.com'] }),
      ),
    ),
    role_name: v.pipe(
      v.picklist(['viewer', 'collaborator']),
      v.description('Role of the the collaborator inside the project'),
      v.metadata({ examples: ['viewer'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('User id of the collaborator'),
        v.metadata({ examples: [100008] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ProjectCollaboratorInvite' }),
)

export type ProjectCollaboratorInvite = v.InferOutput<typeof ProjectCollaboratorInviteSchema>

export const ProjectCompleteSchema = ProjectSchema

export type ProjectComplete = v.InferOutput<typeof ProjectCompleteSchema>

export const ProjectPrivateSchema = ProjectSchema

export type ProjectPrivate = v.InferOutput<typeof ProjectPrivateSchema>

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export type ProjectCompletePrivate = v.InferOutput<typeof ProjectCompletePrivateSchema>

export const ProjectCreateSchema = v.pipe(
  v.object({
    custom_fields: v.optional(
      v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the project'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
    ),
    custom_fields_list: v.optional(
      v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('Project description'),
        v.metadata({ examples: ['project description'] }),
      ),
    ),
    funding: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
        ),
        v.metadata({ examples: [''] }),
      ),
    ),
    funding_list: v.optional(
      v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Only if project type is group.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
      v.description('The title for this project - mandatory. 3 - 1000 characters.'),
      v.metadata({ examples: ['project title'] }),
    ),
  }),
  v.metadata({ ref: 'ProjectCreate' }),
)

export type ProjectCreate = v.InferOutput<typeof ProjectCreateSchema>

export const ProjectNoteSchema = v.pipe(
  v.object({
    abstract: v.pipe(
      v.string(),
      v.description('Note Abstract - short/truncated content'),
      v.metadata({ examples: ['text'] }),
    ),
    created_date: v.pipe(
      v.string(),
      v.description('Date when note was created'),
      v.metadata({ examples: ['2017-05-16T16:49:11Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Project note id'),
      v.metadata({ examples: [1] }),
    ),
    modified_date: v.pipe(
      v.string(),
      v.description('Date when note was last modified'),
      v.metadata({ examples: ['2017-05-16T16:49:11Z'] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('User who wrote the note'),
      v.metadata({ examples: [100008] }),
    ),
    user_name: v.pipe(
      v.string(),
      v.description('Username of the one who wrote the note'),
      v.metadata({ examples: ['user'] }),
    ),
  }),
  v.metadata({ ref: 'ProjectNote' }),
)

export type ProjectNote = v.InferOutput<typeof ProjectNoteSchema>

export const ProjectNoteCreateSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description('Text of the note'),
      v.metadata({ examples: ['note to remember'] }),
    ),
  }),
  v.metadata({ ref: 'ProjectNoteCreate' }),
)

export type ProjectNoteCreate = v.InferOutput<typeof ProjectNoteCreateSchema>

export const ProjectNotePrivateSchema = ProjectNoteSchema

export type ProjectNotePrivate = v.InferOutput<typeof ProjectNotePrivateSchema>

export const ProjectUpdateSchema = v.pipe(
  v.partial(
    v.object({
      custom_fields: v.pipe(
        v.object({}),
        v.description('List of key, values pairs to be associated with the project'),
        v.metadata({ examples: [{ defined_key: 'value for it' }] }),
      ),
      custom_fields_list: v.pipe(
        v.array(CustomArticleFieldAddSchema),
        v.description('List of custom fields values, supersedes custom_fields parameter'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('Project description'),
        v.metadata({ examples: ['project description'] }),
      ),
      funding: v.pipe(
        v.string(),
        v.description(
          'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
        ),
        v.metadata({ examples: [''] }),
      ),
      funding_list: v.pipe(
        v.array(FundingCreateSchema),
        v.description('Funding creation / update items'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('The title for this project - mandatory. 3 - 1000 characters.'),
        v.metadata({ examples: ['project title'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectUpdate' }),
)

export type ProjectUpdate = v.InferOutput<typeof ProjectUpdateSchema>

export const ProjectsSearchSchema = CommonSearchSchema

export type ProjectsSearch = v.InferOutput<typeof ProjectsSearchSchema>

export const ResourceSchema = v.pipe(
  v.object({
    doi: v.pipe(v.optional(v.string(), ''), v.description('DOI of resource item')),
    id: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
      v.description('ID of resource item'),
      v.metadata({ examples: ['aaaa23512'] }),
    ),
    link: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
      v.description('Link of resource item'),
      v.metadata({ examples: ['https://docs.figshare.com'] }),
    ),
    status: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(100)), ''),
      v.description('Status of resource item'),
      v.metadata({ examples: ['frozen'] }),
    ),
    title: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(1000)), ''),
      v.description('Title of resource item'),
      v.metadata({ examples: ['Test title'] }),
    ),
    version: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        0n,
      ),
      v.description('Version of resource item'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResponseMessageSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Response message text'),
      v.metadata({ examples: ['Project 1 has been published'] }),
    ),
  }),
  v.metadata({ ref: 'ResponseMessage' }),
)

export type ResponseMessage = v.InferOutput<typeof ResponseMessageSchema>

export const RoleSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('Role category'),
      v.metadata({ examples: ['group'] }),
    ),
    description: v.pipe(v.string(), v.description('Role description')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Role id'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(v.string(), v.description('Role name'), v.metadata({ examples: ['Curator'] })),
  }),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const ShortAccountSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account activity status'),
      v.metadata({ examples: [0] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('User email'),
      v.metadata({ examples: ['user@domain.com'] }),
    ),
    first_name: v.pipe(v.string(), v.description('First Name'), v.metadata({ examples: ['Doe'] })),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account id'),
      v.metadata({ examples: [1495682] }),
    ),
    institution_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Account institution'),
      v.metadata({ examples: [1] }),
    ),
    institution_user_id: v.pipe(
      v.string(),
      v.description('Account institution user id'),
      v.metadata({ examples: [1] }),
    ),
    last_name: v.pipe(v.string(), v.description('Last Name'), v.metadata({ examples: ['John'] })),
    orcid_id: v.pipe(
      v.string(),
      v.description('ORCID iD associated to account'),
      v.metadata({ examples: ['0000-0001-2345-6789'] }),
    ),
    quota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total storage available to account, in bytes'),
      v.metadata({ examples: [1074000000] }),
    ),
    used_quota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Storage used by the account, in bytes'),
      v.metadata({ examples: [1074000000] }),
    ),
    user_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'User id associated with account, useful for example for adding the account as an author to an item',
      ),
      v.metadata({ examples: [1000001] }),
    ),
  }),
  v.metadata({ ref: 'ShortAccount' }),
)

export type ShortAccount = v.InferOutput<typeof ShortAccountSchema>

export const ShortCustomFieldSchema = v.pipe(
  v.object({
    field_type: v.pipe(
      v.picklist(['text', 'textarea', 'dropdown', 'url', 'email', 'date', 'dropdown_large_list']),
      v.description('Custom field type'),
      v.metadata({ examples: ['textarea'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Custom field id'),
      v.metadata({ examples: [365] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Custom field name'),
      v.metadata({ examples: ['my custom field'] }),
    ),
  }),
  v.metadata({ ref: 'ShortCustomField' }),
)

export type ShortCustomField = v.InferOutput<typeof ShortCustomFieldSchema>

export const UploadFilePartSchema = v.pipe(
  v.partial(
    v.object({
      endOffset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indexes on byte range. zero-based and inclusive'),
        v.metadata({ examples: [69] }),
      ),
      locked: v.pipe(
        v.boolean(),
        v.description(
          'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
        ),
      ),
      partNo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File part id'),
        v.metadata({ examples: [1] }),
      ),
      startOffset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indexes on byte range. zero-based and inclusive'),
        v.metadata({ examples: [0] }),
      ),
      status: v.pipe(v.picklist(['PENDING', 'COMPLETE']), v.description('part status')),
    }),
  ),
  v.metadata({ ref: 'UploadFilePart' }),
)

export type UploadFilePart = v.InferOutput<typeof UploadFilePartSchema>

export const UploadInfoSchema = v.pipe(
  v.partial(
    v.object({
      md5: v.pipe(
        v.string(),
        v.description('md5 provided on upload initialization'),
        v.metadata({ examples: ['3a7f451c068f4e13260034c611378140'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('name of file on upload server'),
        v.metadata({ examples: ['3000017/test.py'] }),
      ),
      parts: v.pipe(v.array(UploadFilePartSchema), v.description('Uploads parts')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('size of file in bytes'),
        v.metadata({ examples: [70] }),
      ),
      status: v.pipe(
        v.picklist(['PENDING', 'COMPLETED', 'ABORTED']),
        v.description('Upload status'),
      ),
      token: v.pipe(
        v.string(),
        v.description('token received after initializing a file upload'),
        v.metadata({ examples: ['693a2802-cd61-430d-b89f-507f0f6d8fd3'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UploadInfo' }),
)

export type UploadInfo = v.InferOutput<typeof UploadInfoSchema>

export const UserSchema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.description('First Name'), v.metadata({ examples: ['Doe'] })),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('User id'),
      v.metadata({ examples: [1495682] }),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description('Account activity status'),
      v.metadata({ examples: [true] }),
    ),
    is_public: v.pipe(
      v.boolean(),
      v.description('Account public status'),
      v.metadata({ examples: [true] }),
    ),
    job_title: v.pipe(
      v.string(),
      v.description('User Job title'),
      v.metadata({ examples: ['programmer'] }),
    ),
    last_name: v.pipe(v.string(), v.description('Last Name'), v.metadata({ examples: ['John'] })),
    name: v.pipe(v.string(), v.description('Full Name'), v.metadata({ examples: ['John Doe'] })),
    orcid_id: v.pipe(
      v.string(),
      v.description('Orcid associated to this User'),
      v.metadata({ examples: ['1234-5678-9123-1234'] }),
    ),
    url_name: v.pipe(
      v.string(),
      v.description('Name that appears in website url'),
      v.metadata({ examples: ['John_Doe'] }),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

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
