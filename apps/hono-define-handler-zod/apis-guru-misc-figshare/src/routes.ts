import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z.object({
  active: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account activity status', examples: [0] }),
  created_date: z
    .string()
    .meta({ description: 'Date when account was created', examples: ['2018-05-22T04:04:04'] }),
  email: z.string().meta({ description: 'User email', examples: ['user@domain.com'] }),
  first_name: z.string().meta({ description: 'First Name', examples: ['Doe'] }),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account group id', examples: [0] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account id', examples: [1495682] }),
  institution_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account institution', examples: [1] }),
  institution_user_id: z
    .string()
    .meta({ description: 'Account institution user id', examples: ['djohn42'] }),
  last_name: z.string().meta({ description: 'Last Name', examples: ['John'] }),
  maximum_file_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Maximum upload size for account', examples: [0] }),
  modified_date: z
    .string()
    .meta({ description: 'Date of last account modification', examples: ['2018-05-22T04:04:04'] }),
  pending_quota_request: z
    .boolean()
    .meta({ description: 'True if a quota request is pending', examples: [true] }),
  quota: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account quota', examples: [0] }),
  used_quota: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account total used quota', examples: [0] }),
  used_quota_private: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account used private quota', examples: [0] }),
  used_quota_public: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account public used quota', examples: [0] }),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountCreateSchema = z.object({
  email: z
    .string()
    .min(3)
    .max(150)
    .meta({ description: 'Email of account', examples: ['johndoe@example.com'] }),
  first_name: z
    .string()
    .max(30)
    .default('')
    .meta({ description: 'First Name', examples: ['John'] }),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    })
    .exactOptional(),
  institution_user_id: z
    .string()
    .max(50)
    .default('')
    .meta({ description: 'Institution user id', examples: ['johndoe'] })
    .exactOptional(),
  is_active: z.boolean().meta({ description: 'Is account active' }).exactOptional(),
  last_name: z
    .string()
    .max(30)
    .default('')
    .meta({ description: 'Last Name', examples: ['Doe'] })
    .exactOptional(),
  quota: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account quota', examples: [1000] })
    .exactOptional(),
  symplectic_user_id: z
    .string()
    .max(50)
    .default('')
    .meta({ description: 'Symplectic user id', examples: ['johndoe'] })
    .exactOptional(),
})

export type AccountCreate = z.infer<typeof AccountCreateSchema>

export const AccountGroupRolesSchema = z
  .object({})
  .meta({ examples: [{ '2': [{ category: 'group', id: 7, name: 'User' }] }] })

export type AccountGroupRoles = z.infer<typeof AccountGroupRolesSchema>

export const AccountGroupRolesCreateSchema = z
  .object({})
  .meta({ examples: [{ '2': [2, 7], '3': [7, 9] }] })

export type AccountGroupRolesCreate = z.infer<typeof AccountGroupRolesCreateSchema>

export const AccountReportSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account which generated this report.' }),
  created_date: z
    .string()
    .meta({
      description: 'Date when the AccountReport was requested',
      examples: ['2017-05-15T15:12:26Z'],
    }),
  download_url: z
    .url()
    .meta({
      description: 'The download link for the generated XLSX',
      examples: ['https://some.com/storage/path/123/report-456.xlsx'],
    }),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The group ID that was used to filter the report, if any.' }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A unique ID for the AccountRecord' }),
  status: z.enum(['missing', 'pending', 'done']).meta({ description: 'Status of the report' }),
})

export type AccountReport = z.infer<typeof AccountReportSchema>

export const AccountUpdateSchema = z.object({
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    }),
  is_active: z.boolean().meta({ description: 'Is account active' }),
})

export type AccountUpdate = z.infer<typeof AccountUpdateSchema>

export const TimelineUpdateSchema = z.object({
  firstOnline: z
    .string()
    .meta({ description: 'Online posted date', examples: ['2015-12-31'] })
    .exactOptional(),
  publisherAcceptance: z
    .string()
    .meta({
      description: 'Date when the item was accepted for publication',
      examples: ['2015-12-31'],
    })
    .exactOptional(),
  publisherPublication: z
    .string()
    .meta({ description: 'Publish date', examples: ['2015-12-31'] })
    .exactOptional(),
})

export type TimelineUpdate = z.infer<typeof TimelineUpdateSchema>

export const TimelineSchema = TimelineUpdateSchema

export type Timeline = z.infer<typeof TimelineSchema>

export const ArticleSchema = z.object({
  defined_type: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Type of article identifier', examples: [3] }),
  defined_type_name: z
    .string()
    .meta({ description: 'Name of the article type identifier', examples: ['media'] }),
  doi: z.string().meta({ description: 'DOI', examples: ['10.6084/m9.figshare.1434614'] }),
  group_id: z
    .number()
    .nullable()
    .meta({ description: 'Group ID', examples: [1234] }),
  handle: z.string().meta({ description: 'Handle', examples: ['111184/figshare.1234'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unique identifier for article', examples: [1434614] }),
  published_date: z
    .string()
    .nullable()
    .meta({ description: 'Posted date', examples: ['2015-12-31T23:59:59.000Z'] }),
  thumb: z
    .url()
    .meta({
      description: 'Thumbnail image',
      examples: ['https://ndownloader.figshare.com/files/123456789/preview/12345678/thumb.png'],
    }),
  timeline: TimelineSchema,
  title: z.string().meta({ description: 'Title of article', examples: ['Test article title'] }),
  url: z
    .url()
    .meta({
      description: 'Api endpoint for article',
      examples: ['http://api.figshare.com/articles/1434614'],
    }),
  url_private_api: z
    .url()
    .meta({
      description: 'Private Api endpoint for article',
      examples: ['https://api.figshare.com/account/articles/1434614'],
    }),
  url_private_html: z
    .url()
    .meta({
      description: 'Private site endpoint for article',
      examples: ['https://figshare.com/account/articles/1434614'],
    }),
  url_public_api: z
    .url()
    .meta({
      description: 'Public Api endpoint for article',
      examples: ['https://api.figshare.com/articles/1434614'],
    }),
  url_public_html: z
    .url()
    .meta({
      description: 'Public site endpoint for article',
      examples: ['https://figshare.com/articles/media/Test_article_title/1434614'],
    }),
})

export type Article = z.infer<typeof ArticleSchema>

export const CategorySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Category id', examples: [11] }),
  parent_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Parent category', examples: [1] }),
  path: z.string().meta({ description: 'Path to all ancestor ids', examples: ['/450/1024/6532'] }),
  source_id: z
    .string()
    .meta({ description: 'ID in original standard taxonomy', examples: ['300204'] }),
  taxonomy_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Internal id of taxonomy the category is part of', examples: [4] }),
  title: z.string().meta({ description: 'Category title', examples: ['Anatomy'] }),
})

export type Category = z.infer<typeof CategorySchema>

export const LicenseSchema = z.object({
  name: z.string().meta({ description: 'License name', examples: ['CC BY'] }),
  url: z
    .url()
    .meta({
      description: 'License url',
      examples: ['http://creativecommons.org/licenses/by/4.0/'],
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'License value', examples: [1] }),
})

export type License = z.infer<typeof LicenseSchema>

export const ProjectArticleSchema = ArticleSchema

export type ProjectArticle = z.infer<typeof ProjectArticleSchema>

export const AuthorSchema = z.object({
  full_name: z.string().meta({ description: 'Author full name', examples: ['John Doe'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Author id', examples: [97657] }),
  is_active: z.boolean().meta({ description: 'True if author has published items', examples: [1] }),
  orcid_id: z.string().meta({ description: 'Author Orcid', examples: ['1234-5678-9123-1234'] }),
  url_name: z.string().meta({ description: 'Author url name', examples: ['John_Doe'] }),
})

export type Author = z.infer<typeof AuthorSchema>

export const CustomArticleFieldSchema = z.object({
  is_mandatory: z
    .boolean()
    .nullable()
    .meta({ description: 'True if field completion is mandatory', examples: [false] }),
  name: z.string().meta({ description: 'Custom  metadata name', examples: ['key'] }),
  value: z.string().meta({ description: 'Custom metadata value', examples: ['value'] }),
})

export type CustomArticleField = z.infer<typeof CustomArticleFieldSchema>

export const GroupEmbargoOptionsSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Embargo option id', examples: [364] }),
  ip_name: z
    .string()
    .meta({
      description: 'IP range name; value appears if type is ip_range',
      examples: ['Figshare IP range'],
    }),
  type: z
    .enum(['logged_in', 'ip_range', 'administrator'])
    .meta({ description: 'Embargo permission type', examples: ['ip_range'] }),
})

export type GroupEmbargoOptions = z.infer<typeof GroupEmbargoOptionsSchema>

export const PublicFileSchema = z.object({
  computed_md5: z
    .string()
    .meta({ description: 'File computed md5', examples: ['043a51806d646e88cafbf19e7b82846f'] }),
  download_url: z
    .url()
    .meta({
      description: 'Url for file download',
      examples: ['https://ndownloader.figshare.com/files/3000002'],
    }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File id', examples: [3000002] }),
  is_link_only: z
    .boolean()
    .meta({ description: 'True if file is hosted somewhere else', examples: [false] }),
  name: z.string().meta({ description: 'File name', examples: ['test.xls'] }),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size', examples: [14848] }),
  supplied_md5: z
    .string()
    .meta({ description: 'File supplied md5', examples: ['043a51806d646e88cafbf19e7b82846f'] }),
})

export type PublicFile = z.infer<typeof PublicFileSchema>

export const ArticleCompleteSchema = ProjectArticleSchema

export type ArticleComplete = z.infer<typeof ArticleCompleteSchema>

export const ArticleCompletePrivateSchema = ArticleCompleteSchema

export type ArticleCompletePrivate = z.infer<typeof ArticleCompletePrivateSchema>

export const ArticleConfidentialitySchema = z.object({
  is_confidential: z
    .boolean()
    .meta({ description: 'True if article is confidential', examples: [true] }),
  reason: z.string().meta({ description: 'Reason for confidentiality', examples: ['need to'] }),
})

export type ArticleConfidentiality = z.infer<typeof ArticleConfidentialitySchema>

export const CustomArticleFieldAddSchema = z.object({
  name: z.string().meta({ description: 'Custom  metadata name', examples: ['key'] }),
  value: z.any().meta({ description: 'Custom metadata value', examples: ['value'] }),
})

export type CustomArticleFieldAdd = z.infer<typeof CustomArticleFieldAddSchema>

export const FundingCreateSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A funding ID as returned by the Funding Search endpoint' })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title of the new user created funding' })
    .exactOptional(),
})

export type FundingCreate = z.infer<typeof FundingCreateSchema>

export const ArticleCreateSchema = z.object({
  authors: z
    .array(z.object({}))
    .default([])
    .meta({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    })
    .exactOptional(),
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .default([])
    .meta({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      examples: [[1, 10, 11]],
    })
    .exactOptional(),
  categories_by_source_id: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      examples: [['300204', '400207']],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the article',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  defined_type: z
    .string()
    .meta({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      examples: ['media'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .default('')
    .meta({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      examples: ['Test description of article'],
    })
    .exactOptional(),
  doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  funding: z
    .string()
    .default('')
    .meta({ description: 'Grant number or funding authority' })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    })
    .exactOptional(),
  handle: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  is_metadata_record: z
    .boolean()
    .meta({ description: 'True if article has no files', examples: [true] })
    .exactOptional(),
  keywords: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  license: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({ description: 'License id for this article.', examples: [1] })
    .exactOptional(),
  metadata_reason: z
    .string()
    .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
    .exactOptional(),
  references: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      examples: [['http://figshare.com', 'http://api.figshare.com']],
    })
    .exactOptional(),
  resource_doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
    })
    .exactOptional(),
  resource_title: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  timeline: TimelineUpdateSchema.exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({ description: 'Title of article', examples: ['Test article title'] }),
})

export type ArticleCreate = z.infer<typeof ArticleCreateSchema>

export const ArticleDOISchema = z.object({
  doi: z.string().meta({ description: 'Reserved DOI', examples: ['10.5072/FK2.FIGSHARE.20345'] }),
})

export type ArticleDOI = z.infer<typeof ArticleDOISchema>

export const ArticleEmbargoSchema = z.object({
  embargo_date: z
    .string()
    .nullable()
    .meta({ description: 'Date when embargo lifts', examples: ['2018-05-22T04:04:04'] }),
  embargo_options: z.array(z.object({})).meta({
    description:
      'List of embargo permissions that are associated with the article. If the type is logged_in and the group_ids list is empty, then the whole institution can see the article; if there are multiple group_ids, then only users that are under those groups can see the article.',
    examples: [
      [
        { group_ids: [], id: 13, ip_name: 'bacau', type: 'ip_range' },
        { group_ids: [550, 9448], id: 12, ip_name: '', type: 'logged_in' },
      ],
    ],
  }),
  embargo_reason: z.string().meta({ description: 'Reason for embargo', examples: [''] }),
  embargo_title: z
    .string()
    .meta({ description: 'Title for embargo', examples: ['File(s) under embargo'] }),
  embargo_type: z
    .string()
    .nullable()
    .meta({ description: 'Embargo type', examples: [''] }),
  is_embargoed: z.boolean().meta({ description: 'True if embargoed', examples: [true] }),
})

export type ArticleEmbargo = z.infer<typeof ArticleEmbargoSchema>

export const ArticleEmbargoUpdaterSchema = z.object({
  embargo_date: z
    .string()
    .meta({
      description:
        "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
      examples: ['2018-05-22T04:04:04'],
    }),
  embargo_options: z
    .array(z.object({}))
    .meta({
      description:
        "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
      examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
    })
    .exactOptional(),
  embargo_reason: z
    .string()
    .meta({ description: 'Reason for setting embargo', examples: [''] })
    .exactOptional(),
  embargo_title: z
    .string()
    .meta({ description: 'Title for embargo', examples: ['File(s) under embargo'] })
    .exactOptional(),
  embargo_type: z
    .enum(['article', 'file'])
    .meta({
      description:
        'Embargo can be enabled at the article or the file level. Possible values: article, file',
      examples: ['file'],
    }),
  is_embargoed: z.boolean().meta({ description: 'Embargo status', examples: [true] }),
})

export type ArticleEmbargoUpdater = z.infer<typeof ArticleEmbargoUpdaterSchema>

export const ArticleHandleSchema = z.object({
  handle: z
    .string()
    .meta({ description: 'Reserved Handle', examples: ['11172/FK2.FIGSHARE.20345'] }),
})

export type ArticleHandle = z.infer<typeof ArticleHandleSchema>

export const ArticleProjectCreateSchema = z.object({
  authors: z
    .array(z.object({}))
    .default([])
    .meta({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    })
    .exactOptional(),
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .default([])
    .meta({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      examples: [[1, 10, 11]],
    })
    .exactOptional(),
  categories_by_source_id: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      examples: [['300204', '400207']],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the article',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  defined_type: z
    .string()
    .meta({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      examples: ['media'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .default('')
    .meta({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      examples: ['Test description of article'],
    })
    .exactOptional(),
  doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  funding: z
    .string()
    .default('')
    .meta({ description: 'Grant number or funding authority' })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  handle: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  keywords: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  license: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({ description: 'License id for this article.', examples: [1] })
    .exactOptional(),
  references: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      examples: [['http://figshare.com', 'http://api.figshare.com']],
    })
    .exactOptional(),
  resource_doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
    })
    .exactOptional(),
  resource_title: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  timeline: TimelineUpdateSchema.exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({ description: 'Title of article', examples: ['Test article title'] }),
})

export type ArticleProjectCreate = z.infer<typeof ArticleProjectCreateSchema>

export const CommonSearchSchema = z.object({
  group: z
    .int32()
    .meta({ description: 'only return collections from this group', examples: [2000013] })
    .exactOptional(),
  institution: z
    .int32()
    .meta({ description: 'only return collections from this institution', examples: [2000013] })
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .meta({
      description: 'Number of results included on a page. Used for pagination with query',
      examples: [10],
    })
    .exactOptional(),
  modified_since: z
    .string()
    .meta({
      description:
        'Filter by article modified date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
      examples: ['2017-12-22'],
    })
    .exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(5000n))
    .meta({
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
      examples: [0],
    })
    .exactOptional(),
  order_direction: z
    .enum(['asc', 'desc'])
    .default('desc')
    .meta({ description: 'Direction of ordering', examples: ['desc'] })
    .exactOptional(),
  page: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(5000n))
    .meta({ description: 'Page number. Used for pagination with page_size', examples: [1] })
    .exactOptional(),
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .default(10n)
    .meta({
      description: 'The number of results included on a page. Used for pagination with page',
      examples: [10],
    })
    .exactOptional(),
  published_since: z
    .string()
    .meta({
      description:
        'Filter by article publishing date. Will only return articles published after the date. date(ISO 8601) YYYY-MM-DD',
      examples: ['2017-12-22'],
    })
    .exactOptional(),
  search_for: z
    .string()
    .meta({ description: 'Search term', examples: ['figshare'] })
    .exactOptional(),
})

export type CommonSearch = z.infer<typeof CommonSearchSchema>

export const ArticleSearchSchema = CommonSearchSchema

export type ArticleSearch = z.infer<typeof ArticleSearchSchema>

export const ArticleUpdateSchema = z.object({
  authors: z
    .array(z.object({}))
    .default([])
    .meta({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
    })
    .exactOptional(),
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .default([])
    .meta({
      description: 'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
      examples: [[1, 10, 11]],
    })
    .exactOptional(),
  categories_by_source_id: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      examples: [['300204', '400207']],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the article',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  defined_type: z
    .string()
    .meta({
      description:
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      examples: ['media'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .default('')
    .meta({
      description:
        'The article description. In a publisher case, usually this is the remote article description',
      examples: ['Test description of article'],
    })
    .exactOptional(),
  doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  funding: z
    .string()
    .default('')
    .meta({ description: 'Grant number or funding authority' })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    })
    .exactOptional(),
  handle: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  is_metadata_record: z
    .boolean()
    .meta({ description: 'True if article has no files', examples: [true] })
    .exactOptional(),
  keywords: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Tags can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  license: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({ description: 'License id for this article.', examples: [1] })
    .exactOptional(),
  metadata_reason: z
    .string()
    .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
    .exactOptional(),
  references: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      examples: [['http://figshare.com', 'http://api.figshare.com']],
    })
    .exactOptional(),
  resource_doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
    })
    .exactOptional(),
  resource_title: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the article. Keywords can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  timeline: TimelineUpdateSchema.exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({ description: 'Title of article', examples: ['Test article title'] })
    .exactOptional(),
})

export type ArticleUpdate = z.infer<typeof ArticleUpdateSchema>

export const ArticleVersionsSchema = z.object({
  url: z
    .url()
    .meta({
      description: 'Api endpoint for the item version',
      examples: ['https://api.figshare.com/v2/articles/2000005/versions/1'],
    }),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Version number', examples: [1] }),
})

export type ArticleVersions = z.infer<typeof ArticleVersionsSchema>

export const ArticleWithProjectSchema = ArticleSchema

export type ArticleWithProject = z.infer<typeof ArticleWithProjectSchema>

export const ArticlesCreatorSchema = z.object({
  articles: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Id of article' }),
    )
    .meta({ description: 'List of article ids', examples: [[2000003, 2000004]] }),
})

export type ArticlesCreator = z.infer<typeof ArticlesCreatorSchema>

export const AuthorCompleteSchema = AuthorSchema

export type AuthorComplete = z.infer<typeof AuthorCompleteSchema>

export const AuthorsCreatorSchema = z.object({
  authors: z
    .array(z.object({}))
    .meta({
      description:
        'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
    }),
})

export type AuthorsCreator = z.infer<typeof AuthorsCreatorSchema>

export const CategoriesCreatorSchema = z.object({
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Id of category' }),
    )
    .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
})

export type CategoriesCreator = z.infer<typeof CategoriesCreatorSchema>

export const CollaboratorSchema = z.object({
  name: z.string().meta({ description: 'Collaborator name', examples: ['name'] }),
  role_name: z.string().meta({ description: 'Collaborator role', examples: ['Owner'] }),
  user_id: z.int().meta({ description: 'Collaborator id', examples: [1] }),
})

export type Collaborator = z.infer<typeof CollaboratorSchema>

export const CollectionSchema = z.object({
  doi: z.string().meta({ description: 'Collection DOI', examples: ['10.6084/m9.figshare.123'] }),
  handle: z.string().meta({ description: 'Collection Handle', examples: ['111184/figshare.1234'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Collection id', examples: [123] }),
  published_date: z
    .string()
    .nullable()
    .meta({
      description: 'Date when collection was published ',
      examples: ['2015-08-12T00:39:55'],
    }),
  timeline: TimelineSchema,
  title: z.string().meta({ description: 'Collection title', examples: ['Sample collection'] }),
  url: z
    .string()
    .meta({
      description: 'Api endpoint',
      examples: ['https://api.figshare.com/v2/collections/123'],
    }),
})

export type Collection = z.infer<typeof CollectionSchema>

export const FundingInformationSchema = z.object({
  funder_name: z.string().meta({ description: "Funder's name" }),
  grant_code: z.string().meta({ description: 'The grant code' }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Funding id', examples: [1] }),
  is_user_defined: z
    .boolean()
    .meta({ description: 'Return whether the grant has been introduced manually' }),
  title: z.string().meta({ description: 'The funding name', examples: ['Scholarly funding'] }),
  url: z
    .url()
    .meta({
      description: 'The grant url',
      examples: ['https://app.dimensions.ai/details/grant/1'],
    }),
})

export type FundingInformation = z.infer<typeof FundingInformationSchema>

export const CollectionCompleteSchema = CollectionSchema

export type CollectionComplete = z.infer<typeof CollectionCompleteSchema>

export const CollectionCompletePrivateSchema = CollectionSchema

export type CollectionCompletePrivate = z.infer<typeof CollectionCompletePrivateSchema>

export const CollectionCreateSchema = z.object({
  articles: z
    .array(z.int())
    .meta({
      description: 'List of articles to be associated with the collection',
      examples: [[2000001, 2000005]],
    })
    .exactOptional(),
  authors: z
    .array(z.object({}))
    .default([])
    .meta({
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ name: 'John Doe' }, { id: 20005 }]],
    })
    .exactOptional(),
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .default([])
    .meta({
      description: 'List of category ids to be associated with the collection(e.g [1, 23, 33, 66])',
      examples: [[1, 10, 11]],
    })
    .exactOptional(),
  categories_by_source_id: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of category source ids to be associated with the collection, supersedes the categories property',
      examples: [['300204', '400207']],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the collection',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .default('')
    .meta({
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      examples: ['Test description of article'],
    })
    .exactOptional(),
  doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  funding: z
    .string()
    .default('')
    .meta({ description: 'Grant number or funding authority' })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    })
    .exactOptional(),
  handle: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  keywords: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  references: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      examples: [['http://figshare.com', 'http://api.figshare.com']],
    })
    .exactOptional(),
  resource_doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
    })
    .exactOptional(),
  resource_id: z
    .string()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    })
    .exactOptional(),
  resource_link: z
    .string()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    })
    .exactOptional(),
  resource_title: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
    })
    .exactOptional(),
  resource_version: z
    .int()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  timeline: TimelineUpdateSchema.exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({ description: 'Title of collection', examples: ['Test collection title'] }),
})

export type CollectionCreate = z.infer<typeof CollectionCreateSchema>

export const CollectionDOISchema = z.object({
  doi: z.string().meta({ description: 'Reserved DOI', examples: ['10.5072/FK2.FIGSHARE.20345'] }),
})

export type CollectionDOI = z.infer<typeof CollectionDOISchema>

export const CollectionHandleSchema = z.object({
  handle: z
    .string()
    .meta({ description: 'Reserved Handle', examples: ['11172/FK2.FIGSHARE.20345'] }),
})

export type CollectionHandle = z.infer<typeof CollectionHandleSchema>

export const CollectionPrivateLinkCreatorSchema = z.object({
  expires_date: z
    .string()
    .meta({
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      examples: ['2018-02-22 22:22:22'],
    })
    .exactOptional(),
  read_only: z
    .boolean()
    .meta({
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
      examples: [true],
    })
    .exactOptional(),
})

export type CollectionPrivateLinkCreator = z.infer<typeof CollectionPrivateLinkCreatorSchema>

export const CollectionSearchSchema = CommonSearchSchema

export type CollectionSearch = z.infer<typeof CollectionSearchSchema>

export const CollectionUpdateSchema = z.object({
  articles: z
    .array(z.int())
    .meta({
      description: 'List of articles to be associated with the collection',
      examples: [[2000001, 2000005]],
    })
    .exactOptional(),
  authors: z
    .array(z.object({}))
    .default([])
    .meta({
      description:
        'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
      examples: [[{ name: 'John Doe' }, { id: 20005 }]],
    })
    .exactOptional(),
  categories: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .default([])
    .meta({
      description:
        'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
      examples: [[1, 10, 11]],
    })
    .exactOptional(),
  categories_by_source_id: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of category source ids to be associated with the article, supersedes the categories property',
      examples: [['300204', '400207']],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the collection',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .default('')
    .meta({
      description:
        'The collection description. In a publisher case, usually this is the remote collection description',
      examples: ['Test description of collection'],
    })
    .exactOptional(),
  doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  funding: z
    .string()
    .default('')
    .meta({ description: 'Grant number or funding authority' })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
    })
    .exactOptional(),
  handle: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
    })
    .exactOptional(),
  keywords: z
    .array(z.string())
    .default([])
    .meta({
      description: 'List of tags to be associated with the collection. Tags can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  references: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      examples: [['http://figshare.com', 'http://api.figshare.com']],
    })
    .exactOptional(),
  resource_doi: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
    })
    .exactOptional(),
  resource_id: z
    .string()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
    })
    .exactOptional(),
  resource_link: z
    .string()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
    })
    .exactOptional(),
  resource_title: z
    .string()
    .default('')
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
    })
    .exactOptional(),
  resource_version: z
    .int()
    .meta({
      description:
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'List of tags to be associated with the collection. Keywords can be used instead',
      examples: [['tag1', 'tag2']],
    })
    .exactOptional(),
  timeline: TimelineUpdateSchema.exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({ description: 'Title of collection', examples: ['Test collection title'] })
    .exactOptional(),
})

export type CollectionUpdate = z.infer<typeof CollectionUpdateSchema>

export const CollectionVersionsSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Version number', examples: [1] }),
  url: z
    .url()
    .meta({
      description: 'Api endpoint for the collection version',
      examples: ['https://api.figshare.com/v2/collections/2000005/versions/1'],
    }),
})

export type CollectionVersions = z.infer<typeof CollectionVersionsSchema>

export const ConfidentialityCreatorSchema = z.object({
  reason: z.string().meta({ description: 'Reason for confidentiality' }),
})

export type ConfidentialityCreator = z.infer<typeof ConfidentialityCreatorSchema>

export const CreateProjectResponseSchema = z.object({
  entity_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Figshare ID of the entity', examples: [33334444] }),
  location: z.url().meta({ description: 'Url for entity' }),
})

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const CurationSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account of the owner of the article of this review.' }),
  article_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the article of this review.' }),
  assigned_to: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account to which this review is assigned.' }),
  comments_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of comments in the review.' }),
  created_date: z.string().meta({ description: 'The creation date of the review.' }),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The group in which the article is present.' }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The review id' }),
  modified_date: z.string().meta({ description: 'The date the review has been modified.' }),
  review_date: z
    .string()
    .nullable()
    .meta({ description: 'The last time a comment has been added to the review.' }),
  status: z
    .enum(['pending', 'approved', 'rejected', 'closed'])
    .meta({ description: 'The status of the review.' }),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Version number of the article in review.' }),
})

export type Curation = z.infer<typeof CurationSchema>

export const CurationCommentSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account which generated this comment.' }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the comment.' }),
  text: z.string().meta({ description: 'The value/content of the comment.' }),
  type: z
    .enum(['comment', 'approved', 'rejected', 'closed'])
    .meta({ description: 'The ID of the account which generated this comment.' }),
})

export type CurationComment = z.infer<typeof CurationCommentSchema>

export const CurationCommentCreateSchema = z.object({
  text: z.string().min(1).max(2000).meta({ description: 'The contents/value of the comment' }),
})

export type CurationCommentCreate = z.infer<typeof CurationCommentCreateSchema>

export const CurationDetailSchema = CurationSchema

export type CurationDetail = z.infer<typeof CurationDetailSchema>

export const ErrorMessageSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'A machine friendly error code, used by the dev team to identify the error.',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'A human friendly message explaining the error.' })
    .exactOptional(),
})

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const FileCreatorSchema = z.object({
  link: z
    .string()
    .meta({
      description: 'Url for an existing file that will not be uploaded to Figshare',
      examples: ['http://figshare.com/file.txt'],
    })
    .exactOptional(),
  md5: z
    .string()
    .meta({
      description: 'MD5 sum pre-computed on client side.',
      examples: ['6c16e6e7d7587bd078e5117dda01d565'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'File name including the extension; can be omitted only for linked files.',
      examples: ['test.py'],
    })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'File size in bytes; can be omitted only for linked files.',
      examples: [70],
    })
    .exactOptional(),
})

export type FileCreator = z.infer<typeof FileCreatorSchema>

export const FileIdSchema = z.object({
  file_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File ID', examples: [123] })
    .exactOptional(),
})

export type FileId = z.infer<typeof FileIdSchema>

export const FundingSearchSchema = z.object({
  search_for: z.string().meta({ description: 'Search term' }).exactOptional(),
})

export type FundingSearch = z.infer<typeof FundingSearchSchema>

export const GroupSchema = z.object({
  association_criteria: z
    .string()
    .meta({ description: 'HR code associated with group, if code exists', examples: ['IT'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Group id', examples: [1] }),
  name: z.string().meta({ description: 'Group name', examples: ['Materials'] }),
  parent_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Parent group if any', examples: [0] }),
  resource_id: z.string().meta({ description: 'Group resource id', examples: [''] }),
})

export type Group = z.infer<typeof GroupSchema>

export const InstitutionSchema = z.object({
  domain: z
    .string()
    .nullable()
    .meta({ description: 'Institution domain', examples: [null] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Institution id', examples: [0] }),
  name: z.string().meta({ description: 'Institution name', examples: ['Institution'] }),
})

export type Institution = z.infer<typeof InstitutionSchema>

export const InstitutionAccountsSearchSchema = z.object({
  email: z
    .string()
    .meta({ description: 'filter by email', examples: ['alan@institution.com'] })
    .exactOptional(),
  institution_user_id: z
    .string()
    .meta({ description: 'filter by institution_user_id', examples: ['alan'] })
    .exactOptional(),
  is_active: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(1n))
    .meta({ description: 'Filter by active status' })
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .meta({
      description: 'Number of results included on a page. Used for pagination with query',
      examples: [10],
    })
    .exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(5000n))
    .meta({
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
      examples: [0],
    })
    .exactOptional(),
  page: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(5000n))
    .meta({ description: 'Page number. Used for pagination with page_size', examples: [1] })
    .exactOptional(),
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .default(10n)
    .meta({
      description: 'The number of results included on a page. Used for pagination with page',
      examples: [10],
    })
    .exactOptional(),
  search_for: z
    .string()
    .meta({ description: 'Search term', examples: ['figshare'] })
    .exactOptional(),
})

export type InstitutionAccountsSearch = z.infer<typeof InstitutionAccountsSearchSchema>

export const ItemTypeSchema = z.object({
  icon: z
    .string()
    .meta({
      description: 'The string identifying the icon of the item type.',
      examples: ['paper'],
    }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n))
    .meta({ description: 'The ID of the item type.' }),
  is_selectable: z.boolean().meta({ description: 'The selectable status', examples: [true] }),
  name: z
    .string()
    .meta({ description: 'The name of the item type', examples: ['journal contribution'] }),
  public_description: z
    .string()
    .meta({
      description: 'The description of the item type.',
      examples: ['This is the description of an item type'],
    }),
  string_id: z
    .string()
    .meta({
      description: 'The string identifier of the item type.',
      examples: ['journal_contribution'],
    }),
  url_name: z
    .string()
    .meta({ description: 'The URL name of the item type.', examples: ['journal_contribution'] }),
})

export type ItemType = z.infer<typeof ItemTypeSchema>

export const LocationSchema = z.object({ location: z.url().meta({ description: 'Url for item' }) })

export type Location = z.infer<typeof LocationSchema>

export const LocationWarningsSchema = z.object({
  entity_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Figshare ID of the entity', examples: [33334444] }),
  location: z.url().meta({ description: 'Url for entity' }),
  warnings: z.array(z.string()).meta({ description: 'Issues encountered during the operation' }),
})

export type LocationWarnings = z.infer<typeof LocationWarningsSchema>

export const LocationWarningsUpdateSchema = z.object({
  location: z.url().meta({ description: 'Url for entity' }),
  warnings: z.array(z.string()).meta({ description: 'Issues encountered during the operation' }),
})

export type LocationWarningsUpdate = z.infer<typeof LocationWarningsUpdateSchema>

export const PrivateArticleSearchSchema = ArticleSearchSchema

export type PrivateArticleSearch = z.infer<typeof PrivateArticleSearchSchema>

export const PrivateAuthorsSearchSchema = z.object({
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Return only authors in this group or subgroups of the group' })
    .exactOptional(),
  institution_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Return only authors associated to this institution', examples: [1] })
    .exactOptional(),
  is_active: z
    .boolean()
    .meta({ description: 'Return only active authors if True' })
    .exactOptional(),
  is_public: z
    .boolean()
    .meta({ description: 'Return only authors that have published items if True' })
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .meta({
      description: 'Number of results included on a page. Used for pagination with query',
      examples: [10],
    })
    .exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(5000n))
    .meta({
      description:
        'Where to start the listing(the offset of the first result). Used for pagination with limit',
      examples: [0],
    })
    .exactOptional(),
  orcid: z.string().meta({ description: 'Orcid of author' }).exactOptional(),
  order: z
    .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
    .default('published_date')
    .meta({
      description: 'The field by which to order. Default varies by endpoint/resource.',
      examples: ['published_date'],
    })
    .exactOptional(),
  order_direction: z
    .enum(['asc', 'desc'])
    .default('desc')
    .meta({ description: 'Direction of ordering', examples: ['desc'] })
    .exactOptional(),
  page: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(5000n))
    .meta({ description: 'Page number. Used for pagination with page_size', examples: [1] })
    .exactOptional(),
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .default(10n)
    .meta({
      description: 'The number of results included on a page. Used for pagination with page',
      examples: [10],
    })
    .exactOptional(),
  search_for: z
    .string()
    .meta({ description: 'Search term', examples: ['figshare'] })
    .exactOptional(),
})

export type PrivateAuthorsSearch = z.infer<typeof PrivateAuthorsSearchSchema>

export const PrivateCollectionSearchSchema = CollectionSearchSchema

export type PrivateCollectionSearch = z.infer<typeof PrivateCollectionSearchSchema>

export const PrivateFileSchema = PublicFileSchema

export type PrivateFile = z.infer<typeof PrivateFileSchema>

export const PrivateLinkSchema = z.object({
  expires_date: z
    .string()
    .meta({ description: 'Date when link will expire', examples: ['2015-07-03T00:00:00'] }),
  html_location: z
    .url()
    .meta({
      description: 'HTML url for private link',
      examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
    }),
  id: z
    .string()
    .meta({
      description: 'Private link id',
      examples: [
        '0cfb0dbeac92df445df4aba45f63fdc85fa0b9a888b64e157ce3c93b576aa300fb3621ef3a219515dd482',
      ],
    }),
  is_active: z.boolean().meta({ description: 'True if private link is active', examples: [true] }),
})

export type PrivateLink = z.infer<typeof PrivateLinkSchema>

export const PrivateLinkCreatorSchema = z.object({
  expires_date: z
    .string()
    .meta({
      description:
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      examples: ['2018-02-22 22:22:22'],
    })
    .exactOptional(),
  read_only: z
    .boolean()
    .meta({
      description:
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
      examples: [true],
    })
    .exactOptional(),
})

export type PrivateLinkCreator = z.infer<typeof PrivateLinkCreatorSchema>

export const PrivateLinkResponseSchema = z.object({
  html_location: z
    .url()
    .meta({
      description: 'HTML url for private link',
      examples: ['https://figshare.com/s/d5ec7a85bcd6dbe9d9b2'],
    }),
  location: z.url().meta({ description: 'Url for private link' }),
  token: z
    .string()
    .meta({ description: 'Token for private link', examples: ['d5ec7a85bcd6dbe9d9b2'] }),
})

export type PrivateLinkResponse = z.infer<typeof PrivateLinkResponseSchema>

export const ProjectSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Project id', examples: [1] }),
  published_date: z
    .string()
    .nullable()
    .meta({ description: 'Date when project was published', examples: ['2017-05-16T14:55:08Z'] }),
  title: z.string().meta({ description: 'Project title', examples: ['project'] }),
  url: z
    .string()
    .meta({
      description: 'Api endpoint',
      examples: ['http://api.figshare.com/v2/account/projects/1'],
    }),
})

export type Project = z.infer<typeof ProjectSchema>

export const ProjectCollaboratorSchema = z.object({
  name: z.string().meta({ description: 'Collaborator name', examples: ['name'] }),
  role_name: z.string().meta({ description: 'Collaborator role', examples: ['Owner'] }),
  status: z
    .string()
    .meta({ description: 'Status of collaborator invitation', examples: ['invited'] }),
  user_id: z.int().meta({ description: 'Collaborator id', examples: [1] }),
})

export type ProjectCollaborator = z.infer<typeof ProjectCollaboratorSchema>

export const ProjectCollaboratorInviteSchema = z.object({
  comment: z
    .string()
    .meta({ description: 'Text sent when inviting the user to the project', examples: ['hey'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Collaborator email', examples: ['user@domain.com'] })
    .exactOptional(),
  role_name: z
    .enum(['viewer', 'collaborator'])
    .meta({ description: 'Role of the the collaborator inside the project', examples: ['viewer'] }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'User id of the collaborator', examples: [100008] })
    .exactOptional(),
})

export type ProjectCollaboratorInvite = z.infer<typeof ProjectCollaboratorInviteSchema>

export const ProjectCompleteSchema = ProjectSchema

export type ProjectComplete = z.infer<typeof ProjectCompleteSchema>

export const ProjectPrivateSchema = ProjectSchema

export type ProjectPrivate = z.infer<typeof ProjectPrivateSchema>

export const ProjectCompletePrivateSchema = ProjectPrivateSchema

export type ProjectCompletePrivate = z.infer<typeof ProjectCompletePrivateSchema>

export const ProjectCreateSchema = z.object({
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the project',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .meta({ description: 'Project description', examples: ['project description'] })
    .exactOptional(),
  funding: z
    .string()
    .meta({
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
      examples: [''],
    })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Only if project type is group.', examples: [0] })
    .exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({
      description: 'The title for this project - mandatory. 3 - 1000 characters.',
      examples: ['project title'],
    }),
})

export type ProjectCreate = z.infer<typeof ProjectCreateSchema>

export const ProjectNoteSchema = z.object({
  abstract: z
    .string()
    .meta({ description: 'Note Abstract - short/truncated content', examples: ['text'] }),
  created_date: z
    .string()
    .meta({ description: 'Date when note was created', examples: ['2017-05-16T16:49:11Z'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Project note id', examples: [1] }),
  modified_date: z
    .string()
    .meta({ description: 'Date when note was last modified', examples: ['2017-05-16T16:49:11Z'] }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'User who wrote the note', examples: [100008] }),
  user_name: z
    .string()
    .meta({ description: 'Username of the one who wrote the note', examples: ['user'] }),
})

export type ProjectNote = z.infer<typeof ProjectNoteSchema>

export const ProjectNoteCreateSchema = z.object({
  text: z
    .string()
    .min(3)
    .meta({ description: 'Text of the note', examples: ['note to remember'] }),
})

export type ProjectNoteCreate = z.infer<typeof ProjectNoteCreateSchema>

export const ProjectNotePrivateSchema = ProjectNoteSchema

export type ProjectNotePrivate = z.infer<typeof ProjectNotePrivateSchema>

export const ProjectUpdateSchema = z.object({
  custom_fields: z
    .object({})
    .meta({
      description: 'List of key, values pairs to be associated with the project',
      examples: [{ defined_key: 'value for it' }],
    })
    .exactOptional(),
  custom_fields_list: z
    .array(CustomArticleFieldAddSchema)
    .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
    .exactOptional(),
  description: z
    .string()
    .max(10000)
    .meta({ description: 'Project description', examples: ['project description'] })
    .exactOptional(),
  funding: z
    .string()
    .meta({
      description:
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
      examples: [''],
    })
    .exactOptional(),
  funding_list: z
    .array(FundingCreateSchema)
    .meta({ description: 'Funding creation / update items' })
    .exactOptional(),
  title: z
    .string()
    .min(3)
    .max(1000)
    .meta({
      description: 'The title for this project - mandatory. 3 - 1000 characters.',
      examples: ['project title'],
    })
    .exactOptional(),
})

export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>

export const ProjectsSearchSchema = CommonSearchSchema

export type ProjectsSearch = z.infer<typeof ProjectsSearchSchema>

export const ResourceSchema = z.object({
  doi: z.string().default('').meta({ description: 'DOI of resource item' }).exactOptional(),
  id: z
    .string()
    .max(255)
    .default('')
    .meta({ description: 'ID of resource item', examples: ['aaaa23512'] })
    .exactOptional(),
  link: z
    .string()
    .max(255)
    .default('')
    .meta({ description: 'Link of resource item', examples: ['https://docs.figshare.com'] })
    .exactOptional(),
  status: z
    .string()
    .max(100)
    .default('')
    .meta({ description: 'Status of resource item', examples: ['frozen'] })
    .exactOptional(),
  title: z
    .string()
    .max(1000)
    .default('')
    .meta({ description: 'Title of resource item', examples: ['Test title'] })
    .exactOptional(),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .default(0n)
    .meta({ description: 'Version of resource item', examples: [1] })
    .exactOptional(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const ResponseMessageSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Response message text', examples: ['Project 1 has been published'] }),
})

export type ResponseMessage = z.infer<typeof ResponseMessageSchema>

export const RoleSchema = z.object({
  category: z.string().meta({ description: 'Role category', examples: ['group'] }),
  description: z.string().meta({ description: 'Role description' }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Role id', examples: [1] }),
  name: z.string().meta({ description: 'Role name', examples: ['Curator'] }),
})

export type Role = z.infer<typeof RoleSchema>

export const ShortAccountSchema = z.object({
  active: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account activity status', examples: [0] }),
  email: z.string().meta({ description: 'User email', examples: ['user@domain.com'] }),
  first_name: z.string().meta({ description: 'First Name', examples: ['Doe'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account id', examples: [1495682] }),
  institution_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Account institution', examples: [1] }),
  institution_user_id: z
    .string()
    .meta({ description: 'Account institution user id', examples: [1] }),
  last_name: z.string().meta({ description: 'Last Name', examples: ['John'] }),
  orcid_id: z
    .string()
    .meta({ description: 'ORCID iD associated to account', examples: ['0000-0001-2345-6789'] }),
  quota: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total storage available to account, in bytes', examples: [1074000000] }),
  used_quota: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Storage used by the account, in bytes', examples: [1074000000] }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'User id associated with account, useful for example for adding the account as an author to an item',
      examples: [1000001],
    }),
})

export type ShortAccount = z.infer<typeof ShortAccountSchema>

export const ShortCustomFieldSchema = z.object({
  field_type: z
    .enum(['text', 'textarea', 'dropdown', 'url', 'email', 'date', 'dropdown_large_list'])
    .meta({ description: 'Custom field type', examples: ['textarea'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Custom field id', examples: [365] }),
  name: z.string().meta({ description: 'Custom field name', examples: ['my custom field'] }),
})

export type ShortCustomField = z.infer<typeof ShortCustomFieldSchema>

export const UploadFilePartSchema = z.object({
  endOffset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Indexes on byte range. zero-based and inclusive', examples: [69] })
    .exactOptional(),
  locked: z
    .boolean()
    .meta({
      description:
        'When a part is being uploaded it is being locked, by setting the locked flag to true. No changes/uploads can happen on this part from other requests.',
    })
    .exactOptional(),
  partNo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File part id', examples: [1] })
    .exactOptional(),
  startOffset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Indexes on byte range. zero-based and inclusive', examples: [0] })
    .exactOptional(),
  status: z.enum(['PENDING', 'COMPLETE']).meta({ description: 'part status' }).exactOptional(),
})

export type UploadFilePart = z.infer<typeof UploadFilePartSchema>

export const UploadInfoSchema = z.object({
  md5: z
    .string()
    .meta({
      description: 'md5 provided on upload initialization',
      examples: ['3a7f451c068f4e13260034c611378140'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'name of file on upload server', examples: ['3000017/test.py'] })
    .exactOptional(),
  parts: z.array(UploadFilePartSchema).meta({ description: 'Uploads parts' }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'size of file in bytes', examples: [70] })
    .exactOptional(),
  status: z
    .enum(['PENDING', 'COMPLETED', 'ABORTED'])
    .meta({ description: 'Upload status' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description: 'token received after initializing a file upload',
      examples: ['693a2802-cd61-430d-b89f-507f0f6d8fd3'],
    })
    .exactOptional(),
})

export type UploadInfo = z.infer<typeof UploadInfoSchema>

export const UserSchema = z.object({
  first_name: z.string().meta({ description: 'First Name', examples: ['Doe'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'User id', examples: [1495682] }),
  is_active: z.boolean().meta({ description: 'Account activity status', examples: [true] }),
  is_public: z.boolean().meta({ description: 'Account public status', examples: [true] }),
  job_title: z.string().meta({ description: 'User Job title', examples: ['programmer'] }),
  last_name: z.string().meta({ description: 'Last Name', examples: ['John'] }),
  name: z.string().meta({ description: 'Full Name', examples: ['John Doe'] }),
  orcid_id: z
    .string()
    .meta({ description: 'Orcid associated to this User', examples: ['1234-5678-9123-1234'] }),
  url_name: z
    .string()
    .meta({ description: 'Name that appears in website url', examples: ['John_Doe'] }),
})

export type User = z.infer<typeof UserSchema>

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

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getAccountArticlesHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: z.array(ArticleSchema),
})

export const postAccountArticlesHandler = defineHandler({
  json: ArticleCreateSchema,
  response: LocationWarningsSchema,
})

export const getAccountArticlesExportHandler = defineHandler({
  query: z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: z.array(AccountReportSchema),
})

export const postAccountArticlesExportHandler = defineHandler({ response: AccountReportSchema })

export const postAccountArticlesSearchHandler = defineHandler({
  json: PrivateArticleSearchSchema,
  response: z.array(ArticleWithProjectSchema),
})

export const getAccountArticlesArticleIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleCompletePrivateSchema,
})

export const putAccountArticlesArticleIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ArticleUpdateSchema,
  response: LocationWarningsUpdateSchema,
})

export const deleteAccountArticlesArticleIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(AuthorSchema),
})

export const putAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AuthorsCreatorSchema,
})

export const postAccountArticlesArticleIdAuthorsHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AuthorsCreatorSchema,
})

export const deleteAccountArticlesArticleIdAuthorsAuthorIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(CategorySchema),
})

export const putAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CategoriesCreatorSchema,
})

export const postAccountArticlesArticleIdCategoriesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CategoriesCreatorSchema,
})

export const deleteAccountArticlesArticleIdCategoriesCategoryIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleConfidentialitySchema,
})

export const putAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ConfidentialityCreatorSchema,
})

export const deleteAccountArticlesArticleIdConfidentialityHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleEmbargoSchema,
})

export const putAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ArticleEmbargoUpdaterSchema,
})

export const deleteAccountArticlesArticleIdEmbargoHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountArticlesArticleIdFilesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(PrivateFileSchema),
})

export const postAccountArticlesArticleIdFilesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: FileCreatorSchema,
  response: LocationSchema,
})

export const getAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: PrivateFileSchema,
})

export const postAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const deleteAccountArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(PrivateLinkSchema),
})

export const postAccountArticlesArticleIdPrivateLinksHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: PrivateLinkCreatorSchema,
  response: PrivateLinkResponseSchema,
})

export const putAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
  json: PrivateLinkCreatorSchema,
})

export const deleteAccountArticlesArticleIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
})

export const postAccountArticlesArticleIdPublishHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: LocationSchema,
})

export const postAccountArticlesArticleIdReserveDoiHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleDOISchema,
})

export const postAccountArticlesArticleIdReserveHandleHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleHandleSchema,
})

export const postAccountArticlesArticleIdResourceHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ResourceSchema,
  response: LocationSchema,
})

export const putAccountArticlesArticleIdVersionsVersionIdIndexHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  json: ArticleUpdateSchema,
  response: LocationWarningsUpdateSchema,
})

export const putAccountArticlesArticleIdVersionsVersionIdUpdateThumbHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  json: FileIdSchema,
})

export const postAccountAuthorsSearchHandler = defineHandler({
  json: PrivateAuthorsSearchSchema,
  response: z.array(AuthorSchema),
})

export const getAccountAuthorsAuthorIdHandler = defineHandler({
  param: z.object({ author_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: AuthorCompleteSchema,
})

export const getAccountCategoriesHandler = defineHandler({ response: z.array(CategorySchema) })

export const getAccountCollectionsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: z.array(CollectionSchema),
})

export const postAccountCollectionsHandler = defineHandler({
  json: CollectionCreateSchema,
  response: LocationWarningsSchema,
})

export const postAccountCollectionsSearchHandler = defineHandler({
  json: PrivateCollectionSearchSchema,
  response: z.array(CollectionSchema),
})

export const getAccountCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: CollectionCompletePrivateSchema,
})

export const putAccountCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CollectionUpdateSchema,
  response: LocationWarningsUpdateSchema,
})

export const deleteAccountCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: z.array(ArticleSchema),
})

export const putAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ArticlesCreatorSchema,
})

export const postAccountCollectionsCollectionIdArticlesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ArticlesCreatorSchema,
  response: LocationSchema,
})

export const deleteAccountCollectionsCollectionIdArticlesArticleIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(AuthorSchema),
})

export const putAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AuthorsCreatorSchema,
})

export const postAccountCollectionsCollectionIdAuthorsHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AuthorsCreatorSchema,
  response: LocationSchema,
})

export const deleteAccountCollectionsCollectionIdAuthorsAuthorIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(CategorySchema),
})

export const putAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CategoriesCreatorSchema,
})

export const postAccountCollectionsCollectionIdCategoriesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CategoriesCreatorSchema,
  response: LocationSchema,
})

export const deleteAccountCollectionsCollectionIdCategoriesCategoryIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(PrivateLinkSchema),
})

export const postAccountCollectionsCollectionIdPrivateLinksHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CollectionPrivateLinkCreatorSchema,
  response: PrivateLinkResponseSchema,
})

export const putAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    link_id: z.string(),
  }),
  json: CollectionPrivateLinkCreatorSchema,
})

export const deleteAccountCollectionsCollectionIdPrivateLinksLinkIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    link_id: z.string(),
  }),
})

export const postAccountCollectionsCollectionIdPublishHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: LocationSchema,
})

export const postAccountCollectionsCollectionIdReserveDoiHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: CollectionDOISchema,
})

export const postAccountCollectionsCollectionIdReserveHandleHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: CollectionHandleSchema,
})

export const postAccountCollectionsCollectionIdResourceHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ResourceSchema,
  response: LocationSchema,
})

export const postAccountFundingSearchHandler = defineHandler({
  json: FundingSearchSchema,
  response: z.array(FundingInformationSchema),
})

export const getAccountInstitutionHandler = defineHandler({ response: InstitutionSchema })

export const getAccountInstitutionAccountsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    is_active: z.coerce.bigint().pipe(z.int64().min(0n).max(1n)).exactOptional(),
    institution_user_id: z.string().exactOptional(),
    email: z.string().exactOptional(),
    id_lte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    id_gte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
  }),
  response: z.array(ShortAccountSchema),
})

export const postAccountInstitutionAccountsHandler = defineHandler({ json: AccountCreateSchema })

export const postAccountInstitutionAccountsSearchHandler = defineHandler({
  json: InstitutionAccountsSearchSchema,
  response: z.array(ShortAccountSchema),
})

export const putAccountInstitutionAccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AccountUpdateSchema,
})

export const getAccountInstitutionArticlesHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    published_since: z.string().exactOptional(),
    modified_since: z.string().exactOptional(),
    status: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    resource_doi: z.string().exactOptional(),
    item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.array(ArticleSchema),
})

export const getAccountInstitutionCustomFieldsHandler = defineHandler({
  query: z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: z.array(ShortCustomFieldSchema),
})

export const postAccountInstitutionCustomFieldsCustomFieldIdItemsUploadHandler = defineHandler({
  param: z.object({ custom_field_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  form: z.object({
    external_file: z.file().meta({ description: 'CSV file to be uploaded' }).exactOptional(),
  }),
  response: z.object({}).meta({ examples: [{ code: 200, message: 'OK' }] }),
})

export const getAccountInstitutionEmbargoOptionsHandler = defineHandler({
  response: z.array(GroupEmbargoOptionsSchema),
})

export const getAccountInstitutionGroupsHandler = defineHandler({ response: z.array(GroupSchema) })

export const getAccountInstitutionGroupsGroupIdEmbargoOptionsHandler = defineHandler({
  param: z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(GroupEmbargoOptionsSchema),
})

export const getAccountInstitutionReviewCurationIdHandler = defineHandler({
  param: z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: CurationDetailSchema,
})

export const getAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: CurationCommentSchema,
})

export const postAccountInstitutionReviewCurationIdCommentsHandler = defineHandler({
  param: z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: CurationCommentCreateSchema,
})

export const getAccountInstitutionReviewsHandler = defineHandler({
  query: z.object({
    group_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    article_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    status: z.enum(['pending', 'approved', 'rejected', 'closed']).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: CurationSchema,
})

export const getAccountInstitutionRolesHandler = defineHandler({ response: z.array(RoleSchema) })

export const getAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: AccountGroupRolesSchema,
})

export const postAccountInstitutionRolesAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: AccountGroupRolesCreateSchema,
})

export const deleteAccountInstitutionRolesAccountIdGroupIdRoleIdHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    group_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    role_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountInstitutionUsersAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: UserSchema,
})

export const getAccountLicensesHandler = defineHandler({ response: z.array(LicenseSchema) })

export const getAccountProjectsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    storage: z.enum(['group', 'individual']).exactOptional(),
    roles: z.string().exactOptional(),
  }),
  response: z.array(ProjectPrivateSchema),
})

export const postAccountProjectsHandler = defineHandler({
  json: ProjectCreateSchema,
  response: CreateProjectResponseSchema,
})

export const postAccountProjectsSearchHandler = defineHandler({
  json: ProjectsSearchSchema,
  response: z.array(ProjectPrivateSchema),
})

export const getAccountProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ProjectCompletePrivateSchema,
})

export const putAccountProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ProjectUpdateSchema,
})

export const deleteAccountProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: z.array(ArticleSchema),
})

export const postAccountProjectsProjectIdArticlesHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  json: ArticleProjectCreateSchema,
  response: LocationWarningsSchema,
})

export const getAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: ProjectArticleSchema,
})

export const deleteAccountProjectsProjectIdArticlesArticleIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: z.array(PrivateFileSchema),
})

export const getAccountProjectsProjectIdArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: PrivateFileSchema,
})

export const getAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(ProjectCollaboratorSchema),
})

export const postAccountProjectsProjectIdCollaboratorsHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ProjectCollaboratorInviteSchema,
  response: ResponseMessageSchema,
})

export const deleteAccountProjectsProjectIdCollaboratorsUserIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    user_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const postAccountProjectsProjectIdLeaveHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const getAccountProjectsProjectIdNotesHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: z.array(ProjectNoteSchema),
})

export const postAccountProjectsProjectIdNotesHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  json: ProjectNoteCreateSchema,
  response: LocationSchema,
})

export const getAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: ProjectNotePrivateSchema,
})

export const putAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  json: ProjectNoteCreateSchema,
})

export const deleteAccountProjectsProjectIdNotesNoteIdHandler = defineHandler({
  param: z.object({
    project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
})

export const postAccountProjectsProjectIdPublishHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ResponseMessageSchema,
})

export const getArticlesHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    published_since: z.string().exactOptional(),
    modified_since: z.string().exactOptional(),
    group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    resource_doi: z.string().exactOptional(),
    item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    doi: z.string().exactOptional(),
    handle: z.string().exactOptional(),
  }),
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  response: z.array(ArticleSchema),
})

export const postArticlesSearchHandler = defineHandler({
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  json: ArticleSearchSchema,
  response: z.array(ArticleWithProjectSchema),
})

export const getArticlesArticleIdHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ArticleCompleteSchema,
})

export const getArticlesArticleIdFilesHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(PublicFileSchema),
})

export const getArticlesArticleIdFilesFileIdHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: PublicFileSchema,
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(ArticleVersionsSchema),
})

export const getArticlesArticleIdVersionsVNumberHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: ArticleCompleteSchema,
})

export const getArticlesArticleIdVersionsVNumberConfidentialityHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: ArticleConfidentialitySchema,
})

export const getArticlesArticleIdVersionsVNumberEmbargoHandler = defineHandler({
  param: z.object({
    article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: ArticleEmbargoSchema,
})

export const getCategoriesHandler = defineHandler({ response: z.array(CategorySchema) })

export const getCollectionsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    published_since: z.string().exactOptional(),
    modified_since: z.string().exactOptional(),
    group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    resource_doi: z.string().exactOptional(),
    doi: z.string().exactOptional(),
    handle: z.string().exactOptional(),
  }),
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  response: z.array(CollectionSchema),
})

export const postCollectionsSearchHandler = defineHandler({
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  json: CollectionSearchSchema,
  response: z.array(CollectionSchema),
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: CollectionCompleteSchema,
})

export const getCollectionsCollectionIdArticlesHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
  }),
  response: z.array(ArticleSchema),
})

export const getCollectionsCollectionIdVersionsHandler = defineHandler({
  param: z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(CollectionVersionsSchema),
})

export const getCollectionsCollectionIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
  }),
  response: CollectionCompleteSchema,
})

export const getFileDownloadFileIdHandler = defineHandler({
  param: z.object({ file_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const postInstitutionHrfeedUploadHandler = defineHandler({
  form: z.object({
    hrfeed: z
      .file()
      .meta({ description: 'You can find an example in the Hr Feed section' })
      .exactOptional(),
  }),
  response: ResponseMessageSchema,
})

export const getInstitutionsInstitutionStringIdArticlesFilterByHandler = defineHandler({
  param: z.object({ institution_string_id: z.string() }),
  query: z.object({ resource_id: z.string(), filename: z.string() }),
  response: z.array(ArticleSchema),
})

export const getItemTypesHandler = defineHandler({
  query: z.object({
    group_id: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
  }),
  response: z.array(ItemTypeSchema),
})

export const getLicensesHandler = defineHandler({ response: z.array(LicenseSchema) })

export const getProjectsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    order: z
      .enum(['published_date', 'modified_date', 'views'])
      .default('published_date')
      .exactOptional(),
    order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    published_since: z.string().exactOptional(),
    group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  response: z.array(ProjectSchema),
})

export const postProjectsSearchHandler = defineHandler({
  header: z.object({ 'x-cursor': z.uuid().exactOptional() }),
  json: ProjectsSearchSchema,
  response: z.array(ProjectSchema),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ProjectCompleteSchema,
})

export const getProjectsProjectIdArticlesHandler = defineHandler({
  param: z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: z.array(ArticleSchema),
})
