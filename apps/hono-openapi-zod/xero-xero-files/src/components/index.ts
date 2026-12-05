import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UserSchema = z
  .object({
    Id: z
      .uuid()
      .meta({ description: 'Xero identifier', examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    Name: z
      .string()
      .meta({
        description: 'Key is Name, but returns Email address of user who created the file',
        examples: ['john.smith@mail.com'],
      })
      .exactOptional(),
    FirstName: z
      .string()
      .meta({ description: 'First name of user', examples: ['John'] })
      .exactOptional(),
    LastName: z
      .string()
      .meta({ description: 'Last name of user', examples: ['Smith'] })
      .exactOptional(),
    FullName: z
      .string()
      .meta({ description: 'Last name of user', examples: ['Smith'] })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const FileObjectSchema = z
  .looseObject({
    Name: z
      .string()
      .meta({ description: 'File Name', examples: ['File2.jpg'] })
      .exactOptional(),
    MimeType: z
      .string()
      .meta({
        description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
        examples: ['image/jpeg'],
      })
      .exactOptional(),
    Size: z
      .int()
      .meta({ description: 'Numeric value in bytes', examples: [3615] })
      .exactOptional(),
    CreatedDateUtc: z
      .string()
      .meta({ description: 'Created date in UTC', examples: ['2020-12-03T19:04:58.6970000'] })
      .exactOptional(),
    UpdatedDateUtc: z
      .string()
      .meta({ description: 'Updated date in UTC', examples: ['2020-12-03T19:04:58.6970000'] })
      .exactOptional(),
    User: UserSchema.exactOptional(),
    Id: z
      .uuid()
      .meta({
        description: "File object's UUID",
        examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
      })
      .exactOptional(),
    FolderId: z
      .uuid()
      .meta({
        description: "Folder relation object's UUID",
        examples: ['0f8ccf21-7267-4268-9167-a1e2c40c84c8'],
      })
      .exactOptional(),
  })
  .refine((val) =>
    ['id', 'name', 'manufacturer', 'releaseDate'].every((key) => Object.hasOwn(val, key)),
  )
  .meta({ ref: 'FileObject' })

export type FileObject = z.infer<typeof FileObjectSchema>

export const FilesSchema = z
  .object({
    TotalCount: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    Page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    PerPage: z
      .int()
      .meta({ examples: [50] })
      .exactOptional(),
    Items: z.array(FileObjectSchema).exactOptional(),
  })
  .meta({ ref: 'Files' })

export type Files = z.infer<typeof FilesSchema>

export const UploadObjectSchema = z
  .object({
    body: z.string(),
    name: z.string().meta({ description: 'exact name of the file you are uploading' }),
    filename: z.string(),
    mimeType: z.string().exactOptional(),
  })
  .meta({ ref: 'UploadObject' })

export type UploadObject = z.infer<typeof UploadObjectSchema>

export const FolderSchema = z
  .looseObject({
    Name: z
      .string()
      .meta({ description: 'The name of the folder', examples: ['assets'] })
      .exactOptional(),
    FileCount: z
      .int()
      .meta({ description: 'The number of files in the folder', examples: [5] })
      .exactOptional(),
    Email: z
      .string()
      .meta({
        description:
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        examples: ['foo@bar.com'],
      })
      .exactOptional(),
    IsInbox: z
      .boolean()
      .meta({
        description:
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        examples: [true],
      })
      .exactOptional(),
    Id: z
      .uuid()
      .meta({
        description: 'Xero unique identifier for a folder  Files',
        examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      })
      .exactOptional(),
  })
  .refine((val) => ['name'].every((key) => Object.hasOwn(val, key)))
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const FoldersSchema = z
  .object({ Folders: z.array(FolderSchema).exactOptional() })
  .meta({ ref: 'Folders' })

export type Folders = z.infer<typeof FoldersSchema>

export const ObjectGroupSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
  })
  .meta({ ref: 'ObjectGroup' })

export type ObjectGroup = z.infer<typeof ObjectGroupSchema>

export const ObjectTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The Object Type' })
  .meta({ ref: 'ObjectType' })

export type ObjectType = z.infer<typeof ObjectTypeSchema>

export const AssociationSchema = z
  .object({
    SendWithObject: z
      .boolean()
      .meta({
        description:
          'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: [true],
      })
      .exactOptional(),
    Name: z
      .string()
      .meta({
        description:
          'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['Test.pdf'],
      })
      .exactOptional(),
    Size: z
      .int()
      .meta({
        description:
          'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: [12357],
      })
      .exactOptional(),
    CreatedDateUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['2020-12-10T01:22:00.0000000'],
      })
      .exactOptional(),
    AssociationDateUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        examples: ['2020-12-10T01:22:00.0000000'],
      })
      .exactOptional(),
    FileId: z.uuid().meta({ description: 'The unique identifier of the file' }).exactOptional(),
    ObjectId: z
      .uuid()
      .meta({
        description:
          'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
      })
      .exactOptional(),
    ObjectGroup: ObjectGroupSchema.exactOptional(),
    ObjectType: ObjectTypeSchema.exactOptional(),
  })
  .meta({ ref: 'Association' })

export type Association = z.infer<typeof AssociationSchema>

export const RequiredHeaderParamsSchema = resolver(z.string())
export const IdempotencyKeyParamsSchema = resolver(z.string())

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
