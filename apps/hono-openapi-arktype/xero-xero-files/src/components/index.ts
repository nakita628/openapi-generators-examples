import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserSchema = type({
  Id: type('string.uuid').describe('Xero identifier'),
  'Name?': type('string').describe(
    'Key is Name, but returns Email address of user who created the file',
  ),
  'FirstName?': type('string').describe('First name of user'),
  'LastName?': type('string').describe('Last name of user'),
  'FullName?': type('string').describe('Last name of user'),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const FileObjectSchema = type({
  'Name?': type('string').describe('File Name'),
  'MimeType?': type('string').describe(
    'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
  ),
  'Size?': type('number.integer').describe('Numeric value in bytes'),
  'CreatedDateUtc?': type('string').describe('Created date in UTC'),
  'UpdatedDateUtc?': type('string').describe('Updated date in UTC'),
  'User?': UserSchema,
  'Id?': type('string.uuid').describe("File object's UUID"),
  'FolderId?': type('string.uuid').describe("Folder relation object's UUID"),
  id: 'unknown',
  name: 'unknown',
  manufacturer: 'unknown',
  releaseDate: 'unknown',
}).configure({ ref: 'FileObject' })

export type FileObject = typeof FileObjectSchema.infer

export const FilesSchema = type({
  'TotalCount?': 'number.integer',
  'Page?': 'number.integer',
  'PerPage?': 'number.integer',
  'Items?': type(FileObjectSchema).array(),
}).configure({ ref: 'Files' })

export type Files = typeof FilesSchema.infer

export const UploadObjectSchema = type({
  body: 'string',
  name: type('string').describe('exact name of the file you are uploading'),
  filename: 'string',
  'mimeType?': 'string',
}).configure({ ref: 'UploadObject' })

export type UploadObject = typeof UploadObjectSchema.infer

export const FolderSchema = type({
  'Name?': type('string').describe('The name of the folder'),
  'FileCount?': type('number.integer').describe('The number of files in the folder'),
  'Email?': type('string').describe(
    'The email address used to email files to the inbox. Only the inbox will have this element.',
  ),
  'IsInbox?': type('boolean').describe(
    'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
  ),
  'Id?': type('string.uuid').describe('Xero unique identifier for a folder  Files'),
  name: 'unknown',
}).configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const FoldersSchema = type({ 'Folders?': type(FolderSchema).array() }).configure({
  ref: 'Folders',
})

export type Folders = typeof FoldersSchema.infer

export const ObjectGroupSchema = type(
  "'Account' | 'BankTransaction' | 'Contact' | 'CreditNote' | 'Invoice' | 'Item' | 'ManualJournal' | 'Overpayment' | 'Payment' | 'Prepayment' | 'Quote' | 'Receipt'",
)
  .describe(
    'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
  )
  .configure({ ref: 'ObjectGroup' })

export type ObjectGroup = typeof ObjectGroupSchema.infer

export const ObjectTypeSchema = type
  .enumerated(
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
  )
  .describe('The Object Type')
  .configure({ ref: 'ObjectType' })

export type ObjectType = typeof ObjectTypeSchema.infer

export const AssociationSchema = type({
  'SendWithObject?': type('boolean').describe(
    'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
  ),
  'Name?': type('string').describe(
    'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
  ),
  'Size?': type('number.integer').describe(
    'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
  ),
  'CreatedDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
  ),
  'AssociationDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
  ),
  'FileId?': type('string.uuid').describe('The unique identifier of the file'),
  'ObjectId?': type('string.uuid').describe(
    'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
  ),
  'ObjectGroup?': ObjectGroupSchema,
  'ObjectType?': ObjectTypeSchema,
}).configure({ ref: 'Association' })

export type Association = typeof AssociationSchema.infer

export const RequiredHeaderParamsSchema = resolver(type('string'))
export const IdempotencyKeyParamsSchema = resolver(type('string'))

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
