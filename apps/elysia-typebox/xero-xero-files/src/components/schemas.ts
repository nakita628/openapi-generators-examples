import { t } from 'elysia'

export const UserSchema = t.Object({
  Id: t.String({
    format: 'uuid',
    example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    description: 'Xero identifier',
  }),
  Name: t.Optional(
    t.String({
      example: 'john.smith@mail.com',
      description: 'Key is Name, but returns Email address of user who created the file',
    }),
  ),
  FirstName: t.Optional(t.String({ example: 'John', description: 'First name of user' })),
  LastName: t.Optional(t.String({ example: 'Smith', description: 'Last name of user' })),
  FullName: t.Optional(t.String({ example: 'Smith', description: 'Last name of user' })),
})

export const FileObjectSchema = t.Object({
  Name: t.Optional(t.String({ example: 'File2.jpg', description: 'File Name' })),
  MimeType: t.Optional(
    t.String({
      example: 'image/jpeg',
      description: 'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
    }),
  ),
  Size: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3615, description: 'Numeric value in bytes' }),
  ),
  CreatedDateUtc: t.Optional(
    t.String({ example: '2020-12-03T19:04:58.6970000', description: 'Created date in UTC' }),
  ),
  UpdatedDateUtc: t.Optional(
    t.String({ example: '2020-12-03T19:04:58.6970000', description: 'Updated date in UTC' }),
  ),
  User: t.Optional(UserSchema),
  Id: t.Optional(
    t.String({
      format: 'uuid',
      example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
      description: "File object's UUID",
    }),
  ),
  FolderId: t.Optional(
    t.String({
      format: 'uuid',
      example: '0f8ccf21-7267-4268-9167-a1e2c40c84c8',
      description: "Folder relation object's UUID",
    }),
  ),
})

export const FilesSchema = t.Object({
  TotalCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  Page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  PerPage: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50 })),
  Items: t.Optional(t.Array(FileObjectSchema)),
})

export const UploadObjectSchema = t.Object({
  body: t.String({ format: 'byte' }),
  name: t.String({ description: 'exact name of the file you are uploading' }),
  filename: t.String(),
  mimeType: t.Optional(t.String()),
})

export const FolderSchema = t.Object({
  Name: t.Optional(t.String({ example: 'assets', description: 'The name of the folder' })),
  FileCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The number of files in the folder',
    }),
  ),
  Email: t.Optional(
    t.String({
      example: 'foo@bar.com',
      description:
        'The email address used to email files to the inbox. Only the inbox will have this element.',
    }),
  ),
  IsInbox: t.Optional(
    t.Boolean({
      example: true,
      description:
        'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
    }),
  ),
  Id: t.Optional(
    t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
      description: 'Xero unique identifier for a folder  Files',
    }),
  ),
})

export const FoldersSchema = t.Object({ Folders: t.Optional(t.Array(FolderSchema)) })

export const ObjectGroupSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The Object Group that the object is in. These roughly correlate to the endpoints that can be used to retrieve the object via the core accounting API.',
    default: undefined,
  },
)

export const ObjectTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The Object Type', default: undefined },
)

export const AssociationSchema = t.Object({
  SendWithObject: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
    }),
  ),
  Name: t.Optional(
    t.String({
      example: 'Test.pdf',
      description:
        'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
    }),
  ),
  Size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12357,
      description:
        'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
    }),
  ),
  CreatedDateUtc: t.Optional(
    t.Date({
      example: '2020-12-10T01:22:00.0000000',
      description:
        'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
    }),
  ),
  AssociationDateUtc: t.Optional(
    t.Date({
      example: '2020-12-10T01:22:00.0000000',
      description:
        'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
    }),
  ),
  FileId: t.Optional(
    t.String({ format: 'uuid', description: 'The unique identifier of the file' }),
  ),
  ObjectId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
    }),
  ),
  ObjectGroup: t.Optional(ObjectGroupSchema),
  ObjectType: t.Optional(ObjectTypeSchema),
})
