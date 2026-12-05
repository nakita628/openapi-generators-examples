import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserSchema = Schema.Struct({
  Id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier',
    jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key is Name, but returns Email address of user who created the file',
      jsonSchemaExamples: ['john.smith@mail.com'],
    }),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name of user', jsonSchemaExamples: ['John'] }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of user', jsonSchemaExamples: ['Smith'] }),
  ),
  FullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of user', jsonSchemaExamples: ['Smith'] }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const FileObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: 'File Name', jsonSchemaExamples: ['File2.jpg'] }),
    ),
    MimeType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
        jsonSchemaExamples: ['image/jpeg'],
      }),
    ),
    Size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Numeric value in bytes',
        jsonSchemaExamples: [3615],
      }),
    ),
    CreatedDateUtc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Created date in UTC',
        jsonSchemaExamples: ['2020-12-03T19:04:58.6970000'],
      }),
    ),
    UpdatedDateUtc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Updated date in UTC',
        jsonSchemaExamples: ['2020-12-03T19:04:58.6970000'],
      }),
    ),
    User: Schema.optionalKey(UserSchema),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: "File object's UUID",
        jsonSchemaExamples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
      }),
    ),
    FolderId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: "Folder relation object's UUID",
        jsonSchemaExamples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(input, key)),
  ),
)

export type FileObject = Schema.Schema.Type<typeof FileObjectSchema>

export const FilesSchema = Schema.Struct({
  TotalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  Page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  PerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
  ),
  Items: Schema.optionalKey(Schema.Array(FileObjectSchema)),
})

export type Files = Schema.Schema.Type<typeof FilesSchema>

export const UploadObjectSchema = Schema.Struct({
  body: Schema.String,
  name: Schema.String.annotate({ description: 'exact name of the file you are uploading' }),
  filename: Schema.String,
  mimeType: Schema.optionalKey(Schema.String),
})

export type UploadObject = Schema.Schema.Type<typeof UploadObjectSchema>

export const FolderSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the folder',
        jsonSchemaExamples: ['assets'],
      }),
    ),
    FileCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of files in the folder',
        jsonSchemaExamples: [5],
      }),
    ),
    Email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        jsonSchemaExamples: ['foo@bar.com'],
      }),
    ),
    IsInbox: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        jsonSchemaExamples: [true],
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero unique identifier for a folder  Files',
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['name'].every((key) => Object.hasOwn(input, key))))

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const FoldersSchema = Schema.Struct({
  Folders: Schema.optionalKey(Schema.Array(FolderSchema)),
})

export type Folders = Schema.Schema.Type<typeof FoldersSchema>

export const ObjectGroupSchema = Schema.Literals([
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
]).annotate({
  description:
    'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
})

export type ObjectGroup = Schema.Schema.Type<typeof ObjectGroupSchema>

export const ObjectTypeSchema = Schema.Literals([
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
]).annotate({ description: 'The Object Type' })

export type ObjectType = Schema.Schema.Type<typeof ObjectTypeSchema>

export const AssociationSchema = Schema.Struct({
  SendWithObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
      jsonSchemaExamples: [true],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
      jsonSchemaExamples: ['Test.pdf'],
    }),
  ),
  Size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
      jsonSchemaExamples: [12357],
    }),
  ),
  CreatedDateUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
      jsonSchemaExamples: ['2020-12-10T01:22:00.0000000'],
    }),
  ),
  AssociationDateUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
      jsonSchemaExamples: ['2020-12-10T01:22:00.0000000'],
    }),
  ),
  FileId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier of the file',
    }),
  ),
  ObjectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
    }),
  ),
  ObjectGroup: Schema.optionalKey(ObjectGroupSchema),
  ObjectType: Schema.optionalKey(ObjectTypeSchema),
})

export type Association = Schema.Schema.Type<typeof AssociationSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const IdempotencyKeyParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      sort: Schema.optionalKey(
        Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
          jsonSchemaExamples: ['CreatedDateUTC'],
        }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FilesSchema),
})

export const postFilesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(UploadObjectSchema),
  response: Schema.toStandardSchemaV1(FileObjectSchema),
})

export const getFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FileObjectSchema),
})

export const putFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FileObjectSchema),
  response: Schema.toStandardSchemaV1(FileObjectSchema),
})

export const deleteFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const postFilesFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FolderId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(UploadObjectSchema),
  response: Schema.toStandardSchemaV1(FileObjectSchema),
})

export const getFilesFileIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getFilesFileIdAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)),
})

export const postFilesFileIdAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssociationSchema),
  response: Schema.toStandardSchemaV1(AssociationSchema),
})

export const deleteFilesFileIdAssociationsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FileId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      ObjectId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getAssociationsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ObjectId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
          .annotate({ jsonSchemaExamples: [50] }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      sort: Schema.Literals(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('CreatedDateUtc')))
        .annotate({ jsonSchemaExamples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
      direction: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({
          jsonSchemaExamples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)),
})

export const getAssociationsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ObjectIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'],
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
      ],
    }),
  ),
})

export const getFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
          jsonSchemaExamples: ['CreatedDateUTC DESC'],
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const postFoldersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FolderSchema),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const getFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FolderId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const putFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FolderId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FolderSchema),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FolderId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getInboxHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FolderSchema),
})
