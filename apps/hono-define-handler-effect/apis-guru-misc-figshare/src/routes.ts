import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  active: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account activity status', jsonSchemaExamples: [0] }),
  created_date: Schema.String.annotate({
    description: 'Date when account was created',
    jsonSchemaExamples: ['2018-05-22T04:04:04'],
  }),
  email: Schema.String.annotate({
    description: 'User email',
    jsonSchemaExamples: ['user@domain.com'],
  }),
  first_name: Schema.String.annotate({ description: 'First Name', jsonSchemaExamples: ['Doe'] }),
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account group id', jsonSchemaExamples: [0] }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account id', jsonSchemaExamples: [1495682] }),
  institution_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account institution', jsonSchemaExamples: [1] }),
  institution_user_id: Schema.String.annotate({
    description: 'Account institution user id',
    jsonSchemaExamples: ['djohn42'],
  }),
  last_name: Schema.String.annotate({ description: 'Last Name', jsonSchemaExamples: ['John'] }),
  maximum_file_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Maximum upload size for account', jsonSchemaExamples: [0] }),
  modified_date: Schema.String.annotate({
    description: 'Date of last account modification',
    jsonSchemaExamples: ['2018-05-22T04:04:04'],
  }),
  pending_quota_request: Schema.Boolean.annotate({
    description: 'True if a quota request is pending',
    jsonSchemaExamples: [true],
  }),
  quota: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account quota', jsonSchemaExamples: [0] }),
  used_quota: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account total used quota', jsonSchemaExamples: [0] }),
  used_quota_private: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account used private quota', jsonSchemaExamples: [0] }),
  used_quota_public: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account public used quota', jsonSchemaExamples: [0] }),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCreateSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({ description: 'Email of account', jsonSchemaExamples: ['johndoe@example.com'] }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'First Name', jsonSchemaExamples: ['John'] }),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
  ),
  institution_user_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Institution user id', jsonSchemaExamples: ['johndoe'] }),
  is_active: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is account active' })),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Last Name', jsonSchemaExamples: ['Doe'] }),
  quota: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Account quota', jsonSchemaExamples: [1000] }),
  ),
  symplectic_user_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Symplectic user id', jsonSchemaExamples: ['johndoe'] }),
})

export type AccountCreate = Schema.Schema.Type<typeof AccountCreateSchema>

export const AccountGroupRolesSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [{ '2': [{ category: 'group', id: 7, name: 'User' }] }],
})

export type AccountGroupRoles = Schema.Schema.Type<typeof AccountGroupRolesSchema>

export const AccountGroupRolesCreateSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [{ '2': [2, 7], '3': [7, 9] }],
})

export type AccountGroupRolesCreate = Schema.Schema.Type<typeof AccountGroupRolesCreateSchema>

export const AccountReportSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account which generated this report.' }),
  created_date: Schema.String.annotate({
    description: 'Date when the AccountReport was requested',
    jsonSchemaExamples: ['2017-05-15T15:12:26Z'],
  }),
  download_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The download link for the generated XLSX',
    jsonSchemaExamples: ['https://some.com/storage/path/123/report-456.xlsx'],
  }),
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The group ID that was used to filter the report, if any.' }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'A unique ID for the AccountRecord' }),
  status: Schema.Literals(['missing', 'pending', 'done']).annotate({
    description: 'Status of the report',
  }),
})

export type AccountReport = Schema.Schema.Type<typeof AccountReportSchema>

export const AccountUpdateSchema = Schema.Struct({
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  is_active: Schema.Boolean.annotate({ description: 'Is account active' }),
})

export type AccountUpdate = Schema.Schema.Type<typeof AccountUpdateSchema>

export const TimelineUpdateSchema = Schema.Struct({
  firstOnline: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Online posted date',
      jsonSchemaExamples: ['2015-12-31'],
    }),
  ),
  publisherAcceptance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date when the item was accepted for publication',
      jsonSchemaExamples: ['2015-12-31'],
    }),
  ),
  publisherPublication: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publish date', jsonSchemaExamples: ['2015-12-31'] }),
  ),
})

export type TimelineUpdate = Schema.Schema.Type<typeof TimelineUpdateSchema>

export const TimelineSchema = TimelineUpdateSchema

export type Timeline = Schema.Schema.Type<typeof TimelineSchema>

export const ArticleSchema = Schema.Struct({
  defined_type: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Type of article identifier', jsonSchemaExamples: [3] }),
  defined_type_name: Schema.String.annotate({
    description: 'Name of the article type identifier',
    jsonSchemaExamples: ['media'],
  }),
  doi: Schema.String.annotate({
    description: 'DOI',
    jsonSchemaExamples: ['10.6084/m9.figshare.1434614'],
  }),
  group_id: Schema.NullOr(Schema.Number).annotate({
    description: 'Group ID',
    jsonSchemaExamples: [1234],
  }),
  handle: Schema.String.annotate({
    description: 'Handle',
    jsonSchemaExamples: ['111184/figshare.1234'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unique identifier for article', jsonSchemaExamples: [1434614] }),
  published_date: Schema.NullOr(Schema.String).annotate({
    description: 'Posted date',
    jsonSchemaExamples: ['2015-12-31T23:59:59.000Z'],
  }),
  thumb: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Thumbnail image',
    jsonSchemaExamples: [
      'https://ndownloader.figshare.com/files/123456789/preview/12345678/thumb.png',
    ],
  }),
  timeline: TimelineSchema,
  title: Schema.String.annotate({
    description: 'Title of article',
    jsonSchemaExamples: ['Test article title'],
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Api endpoint for article',
    jsonSchemaExamples: ['http://api.figshare.com/articles/1434614'],
  }),
  url_private_api: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Private Api endpoint for article',
    jsonSchemaExamples: ['https://api.figshare.com/account/articles/1434614'],
  }),
  url_private_html: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
    {
      description: 'Private site endpoint for article',
      jsonSchemaExamples: ['https://figshare.com/account/articles/1434614'],
    },
  ),
  url_public_api: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Public Api endpoint for article',
    jsonSchemaExamples: ['https://api.figshare.com/articles/1434614'],
  }),
  url_public_html: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Public site endpoint for article',
    jsonSchemaExamples: ['https://figshare.com/articles/media/Test_article_title/1434614'],
  }),
})

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Category id', jsonSchemaExamples: [11] }),
  parent_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Parent category', jsonSchemaExamples: [1] }),
  path: Schema.String.annotate({
    description: 'Path to all ancestor ids',
    jsonSchemaExamples: ['/450/1024/6532'],
  }),
  source_id: Schema.String.annotate({
    description: 'ID in original standard taxonomy',
    jsonSchemaExamples: ['300204'],
  }),
  taxonomy_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Internal id of taxonomy the category is part of',
      jsonSchemaExamples: [4],
    }),
  title: Schema.String.annotate({ description: 'Category title', jsonSchemaExamples: ['Anatomy'] }),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const LicenseSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'License name', jsonSchemaExamples: ['CC BY'] }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'License url',
    jsonSchemaExamples: ['http://creativecommons.org/licenses/by/4.0/'],
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'License value', jsonSchemaExamples: [1] }),
})

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const ProjectArticleSchema = ArticleSchema

export type ProjectArticle = Schema.Schema.Type<typeof ProjectArticleSchema>

export const AuthorSchema = Schema.Struct({
  full_name: Schema.String.annotate({
    description: 'Author full name',
    jsonSchemaExamples: ['John Doe'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Author id', jsonSchemaExamples: [97657] }),
  is_active: Schema.Boolean.annotate({
    description: 'True if author has published items',
    jsonSchemaExamples: [1],
  }),
  orcid_id: Schema.String.annotate({
    description: 'Author Orcid',
    jsonSchemaExamples: ['1234-5678-9123-1234'],
  }),
  url_name: Schema.String.annotate({
    description: 'Author url name',
    jsonSchemaExamples: ['John_Doe'],
  }),
})

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const CustomArticleFieldSchema = Schema.Struct({
  is_mandatory: Schema.NullOr(Schema.Boolean).annotate({
    description: 'True if field completion is mandatory',
    jsonSchemaExamples: [false],
  }),
  name: Schema.String.annotate({
    description: 'Custom  metadata name',
    jsonSchemaExamples: ['key'],
  }),
  value: Schema.String.annotate({
    description: 'Custom metadata value',
    jsonSchemaExamples: ['value'],
  }),
})

export type CustomArticleField = Schema.Schema.Type<typeof CustomArticleFieldSchema>

export const GroupEmbargoOptionsSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Embargo option id', jsonSchemaExamples: [364] }),
  ip_name: Schema.String.annotate({
    description: 'IP range name; value appears if type is ip_range',
    jsonSchemaExamples: ['Figshare IP range'],
  }),
  type: Schema.Literals(['logged_in', 'ip_range', 'administrator']).annotate({
    description: 'Embargo permission type',
    jsonSchemaExamples: ['ip_range'],
  }),
})

export type GroupEmbargoOptions = Schema.Schema.Type<typeof GroupEmbargoOptionsSchema>

export const PublicFileSchema = Schema.Struct({
  computed_md5: Schema.String.annotate({
    description: 'File computed md5',
    jsonSchemaExamples: ['043a51806d646e88cafbf19e7b82846f'],
  }),
  download_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for file download',
    jsonSchemaExamples: ['https://ndownloader.figshare.com/files/3000002'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'File id', jsonSchemaExamples: [3000002] }),
  is_link_only: Schema.Boolean.annotate({
    description: 'True if file is hosted somewhere else',
    jsonSchemaExamples: [false],
  }),
  name: Schema.String.annotate({ description: 'File name', jsonSchemaExamples: ['test.xls'] }),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'File size', jsonSchemaExamples: [14848] }),
  supplied_md5: Schema.String.annotate({
    description: 'File supplied md5',
    jsonSchemaExamples: ['043a51806d646e88cafbf19e7b82846f'],
  }),
})

export type PublicFile = Schema.Schema.Type<typeof PublicFileSchema>

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = Schema.Schema.Type<typeof ArticleCompleteSchema>

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = Schema.Schema.Type<typeof ArticleCompletePrivateSchema>

export const ArticleConfidentialitySchema = Schema.Struct({
  is_confidential: Schema.Boolean.annotate({
    description: 'True if article is confidential',
    jsonSchemaExamples: [true],
  }),
  reason: Schema.String.annotate({
    description: 'Reason for confidentiality',
    jsonSchemaExamples: ['need to'],
  }),
})

export type ArticleConfidentiality = Schema.Schema.Type<typeof ArticleConfidentialitySchema>

export const CustomArticleFieldAddSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Custom  metadata name',
    jsonSchemaExamples: ['key'],
  }),
  value: Schema.Unknown.annotate({
    description: 'Custom metadata value',
    jsonSchemaExamples: ['value'],
  }),
})

export type CustomArticleFieldAdd = Schema.Schema.Type<typeof CustomArticleFieldAddSchema>

export const FundingCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'A funding ID as returned by the Funding Search endpoint' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the new user created funding' }),
  ),
})

export type FundingCreate = Schema.Schema.Type<typeof FundingCreateSchema>

export const ArticleCreateSchema = Schema.Struct({
  authors: Schema.Array(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      jsonSchemaExamples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    }),
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      jsonSchemaExamples: [[1, 10, 11]],
    }),
  categories_by_source_id: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      jsonSchemaExamples: [['300204', '400207']],
    }),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the article',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      jsonSchemaExamples: ['media'],
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      jsonSchemaExamples: ['Test description of article'],
    }),
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  funding: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Grant number or funding authority',
  }),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
  ),
  handle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  is_metadata_record: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if article has no files',
      jsonSchemaExamples: [true],
    }),
  ),
  keywords: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  license: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({ description: 'License id for this article.', jsonSchemaExamples: [1] }),
  metadata_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Article metadata reason',
      jsonSchemaExamples: ['hosted somewhere else'],
    }),
  ),
  references: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      jsonSchemaExamples: [['http://figshare.com', 'http://api.figshare.com']],
    }),
  resource_doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  }),
  resource_title: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  }),
  tags: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  timeline: Schema.optionalKey(TimelineUpdateSchema),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'Title of article', jsonSchemaExamples: ['Test article title'] }),
})

export type ArticleCreate = Schema.Schema.Type<typeof ArticleCreateSchema>

export const ArticleDOISchema = Schema.Struct({
  doi: Schema.String.annotate({
    description: 'Reserved DOI',
    jsonSchemaExamples: ['10.5072/FK2.FIGSHARE.20345'],
  }),
})

export type ArticleDOI = Schema.Schema.Type<typeof ArticleDOISchema>

export const ArticleEmbargoSchema = Schema.Struct({
  embargo_date: Schema.NullOr(Schema.String).annotate({
    description: 'Date when embargo lifts',
    jsonSchemaExamples: ['2018-05-22T04:04:04'],
  }),
  embargo_options: Schema.Array(Schema.Struct({})).annotate({
    description:
      'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
    jsonSchemaExamples: [
      [
        { group_ids: [], id: 13, ip_name: 'bacau', type: 'ip_range' },
        { group_ids: [550, 9448], id: 12, ip_name: '', type: 'logged_in' },
      ],
    ],
  }),
  embargo_reason: Schema.String.annotate({
    description: 'Reason for embargo',
    jsonSchemaExamples: [''],
  }),
  embargo_title: Schema.String.annotate({
    description: 'Title for embargo',
    jsonSchemaExamples: ['File(s) under embargo'],
  }),
  embargo_type: Schema.NullOr(Schema.String).annotate({
    description: 'Embargo type',
    jsonSchemaExamples: [''],
  }),
  is_embargoed: Schema.Boolean.annotate({
    description: 'True if embargoed',
    jsonSchemaExamples: [true],
  }),
})

export type ArticleEmbargo = Schema.Schema.Type<typeof ArticleEmbargoSchema>

export const ArticleEmbargoUpdaterSchema = Schema.Struct({
  embargo_date: Schema.String.annotate({
    description:
      "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
    jsonSchemaExamples: ['2018-05-22T04:04:04'],
  }),
  embargo_options: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
      jsonSchemaExamples: [
        [{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }],
      ],
    }),
  ),
  embargo_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for setting embargo', jsonSchemaExamples: [''] }),
  ),
  embargo_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title for embargo',
      jsonSchemaExamples: ['File(s) under embargo'],
    }),
  ),
  embargo_type: Schema.Literals(['article', 'file']).annotate({
    description:
      'Embargo can be enabled at the article or the file level. Possible values: article, file',
    jsonSchemaExamples: ['file'],
  }),
  is_embargoed: Schema.Boolean.annotate({
    description: 'Embargo status',
    jsonSchemaExamples: [true],
  }),
})

export type ArticleEmbargoUpdater = Schema.Schema.Type<typeof ArticleEmbargoUpdaterSchema>

export const ArticleHandleSchema = Schema.Struct({
  handle: Schema.String.annotate({
    description: 'Reserved Handle',
    jsonSchemaExamples: ['11172/FK2.FIGSHARE.20345'],
  }),
})

export type ArticleHandle = Schema.Schema.Type<typeof ArticleHandleSchema>

export const ArticleProjectCreateSchema = Schema.Struct({
  authors: Schema.Array(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      jsonSchemaExamples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    }),
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      jsonSchemaExamples: [[1, 10, 11]],
    }),
  categories_by_source_id: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      jsonSchemaExamples: [['300204', '400207']],
    }),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the article',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      jsonSchemaExamples: ['media'],
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      jsonSchemaExamples: ['Test description of article'],
    }),
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  funding: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Grant number or funding authority',
  }),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  handle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  keywords: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  license: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({ description: 'License id for this article.', jsonSchemaExamples: [1] }),
  references: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      jsonSchemaExamples: [['http://figshare.com', 'http://api.figshare.com']],
    }),
  resource_doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  }),
  resource_title: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  }),
  tags: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  timeline: Schema.optionalKey(TimelineUpdateSchema),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'Title of article', jsonSchemaExamples: ['Test article title'] }),
})

export type ArticleProjectCreate = Schema.Schema.Type<typeof ArticleProjectCreateSchema>

export const CommonSearchSchema = Schema.Struct({
  group: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'only return collections from this group',
      jsonSchemaExamples: [2000013],
    }),
  ),
  institution: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'only return collections from this institution',
      jsonSchemaExamples: [2000013],
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      )
      .annotate({
        description: 'Number of results included on a page. Used for pagination with query',
        jsonSchemaExamples: [10],
      }),
  ),
  modified_since: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
      jsonSchemaExamples: ['2017-12-22'],
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        jsonSchemaExamples: [0],
      }),
  ),
  order_direction: Schema.Literals(['asc', 'desc'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
    .annotate({ description: 'Direction of ordering', jsonSchemaExamples: ['desc'] }),
  page: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description: 'Page number. Used for pagination with page_size',
        jsonSchemaExamples: [1],
      }),
  ),
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10n)))
    .annotate({
      description: 'The number of results included on a page. Used for pagination with page',
      jsonSchemaExamples: [10],
    }),
  published_since: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
      jsonSchemaExamples: ['2017-12-22'],
    }),
  ),
  search_for: Schema.optionalKey(
    Schema.String.annotate({ description: 'Search term', jsonSchemaExamples: ['figshare'] }),
  ),
})

export type CommonSearch = Schema.Schema.Type<typeof CommonSearchSchema>

export const ArticleSearchSchema = CommonSearchSchema

export type ArticleSearch = Schema.Schema.Type<typeof ArticleSearchSchema>

export const ArticleUpdateSchema = Schema.Struct({
  authors: Schema.Array(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      jsonSchemaExamples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    }),
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      jsonSchemaExamples: [[1, 10, 11]],
    }),
  categories_by_source_id: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      jsonSchemaExamples: [['300204', '400207']],
    }),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the article',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  defined_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      jsonSchemaExamples: ['media'],
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      jsonSchemaExamples: ['Test description of article'],
    }),
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  funding: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Grant number or funding authority',
  }),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
  ),
  handle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  is_metadata_record: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if article has no files',
      jsonSchemaExamples: [true],
    }),
  ),
  keywords: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  license: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({ description: 'License id for this article.', jsonSchemaExamples: [1] }),
  metadata_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Article metadata reason',
      jsonSchemaExamples: ['hosted somewhere else'],
    }),
  ),
  references: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      jsonSchemaExamples: [['http://figshare.com', 'http://api.figshare.com']],
    }),
  resource_doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  }),
  resource_title: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  }),
  tags: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  timeline: Schema.optionalKey(TimelineUpdateSchema),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Title of article', jsonSchemaExamples: ['Test article title'] }),
  ),
})

export type ArticleUpdate = Schema.Schema.Type<typeof ArticleUpdateSchema>

export const ArticleVersionsSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Api endpoint for the item version',
    jsonSchemaExamples: ['https://api.figshare.com/v2/articles/2000005/versions/1'],
  }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Version number', jsonSchemaExamples: [1] }),
})

export type ArticleVersions = Schema.Schema.Type<typeof ArticleVersionsSchema>

export const ArticleWithProjectSchema = ArticleSchema

export type ArticleWithProject = Schema.Schema.Type<typeof ArticleWithProjectSchema>

export const ArticlesCreatorSchema = Schema.Struct({
  articles: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Id of article' }),
  ).annotate({ description: 'List of article ids', jsonSchemaExamples: [[2000003, 2000004]] }),
})

export type ArticlesCreator = Schema.Schema.Type<typeof ArticlesCreatorSchema>

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = Schema.Schema.Type<typeof AuthorCompleteSchema>

export const AuthorsCreatorSchema = Schema.Struct({
  authors: Schema.Array(Schema.Struct({})).annotate({
    description:
      'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
    jsonSchemaExamples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
  }),
})

export type AuthorsCreator = Schema.Schema.Type<typeof AuthorsCreatorSchema>

export const CategoriesCreatorSchema = Schema.Struct({
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Id of category' }),
  ).annotate({ description: 'List of category ids', jsonSchemaExamples: [[1, 10, 11]] }),
})

export type CategoriesCreator = Schema.Schema.Type<typeof CategoriesCreatorSchema>

export const CollaboratorSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Collaborator name', jsonSchemaExamples: ['name'] }),
  role_name: Schema.String.annotate({
    description: 'Collaborator role',
    jsonSchemaExamples: ['Owner'],
  }),
  user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Collaborator id',
    jsonSchemaExamples: [1],
  }),
})

export type Collaborator = Schema.Schema.Type<typeof CollaboratorSchema>

export const CollectionSchema = Schema.Struct({
  doi: Schema.String.annotate({
    description: 'Collection DOI',
    jsonSchemaExamples: ['10.6084/m9.figshare.123'],
  }),
  handle: Schema.String.annotate({
    description: 'Collection Handle',
    jsonSchemaExamples: ['111184/figshare.1234'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Collection id', jsonSchemaExamples: [123] }),
  published_date: Schema.NullOr(Schema.String).annotate({
    description: 'Date when collection was published ',
    jsonSchemaExamples: ['2015-08-12T00:39:55'],
  }),
  timeline: TimelineSchema,
  title: Schema.String.annotate({
    description: 'Collection title',
    jsonSchemaExamples: ['Sample collection'],
  }),
  url: Schema.String.annotate({
    description: 'Api endpoint',
    jsonSchemaExamples: ['https://api.figshare.com/v2/collections/123'],
  }),
})

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const FundingInformationSchema = Schema.Struct({
  funder_name: Schema.String.annotate({ description: "Funder's name" }),
  grant_code: Schema.String.annotate({ description: 'The grant code' }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Funding id', jsonSchemaExamples: [1] }),
  is_user_defined: Schema.Boolean.annotate({
    description: 'Return whether the grant has been introduced manually',
  }),
  title: Schema.String.annotate({
    description: 'The funding name',
    jsonSchemaExamples: ['Scholarly funding'],
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The grant url',
    jsonSchemaExamples: ['https://app.dimensions.ai/details/grant/1'],
  }),
})

export type FundingInformation = Schema.Schema.Type<typeof FundingInformationSchema>

export const CollectionCompleteSchema = CollectionSchema

export type CollectionComplete = Schema.Schema.Type<typeof CollectionCompleteSchema>

export const CollectionCompletePrivateSchema = CollectionSchema

export type CollectionCompletePrivate = Schema.Schema.Type<typeof CollectionCompletePrivateSchema>

export const CollectionCreateSchema = Schema.Struct({
  articles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of articles to be associated with the collection',
      jsonSchemaExamples: [[2000001, 2000005]],
    }),
  ),
  authors: Schema.Array(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      jsonSchemaExamples: [[{ name: 'John Doe' }, { id: 20005 }]],
    }),
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of category ids to be associated with the collection(e.g [1, 23, 33, 66])',
      jsonSchemaExamples: [[1, 10, 11]],
    }),
  categories_by_source_id: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category source ids to be associated with the collection, supersedes the categories property',
      jsonSchemaExamples: [['300204', '400207']],
    }),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the collection',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      jsonSchemaExamples: ['Test description of article'],
    }),
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  funding: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Grant number or funding authority',
  }),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
  ),
  handle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  keywords: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  references: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      jsonSchemaExamples: [['http://figshare.com', 'http://api.figshare.com']],
    }),
  resource_doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  }),
  resource_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    }),
  ),
  resource_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    }),
  ),
  resource_title: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  }),
  resource_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    }),
  ),
  tags: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  timeline: Schema.optionalKey(TimelineUpdateSchema),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'Title of collection', jsonSchemaExamples: ['Test collection title'] }),
})

export type CollectionCreate = Schema.Schema.Type<typeof CollectionCreateSchema>

export const CollectionDOISchema = Schema.Struct({
  doi: Schema.String.annotate({
    description: 'Reserved DOI',
    jsonSchemaExamples: ['10.5072/FK2.FIGSHARE.20345'],
  }),
})

export type CollectionDOI = Schema.Schema.Type<typeof CollectionDOISchema>

export const CollectionHandleSchema = Schema.Struct({
  handle: Schema.String.annotate({
    description: 'Reserved Handle',
    jsonSchemaExamples: ['11172/FK2.FIGSHARE.20345'],
  }),
})

export type CollectionHandle = Schema.Schema.Type<typeof CollectionHandleSchema>

export const CollectionPrivateLinkCreatorSchema = Schema.Struct({
  expires_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      jsonSchemaExamples: ['2018-02-22 22:22:22'],
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type CollectionPrivateLinkCreator = Schema.Schema.Type<
  typeof CollectionPrivateLinkCreatorSchema
>

export const CollectionSearchSchema = CommonSearchSchema

export type CollectionSearch = Schema.Schema.Type<typeof CollectionSearchSchema>

export const CollectionUpdateSchema = Schema.Struct({
  articles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of articles to be associated with the collection',
      jsonSchemaExamples: [[2000001, 2000005]],
    }),
  ),
  authors: Schema.Array(Schema.Struct({}))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      jsonSchemaExamples: [[{ name: 'John Doe' }, { id: 20005 }]],
    }),
  categories: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
      jsonSchemaExamples: [[1, 10, 11]],
    }),
  categories_by_source_id: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      jsonSchemaExamples: [['300204', '400207']],
    }),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the collection',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      jsonSchemaExamples: ['Test description of collection'],
    }),
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  funding: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'Grant number or funding authority',
  }),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
      }),
  ),
  handle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
  }),
  keywords: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  references: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      jsonSchemaExamples: [['http://figshare.com', 'http://api.figshare.com']],
    }),
  resource_doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
  }),
  resource_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    }),
  ),
  resource_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    }),
  ),
  resource_title: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Not applicable to regular users. In a publisher case, this is the publisher article title.',
  }),
  resource_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    }),
  ),
  tags: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      jsonSchemaExamples: [['tag1', 'tag2']],
    }),
  timeline: Schema.optionalKey(TimelineUpdateSchema),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description: 'Title of collection',
      jsonSchemaExamples: ['Test collection title'],
    }),
  ),
})

export type CollectionUpdate = Schema.Schema.Type<typeof CollectionUpdateSchema>

export const CollectionVersionsSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Version number', jsonSchemaExamples: [1] }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Api endpoint for the collection version',
    jsonSchemaExamples: ['https://api.figshare.com/v2/collections/2000005/versions/1'],
  }),
})

export type CollectionVersions = Schema.Schema.Type<typeof CollectionVersionsSchema>

export const ConfidentialityCreatorSchema = Schema.Struct({
  reason: Schema.String.annotate({ description: 'Reason for confidentiality' }),
})

export type ConfidentialityCreator = Schema.Schema.Type<typeof ConfidentialityCreatorSchema>

export const CreateProjectResponseSchema = Schema.Struct({
  entity_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Figshare ID of the entity', jsonSchemaExamples: [33334444] }),
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for entity',
  }),
})

export type CreateProjectResponse = Schema.Schema.Type<typeof CreateProjectResponseSchema>

export const CurationSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account of the owner of the article of this review.' }),
  article_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the article of this review.' }),
  assigned_to: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account to which this review is assigned.' }),
  comments_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of comments in the review.' }),
  created_date: Schema.String.annotate({ description: 'The creation date of the review.' }),
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The group in which the article is present.' }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The review id' }),
  modified_date: Schema.String.annotate({ description: 'The date the review has been modified.' }),
  review_date: Schema.NullOr(Schema.String).annotate({
    description: 'The last time a comment has been added to the review.',
  }),
  status: Schema.Literals(['pending', 'approved', 'rejected', 'closed']).annotate({
    description: 'The status of the review.',
  }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The Version number of the article in review.' }),
})

export type Curation = Schema.Schema.Type<typeof CurationSchema>

export const CurationCommentSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account which generated this comment.' }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the comment.' }),
  text: Schema.String.annotate({ description: 'The value/content of the comment.' }),
  type: Schema.Literals(['comment', 'approved', 'rejected', 'closed']).annotate({
    description: 'The ID of the account which generated this comment.',
  }),
})

export type CurationComment = Schema.Schema.Type<typeof CurationCommentSchema>

export const CurationCommentCreateSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: 'The contents/value of the comment' }),
})

export type CurationCommentCreate = Schema.Schema.Type<typeof CurationCommentCreateSchema>

export const CurationDetailSchema = CurationSchema

export type CurationDetail = Schema.Schema.Type<typeof CurationDetailSchema>

export const ErrorMessageSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'A machine friendly error code, used by the dev team to identify the error.',
      }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human friendly message explaining the error.' }),
  ),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const FileCreatorSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Url for an existing file that will not be uploaded to Figshare',
      jsonSchemaExamples: ['http://figshare.com/file.txt'],
    }),
  ),
  md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 sum pre-computed on client side.',
      jsonSchemaExamples: ['6c16e6e7d7587bd078e5117dda01d565'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File name including the extension; can be omitted only for linked files.',
      jsonSchemaExamples: ['test.py'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'File size in bytes; can be omitted only for linked files.',
        jsonSchemaExamples: [70],
      }),
  ),
})

export type FileCreator = Schema.Schema.Type<typeof FileCreatorSchema>

export const FileIdSchema = Schema.Struct({
  file_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File ID', jsonSchemaExamples: [123] }),
  ),
})

export type FileId = Schema.Schema.Type<typeof FileIdSchema>

export const FundingSearchSchema = Schema.Struct({
  search_for: Schema.optionalKey(Schema.String.annotate({ description: 'Search term' })),
})

export type FundingSearch = Schema.Schema.Type<typeof FundingSearchSchema>

export const GroupSchema = Schema.Struct({
  association_criteria: Schema.String.annotate({
    description: 'HR code associated with group, if code exists',
    jsonSchemaExamples: ['IT'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Group id', jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({ description: 'Group name', jsonSchemaExamples: ['Materials'] }),
  parent_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Parent group if any', jsonSchemaExamples: [0] }),
  resource_id: Schema.String.annotate({
    description: 'Group resource id',
    jsonSchemaExamples: [''],
  }),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const InstitutionSchema = Schema.Struct({
  domain: Schema.NullOr(Schema.String).annotate({
    description: 'Institution domain',
    jsonSchemaExamples: [null],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Institution id', jsonSchemaExamples: [0] }),
  name: Schema.String.annotate({
    description: 'Institution name',
    jsonSchemaExamples: ['Institution'],
  }),
})

export type Institution = Schema.Schema.Type<typeof InstitutionSchema>

export const InstitutionAccountsSearchSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'filter by email',
      jsonSchemaExamples: ['alan@institution.com'],
    }),
  ),
  institution_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'filter by institution_user_id',
      jsonSchemaExamples: ['alan'],
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(1n),
      )
      .annotate({ description: 'Filter by active status' }),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      )
      .annotate({
        description: 'Number of results included on a page. Used for pagination with query',
        jsonSchemaExamples: [10],
      }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        jsonSchemaExamples: [0],
      }),
  ),
  page: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description: 'Page number. Used for pagination with page_size',
        jsonSchemaExamples: [1],
      }),
  ),
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10n)))
    .annotate({
      description: 'The number of results included on a page. Used for pagination with page',
      jsonSchemaExamples: [10],
    }),
  search_for: Schema.optionalKey(
    Schema.String.annotate({ description: 'Search term', jsonSchemaExamples: ['figshare'] }),
  ),
})

export type InstitutionAccountsSearch = Schema.Schema.Type<typeof InstitutionAccountsSearchSchema>

export const ItemTypeSchema = Schema.Struct({
  icon: Schema.String.annotate({
    description: 'The string identifying the icon of the item type.',
    jsonSchemaExamples: ['paper'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({ description: 'The ID of the item type.' }),
  is_selectable: Schema.Boolean.annotate({
    description: 'The selectable status',
    jsonSchemaExamples: [true],
  }),
  name: Schema.String.annotate({
    description: 'The name of the item type',
    jsonSchemaExamples: ['journal contribution'],
  }),
  public_description: Schema.String.annotate({
    description: 'The description of the item type.',
    jsonSchemaExamples: ['This is the description of an item type'],
  }),
  string_id: Schema.String.annotate({
    description: 'The string identifier of the item type.',
    jsonSchemaExamples: ['journal_contribution'],
  }),
  url_name: Schema.String.annotate({
    description: 'The URL name of the item type.',
    jsonSchemaExamples: ['journal_contribution'],
  }),
})

export type ItemType = Schema.Schema.Type<typeof ItemTypeSchema>

export const LocationSchema = Schema.Struct({
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for item',
  }),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const LocationWarningsSchema = Schema.Struct({
  entity_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Figshare ID of the entity', jsonSchemaExamples: [33334444] }),
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for entity',
  }),
  warnings: Schema.Array(Schema.String).annotate({
    description: 'Issues encountered during the operation',
  }),
})

export type LocationWarnings = Schema.Schema.Type<typeof LocationWarningsSchema>

export const LocationWarningsUpdateSchema = Schema.Struct({
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for entity',
  }),
  warnings: Schema.Array(Schema.String).annotate({
    description: 'Issues encountered during the operation',
  }),
})

export type LocationWarningsUpdate = Schema.Schema.Type<typeof LocationWarningsUpdateSchema>

export const PrivateArticleSearchSchema = ArticleSearchSchema

export type PrivateArticleSearch = Schema.Schema.Type<typeof PrivateArticleSearchSchema>

export const PrivateAuthorsSearchSchema = Schema.Struct({
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Return only authors in this group or subgroups of the group' }),
  ),
  institution_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Return only authors associated to this institution',
        jsonSchemaExamples: [1],
      }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Return only active authors if True' }),
  ),
  is_public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Return only authors that have published items if True',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      )
      .annotate({
        description: 'Number of results included on a page. Used for pagination with query',
        jsonSchemaExamples: [10],
      }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description:
          'Where to start the listing(the offset of the first result). Used for pagination with limit',
        jsonSchemaExamples: [0],
      }),
  ),
  orcid: Schema.optionalKey(Schema.String.annotate({ description: 'Orcid of author' })),
  order: Schema.Literals([
    'published_date',
    'modified_date',
    'views',
    'shares',
    'downloads',
    'cites',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('published_date')))
    .annotate({
      description: 'The field by which to order. Default varies by endpoint/resource.',
      jsonSchemaExamples: ['published_date'],
    }),
  order_direction: Schema.Literals(['asc', 'desc'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
    .annotate({ description: 'Direction of ordering', jsonSchemaExamples: ['desc'] }),
  page: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(5000n),
      )
      .annotate({
        description: 'Page number. Used for pagination with page_size',
        jsonSchemaExamples: [1],
      }),
  ),
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10n)))
    .annotate({
      description: 'The number of results included on a page. Used for pagination with page',
      jsonSchemaExamples: [10],
    }),
  search_for: Schema.optionalKey(
    Schema.String.annotate({ description: 'Search term', jsonSchemaExamples: ['figshare'] }),
  ),
})

export type PrivateAuthorsSearch = Schema.Schema.Type<typeof PrivateAuthorsSearchSchema>

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export type PrivateCollectionSearch = Schema.Schema.Type<typeof PrivateCollectionSearchSchema>

export const PrivateFileSchema = PublicFileSchema

export type PrivateFile = Schema.Schema.Type<typeof PrivateFileSchema>

export const PrivateLinkSchema = Schema.Struct({
  expires_date: Schema.String.annotate({
    description: 'Date when link will expire',
    jsonSchemaExamples: ['2015-07-03T00:00:00'],
  }),
  html_location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'HTML url for private link',
    jsonSchemaExamples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
  }),
  id: Schema.String.annotate({
    description: 'Private link id',
    jsonSchemaExamples: [
      '0cfb0dbeac92df445df4aba45f63fdc85fa0b9a888b64e157ce3c93b576aa300fb3621ef3a219515dd482',
    ],
  }),
  is_active: Schema.Boolean.annotate({
    description: 'True if private link is active',
    jsonSchemaExamples: [true],
  }),
})

export type PrivateLink = Schema.Schema.Type<typeof PrivateLinkSchema>

export const PrivateLinkCreatorSchema = Schema.Struct({
  expires_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      jsonSchemaExamples: ['2018-02-22 22:22:22'],
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type PrivateLinkCreator = Schema.Schema.Type<typeof PrivateLinkCreatorSchema>

export const PrivateLinkResponseSchema = Schema.Struct({
  html_location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'HTML url for private link',
    jsonSchemaExamples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
  }),
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Url for private link',
  }),
  token: Schema.String.annotate({
    description: 'Token for private link',
    jsonSchemaExamples: ['d5ec7a85bcd6dbe9d9b2'],
  }),
})

export type PrivateLinkResponse = Schema.Schema.Type<typeof PrivateLinkResponseSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Project id', jsonSchemaExamples: [1] }),
  published_date: Schema.NullOr(Schema.String).annotate({
    description: 'Date when project was published',
    jsonSchemaExamples: ['2017-05-16T14:55:08Z'],
  }),
  title: Schema.String.annotate({ description: 'Project title', jsonSchemaExamples: ['project'] }),
  url: Schema.String.annotate({
    description: 'Api endpoint',
    jsonSchemaExamples: ['http://api.figshare.com/v2/account/projects/1'],
  }),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectCollaboratorSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Collaborator name', jsonSchemaExamples: ['name'] }),
  role_name: Schema.String.annotate({
    description: 'Collaborator role',
    jsonSchemaExamples: ['Owner'],
  }),
  status: Schema.String.annotate({
    description: 'Status of collaborator invitation',
    jsonSchemaExamples: ['invited'],
  }),
  user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Collaborator id',
    jsonSchemaExamples: [1],
  }),
})

export type ProjectCollaborator = Schema.Schema.Type<typeof ProjectCollaboratorSchema>

export const ProjectCollaboratorInviteSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text sent when inviting the user to the project',
      jsonSchemaExamples: ['hey'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Collaborator email',
      jsonSchemaExamples: ['user@domain.com'],
    }),
  ),
  role_name: Schema.Literals(['viewer', 'collaborator']).annotate({
    description: 'Role of the the collaborator inside the project',
    jsonSchemaExamples: ['viewer'],
  }),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'User id of the collaborator', jsonSchemaExamples: [100008] }),
  ),
})

export type ProjectCollaboratorInvite = Schema.Schema.Type<typeof ProjectCollaboratorInviteSchema>

export const ProjectCompleteSchema = ProjectSchema

export type ProjectComplete = Schema.Schema.Type<typeof ProjectCompleteSchema>

export const ProjectPrivateSchema = ProjectSchema

export type ProjectPrivate = Schema.Schema.Type<typeof ProjectPrivateSchema>

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export type ProjectCompletePrivate = Schema.Schema.Type<typeof ProjectCompletePrivateSchema>

export const ProjectCreateSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the project',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({ description: 'Project description', jsonSchemaExamples: ['project description'] }),
  ),
  funding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
      jsonSchemaExamples: [''],
    }),
  ),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Only if project type is group.', jsonSchemaExamples: [0] }),
  ),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({
    description: 'The title for this project - mandatory. 3 - 1000 characters.',
    jsonSchemaExamples: ['project title'],
  }),
})

export type ProjectCreate = Schema.Schema.Type<typeof ProjectCreateSchema>

export const ProjectNoteSchema = Schema.Struct({
  abstract: Schema.String.annotate({
    description: 'Note Abstract - short/truncated content',
    jsonSchemaExamples: ['text'],
  }),
  created_date: Schema.String.annotate({
    description: 'Date when note was created',
    jsonSchemaExamples: ['2017-05-16T16:49:11Z'],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Project note id', jsonSchemaExamples: [1] }),
  modified_date: Schema.String.annotate({
    description: 'Date when note was last modified',
    jsonSchemaExamples: ['2017-05-16T16:49:11Z'],
  }),
  user_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'User who wrote the note', jsonSchemaExamples: [100008] }),
  user_name: Schema.String.annotate({
    description: 'Username of the one who wrote the note',
    jsonSchemaExamples: ['user'],
  }),
})

export type ProjectNote = Schema.Schema.Type<typeof ProjectNoteSchema>

export const ProjectNoteCreateSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
  ).annotate({ description: 'Text of the note', jsonSchemaExamples: ['note to remember'] }),
})

export type ProjectNoteCreate = Schema.Schema.Type<typeof ProjectNoteCreateSchema>

export const ProjectNotePrivateSchema = ProjectNoteSchema

export type ProjectNotePrivate = Schema.Schema.Type<typeof ProjectNotePrivateSchema>

export const ProjectUpdateSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'List of key, values pairs to be associated with the project',
      jsonSchemaExamples: [{ defined_key: 'value for it' }],
    }),
  ),
  custom_fields_list: Schema.optionalKey(
    Schema.Array(CustomArticleFieldAddSchema).annotate({
      description: 'List of custom fields values, supersedes custom_fields parameter',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({ description: 'Project description', jsonSchemaExamples: ['project description'] }),
  ),
  funding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
      jsonSchemaExamples: [''],
    }),
  ),
  funding_list: Schema.optionalKey(
    Schema.Array(FundingCreateSchema).annotate({ description: 'Funding creation / update items' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description: 'The title for this project - mandatory. 3 - 1000 characters.',
      jsonSchemaExamples: ['project title'],
    }),
  ),
})

export type ProjectUpdate = Schema.Schema.Type<typeof ProjectUpdateSchema>

export const ProjectsSearchSchema = CommonSearchSchema

export type ProjectsSearch = Schema.Schema.Type<typeof ProjectsSearchSchema>

export const ResourceSchema = Schema.Struct({
  doi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'DOI of resource item',
  }),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'ID of resource item', jsonSchemaExamples: ['aaaa23512'] }),
  link: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({
      description: 'Link of resource item',
      jsonSchemaExamples: ['https://docs.figshare.com'],
    }),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Status of resource item', jsonSchemaExamples: ['frozen'] }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Title of resource item', jsonSchemaExamples: ['Test title'] }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({ description: 'Version of resource item', jsonSchemaExamples: [1] }),
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResponseMessageSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Response message text',
    jsonSchemaExamples: ['Project 1 has been published'],
  }),
})

export type ResponseMessage = Schema.Schema.Type<typeof ResponseMessageSchema>

export const RoleSchema = Schema.Struct({
  category: Schema.String.annotate({ description: 'Role category', jsonSchemaExamples: ['group'] }),
  description: Schema.String.annotate({ description: 'Role description' }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Role id', jsonSchemaExamples: [1] }),
  name: Schema.String.annotate({ description: 'Role name', jsonSchemaExamples: ['Curator'] }),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const ShortAccountSchema = Schema.Struct({
  active: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account activity status', jsonSchemaExamples: [0] }),
  email: Schema.String.annotate({
    description: 'User email',
    jsonSchemaExamples: ['user@domain.com'],
  }),
  first_name: Schema.String.annotate({ description: 'First Name', jsonSchemaExamples: ['Doe'] }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account id', jsonSchemaExamples: [1495682] }),
  institution_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Account institution', jsonSchemaExamples: [1] }),
  institution_user_id: Schema.String.annotate({
    description: 'Account institution user id',
    jsonSchemaExamples: [1],
  }),
  last_name: Schema.String.annotate({ description: 'Last Name', jsonSchemaExamples: ['John'] }),
  orcid_id: Schema.String.annotate({
    description: 'ORCID iD associated to account',
    jsonSchemaExamples: ['0000-0001-2345-6789'],
  }),
  quota: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Total storage available to account, in bytes',
      jsonSchemaExamples: [1074000000],
    }),
  used_quota: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Storage used by the account, in bytes',
      jsonSchemaExamples: [1074000000],
    }),
  user_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'User id associated with account, useful for example for adding the account as an author to an item',
      jsonSchemaExamples: [1000001],
    }),
})

export type ShortAccount = Schema.Schema.Type<typeof ShortAccountSchema>

export const ShortCustomFieldSchema = Schema.Struct({
  field_type: Schema.Literals([
    'text',
    'textarea',
    'dropdown',
    'url',
    'email',
    'date',
    'dropdown_large_list',
  ]).annotate({ description: 'Custom field type', jsonSchemaExamples: ['textarea'] }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Custom field id', jsonSchemaExamples: [365] }),
  name: Schema.String.annotate({
    description: 'Custom field name',
    jsonSchemaExamples: ['my custom field'],
  }),
})

export type ShortCustomField = Schema.Schema.Type<typeof ShortCustomFieldSchema>

export const UploadFilePartSchema = Schema.Struct({
  endOffset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Indexes on byte range. zero-based and inclusive',
        jsonSchemaExamples: [69],
      }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
    }),
  ),
  partNo: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File part id', jsonSchemaExamples: [1] }),
  ),
  startOffset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Indexes on byte range. zero-based and inclusive',
        jsonSchemaExamples: [0],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'COMPLETE']).annotate({ description: 'part status' }),
  ),
})

export type UploadFilePart = Schema.Schema.Type<typeof UploadFilePartSchema>

export const UploadInfoSchema = Schema.Struct({
  md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'md5 provided on upload initialization',
      jsonSchemaExamples: ['3a7f451c068f4e13260034c611378140'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name of file on upload server',
      jsonSchemaExamples: ['3000017/test.py'],
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(UploadFilePartSchema).annotate({ description: 'Uploads parts' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'size of file in bytes', jsonSchemaExamples: [70] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'COMPLETED', 'ABORTED']).annotate({ description: 'Upload status' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'token received after initializing a file upload',
      jsonSchemaExamples: ['693a2802-cd61-430d-b89f-507f0f6d8fd3'],
    }),
  ),
})

export type UploadInfo = Schema.Schema.Type<typeof UploadInfoSchema>

export const UserSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: 'First Name', jsonSchemaExamples: ['Doe'] }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'User id', jsonSchemaExamples: [1495682] }),
  is_active: Schema.Boolean.annotate({
    description: 'Account activity status',
    jsonSchemaExamples: [true],
  }),
  is_public: Schema.Boolean.annotate({
    description: 'Account public status',
    jsonSchemaExamples: [true],
  }),
  job_title: Schema.String.annotate({
    description: 'User Job title',
    jsonSchemaExamples: ['programmer'],
  }),
  last_name: Schema.String.annotate({ description: 'Last Name', jsonSchemaExamples: ['John'] }),
  name: Schema.String.annotate({ description: 'Full Name', jsonSchemaExamples: ['John Doe'] }),
  orcid_id: Schema.String.annotate({
    description: 'Orcid associated to this User',
    jsonSchemaExamples: ['1234-5678-9123-1234'],
  }),
  url_name: Schema.String.annotate({
    description: 'Name that appears in website url',
    jsonSchemaExamples: ['John_Doe'],
  }),
})

export type User = Schema.Schema.Type<typeof UserSchema>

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
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAccountArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const postAccountArticlesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArticleCreateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsSchema),
})

export const getAccountArticlesExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountReportSchema)),
})

export const postAccountArticlesExportHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountReportSchema),
})

export const postAccountArticlesSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PrivateArticleSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleWithProjectSchema)),
})

export const getAccountArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleCompletePrivateSchema),
})

export const putAccountArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticleUpdateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsUpdateSchema),
})

export const deleteAccountArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthorSchema)),
})

export const putAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthorsCreatorSchema),
})

export const postAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthorsCreatorSchema),
})

export const deleteAccountArticlesArticleIdAuthorsAuthorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      author_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const putAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesCreatorSchema),
})

export const postAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesCreatorSchema),
})

export const deleteAccountArticlesArticleIdCategoriesCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      category_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleConfidentialitySchema),
})

export const putAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfidentialityCreatorSchema),
})

export const deleteAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleEmbargoSchema),
})

export const putAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticleEmbargoUpdaterSchema),
})

export const deleteAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PrivateFileSchema)),
})

export const postAccountArticlesArticleIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileCreatorSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const getAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrivateFileSchema),
})

export const postAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const deleteAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PrivateLinkSchema)),
})

export const postAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PrivateLinkCreatorSchema),
  response: Schema.toStandardSchemaV1(PrivateLinkResponseSchema),
})

export const putAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      link_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PrivateLinkCreatorSchema),
})

export const deleteAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      link_id: Schema.String,
    }),
  ),
})

export const postAccountArticlesArticleIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const postAccountArticlesArticleIdReserveDoiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleDOISchema),
})

export const postAccountArticlesArticleIdReserveHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleHandleSchema),
})

export const postAccountArticlesArticleIdResourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResourceSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const putAccountArticlesArticleIdVersionsVersionIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      version_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticleUpdateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsUpdateSchema),
})

export const putAccountArticlesArticleIdVersionsVersionIdUpdateThumbHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      version_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileIdSchema),
})

export const postAccountAuthorsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PrivateAuthorsSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthorSchema)),
})

export const getAccountAuthorsAuthorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      author_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthorCompleteSchema),
})

export const getAccountCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const getAccountCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals(['published_date', 'modified_date', 'views', 'shares', 'cites']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('published_date')),
      ),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)),
})

export const postAccountCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsSchema),
})

export const postAccountCollectionsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PrivateCollectionSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)),
})

export const getAccountCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionCompletePrivateSchema),
})

export const putAccountCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CollectionUpdateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsUpdateSchema),
})

export const deleteAccountCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const putAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticlesCreatorSchema),
})

export const postAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticlesCreatorSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const deleteAccountCollectionsCollectionIdArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthorSchema)),
})

export const putAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthorsCreatorSchema),
})

export const postAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthorsCreatorSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const deleteAccountCollectionsCollectionIdAuthorsAuthorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      author_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const putAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesCreatorSchema),
})

export const postAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CategoriesCreatorSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const deleteAccountCollectionsCollectionIdCategoriesCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      category_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PrivateLinkSchema)),
})

export const postAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CollectionPrivateLinkCreatorSchema),
  response: Schema.toStandardSchemaV1(PrivateLinkResponseSchema),
})

export const putAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      link_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CollectionPrivateLinkCreatorSchema),
})

export const deleteAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      link_id: Schema.String,
    }),
  ),
})

export const postAccountCollectionsCollectionIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const postAccountCollectionsCollectionIdReserveDoiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionDOISchema),
})

export const postAccountCollectionsCollectionIdReserveHandleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionHandleSchema),
})

export const postAccountCollectionsCollectionIdResourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResourceSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const postAccountFundingSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FundingSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(FundingInformationSchema)),
})

export const getAccountInstitutionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstitutionSchema),
})

export const getAccountInstitutionAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      is_active: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(1n),
        ),
      ),
      institution_user_id: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      id_lte: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      id_gte: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShortAccountSchema)),
})

export const postAccountInstitutionAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountCreateSchema),
})

export const postAccountInstitutionAccountsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InstitutionAccountsSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ShortAccountSchema)),
})

export const putAccountInstitutionAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountUpdateSchema),
})

export const getAccountInstitutionArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals([
        'published_date',
        'modified_date',
        'views',
        'shares',
        'downloads',
        'cites',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('published_date'))),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      published_since: Schema.optionalKey(Schema.String),
      modified_since: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      resource_doi: Schema.optionalKey(Schema.String),
      item_type: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const getAccountInstitutionCustomFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShortCustomFieldSchema)),
})

export const postAccountInstitutionCustomFieldsCustomFieldIdItemsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      custom_field_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file to be uploaded' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{ code: 200, message: 'OK' }] }),
  ),
})

export const getAccountInstitutionEmbargoOptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(GroupEmbargoOptionsSchema)),
})

export const getAccountInstitutionGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getAccountInstitutionGroupsGroupIdEmbargoOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupEmbargoOptionsSchema)),
})

export const getAccountInstitutionReviewCurationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      curation_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurationDetailSchema),
})

export const getAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      curation_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurationCommentSchema),
})

export const postAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      curation_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CurationCommentCreateSchema),
})

export const getAccountInstitutionReviewsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      article_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      status: Schema.optionalKey(Schema.Literals(['pending', 'approved', 'rejected', 'closed'])),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurationSchema),
})

export const getAccountInstitutionRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RoleSchema)),
})

export const getAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountGroupRolesSchema),
})

export const postAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountGroupRolesCreateSchema),
})

export const deleteAccountInstitutionRolesAccountIdGroupIdRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      role_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountInstitutionUsersAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAccountLicensesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LicenseSchema)),
})

export const getAccountProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals(['published_date', 'modified_date', 'views']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('published_date')),
      ),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      storage: Schema.optionalKey(Schema.Literals(['group', 'individual'])),
      roles: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectPrivateSchema)),
})

export const postAccountProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectCreateSchema),
  response: Schema.toStandardSchemaV1(CreateProjectResponseSchema),
})

export const postAccountProjectsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectsSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectPrivateSchema)),
})

export const getAccountProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectCompletePrivateSchema),
})

export const putAccountProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectUpdateSchema),
})

export const deleteAccountProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const postAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ArticleProjectCreateSchema),
  response: Schema.toStandardSchemaV1(LocationWarningsSchema),
})

export const getAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectArticleSchema),
})

export const deleteAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PrivateFileSchema)),
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrivateFileSchema),
})

export const getAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectCollaboratorSchema)),
})

export const postAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectCollaboratorInviteSchema),
  response: Schema.toStandardSchemaV1(ResponseMessageSchema),
})

export const deleteAccountProjectsProjectIdCollaboratorsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const postAccountProjectsProjectIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const getAccountProjectsProjectIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectNoteSchema)),
})

export const postAccountProjectsProjectIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectNoteCreateSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const getAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      note_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectNotePrivateSchema),
})

export const putAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      note_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectNoteCreateSchema),
})

export const deleteAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      note_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const postAccountProjectsProjectIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseMessageSchema),
})

export const getArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals([
        'published_date',
        'modified_date',
        'views',
        'shares',
        'downloads',
        'cites',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('published_date'))),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      institution: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      published_since: Schema.optionalKey(Schema.String),
      modified_since: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      resource_doi: Schema.optionalKey(Schema.String),
      item_type: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      doi: Schema.optionalKey(Schema.String),
      handle: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const postArticlesSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  json: Schema.toStandardSchemaV1(ArticleSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleWithProjectSchema)),
})

export const getArticlesArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleCompleteSchema),
})

export const getArticlesArticleIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PublicFileSchema)),
})

export const getArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicFileSchema),
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleVersionsSchema)),
})

export const getArticlesArticleIdVersionsVNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      v_number: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleCompleteSchema),
})

export const getArticlesArticleIdVersionsVNumberConfidentialityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      v_number: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleConfidentialitySchema),
})

export const getArticlesArticleIdVersionsVNumberEmbargoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      v_number: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArticleEmbargoSchema),
})

export const getCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CategorySchema)),
})

export const getCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals(['published_date', 'modified_date', 'views', 'shares', 'cites']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('published_date')),
      ),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      institution: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      published_since: Schema.optionalKey(Schema.String),
      modified_since: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      resource_doi: Schema.optionalKey(Schema.String),
      doi: Schema.optionalKey(Schema.String),
      handle: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)),
})

export const postCollectionsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  json: Schema.toStandardSchemaV1(CollectionSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)),
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionCompleteSchema),
})

export const getCollectionsCollectionIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const getCollectionsCollectionIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionVersionsSchema)),
})

export const getCollectionsCollectionIdVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      version_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionCompleteSchema),
})

export const getFileDownloadFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const postInstitutionHrfeedUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      hrfeed: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description: 'You can find an example in the Hr Feed section',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseMessageSchema),
})

export const getInstitutionsInstitutionStringIdArticlesFilterByHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ institution_string_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ resource_id: Schema.String, filename: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})

export const getItemTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ItemTypeSchema)),
})

export const getLicensesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LicenseSchema)),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isLessThanOrEqualToBigInt(5000n),
        ),
      ),
      order: Schema.Literals(['published_date', 'modified_date', 'views']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('published_date')),
      ),
      order_direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      institution: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      published_since: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postProjectsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-cursor': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  json: Schema.toStandardSchemaV1(ProjectsSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectCompleteSchema),
})

export const getProjectsProjectIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArticleSchema)),
})
