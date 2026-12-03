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

export const UserSchema = Type.Object(
  {
    Id: Type.String({
      format: 'uuid',
      description: 'Xero identifier',
      examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
    }),
    Name: Type.Optional(
      Type.String({
        description: 'Key is Name, but returns Email address of user who created the file',
        examples: ['john.smith@mail.com'],
      }),
    ),
    FirstName: Type.Optional(
      Type.String({ description: 'First name of user', examples: ['John'] }),
    ),
    LastName: Type.Optional(Type.String({ description: 'Last name of user', examples: ['Smith'] })),
    FullName: Type.Optional(Type.String({ description: 'Last name of user', examples: ['Smith'] })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const FileObjectSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'File Name', examples: ['File2.jpg'] })),
    MimeType: Type.Optional(
      Type.String({
        description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
        examples: ['image/jpeg'],
      }),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Numeric value in bytes', examples: [3615] })),
    CreatedDateUtc: Type.Optional(
      Type.String({
        description: 'Created date in UTC',
        examples: ['2020-12-03T19:04:58.6970000'],
      }),
    ),
    UpdatedDateUtc: Type.Optional(
      Type.String({
        description: 'Updated date in UTC',
        examples: ['2020-12-03T19:04:58.6970000'],
      }),
    ),
    User: Type.Optional(UserSchema),
    Id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "File object's UUID",
        examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
      }),
    ),
    FolderId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "Folder relation object's UUID",
        examples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'],
      }),
    ),
    id: Type.Unknown(),
    name: Type.Unknown(),
    manufacturer: Type.Unknown(),
    releaseDate: Type.Unknown(),
  },
  { ref: 'FileObject' },
)

export type FileObject = Static<typeof FileObjectSchema>

export const FilesSchema = Type.Object(
  {
    TotalCount: Type.Optional(Type.Integer({ examples: [2] })),
    Page: Type.Optional(Type.Integer({ examples: [1] })),
    PerPage: Type.Optional(Type.Integer({ examples: [50] })),
    Items: Type.Optional(Type.Array(FileObjectSchema)),
  },
  { ref: 'Files' },
)

export type Files = Static<typeof FilesSchema>

export const UploadObjectSchema = Type.Object(
  {
    body: Type.String(),
    name: Type.String({ description: 'exact name of the file you are uploading' }),
    filename: Type.String(),
    mimeType: Type.Optional(Type.String()),
  },
  { ref: 'UploadObject' },
)

export type UploadObject = Static<typeof UploadObjectSchema>

export const FolderSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({ description: 'The name of the folder', examples: ['assets'] }),
    ),
    FileCount: Type.Optional(
      Type.Integer({ description: 'The number of files in the folder', examples: [5] }),
    ),
    Email: Type.Optional(
      Type.String({
        description:
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        examples: ['foo@bar.com'],
      }),
    ),
    IsInbox: Type.Optional(
      Type.Boolean({
        description:
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        examples: [true],
      }),
    ),
    Id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for a folder  Files',
        examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    ),
    name: Type.Unknown(),
  },
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const FoldersSchema = Type.Object(
  { Folders: Type.Optional(Type.Array(FolderSchema)) },
  { ref: 'Folders' },
)

export type Folders = Static<typeof FoldersSchema>

export const ObjectGroupSchema = Type.Union(
  [
    Type.Literal('Account'),
    Type.Literal('BankTransaction'),
    Type.Literal('Contact'),
    Type.Literal('CreditNote'),
    Type.Literal('Invoice'),
    Type.Literal('Item'),
    Type.Literal('ManualJournal'),
    Type.Literal('Overpayment'),
    Type.Literal('Payment'),
    Type.Literal('Prepayment'),
    Type.Literal('Quote'),
    Type.Literal('Receipt'),
  ],
  {
    ref: 'ObjectGroup',
    description:
      'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
  },
)

export type ObjectGroup = Static<typeof ObjectGroupSchema>

export const ObjectTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Accpay'),
    Type.Literal('AccPayCredit'),
    Type.Literal('AccPayPayment'),
    Type.Literal('AccRec'),
    Type.Literal('AccRecCredit'),
    Type.Literal('AccRecPayment'),
    Type.Literal('Adjustment'),
    Type.Literal('ApCreditPayment'),
    Type.Literal('ApOverPayment'),
    Type.Literal('ApOverPaymentPayment'),
    Type.Literal('ApOverPaymentSourcePayment'),
    Type.Literal('ApPrepayment'),
    Type.Literal('ApPrepaymentPayment'),
    Type.Literal('ApPrepaymentSourcePayment'),
    Type.Literal('ArCreditPayment'),
    Type.Literal('ArOverPayment'),
    Type.Literal('ArOverpaymentPayment'),
    Type.Literal('ArOverpaymentSourcePayment'),
    Type.Literal('ArPrepayment'),
    Type.Literal('ArPrepaymentPayment'),
    Type.Literal('ArPrepaymentSourcePayment'),
    Type.Literal('CashPaid'),
    Type.Literal('CashRec'),
    Type.Literal('ExpPayment'),
    Type.Literal('ManJournal'),
    Type.Literal('PurchaseOrder'),
    Type.Literal('Receipt'),
    Type.Literal('Transfer'),
    Type.Literal('Account'),
    Type.Literal('Contact'),
    Type.Literal('Business'),
    Type.Literal('Employee'),
    Type.Literal('Person'),
    Type.Literal('User'),
    Type.Literal('Org'),
    Type.Literal('FixedAsset'),
    Type.Literal('PayRun'),
    Type.Literal('PriceListItem'),
    Type.Literal('Bank'),
    Type.Literal('Current'),
    Type.Literal('Equity'),
    Type.Literal('Expense'),
    Type.Literal('Fixed'),
    Type.Literal('Liability'),
    Type.Literal('Prepayment'),
    Type.Literal('Revenue'),
    Type.Literal('Sales'),
    Type.Literal('Overheads'),
    Type.Literal('Depreciatn'),
    Type.Literal('OtherIncome'),
    Type.Literal('DirectCosts'),
    Type.Literal('Currliab'),
    Type.Literal('Termliab'),
    Type.Literal('NonCurrent'),
    Type.Literal('SalesQuote'),
  ],
  { ref: 'ObjectType', description: 'The Object Type' },
)

export type ObjectType = Static<typeof ObjectTypeSchema>

export const AssociationSchema = Type.Object(
  {
    SendWithObject: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: [true],
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description:
          'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['Test.pdf'],
      }),
    ),
    Size: Type.Optional(
      Type.Integer({
        description:
          'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: [12357],
      }),
    ),
    CreatedDateUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['2020-12-10T01:22:00.0000000'],
      }),
    ),
    AssociationDateUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['2020-12-10T01:22:00.0000000'],
      }),
    ),
    FileId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique identifier of the file' }),
    ),
    ObjectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
      }),
    ),
    ObjectGroup: Type.Optional(ObjectGroupSchema),
    ObjectType: Type.Optional(ObjectTypeSchema),
  },
  { ref: 'Association' },
)

export type Association = Static<typeof AssociationSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
