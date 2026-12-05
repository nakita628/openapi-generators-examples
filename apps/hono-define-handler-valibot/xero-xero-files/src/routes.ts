import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserSchema = v.object({
  Id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier'),
    v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  ),
  Name: v.optional(
    v.pipe(
      v.string(),
      v.description('Key is Name, but returns Email address of user who created the file'),
      v.metadata({ examples: ['john.smith@mail.com'] }),
    ),
  ),
  FirstName: v.optional(
    v.pipe(v.string(), v.description('First name of user'), v.metadata({ examples: ['John'] })),
  ),
  LastName: v.optional(
    v.pipe(v.string(), v.description('Last name of user'), v.metadata({ examples: ['Smith'] })),
  ),
  FullName: v.optional(
    v.pipe(v.string(), v.description('Last name of user'), v.metadata({ examples: ['Smith'] })),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const FileObjectSchema = v.pipe(
  v.looseObject({
    Name: v.optional(
      v.pipe(v.string(), v.description('File Name'), v.metadata({ examples: ['File2.jpg'] })),
    ),
    MimeType: v.optional(
      v.pipe(
        v.string(),
        v.description('MimeType of the file (image/png, image/jpeg, application/pdf, etc..)'),
        v.metadata({ examples: ['image/jpeg'] }),
      ),
    ),
    Size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric value in bytes'),
        v.metadata({ examples: [3615] }),
      ),
    ),
    CreatedDateUtc: v.optional(
      v.pipe(
        v.string(),
        v.description('Created date in UTC'),
        v.metadata({ examples: ['2020-12-03T19:04:58.6970000'] }),
      ),
    ),
    UpdatedDateUtc: v.optional(
      v.pipe(
        v.string(),
        v.description('Updated date in UTC'),
        v.metadata({ examples: ['2020-12-03T19:04:58.6970000'] }),
      ),
    ),
    User: v.optional(UserSchema),
    Id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("File object's UUID"),
        v.metadata({ examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'] }),
      ),
    ),
    FolderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("Folder relation object's UUID"),
        v.metadata({ examples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'] }),
      ),
    ),
  }),
  v.check((input) =>
    ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(input, key)),
  ),
)

export type FileObject = v.InferOutput<typeof FileObjectSchema>

export const FilesSchema = v.partial(
  v.object({
    TotalCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    Page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    PerPage: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
    Items: v.array(FileObjectSchema),
  }),
)

export type Files = v.InferOutput<typeof FilesSchema>

export const UploadObjectSchema = v.object({
  body: v.string(),
  name: v.pipe(v.string(), v.description('exact name of the file you are uploading')),
  filename: v.string(),
  mimeType: v.optional(v.string()),
})

export type UploadObject = v.InferOutput<typeof UploadObjectSchema>

export const FolderSchema = v.pipe(
  v.looseObject({
    Name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the folder'),
        v.metadata({ examples: ['assets'] }),
      ),
    ),
    FileCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of files in the folder'),
        v.metadata({ examples: [5] }),
      ),
    ),
    Email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        ),
        v.metadata({ examples: ['foo@bar.com'] }),
      ),
    ),
    IsInbox: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    Id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero unique identifier for a folder  Files'),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    ),
  }),
  v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const FoldersSchema = v.partial(v.object({ Folders: v.array(FolderSchema) }))

export type Folders = v.InferOutput<typeof FoldersSchema>

export const ObjectGroupSchema = v.pipe(
  v.picklist([
    'Account',
    'BankTransaction',
    'Contact',
    'CreditNote',
    'Invoice',
    'Item',
    'ManualJournal',
    'Overpayment',
    'Payment',
    'Prepayment',
    'Quote',
    'Receipt',
  ]),
  v.description(
    'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
  ),
)

export type ObjectGroup = v.InferOutput<typeof ObjectGroupSchema>

export const ObjectTypeSchema = v.pipe(
  v.picklist([
    'Unknown',
    'Accpay',
    'AccPayCredit',
    'AccPayPayment',
    'AccRec',
    'AccRecCredit',
    'AccRecPayment',
    'Adjustment',
    'ApCreditPayment',
    'ApOverPayment',
    'ApOverPaymentPayment',
    'ApOverPaymentSourcePayment',
    'ApPrepayment',
    'ApPrepaymentPayment',
    'ApPrepaymentSourcePayment',
    'ArCreditPayment',
    'ArOverPayment',
    'ArOverpaymentPayment',
    'ArOverpaymentSourcePayment',
    'ArPrepayment',
    'ArPrepaymentPayment',
    'ArPrepaymentSourcePayment',
    'CashPaid',
    'CashRec',
    'ExpPayment',
    'ManJournal',
    'PurchaseOrder',
    'Receipt',
    'Transfer',
    'Account',
    'Contact',
    'Business',
    'Employee',
    'Person',
    'User',
    'Org',
    'FixedAsset',
    'PayRun',
    'PriceListItem',
    'Bank',
    'Current',
    'Equity',
    'Expense',
    'Fixed',
    'Liability',
    'Prepayment',
    'Revenue',
    'Sales',
    'Overheads',
    'Depreciatn',
    'OtherIncome',
    'DirectCosts',
    'Currliab',
    'Termliab',
    'NonCurrent',
    'SalesQuote',
  ]),
  v.description('The Object Type'),
)

export type ObjectType = v.InferOutput<typeof ObjectTypeSchema>

export const AssociationSchema = v.partial(
  v.object({
    SendWithObject: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
      ),
      v.metadata({ examples: [true] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description(
        'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
      ),
      v.metadata({ examples: ['Test.pdf'] }),
    ),
    Size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
      ),
      v.metadata({ examples: [12357] }),
    ),
    CreatedDateUtc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
      ),
      v.metadata({ examples: ['2020-12-10T01:22:00.0000000'] }),
    ),
    AssociationDateUtc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
      ),
      v.metadata({ examples: ['2020-12-10T01:22:00.0000000'] }),
    ),
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the file'),
    ),
    ObjectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
      ),
    ),
    ObjectGroup: ObjectGroupSchema,
    ObjectType: ObjectTypeSchema,
  }),
)

export type Association = v.InferOutput<typeof AssociationSchema>

export const RequiredHeaderParamsSchema = v.string()
export const IdempotencyKeyParamsSchema = v.string()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
        files: 'Grant read-write access to files and folders',
        'files.read': 'Grant read-only access to files and folders',
      },
    },
  },
}

export const getFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      pagesize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, examples: [2] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [2] }),
      ),
      sort: v.pipe(
        v.picklist(['Name', 'Size', 'CreatedDateUTC']),
        v.metadata({ examples: ['CreatedDateUTC'] }),
      ),
      direction: v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] })),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FilesSchema,
})

export const postFilesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  form: UploadObjectSchema,
  response: FileObjectSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FileObjectSchema,
})

export const putFilesFileIdHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: FileObjectSchema,
  response: FileObjectSchema,
})

export const deleteFilesFileIdHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const postFilesFolderIdHandler = defineHandler({
  param: v.object({
    FolderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  form: UploadObjectSchema,
  response: FileObjectSchema,
})

export const getFilesFileIdContentHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getFilesFileIdAssociationsHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.array(AssociationSchema),
})

export const postFilesFileIdAssociationsHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AssociationSchema,
  response: AssociationSchema,
})

export const deleteFilesFileIdAssociationsObjectIdHandler = defineHandler({
  param: v.object({
    FileId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    ObjectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getAssociationsObjectIdHandler = defineHandler({
  param: v.object({
    ObjectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  query: v.object({
    pagesize: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100, examples: [50] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, examples: [2] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    sort: v.pipe(
      v.optional(
        v.picklist(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc']),
        'CreatedDateUtc',
      ),
      v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
    ),
    direction: v.optional(
      v.pipe(
        v.picklist(['ASC', 'DESC']),
        v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] }),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.array(AssociationSchema),
})

export const getAssociationsCountHandler = defineHandler({
  query: v.object({
    ObjectIds: v.pipe(
      v.unknown(),
      v.metadata({
        type: 'array',
        items: {
          type: 'string',
          format: 'uuid',
          examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'],
        },
      }),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] }),
        ),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.pipe(
    v.object({}),
    v.metadata({
      examples: [
        '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
      ],
    }),
  ),
})

export const getFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      sort: v.pipe(
        v.picklist(['Name', 'Size', 'CreatedDateUTC']),
        v.metadata({ examples: ['CreatedDateUTC DESC'] }),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.array(FolderSchema),
})

export const postFoldersHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: FolderSchema,
  response: FolderSchema,
})

export const getFoldersFolderIdHandler = defineHandler({
  param: v.object({
    FolderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FolderSchema,
})

export const putFoldersFolderIdHandler = defineHandler({
  param: v.object({
    FolderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: FolderSchema,
  response: FolderSchema,
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: v.object({
    FolderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getInboxHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FolderSchema,
})
