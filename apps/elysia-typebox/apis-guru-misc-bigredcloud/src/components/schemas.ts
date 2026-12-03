import { t } from 'elysia'

export const AcEntryDtoSchema = t.Object({
  accountCode: t.Optional(t.String()),
  analysisCategoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const AccountDtoSchema = t.Object({
  accountGroup: t.Optional(t.String()),
  accountType: t.Optional(t.String()),
  code: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AccountTranDtoSchema = t.Object({
  bookTranId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bookTransactionReference: t.Optional(t.String()),
  bookTypeDesc: t.Optional(t.String()),
  credit: t.Optional(t.Number({ format: 'double' })),
  debit: t.Optional(t.Number({ format: 'double' })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  procDate: t.Optional(t.Date()),
})

export const AcudfValueDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userDefinedFieldId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value: t.Optional(t.String()),
})

export const AnalysisCategoryDtoSchema = t.Object({
  accountCode: t.Optional(t.String()),
  accountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  categoryTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  orderIndex: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const BankAccountDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    accountName: t.Optional(t.String()),
    accountNumber: t.Optional(t.String()),
    address: t.Optional(t.Array(t.String())),
    bankFeedSource: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    businessIdentifierCodes: t.Optional(t.String()),
    categoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    creditorScheme: t.Optional(t.String()),
    details: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    internationalBankAccountNumber: t.Optional(t.String()),
    isDefaultBank: t.Optional(t.Boolean()),
    lastChq: t.Optional(t.String()),
    nominalAcCode: t.Optional(t.String()),
    oBalance: t.Optional(t.Number({ format: 'double' })),
    sortCode: t.Optional(t.String()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
  },
  {
    example: {
      acCode: 'B1',
      accountName: '',
      accountNumber: '83700896',
      address: ['Address Line 1', 'Address Line 2'],
      bankFeedSource: 0,
      businessIdentifierCodes: 'AIBKIE2D',
      categoryId: 41704,
      creditorScheme: 'XXXX',
      details: 'Bank_1',
      id: 1,
      internationalBankAccountNumber: 'IE67 BOFI 9027 0925 7277 59',
      isDefaultBank: false,
      lastChq: '000005',
      nominalAcCode: 'B101',
      oBalance: 0,
      sortCode: '900284',
      timestamp: 'QUFBQUFBQUFDcXc9',
    },
  },
)

export const BankAccountQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  accountName: t.Optional(t.String()),
  accountNumber: t.Optional(t.String()),
  address: t.Optional(t.Array(t.String())),
  bankFeedSource: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  businessIdentifierCodes: t.Optional(t.String()),
  categoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  creditorScheme: t.Optional(t.String()),
  details: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  internationalBankAccountNumber: t.Optional(t.String()),
  isDefaultBank: t.Optional(t.Boolean()),
  lastChq: t.Optional(t.String()),
  nominalAcCode: t.Optional(t.String()),
  sortCode: t.Optional(t.String()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
})

export const BatchItemBankAccountDtoSchema = t.Object(
  {
    item: t.Optional(BankAccountDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acCode: 'B1',
        accountName: '',
        accountNumber: '83700896',
        address: ['Address Line 1', 'Address Line 2'],
        bankFeedSource: 0,
        businessIdentifierCodes: 'AIBKIE2D',
        categoryId: 41704,
        creditorScheme: 'XXXX',
        details: 'Bank_111111111111111111',
        id: 1,
        internationalBankAccountNumber: 'IE67 BOFI 9027 0925 7277 59',
        isDefaultBank: false,
        lastChq: '000005',
        nominalAcCode: 'B101',
        oBalance: 0,
        sortCode: '900284',
        timestamp: 'QUFBQUFBQUFDcXc9',
      },
      opCode: 1,
    },
  },
)

export const CashPaymentDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
    bankAccountCode: t.Optional(t.String()),
    bankAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    detailCollection: t.Optional(t.Array(t.String())),
    discount: t.Optional(t.Number({ format: 'double' })),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ledger: t.Optional(t.Number({ format: 'double' })),
    lodgement: t.Optional(t.Number({ format: 'double' })),
    note: t.Optional(t.String()),
    plaidTransactionId: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
  },
  {
    example: {
      acEntries: [
        {
          accountCode: 'CP01',
          analysisCategoryId: 10433,
          description: 'Cash Pay 01',
          id: 62741,
          value: 200,
        },
      ],
      bankAccountCode: 'BAK2',
      bankAccountId: 11111,
      bookTranTypeId: 2,
      customFields: [],
      detailCollection: ['test'],
      discount: 0,
      entryDate: '2017-07-01T00:00:00',
      id: 12345,
      ledger: 100,
      lodgement: 0,
      note: 'Supplier 1',
      procDate: '2017-07-26T00:00:00',
      supplierId: 70599,
      timestamp: '+/0HcBIe2wg=',
      total: 100,
    },
  },
)

export const BatchItemCashPaymentDtoSchema = t.Object(
  {
    item: t.Optional(CashPaymentDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acEntries: [
          {
            accountCode: 'CP01',
            analysisCategoryId: 10433,
            description: 'Cash Pay 01',
            id: 62741,
            value: 200,
          },
        ],
        bankAccountCode: 'BAK2',
        bankAccountId: 11111,
        bookTranTypeId: 2,
        customFields: [],
        detailCollection: ['test'],
        discount: 0,
        entryDate: '2017-07-01T00:00:00',
        id: 12345,
        ledger: 100,
        lodgement: 0,
        note: 'Supplier 1',
        procDate: '2017-07-26T00:00:00',
        supplierId: 70599,
        timestamp: 'XmAKcBIe2wg=',
        total: 100,
      },
      opCode: 1,
    },
  },
)

export const VatEntryDtoSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'double' })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  percentage: t.Optional(t.Number({ format: 'double' })),
  vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CashReceiptDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    detailCollection: t.Optional(t.Array(t.String())),
    discount: t.Optional(t.Number({ format: 'double' })),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ledger: t.Optional(t.Number({ format: 'double' })),
    note: t.Optional(t.String()),
    plaidTransactionId: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    unallocated: t.Optional(t.Number({ format: 'double' })),
    vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
    vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      acEntries: [
        { accountCode: '000', analysisCategoryId: 1, description: 'AnCat1', id: 1, value: 30 },
      ],
      bookTranTypeId: 1,
      customFields: [{ description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' }],
      detailCollection: ['det_1', 'det_2', 'det_3'],
      discount: 0,
      entryDate: '2011-01-01T00:00:00',
      id: 1,
      ledger: 0,
      note: 'note1',
      procDate: '2011-01-05T00:00:00',
      timestamp: '0OkTcBIe2wg=',
      total: 50,
      unallocated: 0,
      vatEntries: [{ amount: 50, id: 1, percentage: 15, vatRateId: 1 }],
    },
  },
)

export const BatchItemCashReceiptDtoSchema = t.Object(
  {
    item: t.Optional(CashReceiptDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acEntries: [
          { accountCode: '000', analysisCategoryId: 1, description: 'AnCat1', id: 1, value: 30 },
        ],
        bookTranTypeId: 1,
        customFields: [{ description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' }],
        detailCollection: ['det_1', 'det_2', 'det_3'],
        discount: 0,
        entryDate: '2011-01-01T00:00:00',
        id: 1,
        ledger: 0,
        note: 'note1',
        procDate: '2011-01-05T00:00:00',
        timestamp: 'I0wWcBIe2wg=',
        total: 50,
        unallocated: 0,
        vatEntries: [{ amount: 50, id: 1, percentage: 15, vatRateId: 1 }],
      },
      opCode: 1,
    },
  },
)

export const EFTBankDtoSchema = t.Object({
  branch: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  sortCode: t.Optional(t.String()),
})

export const OwnerOpeningBalanceInPeriodsDtoSchema = t.Object({
  currentMonth: t.Optional(t.Number({ format: 'double' })),
  oneMonthOld: t.Optional(t.Number({ format: 'double' })),
  threeMonthsOld: t.Optional(t.Number({ format: 'double' })),
  twoMonthsOld: t.Optional(t.Number({ format: 'double' })),
})

export const OwnerOpeningBalanceVatEntryDtoSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'double' })),
  vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const OwnerOpeningBalanceDtoSchema = t.Object({
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isChanged: t.Optional(t.Boolean()),
  procDate: t.Optional(t.Date()),
  reference: t.Optional(t.String()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatEntries: t.Optional(t.Array(OwnerOpeningBalanceVatEntryDtoSchema)),
})

export const CustomerDtoSchema = t.Object(
  {
    accountName: t.Optional(t.String()),
    accountNumber: t.Optional(t.String()),
    additionalEmails: t.Optional(t.Array(t.String())),
    address: t.Optional(t.Array(t.String())),
    authCode: t.Optional(t.String()),
    bank: t.Optional(EFTBankDtoSchema),
    businessIdentifierCode: t.Optional(t.String()),
    code: t.Optional(t.String()),
    contact: t.Optional(t.String()),
    delivery: t.Optional(t.Array(t.String())),
    eFTReference: t.Optional(t.String()),
    email: t.Optional(t.String()),
    fax: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    internationalBankAccountNumber: t.Optional(t.String()),
    ledgerBalance: t.Optional(t.Number({ format: 'double' })),
    mobile: t.Optional(t.String()),
    name: t.Optional(t.String()),
    openingBalance: t.Optional(OwnerOpeningBalanceInPeriodsDtoSchema),
    openingBalances: t.Optional(t.Array(OwnerOpeningBalanceDtoSchema)),
    ourCode: t.Optional(t.String()),
    ownerTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    phone: t.Optional(t.String()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vatReg: t.Optional(t.String()),
    vatType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      accountName: '',
      accountNumber: '12345678',
      additionalEmails: ['email2@example.com', 'email3@example.com'],
      address: ['Address Line 1', 'Address Line 2'],
      authCode: 'VATEXCODE222',
      bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
      businessIdentifierCode: 'AIBI02',
      code: '12345678',
      contact: 'John Smith',
      delivery: ['Delivery 1', 'Delivery 2'],
      eFTReference: 'Reference',
      email: 'customer@email.com',
      fax: '1234567890',
      id: 10589,
      internationalBankAccountNumber: '1233432532',
      mobile: '1234567890',
      name: 'Customer Name 1',
      ourCode: 'OURCODE111',
      ownerTypeId: 1,
      phone: '1234596970',
      timestamp: 'GF8pcBIe2wg=',
      vatAnalysisTypeId: 1,
      vatReg: 'VATCODE0001',
      vatType: 2,
    },
  },
)

export const BatchItemCustomerDtoSchema = t.Object(
  {
    item: t.Optional(CustomerDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        accountName: '',
        accountNumber: '12345678',
        additionalEmails: ['email2@example.com', 'email3@example.com'],
        address: ['Address Line 1', 'Address Line 2'],
        authCode: 'VATEXCODE222',
        bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
        businessIdentifierCode: 'AIBI02',
        code: '12345678',
        contact: 'John Smith',
        delivery: ['Delivery 1', 'Delivery 2'],
        eFTReference: 'Reference',
        email: 'customer@email.com',
        fax: '1234567890',
        id: 10589,
        internationalBankAccountNumber: '1233432532',
        mobile: '1234567890',
        name: 'Customer Name 1',
        ourCode: 'OURCODE111',
        ownerTypeId: 1,
        phone: '1234596970',
        timestamp: 'b8ErcBIe2wg=',
        vatAnalysisTypeId: 1,
        vatReg: 'VATCODE0001',
        vatType: 2,
      },
      opCode: 1,
    },
  },
)

export const PaymentDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
    bankAccountCode: t.Optional(t.String()),
    bankAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    detailCollection: t.Optional(t.Array(t.String())),
    discount: t.Optional(t.Number({ format: 'double' })),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    note: t.Optional(t.String()),
    plaidTransactionId: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    reference: t.Optional(t.String()),
    supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    transferBankCode: t.Optional(t.String()),
    transferBankId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    unallocated: t.Optional(t.Number({ format: 'double' })),
  },
  {
    example: {
      acCode: 'C1',
      acEntries: [],
      bankAccountCode: 'B1',
      bankAccountId: 1,
      bookTranTypeId: 3,
      customFields: [
        { description: 'F1', id: 1, userDefinedFieldId: 1, value: 'f1' },
        { description: 'F2', id: 2, userDefinedFieldId: 2, value: 'f2' },
      ],
      detailCollection: ['d1', 'd2'],
      discount: 2,
      entryDate: '2011-07-01T00:00:00',
      id: 2,
      note: '123',
      procDate: '2011-08-08T00:00:00',
      reference: '000002',
      supplierId: 2,
      timestamp: 'CcBKcBIe2wg=',
      total: 155,
      transferBankCode: '',
      transferBankId: 1,
      unallocated: 155,
    },
  },
)

export const BatchItemPaymentDtoSchema = t.Object(
  {
    item: t.Optional(PaymentDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acCode: 'C1',
        acEntries: [],
        bankAccountCode: 'B1',
        bankAccountId: 1,
        bookTranTypeId: 3,
        customFields: [
          { description: 'F1', id: 1, userDefinedFieldId: 1, value: 'f1' },
          { description: 'F2', id: 2, userDefinedFieldId: 2, value: 'f2' },
        ],
        detailCollection: ['d1', 'd2'],
        discount: 2,
        entryDate: '2011-07-01T00:00:00',
        id: 2,
        note: '123',
        procDate: '2011-08-08T00:00:00',
        reference: '000002',
        supplierId: 2,
        timestamp: 'CcBKcBIe2wg=',
        total: 155,
        transferBankCode: '',
        transferBankId: 1,
        unallocated: 155,
      },
      opCode: 1,
    },
  },
)

export const ProductDtoSchema = t.Object(
  {
    details: t.Optional(t.Array(t.String())),
    grossUnitPrice: t.Optional(t.Boolean()),
    hasDefaultVatRate: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    productTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stockCode: t.Optional(t.String()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    unitPrice: t.Optional(t.Number({ format: 'double' })),
    vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      details: ['det1', 'det2', 'det3'],
      grossUnitPrice: false,
      hasDefaultVatRate: false,
      id: 9,
      productTypeId: 0,
      stockCode: 'PRO1',
      timestamp: '6IRPcBIe2wg=',
      unitPrice: 100,
      vatAnalysisTypeId: 1,
    },
  },
)

export const BatchItemProductDtoSchema = t.Object(
  {
    item: t.Optional(ProductDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        details: ['det1', 'det2', 'det3'],
        grossUnitPrice: false,
        hasDefaultVatRate: false,
        id: 9,
        productTypeId: 0,
        stockCode: 'PRO1',
        timestamp: 'TudRcBIe2wg=',
        unitPrice: 100,
        vatAnalysisTypeId: 1,
      },
      opCode: 1,
    },
  },
)

export const PurchaseDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    detailCollection: t.Optional(t.Array(t.String())),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isDiscrepancyAccepted: t.Optional(t.Boolean()),
    netGoods: t.Optional(t.Number({ format: 'double' })),
    netServices: t.Optional(t.Number({ format: 'double' })),
    note: t.Optional(t.String()),
    postponedAccounting: t.Optional(t.Boolean()),
    procDate: t.Optional(t.Date()),
    reference: t.Optional(t.String()),
    supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    totalNet: t.Optional(t.Number({ format: 'double' })),
    totalVAT: t.Optional(t.Number({ format: 'double' })),
    unallocated: t.Optional(t.Number({ format: 'double' })),
    unpaid: t.Optional(t.Number({ format: 'double' })),
    vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
    vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      acCode: 'SUP3',
      acEntries: [
        {
          accountCode: 'PU03',
          analysisCategoryId: 10441,
          description: 'PUR 3',
          id: 12518,
          value: 90.91,
        },
      ],
      bookTranTypeId: 4,
      customFields: [],
      detailCollection: [],
      entryDate: '2016-06-01T00:00:00',
      id: 13380,
      isDiscrepancyAccepted: false,
      netGoods: 0,
      netServices: 0,
      note: 'Supplier 3',
      postponedAccounting: false,
      procDate: '2016-06-24T00:00:00',
      reference: '000001',
      supplierId: 10173,
      timestamp: 'eDVgcBIe2wg=',
      total: 100,
      totalNet: 90.91,
      totalVAT: 9.09,
      unallocated: 100,
      unpaid: 100,
      vatEntries: [{ amount: 90.91, id: 12267, percentage: 10, vatRateId: 10317 }],
      vatTypeId: 1,
    },
  },
)

export const BatchItemPurchaseDtoSchema = t.Object(
  {
    item: t.Optional(PurchaseDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acCode: 'SUP3',
        acEntries: [
          {
            accountCode: 'PU03',
            analysisCategoryId: 10441,
            description: 'PUR 3',
            id: 12518,
            value: 90.91,
          },
        ],
        bookTranTypeId: 4,
        customFields: [],
        detailCollection: [],
        entryDate: '2016-06-01T00:00:00',
        id: 13380,
        netGoods: 0,
        netServices: 0,
        note: 'Supplier 3',
        procDate: '2016-06-24T00:00:00',
        reference: '000001',
        supplierId: 10173,
        timestamp: 'eDVgcBIe2wg=',
        total: 100,
        totalNet: 90.91,
        totalVAT: 9.09,
        unallocated: 100,
        unpaid: 100,
        vatEntries: [{ amount: 90.91, id: 12267, percentage: 10, vatRateId: 10317 }],
        vatTypeId: 1,
      },
      opCode: 1,
    },
  },
)

export const QuoteAcEntriesDtoSchema = t.Object({
  accountCode: t.Optional(t.String()),
  analysisCategoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  companyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quoteProductTranId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const QuoteProductTransDtoSchema = t.Object({
  acEntries: t.Optional(t.Array(QuoteAcEntriesDtoSchema)),
  amount: t.Optional(t.Number({ format: 'double' })),
  companyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  percentage: t.Optional(t.Number({ format: 'double' })),
  productCode: t.Optional(t.String()),
  productId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quantity: t.Optional(t.Number({ format: 'double' })),
  tranNotes: t.Optional(t.Array(t.String())),
  unitPrice: t.Optional(t.Number({ format: 'double' })),
  vatAmount: t.Optional(t.Number({ format: 'double' })),
  vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const QuoteDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    closedDate: t.Optional(t.Date()),
    comments: t.Optional(t.String()),
    companyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    customerOwnerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customerOwnerName: t.Optional(t.String()),
    ddNumber: t.Optional(t.String()),
    deliveryList: t.Optional(t.String()),
    deliveryTo: t.Optional(t.Array(t.String())),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    layoutType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    note: t.Optional(t.String()),
    poNumber: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    productTrans: t.Optional(t.Array(QuoteProductTransDtoSchema)),
    reference: t.Optional(t.String()),
    saleInvoiceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    saleRepCode: t.Optional(t.String()),
    saleRepId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timeStamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    totalNet: t.Optional(t.Number({ format: 'double' })),
    totalVat: t.Optional(t.Number({ format: 'double' })),
    vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      comments: 'Sample',
      companyId: 40449,
      customerOwnerId: 70583,
      customerOwnerName: 'Customer 1',
      ddNumber: 'Sample',
      entryDate: '2017-01-01T00:00:00',
      id: 1,
      layoutType: 1,
      poNumber: 'Sample',
      procDate: '2017-01-05T00:00:00',
      productTrans: [
        {
          acEntries: [
            {
              accountCode: 'sample',
              analysisCategoryId: 40888,
              companyId: 40449,
              id: 1,
              quoteProductTranId: 40277,
              value: 100,
            },
          ],
          amount: 10,
          companyId: 40449,
          id: 40277,
          percentage: 0,
          productCode: 'PRO1',
          productId: 20107,
          quantity: 1,
          tranNotes: ['Product'],
          unitPrice: 100,
          vatAmount: 10,
          vatAnalysisTypeId: 0,
          vatRateId: 30657,
        },
      ],
      saleInvoiceId: 30044,
      saleRepId: 75783,
      timeStamp: '4OVwcBIe2wg=',
      total: 110,
      totalNet: 100,
      totalVat: 10,
      vatTypeId: 1,
    },
  },
)

export const BatchItemQuoteDtoSchema = t.Object(
  {
    item: t.Optional(QuoteDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        comments: 'Sample',
        companyId: 40449,
        customerOwnerId: 70583,
        customerOwnerName: 'Customer 1',
        ddNumber: 'Sample',
        entryDate: '2017-01-01T00:00:00',
        id: 1,
        layoutType: 1,
        poNumber: 'Sample',
        procDate: '2017-01-05T00:00:00',
        productTrans: [
          {
            acEntries: [
              {
                accountCode: 'sample',
                analysisCategoryId: 40888,
                companyId: 40449,
                id: 1,
                quoteProductTranId: 40277,
                value: 100,
              },
            ],
            amount: 10,
            companyId: 40449,
            id: 40277,
            percentage: 0,
            productCode: 'PRO1',
            productId: 20107,
            quantity: 1,
            tranNotes: ['Product'],
            unitPrice: 100,
            vatAmount: 10,
            vatAnalysisTypeId: 0,
            vatRateId: 30657,
          },
        ],
        reference: '000032',
        saleInvoiceId: 30044,
        saleRepId: 75783,
        timeStamp: 'koNucBIe2wg=',
        total: 110,
        totalNet: 100,
        totalVat: 10,
        vatTypeId: 1,
      },
      opCode: 1,
    },
  },
)

export const SaleRepsDtoSchema = t.Object(
  {
    code: t.Optional(t.String()),
    companyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    email: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    timeStamp: t.Optional(t.String({ format: 'byte' })),
  },
  {
    example: {
      code: 'SR0001',
      companyId: 123456,
      email: 'example@gmail.com',
      id: 1,
      name: 'Sales Rep 1',
      phone: '1234567890',
      timeStamp: '6RCQcBIe2wg=',
    },
  },
)

export const BatchItemSaleRepsDtoSchema = t.Object(
  {
    item: t.Optional(SaleRepsDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        code: 'SR0001',
        companyId: 123456,
        email: 'example@gmail.com',
        id: 1,
        name: 'Sales Rep 1',
        phone: '1234567890',
        timeStamp: '6RCQcBIe2wg=',
      },
      opCode: 1,
    },
  },
)

export const SalesEntryDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    detailCollection: t.Optional(t.Array(t.String())),
    details: t.Optional(t.String()),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    netGoods: t.Optional(t.Number({ format: 'double' })),
    netServices: t.Optional(t.Number({ format: 'double' })),
    note: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    reference: t.Optional(t.String()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    totalNet: t.Optional(t.Number({ format: 'double' })),
    totalVAT: t.Optional(t.Number({ format: 'double' })),
    unpaid: t.Optional(t.Number({ format: 'double' })),
    vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
    vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      acCode: 'code',
      acEntries: [
        {
          accountCode: 'SA01',
          analysisCategoryId: 40888,
          description: 'SAL 1',
          id: 73450,
          value: 636.36,
        },
      ],
      bookTranTypeId: 5,
      customFields: [
        { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
        { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
      ],
      customerId: 70583,
      detailCollection: [],
      details: 'detail_1',
      entryDate: '2011-01-01T00:00:00',
      id: 1,
      netGoods: 0,
      netServices: 0,
      note: 'Customer 1',
      procDate: '2011-01-01T00:00:00',
      reference: '000001',
      timestamp: 'wumIcBIe2wg=',
      total: 700,
      totalNet: 636.36,
      totalVAT: 63.64,
      unpaid: 0,
      vatEntries: [{ amount: 636.36, id: 63649, percentage: 10, vatRateId: 30657 }],
      vatTypeId: 1,
    },
  },
)

export const BatchItemSalesEntryDtoSchema = t.Object(
  {
    item: t.Optional(SalesEntryDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acCode: 'code',
        acEntries: [
          {
            accountCode: 'SA01',
            analysisCategoryId: 40888,
            description: 'SAL 1',
            id: 73450,
            value: 636.36,
          },
        ],
        bookTranTypeId: 5,
        customFields: [
          { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
          { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
        ],
        customerId: 70583,
        detailCollection: [],
        details: 'detail_1',
        entryDate: '2011-01-01T00:00:00',
        id: 1,
        netGoods: 0,
        netServices: 0,
        note: 'Customer 1',
        procDate: '2011-01-01T00:00:00',
        reference: '000001',
        timestamp: 'XUyLcBIe2wg=',
        total: 700,
        totalNet: 636.36,
        totalVAT: 63.64,
        unpaid: 0,
        vatEntries: [{ amount: 636.36, id: 63649, percentage: 10, vatRateId: 30657 }],
        vatTypeId: 1,
      },
      opCode: 1,
    },
  },
)

export const ProductTranDtoSchema = t.Object({
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  amount: t.Optional(t.Number({ format: 'double' })),
  amountNet: t.Number({ format: 'double' }),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  percentage: t.Optional(t.Number({ format: 'double' })),
  productCode: t.Optional(t.String()),
  productId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quantity: t.Optional(t.Number({ format: 'double' })),
  tranNotes: t.Optional(t.Array(t.String())),
  unitPrice: t.Optional(t.Number({ format: 'double' })),
  vat: t.Optional(t.Number({ format: 'double' })),
  vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SalesInvoiceCreditNoteDtoSchema = t.Object(
  {
    acCode: t.Optional(t.String()),
    bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
    customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    deliveryTo: t.Optional(t.Array(t.String())),
    details: t.Optional(t.String()),
    entryDate: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    loType: t.Optional(t.String()),
    netGoods: t.Optional(t.Number({ format: 'double' })),
    netServices: t.Optional(t.Number({ format: 'double' })),
    note: t.Optional(t.String()),
    ourReference: t.Optional(t.String()),
    procDate: t.Optional(t.Date()),
    productTrans: t.Optional(t.Array(ProductTranDtoSchema)),
    quoteId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    reference: t.Optional(t.String()),
    saleRepCode: t.Optional(t.String()),
    saleRepId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    total: t.Optional(t.Number({ format: 'double' })),
    totalNet: t.Optional(t.Number({ format: 'double' })),
    totalVAT: t.Optional(t.Number({ format: 'double' })),
    unpaid: t.Optional(t.Number({ format: 'double' })),
    vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    yourReference: t.Optional(t.String()),
  },
  {
    example: {
      acCode: 'CUS3',
      bookTranTypeId: 7,
      customFields: [
        { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
        { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
      ],
      customerId: 70585,
      deliveryTo: ['dt_1', 'dt_2'],
      details: 'detail_1',
      entryDate: '2016-06-01T00:00:00',
      id: 75813,
      loType: '1',
      note: 'Customer 3',
      ourReference: 'ddNumber_1',
      procDate: '2016-06-24T00:00:00',
      productTrans: [
        {
          acEntries: [
            {
              accountCode: 'SA02',
              analysisCategoryId: 40889,
              description: 'AnCat1',
              id: 73455,
              value: -200,
            },
          ],
          amount: -220,
          amountNet: -200,
          id: 51820,
          percentage: 10,
          productCode: 'PRO2',
          productId: 20108,
          quantity: -1,
          tranNotes: ['tn_1', 'tn_2'],
          unitPrice: 200,
          vat: -20,
          vatAnalysisTypeId: 0,
          vatRateId: 30657,
        },
      ],
      saleRepId: 33110,
      timestamp: 'oq6NcBIe2wg=',
      total: -220,
      totalNet: -200,
      totalVAT: -20,
      unpaid: -220,
      vatTypeId: 1,
      yourReference: 'poNumber_1',
    },
  },
)

export const BatchItemSalesInvoiceCreditNoteDtoSchema = t.Object(
  {
    item: t.Optional(SalesInvoiceCreditNoteDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        acCode: 'CUS3',
        bookTranTypeId: 7,
        customFields: [
          { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
          { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
        ],
        customerId: 70585,
        deliveryTo: ['dt_1', 'dt_2'],
        details: 'detail_1',
        entryDate: '2016-06-01T00:00:00',
        id: 75813,
        loType: '1',
        note: 'Customer 3',
        ourReference: 'ddNumber_1',
        procDate: '2016-06-24T00:00:00',
        productTrans: [
          {
            acEntries: [
              {
                accountCode: 'SA02',
                analysisCategoryId: 40889,
                description: 'AnCat1',
                id: 73455,
                value: -200,
              },
            ],
            amount: -220,
            amountNet: -200,
            id: 51820,
            percentage: 10,
            productCode: 'PRO2',
            productId: 20108,
            quantity: -1,
            tranNotes: ['tn_1', 'tn_2'],
            unitPrice: 200,
            vat: -20,
            vatAnalysisTypeId: 0,
            vatRateId: 30657,
          },
        ],
        reference: '000001',
        saleRepId: 33110,
        timestamp: 'oq6NcBIe2wg=',
        total: -220,
        totalNet: -200,
        totalVAT: -20,
        unpaid: -220,
        vatTypeId: 1,
        yourReference: 'poNumber_1',
      },
      opCode: 1,
    },
  },
)

export const SupplierDtoSchema = t.Object(
  {
    accountName: t.Optional(t.String()),
    accountNumber: t.Optional(t.String()),
    additionalEmails: t.Optional(t.Array(t.String())),
    address: t.Optional(t.Array(t.String())),
    authCode: t.Optional(t.String()),
    bank: t.Optional(EFTBankDtoSchema),
    businessIdentifierCode: t.Optional(t.String()),
    code: t.Optional(t.String()),
    contact: t.Optional(t.String()),
    eFTReference: t.Optional(t.String()),
    email: t.Optional(t.String()),
    fax: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    internationalBankAccountNumber: t.Optional(t.String()),
    ledgerBalance: t.Optional(t.Number({ format: 'double' })),
    mobile: t.Optional(t.String()),
    name: t.Optional(t.String()),
    openingBalance: t.Optional(OwnerOpeningBalanceInPeriodsDtoSchema),
    openingBalances: t.Optional(t.Array(OwnerOpeningBalanceDtoSchema)),
    ourCode: t.Optional(t.String()),
    ownerTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    phone: t.Optional(t.String()),
    postponedAccounting: t.Optional(t.Boolean()),
    timestamp: t.Optional(t.String({ format: 'byte' })),
    vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vatReg: t.Optional(t.String()),
    vatType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      accountName: 'Supplier Bank Acc',
      accountNumber: '12345678',
      additionalEmails: ['email2@example.com', 'email3@example.com'],
      address: ['Address Line 1', 'Address Line 2'],
      authCode: 'VATEXCODE222',
      bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
      code: 'S001',
      contact: 'John Smith',
      eFTReference: 'Reference',
      email: 'supplier@email.com',
      fax: '1234567890',
      id: 10589,
      mobile: '1234567890',
      name: 'Supplier Name',
      ourCode: 'OURCODE111',
      ownerTypeId: 3,
      phone: '1234596970',
      postponedAccounting: false,
      timestamp: '4jeXcBIe2wg=',
      vatAnalysisTypeId: 1,
      vatReg: 'VATCODE0001',
      vatType: 2,
    },
  },
)

export const BatchItemSupplierDtoSchema = t.Object(
  {
    item: t.Optional(SupplierDtoSchema),
    opCode: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      item: {
        accountName: 'Supplier Bank Acc',
        accountNumber: '12345678',
        additionalEmails: ['email2@example.com', 'email3@example.com'],
        address: ['Address Line 1', 'Address Line 2'],
        authCode: 'VATEXCODE222',
        bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
        code: 'S001',
        contact: 'John Smith',
        eFTReference: 'Reference',
        email: 'supplier@email.com',
        fax: '1234567890',
        id: 10589,
        mobile: '1234567890',
        name: 'Supplier Name',
        ourCode: 'OURCODE111',
        ownerTypeId: 3,
        phone: '1234596970',
        postponedAccounting: false,
        timestamp: '4jeXcBIe2wg=',
        vatAnalysisTypeId: 1,
        vatReg: 'VATCODE0001',
        vatType: 2,
      },
      opCode: 1,
    },
  },
)

export const BookTranTypeDtoSchema = t.Object({
  code: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CashPaymentQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bankAccountCode: t.Optional(t.String()),
  bankAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  detailCollection: t.Optional(t.Array(t.String())),
  discount: t.Optional(t.Number({ format: 'double' })),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ledger: t.Optional(t.Number({ format: 'double' })),
  lodgement: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  plaidTransactionId: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  unallocated: t.Optional(t.Number({ format: 'double' })),
})

export const CashReceiptQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  detailCollection: t.Optional(t.Array(t.String())),
  discount: t.Optional(t.Number({ format: 'double' })),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ledger: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  plaidTransactionId: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  unallocated: t.Optional(t.Number({ format: 'double' })),
  vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CategoryTypeDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CompanyFinancialYearViewModelSchema = t.Object({
  firstMonth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startMonth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startYear: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CompanyGeneralDetaisViewModelSchema = t.Object({
  companyAddresses: t.Optional(t.Array(t.String())),
  companyName: t.Optional(t.String()),
  currencyCode: t.Optional(t.String()),
  currencyDescription: t.Optional(t.String()),
  currencyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currentcySymbol: t.Optional(t.String()),
  emails: t.Optional(t.Array(t.String())),
  faxes: t.Optional(t.Array(t.String())),
  phones: t.Optional(t.Array(t.String())),
  regionDescription: t.Optional(t.String()),
  regionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatReg: t.Optional(t.String()),
})

export const CompanyOptionDtoSchema = t.Object({
  allowEntryOfGrossPriceInInvoicing: t.Optional(t.Boolean()),
  creditInputForReverseChargeVAT: t.Optional(t.Boolean()),
  creditNoteJournalAgeingName: t.Optional(t.String()),
  creditNoteJournalAgeingValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  discrepancyAllowed: t.Optional(t.Number({ format: 'double' })),
  enableVOCRReporting: t.Optional(t.Boolean()),
  marginVatScheme: t.Optional(t.Boolean()),
  printOSItemsOnly: t.Optional(t.Boolean()),
  purchasesVatAnalysisType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  salesVatAnalysisType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  useAllocations: t.Optional(t.Boolean()),
  useNominal: t.Optional(t.Boolean()),
  useNominalCode: t.Optional(t.Boolean()),
  vocrSettingValue: t.Optional(t.Boolean()),
})

export const CompanyOptionViewModelSchema = t.Object({
  allowEntryOfGrossPriceInInvoicing: t.Optional(t.Boolean()),
  creditInputForReverseChargeVAT: t.Optional(t.Boolean()),
  creditNoteJournalAgeingName: t.Optional(t.String()),
  creditNoteJournalAgeingValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  discrepancyAllowed: t.Optional(t.Number({ format: 'double' })),
  enableVOCRReporting: t.Optional(t.Boolean()),
  marginVatScheme: t.Optional(t.Boolean()),
  printOSItemsOnly: t.Optional(t.Boolean()),
  purchasesVatAnalysisType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  salesVatAnalysisType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  useAllocations: t.Optional(t.Boolean()),
  useNominal: t.Optional(t.Boolean()),
  useNominalCode: t.Optional(t.Boolean()),
  vocrSettingValue: t.Optional(t.Boolean()),
})

export const CompanyReferenceSettingViewModelSchema = t.Object({
  creditorsJournal: t.Optional(t.Boolean()),
  debtorsJournal: t.Optional(t.Boolean()),
  purchases: t.Optional(t.Boolean()),
  sales: t.Optional(t.Boolean()),
})

export const CompanySettingDtoSchema = t.Object({
  enableVOCRReporting: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  useAllocations: t.Optional(t.Boolean()),
  value: t.Optional(t.String()),
  vocrSettingValue: t.Optional(t.Boolean()),
})

export const CompanySetupConfigViewModelSchema = t.Object({
  financialYear: t.Optional(CompanyFinancialYearViewModelSchema),
  generalDetails: t.Optional(CompanyGeneralDetaisViewModelSchema),
  options: t.Optional(CompanyOptionViewModelSchema),
  referenceSettings: t.Optional(CompanyReferenceSettingViewModelSchema),
})

export const CustomerQueryDtoSchema = t.Object({
  accountName: t.Optional(t.String()),
  accountNumber: t.Optional(t.String()),
  additionalEmails: t.Optional(t.Array(t.String())),
  address: t.Optional(t.Array(t.String())),
  authCode: t.Optional(t.String()),
  bank: t.Optional(EFTBankDtoSchema),
  businessIdentifierCode: t.Optional(t.String()),
  code: t.Optional(t.String()),
  contact: t.Optional(t.String()),
  delivery: t.Optional(t.Array(t.String())),
  eFTReference: t.Optional(t.String()),
  email: t.Optional(t.String()),
  fax: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  internationalBankAccountNumber: t.Optional(t.String()),
  mobile: t.Optional(t.String()),
  name: t.Optional(t.String()),
  ourCode: t.Optional(t.String()),
  ownerTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  phone: t.Optional(t.String()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatReg: t.Optional(t.String()),
  vatType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const EmailQuoteDtoSchema = t.Object(
  {
    bccAddresses: t.Optional(t.Array(t.String())),
    messageBody: t.Optional(t.String()),
    quoteId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toAddress: t.Optional(t.String()),
  },
  {
    example: {
      bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
      messageBody: 'Email message',
      quoteId: 1,
      toAddress: 'to@email.com',
    },
  },
)

export const EmailStatementDtoSchema = t.Object(
  {
    bccAddresses: t.Optional(t.Array(t.String())),
    customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fromPeriod: t.Optional(t.Date()),
    messageBody: t.Optional(t.String()),
    minimumBalance: t.Optional(t.Number({ format: 'double' })),
    toAddress: t.Optional(t.String()),
    toPeriod: t.Optional(t.Date()),
  },
  {
    example: {
      bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
      customerId: 1,
      fromPeriod: '2016-04-07T00:00:00',
      messageBody: 'Email message',
      minimumBalance: 4,
      toAddress: 'to@email.com',
      toPeriod: '2016-06-07T00:00:00',
    },
  },
)

export const IEdmTypeSchema = t.Object({
  TypeKind: t.ReadonlyOptional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], { readOnly: true, default: undefined }),
  ),
})

export const IEdmTypeReferenceSchema = t.Object({
  Definition: t.Optional(IEdmTypeSchema),
  IsNullable: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const SingleValueNodeSchema = t.Object({
  Kind: t.ReadonlyOptional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], {
      readOnly: true,
      default: undefined,
    }),
  ),
  TypeReference: t.Optional(IEdmTypeReferenceSchema),
})

export const RangeVariableSchema = t.Object({
  Kind: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  Name: t.ReadonlyOptional(t.String({ readOnly: true })),
  TypeReference: t.Optional(IEdmTypeReferenceSchema),
})

export const FilterClauseSchema = t.Object({
  Expression: t.Optional(SingleValueNodeSchema),
  ItemType: t.Optional(IEdmTypeReferenceSchema),
  RangeVariable: t.Optional(RangeVariableSchema),
})

export const IEdmDirectValueAnnotationsManagerSchema = t.Object({})

export const IEdmSchemaElementSchema = t.Object({
  Name: t.ReadonlyOptional(t.String({ readOnly: true })),
  Namespace: t.ReadonlyOptional(t.String({ readOnly: true })),
  SchemaElementKind: t.ReadonlyOptional(
    t.UnionEnum([0, 1, 2, 3, 4], { readOnly: true, default: undefined }),
  ),
})

export const IEdmVocabularyAnnotatableSchema = t.Object({})

export const IEdmTermSchema = t.Object({
  Name: t.ReadonlyOptional(t.String({ readOnly: true })),
  Namespace: t.ReadonlyOptional(t.String({ readOnly: true })),
  SchemaElementKind: t.ReadonlyOptional(
    t.UnionEnum([0, 1, 2, 3, 4], { readOnly: true, default: undefined }),
  ),
  TermKind: t.ReadonlyOptional(t.UnionEnum([0, 1, 2], { readOnly: true, default: undefined })),
})

export const IEdmVocabularyAnnotationSchema = t.Object({
  Qualifier: t.ReadonlyOptional(t.String({ readOnly: true })),
  Target: t.Optional(IEdmVocabularyAnnotatableSchema),
  Term: t.Optional(IEdmTermSchema),
})

export const IEdmModelSchema = t.Recursive((Self) =>
  t.Object({
    DirectValueAnnotationsManager: t.Optional(IEdmDirectValueAnnotationsManagerSchema),
    ReferencedModels: t.ReadonlyOptional(t.Array(Self, { readOnly: true })),
    SchemaElements: t.ReadonlyOptional(t.Array(IEdmSchemaElementSchema, { readOnly: true })),
    VocabularyAnnotations: t.ReadonlyOptional(
      t.Array(IEdmVocabularyAnnotationSchema, { readOnly: true }),
    ),
  }),
)

export const ODataQueryContextSchema = t.Object({
  ElementClrType: t.ReadonlyOptional(t.String({ readOnly: true })),
  ElementType: t.Optional(IEdmTypeSchema),
  Model: t.Optional(IEdmModelSchema),
})

export const FilterQueryValidatorSchema = t.Object({})

export const FilterQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  FilterClause: t.Optional(FilterClauseSchema),
  RawValue: t.ReadonlyOptional(t.String({ readOnly: true })),
  Validator: t.Optional(FilterQueryValidatorSchema),
})

export const FinancialYearDtoSchema = t.Object({
  firstMonth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startMonth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startYear: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const InlineCountQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  RawValue: t.ReadonlyOptional(t.String({ readOnly: true })),
  Value: t.ReadonlyOptional(t.UnionEnum([0, 1], { readOnly: true, default: undefined })),
})

export const OrderByClauseSchema = t.Recursive((Self) =>
  t.Object({
    Direction: t.ReadonlyOptional(t.UnionEnum([0, 1], { readOnly: true, default: undefined })),
    Expression: t.Optional(SingleValueNodeSchema),
    ItemType: t.Optional(IEdmTypeReferenceSchema),
    RangeVariable: t.Optional(RangeVariableSchema),
    ThenBy: t.Optional(Self),
  }),
)

export const OrderByNodeSchema = t.Object({
  Direction: t.ReadonlyOptional(t.UnionEnum([0, 1], { readOnly: true, default: undefined })),
})

export const OrderByQueryValidatorSchema = t.Object({})

export const OrderByQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  OrderByClause: t.Optional(OrderByClauseSchema),
  OrderByNodes: t.ReadonlyOptional(t.Array(OrderByNodeSchema, { readOnly: true })),
  RawValue: t.ReadonlyOptional(t.String({ readOnly: true })),
  Validator: t.Optional(OrderByQueryValidatorSchema),
})

export const ODataRawQueryOptionsSchema = t.Object({
  Expand: t.ReadonlyOptional(t.String({ readOnly: true })),
  Filter: t.ReadonlyOptional(t.String({ readOnly: true })),
  Format: t.ReadonlyOptional(t.String({ readOnly: true })),
  InlineCount: t.ReadonlyOptional(t.String({ readOnly: true })),
  OrderBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  Select: t.ReadonlyOptional(t.String({ readOnly: true })),
  Skip: t.ReadonlyOptional(t.String({ readOnly: true })),
  SkipToken: t.ReadonlyOptional(t.String({ readOnly: true })),
  Top: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const SelectItemSchema = t.Object({})

export const SelectExpandClauseSchema = t.Object({
  AllSelected: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  SelectedItems: t.ReadonlyOptional(t.Array(SelectItemSchema, { readOnly: true })),
})

export const SelectExpandQueryValidatorSchema = t.Object({})

export const SelectExpandQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  RawExpand: t.ReadonlyOptional(t.String({ readOnly: true })),
  RawSelect: t.ReadonlyOptional(t.String({ readOnly: true })),
  SelectExpandClause: t.Optional(SelectExpandClauseSchema),
  Validator: t.Optional(SelectExpandQueryValidatorSchema),
})

export const SkipQueryValidatorSchema = t.Object({})

export const SkipQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  RawValue: t.ReadonlyOptional(t.String({ readOnly: true })),
  Validator: t.Optional(SkipQueryValidatorSchema),
  Value: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
})

export const TopQueryValidatorSchema = t.Object({})

export const TopQueryOptionSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  RawValue: t.ReadonlyOptional(t.String({ readOnly: true })),
  Validator: t.Optional(TopQueryValidatorSchema),
  Value: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
})

export const ODataQueryValidatorSchema = t.Object({})

export const ODataQueryOptionsAccountDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsAnalysisCategoryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsBankAccountQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsBookTranTypeDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsCashPaymentQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsCashReceiptQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsCategoryTypeDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsCompanySettingDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsCustomerQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsOwnerTypeDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsPaymentQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsProductDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsPurchaseQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsQuoteDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSaleRepsDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSalesEntryQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSalesQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsSupplierQueryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsUserDefinedFieldDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsVatCategoryDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsVatRateDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const ODataQueryOptionsVatTypeDtoSchema = t.Object({
  Context: t.Optional(ODataQueryContextSchema),
  Filter: t.Optional(FilterQueryOptionSchema),
  IfMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  IfNoneMatch: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  InlineCount: t.Optional(InlineCountQueryOptionSchema),
  OrderBy: t.Optional(OrderByQueryOptionSchema),
  RawValues: t.Optional(ODataRawQueryOptionsSchema),
  Request: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  SelectExpand: t.Optional(SelectExpandQueryOptionSchema),
  Skip: t.Optional(SkipQueryOptionSchema),
  Top: t.Optional(TopQueryOptionSchema),
  Validator: t.Optional(ODataQueryValidatorSchema),
})

export const OwnerTypeDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordTypeGroupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const OwnerTypeGroupDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultAccountDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(AccountDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultAnalysisCategoryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(AnalysisCategoryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultBankAccountQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(BankAccountQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultBookTranTypeDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(BookTranTypeDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultCashPaymentQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(CashPaymentQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultCashReceiptQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(CashReceiptQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultCategoryTypeDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(CategoryTypeDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultCompanySettingDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(CompanySettingDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultCustomerQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(CustomerQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultOwnerTypeDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(OwnerTypeDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultOwnerTypeGroupDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(OwnerTypeGroupDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PaymentQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bankAccountCode: t.Optional(t.String()),
  bankAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  detailCollection: t.Optional(t.Array(t.String())),
  discount: t.Optional(t.Number({ format: 'double' })),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  note: t.Optional(t.String()),
  plaidTransactionId: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  reference: t.Optional(t.String()),
  supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  transferBankCode: t.Optional(t.String()),
  transferBankId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unallocated: t.Optional(t.Number({ format: 'double' })),
})

export const PageResultPaymentQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(PaymentQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultProductDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(ProductDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PurchaseQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  detailCollection: t.Optional(t.Array(t.String())),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  netGoods: t.Optional(t.Number({ format: 'double' })),
  netServices: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  postponedAccounting: t.Optional(t.Boolean()),
  procDate: t.Optional(t.Date()),
  reference: t.Optional(t.String()),
  supplierId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalNet: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unallocated: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultPurchaseQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(PurchaseQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultQuoteDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(QuoteDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const PageResultSaleRepsDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SaleRepsDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const ProductTranQueryDtoSchema = t.Object({
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  amount: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  amountNet: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  percentage: t.Optional(t.Number({ format: 'double' })),
  productCode: t.Optional(t.String()),
  productId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quantity: t.Optional(t.Number({ format: 'double' })),
  tranNotes: t.Optional(t.Array(t.String())),
  unitPrice: t.Optional(t.Number({ format: 'double' })),
  vat: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatRateId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SalesCreditNoteQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deliveryTo: t.Optional(t.Array(t.String())),
  details: t.Optional(t.String()),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  loType: t.Optional(t.String()),
  netGoods: t.Optional(t.Number({ format: 'double' })),
  netServices: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  ourReference: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  productTrans: t.Optional(t.Array(ProductTranQueryDtoSchema)),
  quoteId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  reference: t.Optional(t.String()),
  saleRepCode: t.Optional(t.String()),
  saleRepId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalNet: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  yourReference: t.Optional(t.String()),
})

export const PageResultSalesCreditNoteQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SalesCreditNoteQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const SalesEntryQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  detailCollection: t.Optional(t.Array(t.String())),
  details: t.Optional(t.String()),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  netGoods: t.Optional(t.Number({ format: 'double' })),
  netServices: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  reference: t.Optional(t.String()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalNet: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultSalesEntryQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SalesEntryQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const SalesInvoiceQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deliveryTo: t.Optional(t.Array(t.String())),
  details: t.Optional(t.String()),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  loType: t.Optional(t.String()),
  netGoods: t.Optional(t.Number({ format: 'double' })),
  netServices: t.Optional(t.Number({ format: 'double' })),
  note: t.Optional(t.String()),
  ourReference: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  productTrans: t.Optional(t.Array(ProductTranQueryDtoSchema)),
  quoteId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  reference: t.Optional(t.String()),
  saleRepCode: t.Optional(t.String()),
  saleRepId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalNet: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  yourReference: t.Optional(t.String()),
})

export const PageResultSalesInvoiceQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SalesInvoiceQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const SalesQueryDtoSchema = t.Object({
  acCode: t.Optional(t.String()),
  acEntries: t.Optional(t.Array(AcEntryDtoSchema)),
  bookTranTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  customFields: t.Optional(t.Array(AcudfValueDtoSchema)),
  customerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  details: t.Optional(t.String()),
  entryDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  loType: t.Optional(t.String()),
  note: t.Optional(t.String()),
  procDate: t.Optional(t.Date()),
  reference: t.Optional(t.String()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  total: t.Optional(t.Number({ format: 'double' })),
  totalNet: t.Optional(t.Number({ format: 'double' })),
  totalVAT: t.Optional(t.Number({ format: 'double' })),
  unpaid: t.Optional(t.Number({ format: 'double' })),
  vatEntries: t.Optional(t.Array(VatEntryDtoSchema)),
  vatTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultSalesQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SalesQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const SupplierQueryDtoSchema = t.Object({
  accountName: t.Optional(t.String()),
  accountNumber: t.Optional(t.String()),
  additionalEmails: t.Optional(t.Array(t.String())),
  address: t.Optional(t.Array(t.String())),
  authCode: t.Optional(t.String()),
  bank: t.Optional(EFTBankDtoSchema),
  businessIdentifierCode: t.Optional(t.String()),
  code: t.Optional(t.String()),
  contact: t.Optional(t.String()),
  eFTReference: t.Optional(t.String()),
  email: t.Optional(t.String()),
  fax: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  internationalBankAccountNumber: t.Optional(t.String()),
  mobile: t.Optional(t.String()),
  name: t.Optional(t.String()),
  ourCode: t.Optional(t.String()),
  ownerTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  phone: t.Optional(t.String()),
  postponedAccounting: t.Optional(t.Boolean()),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  vatAnalysisTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  vatReg: t.Optional(t.String()),
  vatType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultSupplierQueryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(SupplierQueryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const UserDefinedFieldDtoSchema = t.Object({
  categoryTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  orderIndex: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageResultUserDefinedFieldDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(UserDefinedFieldDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const VatAnalysisTypeDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultVatAnalysisTypeDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(VatAnalysisTypeDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const VatCategoryDtoSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultVatCategoryDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(VatCategoryDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const VatRateDtoSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isActive: t.Optional(t.Boolean()),
  isDefault: t.Optional(t.Boolean()),
  orderIndex: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  percentage: t.Optional(t.Number({ format: 'double' })),
  timestamp: t.Optional(t.String({ format: 'byte' })),
  vatCategoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageResultVatRateDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(VatRateDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const VatTypeDtoSchema = t.Object({
  code: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isNotApplicable: t.Optional(t.Boolean()),
  isOnlyZero: t.Optional(t.Boolean()),
})

export const PageResultVatTypeDtoSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Items: t.Optional(t.Array(VatTypeDtoSchema)),
  NextPageLink: t.Optional(t.String()),
})

export const QuoteGeneratingInvoiceDtoSchema = t.Object({
  quoteId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  saleInvoice: t.Optional(SalesInvoiceCreditNoteDtoSchema),
})

export const SalesInvoiceEmailInfoDtoSchema = t.Object(
  {
    bccAddresses: t.Optional(t.Array(t.String())),
    messageBody: t.Optional(t.String()),
    salesInvoiceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    toAddress: t.Optional(t.String()),
  },
  {
    example: {
      bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
      messageBody: 'Email message',
      salesInvoiceId: 1,
      toAddress: 'to@email.com',
    },
  },
)

export const VatRatesByVatCategoryDtoSchema = t.Object(
  {
    vatCategoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vatRates: t.Optional(t.Array(VatRateDtoSchema)),
  },
  {
    example: {
      vatCategoryId: 1,
      vatRates: [
        {
          id: 0,
          isActive: true,
          isDefault: false,
          orderIndex: 0,
          percentage: 30,
          vatCategoryId: 1,
        },
      ],
    },
  },
)
