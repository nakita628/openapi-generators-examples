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

export const AcEntryDtoSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String()),
    analysisCategoryId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'AcEntryDto' },
)

export type AcEntryDto = Static<typeof AcEntryDtoSchema>

export const AccountDtoSchema = Type.Object(
  {
    accountGroup: Type.Optional(Type.String()),
    accountType: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'AccountDto' },
)

export type AccountDto = Static<typeof AccountDtoSchema>

export const AccountTranDtoSchema = Type.Object(
  {
    bookTranId: Type.Optional(Type.Integer()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    bookTransactionReference: Type.Optional(Type.String()),
    bookTypeDesc: Type.Optional(Type.String()),
    credit: Type.Optional(Type.Number()),
    debit: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Integer()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AccountTranDto' },
)

export type AccountTranDto = Static<typeof AccountTranDtoSchema>

export const AcudfValueDtoSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    userDefinedFieldId: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'AcudfValueDto' },
)

export type AcudfValueDto = Static<typeof AcudfValueDtoSchema>

export const AnalysisCategoryDtoSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String()),
    accountId: Type.Optional(Type.Integer()),
    categoryTypeId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    orderIndex: Type.Optional(Type.Integer()),
  },
  { ref: 'AnalysisCategoryDto' },
)

export type AnalysisCategoryDto = Static<typeof AnalysisCategoryDtoSchema>

export const BankAccountDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    address: Type.Optional(Type.Array(Type.String())),
    bankFeedSource: Type.Optional(Type.Integer()),
    businessIdentifierCodes: Type.Optional(Type.String()),
    categoryId: Type.Optional(Type.Integer()),
    creditorScheme: Type.Optional(Type.String()),
    details: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    isDefaultBank: Type.Optional(Type.Boolean()),
    lastChq: Type.Optional(Type.String()),
    nominalAcCode: Type.Optional(Type.String()),
    oBalance: Type.Optional(Type.Number()),
    sortCode: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
  },
  {
    ref: 'BankAccountDto',
    examples: [
      {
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
    ],
  },
)

export type BankAccountDto = Static<typeof BankAccountDtoSchema>

export const BankAccountQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    address: Type.Optional(Type.Array(Type.String())),
    bankFeedSource: Type.Optional(Type.Integer()),
    businessIdentifierCodes: Type.Optional(Type.String()),
    categoryId: Type.Optional(Type.Integer()),
    creditorScheme: Type.Optional(Type.String()),
    details: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    isDefaultBank: Type.Optional(Type.Boolean()),
    lastChq: Type.Optional(Type.String()),
    nominalAcCode: Type.Optional(Type.String()),
    sortCode: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
  },
  { ref: 'BankAccountQueryDto' },
)

export type BankAccountQueryDto = Static<typeof BankAccountQueryDtoSchema>

export const BatchItemBankAccountDtoSchema = Type.Object(
  {
    item: Type.Optional(BankAccountDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_BankAccountDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemBankAccountDto = Static<typeof BatchItemBankAccountDtoSchema>

export const CashPaymentDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bankAccountCode: Type.Optional(Type.String()),
    bankAccountId: Type.Optional(Type.Integer()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    ledger: Type.Optional(Type.Number()),
    lodgement: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
  },
  {
    ref: 'CashPaymentDto',
    examples: [
      {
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
    ],
  },
)

export type CashPaymentDto = Static<typeof CashPaymentDtoSchema>

export const BatchItemCashPaymentDtoSchema = Type.Object(
  {
    item: Type.Optional(CashPaymentDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_CashPaymentDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemCashPaymentDto = Static<typeof BatchItemCashPaymentDtoSchema>

export const VatEntryDtoSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
    vatRateId: Type.Optional(Type.Integer()),
  },
  { ref: 'VatEntryDto' },
)

export type VatEntryDto = Static<typeof VatEntryDtoSchema>

export const CashReceiptDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    ledger: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    unallocated: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'CashReceiptDto',
    examples: [
      {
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
    ],
  },
)

export type CashReceiptDto = Static<typeof CashReceiptDtoSchema>

export const BatchItemCashReceiptDtoSchema = Type.Object(
  {
    item: Type.Optional(CashReceiptDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_CashReceiptDto_',
    examples: [
      {
        item: {
          acEntries: [
            { accountCode: '000', analysisCategoryId: 1, description: 'AnCat1', id: 1, value: 30 },
          ],
          bookTranTypeId: 1,
          customFields: [
            { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
          ],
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
    ],
  },
)

export type BatchItemCashReceiptDto = Static<typeof BatchItemCashReceiptDtoSchema>

export const EFTBankDtoSchema = Type.Object(
  {
    branch: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    sortCode: Type.Optional(Type.String()),
  },
  { ref: 'EFTBankDto' },
)

export type EFTBankDto = Static<typeof EFTBankDtoSchema>

export const OwnerOpeningBalanceInPeriodsDtoSchema = Type.Object(
  {
    currentMonth: Type.Optional(Type.Number()),
    oneMonthOld: Type.Optional(Type.Number()),
    threeMonthsOld: Type.Optional(Type.Number()),
    twoMonthsOld: Type.Optional(Type.Number()),
  },
  { ref: 'OwnerOpeningBalanceInPeriodsDto' },
)

export type OwnerOpeningBalanceInPeriodsDto = Static<typeof OwnerOpeningBalanceInPeriodsDtoSchema>

export const OwnerOpeningBalanceVatEntryDtoSchema = Type.Object(
  { amount: Type.Optional(Type.Number()), vatRateId: Type.Optional(Type.Integer()) },
  { ref: 'OwnerOpeningBalanceVatEntryDto' },
)

export type OwnerOpeningBalanceVatEntryDto = Static<typeof OwnerOpeningBalanceVatEntryDtoSchema>

export const OwnerOpeningBalanceDtoSchema = Type.Object(
  {
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    isChanged: Type.Optional(Type.Boolean()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(OwnerOpeningBalanceVatEntryDtoSchema)),
  },
  { ref: 'OwnerOpeningBalanceDto' },
)

export type OwnerOpeningBalanceDto = Static<typeof OwnerOpeningBalanceDtoSchema>

export const CustomerDtoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    additionalEmails: Type.Optional(Type.Array(Type.String())),
    address: Type.Optional(Type.Array(Type.String())),
    authCode: Type.Optional(Type.String()),
    bank: Type.Optional(EFTBankDtoSchema),
    businessIdentifierCode: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    contact: Type.Optional(Type.String()),
    delivery: Type.Optional(Type.Array(Type.String())),
    eFTReference: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    fax: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    ledgerBalance: Type.Optional(Type.Number()),
    mobile: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    openingBalance: Type.Optional(OwnerOpeningBalanceInPeriodsDtoSchema),
    openingBalances: Type.Optional(Type.Array(OwnerOpeningBalanceDtoSchema)),
    ourCode: Type.Optional(Type.String()),
    ownerTypeId: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatReg: Type.Optional(Type.String()),
    vatType: Type.Optional(Type.Integer()),
  },
  {
    ref: 'CustomerDto',
    examples: [
      {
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
    ],
  },
)

export type CustomerDto = Static<typeof CustomerDtoSchema>

export const BatchItemCustomerDtoSchema = Type.Object(
  {
    item: Type.Optional(CustomerDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_CustomerDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemCustomerDto = Static<typeof BatchItemCustomerDtoSchema>

export const PaymentDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bankAccountCode: Type.Optional(Type.String()),
    bankAccountId: Type.Optional(Type.Integer()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    transferBankCode: Type.Optional(Type.String()),
    transferBankId: Type.Optional(Type.Integer()),
    unallocated: Type.Optional(Type.Number()),
  },
  {
    ref: 'PaymentDto',
    examples: [
      {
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
    ],
  },
)

export type PaymentDto = Static<typeof PaymentDtoSchema>

export const BatchItemPaymentDtoSchema = Type.Object(
  {
    item: Type.Optional(PaymentDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_PaymentDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemPaymentDto = Static<typeof BatchItemPaymentDtoSchema>

export const ProductDtoSchema = Type.Object(
  {
    details: Type.Optional(Type.Array(Type.String())),
    grossUnitPrice: Type.Optional(Type.Boolean()),
    hasDefaultVatRate: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    productTypeId: Type.Optional(Type.Integer()),
    stockCode: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    unitPrice: Type.Optional(Type.Number()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatRateId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ProductDto',
    examples: [
      {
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
    ],
  },
)

export type ProductDto = Static<typeof ProductDtoSchema>

export const BatchItemProductDtoSchema = Type.Object(
  {
    item: Type.Optional(ProductDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_ProductDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemProductDto = Static<typeof BatchItemProductDtoSchema>

export const PurchaseDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    isDiscrepancyAccepted: Type.Optional(Type.Boolean()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    postponedAccounting: Type.Optional(Type.Boolean()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unallocated: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PurchaseDto',
    examples: [
      {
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
    ],
  },
)

export type PurchaseDto = Static<typeof PurchaseDtoSchema>

export const BatchItemPurchaseDtoSchema = Type.Object(
  {
    item: Type.Optional(PurchaseDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_PurchaseDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemPurchaseDto = Static<typeof BatchItemPurchaseDtoSchema>

export const QuoteAcEntriesDtoSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String()),
    analysisCategoryId: Type.Optional(Type.Integer()),
    companyId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    quoteProductTranId: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'QuoteAcEntriesDto' },
)

export type QuoteAcEntriesDto = Static<typeof QuoteAcEntriesDtoSchema>

export const QuoteProductTransDtoSchema = Type.Object(
  {
    acEntries: Type.Optional(Type.Array(QuoteAcEntriesDtoSchema)),
    amount: Type.Optional(Type.Number()),
    companyId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
    productCode: Type.Optional(Type.String()),
    productId: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Number()),
    tranNotes: Type.Optional(Type.Array(Type.String())),
    unitPrice: Type.Optional(Type.Number()),
    vatAmount: Type.Optional(Type.Number()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatRateId: Type.Optional(Type.Integer()),
  },
  { ref: 'QuoteProductTransDto' },
)

export type QuoteProductTransDto = Static<typeof QuoteProductTransDtoSchema>

export const QuoteDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    closedDate: Type.Optional(Type.String({ format: 'date-time' })),
    comments: Type.Optional(Type.String()),
    companyId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerOwnerId: Type.Optional(Type.Integer()),
    customerOwnerName: Type.Optional(Type.String()),
    ddNumber: Type.Optional(Type.String()),
    deliveryList: Type.Optional(Type.String()),
    deliveryTo: Type.Optional(Type.Array(Type.String())),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    layoutType: Type.Optional(Type.Integer()),
    note: Type.Optional(Type.String()),
    poNumber: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    productTrans: Type.Optional(Type.Array(QuoteProductTransDtoSchema)),
    reference: Type.Optional(Type.String()),
    saleInvoiceId: Type.Optional(Type.Integer()),
    saleRepCode: Type.Optional(Type.String()),
    saleRepId: Type.Optional(Type.Integer()),
    timeStamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVat: Type.Optional(Type.Number()),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'QuoteDto',
    examples: [
      {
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
    ],
  },
)

export type QuoteDto = Static<typeof QuoteDtoSchema>

export const BatchItemQuoteDtoSchema = Type.Object(
  {
    item: Type.Optional(QuoteDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_QuoteDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemQuoteDto = Static<typeof BatchItemQuoteDtoSchema>

export const SaleRepsDtoSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    companyId: Type.Optional(Type.Integer()),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    timeStamp: Type.Optional(Type.String()),
  },
  {
    ref: 'SaleRepsDto',
    examples: [
      {
        code: 'SR0001',
        companyId: 123456,
        email: 'example@gmail.com',
        id: 1,
        name: 'Sales Rep 1',
        phone: '1234567890',
        timeStamp: '6RCQcBIe2wg=',
      },
    ],
  },
)

export type SaleRepsDto = Static<typeof SaleRepsDtoSchema>

export const BatchItemSaleRepsDtoSchema = Type.Object(
  {
    item: Type.Optional(SaleRepsDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_SaleRepsDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemSaleRepsDto = Static<typeof BatchItemSaleRepsDtoSchema>

export const SalesEntryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SalesEntryDto',
    examples: [
      {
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
    ],
  },
)

export type SalesEntryDto = Static<typeof SalesEntryDtoSchema>

export const BatchItemSalesEntryDtoSchema = Type.Object(
  {
    item: Type.Optional(SalesEntryDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_SalesEntryDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemSalesEntryDto = Static<typeof BatchItemSalesEntryDtoSchema>

export const ProductTranDtoSchema = Type.Object(
  {
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    amount: Type.Optional(Type.Number()),
    amountNet: Type.Number(),
    id: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
    productCode: Type.Optional(Type.String()),
    productId: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Number()),
    tranNotes: Type.Optional(Type.Array(Type.String())),
    unitPrice: Type.Optional(Type.Number()),
    vat: Type.Optional(Type.Number()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatRateId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProductTranDto' },
)

export type ProductTranDto = Static<typeof ProductTranDtoSchema>

export const SalesInvoiceCreditNoteDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    deliveryTo: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    loType: Type.Optional(Type.String()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    ourReference: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    productTrans: Type.Optional(Type.Array(ProductTranDtoSchema)),
    quoteId: Type.Optional(Type.Integer()),
    reference: Type.Optional(Type.String()),
    saleRepCode: Type.Optional(Type.String()),
    saleRepId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatTypeId: Type.Optional(Type.Integer()),
    yourReference: Type.Optional(Type.String()),
  },
  {
    ref: 'SalesInvoiceCreditNoteDto',
    examples: [
      {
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
    ],
  },
)

export type SalesInvoiceCreditNoteDto = Static<typeof SalesInvoiceCreditNoteDtoSchema>

export const BatchItemSalesInvoiceCreditNoteDtoSchema = Type.Object(
  {
    item: Type.Optional(SalesInvoiceCreditNoteDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_SalesInvoiceCreditNoteDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemSalesInvoiceCreditNoteDto = Static<
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema
>

export const SupplierDtoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    additionalEmails: Type.Optional(Type.Array(Type.String())),
    address: Type.Optional(Type.Array(Type.String())),
    authCode: Type.Optional(Type.String()),
    bank: Type.Optional(EFTBankDtoSchema),
    businessIdentifierCode: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    contact: Type.Optional(Type.String()),
    eFTReference: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    fax: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    ledgerBalance: Type.Optional(Type.Number()),
    mobile: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    openingBalance: Type.Optional(OwnerOpeningBalanceInPeriodsDtoSchema),
    openingBalances: Type.Optional(Type.Array(OwnerOpeningBalanceDtoSchema)),
    ourCode: Type.Optional(Type.String()),
    ownerTypeId: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.String()),
    postponedAccounting: Type.Optional(Type.Boolean()),
    timestamp: Type.Optional(Type.String()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatReg: Type.Optional(Type.String()),
    vatType: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SupplierDto',
    examples: [
      {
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
    ],
  },
)

export type SupplierDto = Static<typeof SupplierDtoSchema>

export const BatchItemSupplierDtoSchema = Type.Object(
  {
    item: Type.Optional(SupplierDtoSchema),
    opCode: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '1 - Create\r\n2 - Update\r\n3 - Delete',
      }),
    ),
  },
  {
    ref: 'BatchItem_SupplierDto_',
    examples: [
      {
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
    ],
  },
)

export type BatchItemSupplierDto = Static<typeof BatchItemSupplierDtoSchema>

export const BookTranTypeDtoSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'BookTranTypeDto' },
)

export type BookTranTypeDto = Static<typeof BookTranTypeDtoSchema>

export const CashPaymentQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bankAccountCode: Type.Optional(Type.String()),
    bankAccountId: Type.Optional(Type.Integer()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    ledger: Type.Optional(Type.Number()),
    lodgement: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    unallocated: Type.Optional(Type.Number()),
  },
  { ref: 'CashPaymentQueryDto' },
)

export type CashPaymentQueryDto = Static<typeof CashPaymentQueryDtoSchema>

export const CashReceiptQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    ledger: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    unallocated: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'CashReceiptQueryDto' },
)

export type CashReceiptQueryDto = Static<typeof CashReceiptQueryDtoSchema>

export const CategoryTypeDtoSchema = Type.Object(
  { description: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) },
  { ref: 'CategoryTypeDto' },
)

export type CategoryTypeDto = Static<typeof CategoryTypeDtoSchema>

export const CompanyFinancialYearViewModelSchema = Type.Object(
  {
    firstMonth: Type.Optional(Type.Integer()),
    startMonth: Type.Optional(Type.Integer()),
    startYear: Type.Optional(Type.Integer()),
  },
  { ref: 'CompanyFinancialYearViewModel' },
)

export type CompanyFinancialYearViewModel = Static<typeof CompanyFinancialYearViewModelSchema>

export const CompanyGeneralDetaisViewModelSchema = Type.Object(
  {
    companyAddresses: Type.Optional(Type.Array(Type.String())),
    companyName: Type.Optional(Type.String()),
    currencyCode: Type.Optional(Type.String()),
    currencyDescription: Type.Optional(Type.String()),
    currencyId: Type.Optional(Type.Integer()),
    currentcySymbol: Type.Optional(Type.String()),
    emails: Type.Optional(Type.Array(Type.String())),
    faxes: Type.Optional(Type.Array(Type.String())),
    phones: Type.Optional(Type.Array(Type.String())),
    regionDescription: Type.Optional(Type.String()),
    regionId: Type.Optional(Type.Integer()),
    vatReg: Type.Optional(Type.String()),
  },
  { ref: 'CompanyGeneralDetaisViewModel' },
)

export type CompanyGeneralDetaisViewModel = Static<typeof CompanyGeneralDetaisViewModelSchema>

export const CompanyOptionDtoSchema = Type.Object(
  {
    allowEntryOfGrossPriceInInvoicing: Type.Optional(Type.Boolean()),
    creditInputForReverseChargeVAT: Type.Optional(Type.Boolean()),
    creditNoteJournalAgeingName: Type.Optional(Type.String()),
    creditNoteJournalAgeingValue: Type.Optional(Type.Integer()),
    discrepancyAllowed: Type.Optional(Type.Number()),
    enableVOCRReporting: Type.Optional(Type.Boolean()),
    marginVatScheme: Type.Optional(Type.Boolean()),
    printOSItemsOnly: Type.Optional(Type.Boolean()),
    purchasesVatAnalysisType: Type.Optional(Type.Integer()),
    salesVatAnalysisType: Type.Optional(Type.Integer()),
    useAllocations: Type.Optional(Type.Boolean()),
    useNominal: Type.Optional(Type.Boolean()),
    useNominalCode: Type.Optional(Type.Boolean()),
    vocrSettingValue: Type.Optional(Type.Boolean()),
  },
  { ref: 'CompanyOptionDto' },
)

export type CompanyOptionDto = Static<typeof CompanyOptionDtoSchema>

export const CompanyOptionViewModelSchema = Type.Object(
  {
    allowEntryOfGrossPriceInInvoicing: Type.Optional(Type.Boolean()),
    creditInputForReverseChargeVAT: Type.Optional(Type.Boolean()),
    creditNoteJournalAgeingName: Type.Optional(Type.String()),
    creditNoteJournalAgeingValue: Type.Optional(Type.Integer()),
    discrepancyAllowed: Type.Optional(Type.Number()),
    enableVOCRReporting: Type.Optional(Type.Boolean()),
    marginVatScheme: Type.Optional(Type.Boolean()),
    printOSItemsOnly: Type.Optional(Type.Boolean()),
    purchasesVatAnalysisType: Type.Optional(Type.Integer()),
    salesVatAnalysisType: Type.Optional(Type.Integer()),
    useAllocations: Type.Optional(Type.Boolean()),
    useNominal: Type.Optional(Type.Boolean()),
    useNominalCode: Type.Optional(Type.Boolean()),
    vocrSettingValue: Type.Optional(Type.Boolean()),
  },
  { ref: 'CompanyOptionViewModel' },
)

export type CompanyOptionViewModel = Static<typeof CompanyOptionViewModelSchema>

export const CompanyReferenceSettingViewModelSchema = Type.Object(
  {
    creditorsJournal: Type.Optional(Type.Boolean()),
    debtorsJournal: Type.Optional(Type.Boolean()),
    purchases: Type.Optional(Type.Boolean()),
    sales: Type.Optional(Type.Boolean()),
  },
  { ref: 'CompanyReferenceSettingViewModel' },
)

export type CompanyReferenceSettingViewModel = Static<typeof CompanyReferenceSettingViewModelSchema>

export const CompanySettingDtoSchema = Type.Object(
  {
    enableVOCRReporting: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    useAllocations: Type.Optional(Type.Boolean()),
    value: Type.Optional(Type.String()),
    vocrSettingValue: Type.Optional(Type.Boolean()),
  },
  { ref: 'CompanySettingDto' },
)

export type CompanySettingDto = Static<typeof CompanySettingDtoSchema>

export const CompanySetupConfigViewModelSchema = Type.Object(
  {
    financialYear: Type.Optional(CompanyFinancialYearViewModelSchema),
    generalDetails: Type.Optional(CompanyGeneralDetaisViewModelSchema),
    options: Type.Optional(CompanyOptionViewModelSchema),
    referenceSettings: Type.Optional(CompanyReferenceSettingViewModelSchema),
  },
  { ref: 'CompanySetupConfigViewModel' },
)

export type CompanySetupConfigViewModel = Static<typeof CompanySetupConfigViewModelSchema>

export const CustomerQueryDtoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    additionalEmails: Type.Optional(Type.Array(Type.String())),
    address: Type.Optional(Type.Array(Type.String())),
    authCode: Type.Optional(Type.String()),
    bank: Type.Optional(EFTBankDtoSchema),
    businessIdentifierCode: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    contact: Type.Optional(Type.String()),
    delivery: Type.Optional(Type.Array(Type.String())),
    eFTReference: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    fax: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    ourCode: Type.Optional(Type.String()),
    ownerTypeId: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatReg: Type.Optional(Type.String()),
    vatType: Type.Optional(Type.Integer()),
  },
  { ref: 'CustomerQueryDto' },
)

export type CustomerQueryDto = Static<typeof CustomerQueryDtoSchema>

export const EmailQuoteDtoSchema = Type.Object(
  {
    bccAddresses: Type.Optional(Type.Array(Type.String())),
    messageBody: Type.Optional(Type.String()),
    quoteId: Type.Optional(Type.Integer()),
    toAddress: Type.Optional(Type.String()),
  },
  {
    ref: 'EmailQuoteDto',
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        quoteId: 1,
        toAddress: 'to@email.com',
      },
    ],
  },
)

export type EmailQuoteDto = Static<typeof EmailQuoteDtoSchema>

export const EmailStatementDtoSchema = Type.Object(
  {
    bccAddresses: Type.Optional(Type.Array(Type.String())),
    customerId: Type.Optional(Type.Integer()),
    fromPeriod: Type.Optional(Type.String({ format: 'date-time' })),
    messageBody: Type.Optional(Type.String()),
    minimumBalance: Type.Optional(Type.Number()),
    toAddress: Type.Optional(Type.String()),
    toPeriod: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'EmailStatementDto',
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        customerId: 1,
        fromPeriod: '2016-04-07T00:00:00',
        messageBody: 'Email message',
        minimumBalance: 4,
        toAddress: 'to@email.com',
        toPeriod: '2016-06-07T00:00:00',
      },
    ],
  },
)

export type EmailStatementDto = Static<typeof EmailStatementDtoSchema>

export const IEdmTypeSchema = Type.Object(
  {
    TypeKind: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        { readOnly: true },
      ),
    ),
  },
  { ref: 'IEdmType' },
)

export type IEdmType = Static<typeof IEdmTypeSchema>

export const IEdmTypeReferenceSchema = Type.Object(
  {
    Definition: Type.Optional(IEdmTypeSchema),
    IsNullable: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'IEdmTypeReference' },
)

export type IEdmTypeReference = Static<typeof IEdmTypeReferenceSchema>

export const SingleValueNodeSchema = Type.Object(
  {
    Kind: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
          Type.Literal(8),
          Type.Literal(9),
          Type.Literal(10),
          Type.Literal(11),
          Type.Literal(12),
          Type.Literal(13),
          Type.Literal(14),
          Type.Literal(15),
          Type.Literal(16),
          Type.Literal(17),
          Type.Literal(18),
          Type.Literal(19),
          Type.Literal(20),
        ],
        { readOnly: true },
      ),
    ),
    TypeReference: Type.Optional(IEdmTypeReferenceSchema),
  },
  { ref: 'SingleValueNode' },
)

export type SingleValueNode = Static<typeof SingleValueNodeSchema>

export const RangeVariableSchema = Type.Object(
  {
    Kind: Type.Optional(Type.Integer({ readOnly: true })),
    Name: Type.Optional(Type.String({ readOnly: true })),
    TypeReference: Type.Optional(IEdmTypeReferenceSchema),
  },
  { ref: 'RangeVariable' },
)

export type RangeVariable = Static<typeof RangeVariableSchema>

export const FilterClauseSchema = Type.Object(
  {
    Expression: Type.Optional(SingleValueNodeSchema),
    ItemType: Type.Optional(IEdmTypeReferenceSchema),
    RangeVariable: Type.Optional(RangeVariableSchema),
  },
  { ref: 'FilterClause' },
)

export type FilterClause = Static<typeof FilterClauseSchema>

export const IEdmDirectValueAnnotationsManagerSchema = Type.Object(
  {},
  { ref: 'IEdmDirectValueAnnotationsManager' },
)

export type IEdmDirectValueAnnotationsManager = Static<
  typeof IEdmDirectValueAnnotationsManagerSchema
>

export const IEdmSchemaElementSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ readOnly: true })),
    Namespace: Type.Optional(Type.String({ readOnly: true })),
    SchemaElementKind: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        { readOnly: true },
      ),
    ),
  },
  { ref: 'IEdmSchemaElement' },
)

export type IEdmSchemaElement = Static<typeof IEdmSchemaElementSchema>

export const IEdmVocabularyAnnotatableSchema = Type.Object({}, { ref: 'IEdmVocabularyAnnotatable' })

export type IEdmVocabularyAnnotatable = Static<typeof IEdmVocabularyAnnotatableSchema>

export const IEdmTermSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ readOnly: true })),
    Namespace: Type.Optional(Type.String({ readOnly: true })),
    SchemaElementKind: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        { readOnly: true },
      ),
    ),
    TermKind: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], { readOnly: true }),
    ),
  },
  { ref: 'IEdmTerm' },
)

export type IEdmTerm = Static<typeof IEdmTermSchema>

export const IEdmVocabularyAnnotationSchema = Type.Object(
  {
    Qualifier: Type.Optional(Type.String({ readOnly: true })),
    Target: Type.Optional(IEdmVocabularyAnnotatableSchema),
    Term: Type.Optional(IEdmTermSchema),
  },
  { ref: 'IEdmVocabularyAnnotation' },
)

export type IEdmVocabularyAnnotation = Static<typeof IEdmVocabularyAnnotationSchema>

export const IEdmModelSchema = Type.Cyclic(
  {
    IEdmModelSchema: Type.Object({
      DirectValueAnnotationsManager: Type.Optional(IEdmDirectValueAnnotationsManagerSchema),
      ReferencedModels: Type.Optional(Type.Array(Type.Ref('IEdmModelSchema'), { readOnly: true })),
      SchemaElements: Type.Optional(Type.Array(IEdmSchemaElementSchema, { readOnly: true })),
      VocabularyAnnotations: Type.Optional(
        Type.Array(IEdmVocabularyAnnotationSchema, { readOnly: true }),
      ),
    }),
  },
  'IEdmModelSchema',
  { ref: 'IEdmModel' },
)

export type IEdmModel = Static<typeof IEdmModelSchema>

export const ODataQueryContextSchema = Type.Object(
  {
    ElementClrType: Type.Optional(Type.String({ readOnly: true })),
    ElementType: Type.Optional(IEdmTypeSchema),
    Model: Type.Optional(IEdmModelSchema),
  },
  { ref: 'ODataQueryContext' },
)

export type ODataQueryContext = Static<typeof ODataQueryContextSchema>

export const FilterQueryValidatorSchema = Type.Object({}, { ref: 'FilterQueryValidator' })

export type FilterQueryValidator = Static<typeof FilterQueryValidatorSchema>

export const FilterQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    FilterClause: Type.Optional(FilterClauseSchema),
    RawValue: Type.Optional(Type.String({ readOnly: true })),
    Validator: Type.Optional(FilterQueryValidatorSchema),
  },
  { ref: 'FilterQueryOption' },
)

export type FilterQueryOption = Static<typeof FilterQueryOptionSchema>

export const FinancialYearDtoSchema = Type.Object(
  {
    firstMonth: Type.Optional(Type.Integer()),
    startMonth: Type.Optional(Type.Integer()),
    startYear: Type.Optional(Type.Integer()),
  },
  { ref: 'FinancialYearDto' },
)

export type FinancialYearDto = Static<typeof FinancialYearDtoSchema>

export const InlineCountQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    RawValue: Type.Optional(Type.String({ readOnly: true })),
    Value: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { readOnly: true })),
  },
  { ref: 'InlineCountQueryOption' },
)

export type InlineCountQueryOption = Static<typeof InlineCountQueryOptionSchema>

export const OrderByClauseSchema = Type.Cyclic(
  {
    OrderByClauseSchema: Type.Object({
      Direction: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { readOnly: true })),
      Expression: Type.Optional(SingleValueNodeSchema),
      ItemType: Type.Optional(IEdmTypeReferenceSchema),
      RangeVariable: Type.Optional(RangeVariableSchema),
      ThenBy: Type.Optional(Type.Ref('OrderByClauseSchema')),
    }),
  },
  'OrderByClauseSchema',
  { ref: 'OrderByClause' },
)

export type OrderByClause = Static<typeof OrderByClauseSchema>

export const OrderByNodeSchema = Type.Object(
  { Direction: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { readOnly: true })) },
  { ref: 'OrderByNode' },
)

export type OrderByNode = Static<typeof OrderByNodeSchema>

export const OrderByQueryValidatorSchema = Type.Object({}, { ref: 'OrderByQueryValidator' })

export type OrderByQueryValidator = Static<typeof OrderByQueryValidatorSchema>

export const OrderByQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    OrderByClause: Type.Optional(OrderByClauseSchema),
    OrderByNodes: Type.Optional(Type.Array(OrderByNodeSchema, { readOnly: true })),
    RawValue: Type.Optional(Type.String({ readOnly: true })),
    Validator: Type.Optional(OrderByQueryValidatorSchema),
  },
  { ref: 'OrderByQueryOption' },
)

export type OrderByQueryOption = Static<typeof OrderByQueryOptionSchema>

export const ODataRawQueryOptionsSchema = Type.Object(
  {
    Expand: Type.Optional(Type.String({ readOnly: true })),
    Filter: Type.Optional(Type.String({ readOnly: true })),
    Format: Type.Optional(Type.String({ readOnly: true })),
    InlineCount: Type.Optional(Type.String({ readOnly: true })),
    OrderBy: Type.Optional(Type.String({ readOnly: true })),
    Select: Type.Optional(Type.String({ readOnly: true })),
    Skip: Type.Optional(Type.String({ readOnly: true })),
    SkipToken: Type.Optional(Type.String({ readOnly: true })),
    Top: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ODataRawQueryOptions' },
)

export type ODataRawQueryOptions = Static<typeof ODataRawQueryOptionsSchema>

export const SelectItemSchema = Type.Object({}, { ref: 'SelectItem' })

export type SelectItem = Static<typeof SelectItemSchema>

export const SelectExpandClauseSchema = Type.Object(
  {
    AllSelected: Type.Optional(Type.Boolean({ readOnly: true })),
    SelectedItems: Type.Optional(Type.Array(SelectItemSchema, { readOnly: true })),
  },
  { ref: 'SelectExpandClause' },
)

export type SelectExpandClause = Static<typeof SelectExpandClauseSchema>

export const SelectExpandQueryValidatorSchema = Type.Object(
  {},
  { ref: 'SelectExpandQueryValidator' },
)

export type SelectExpandQueryValidator = Static<typeof SelectExpandQueryValidatorSchema>

export const SelectExpandQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    RawExpand: Type.Optional(Type.String({ readOnly: true })),
    RawSelect: Type.Optional(Type.String({ readOnly: true })),
    SelectExpandClause: Type.Optional(SelectExpandClauseSchema),
    Validator: Type.Optional(SelectExpandQueryValidatorSchema),
  },
  { ref: 'SelectExpandQueryOption' },
)

export type SelectExpandQueryOption = Static<typeof SelectExpandQueryOptionSchema>

export const SkipQueryValidatorSchema = Type.Object({}, { ref: 'SkipQueryValidator' })

export type SkipQueryValidator = Static<typeof SkipQueryValidatorSchema>

export const SkipQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    RawValue: Type.Optional(Type.String({ readOnly: true })),
    Validator: Type.Optional(SkipQueryValidatorSchema),
    Value: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'SkipQueryOption' },
)

export type SkipQueryOption = Static<typeof SkipQueryOptionSchema>

export const TopQueryValidatorSchema = Type.Object({}, { ref: 'TopQueryValidator' })

export type TopQueryValidator = Static<typeof TopQueryValidatorSchema>

export const TopQueryOptionSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    RawValue: Type.Optional(Type.String({ readOnly: true })),
    Validator: Type.Optional(TopQueryValidatorSchema),
    Value: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'TopQueryOption' },
)

export type TopQueryOption = Static<typeof TopQueryOptionSchema>

export const ODataQueryValidatorSchema = Type.Object({}, { ref: 'ODataQueryValidator' })

export type ODataQueryValidator = Static<typeof ODataQueryValidatorSchema>

export const ODataQueryOptionsAccountDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_AccountDto_' },
)

export type ODataQueryOptionsAccountDto = Static<typeof ODataQueryOptionsAccountDtoSchema>

export const ODataQueryOptionsAnalysisCategoryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_AnalysisCategoryDto_' },
)

export type ODataQueryOptionsAnalysisCategoryDto = Static<
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema
>

export const ODataQueryOptionsBankAccountQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_BankAccountQueryDto_' },
)

export type ODataQueryOptionsBankAccountQueryDto = Static<
  typeof ODataQueryOptionsBankAccountQueryDtoSchema
>

export const ODataQueryOptionsBookTranTypeDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_BookTranTypeDto_' },
)

export type ODataQueryOptionsBookTranTypeDto = Static<typeof ODataQueryOptionsBookTranTypeDtoSchema>

export const ODataQueryOptionsCashPaymentQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_CashPaymentQueryDto_' },
)

export type ODataQueryOptionsCashPaymentQueryDto = Static<
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema
>

export const ODataQueryOptionsCashReceiptQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_CashReceiptQueryDto_' },
)

export type ODataQueryOptionsCashReceiptQueryDto = Static<
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema
>

export const ODataQueryOptionsCategoryTypeDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_CategoryTypeDto_' },
)

export type ODataQueryOptionsCategoryTypeDto = Static<typeof ODataQueryOptionsCategoryTypeDtoSchema>

export const ODataQueryOptionsCompanySettingDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_CompanySettingDto_' },
)

export type ODataQueryOptionsCompanySettingDto = Static<
  typeof ODataQueryOptionsCompanySettingDtoSchema
>

export const ODataQueryOptionsCustomerQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_CustomerQueryDto_' },
)

export type ODataQueryOptionsCustomerQueryDto = Static<
  typeof ODataQueryOptionsCustomerQueryDtoSchema
>

export const ODataQueryOptionsOwnerTypeDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_OwnerTypeDto_' },
)

export type ODataQueryOptionsOwnerTypeDto = Static<typeof ODataQueryOptionsOwnerTypeDtoSchema>

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_OwnerTypeGroupDto_' },
)

export type ODataQueryOptionsOwnerTypeGroupDto = Static<
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema
>

export const ODataQueryOptionsPaymentQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_PaymentQueryDto_' },
)

export type ODataQueryOptionsPaymentQueryDto = Static<typeof ODataQueryOptionsPaymentQueryDtoSchema>

export const ODataQueryOptionsProductDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_ProductDto_' },
)

export type ODataQueryOptionsProductDto = Static<typeof ODataQueryOptionsProductDtoSchema>

export const ODataQueryOptionsPurchaseQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_PurchaseQueryDto_' },
)

export type ODataQueryOptionsPurchaseQueryDto = Static<
  typeof ODataQueryOptionsPurchaseQueryDtoSchema
>

export const ODataQueryOptionsQuoteDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_QuoteDto_' },
)

export type ODataQueryOptionsQuoteDto = Static<typeof ODataQueryOptionsQuoteDtoSchema>

export const ODataQueryOptionsSaleRepsDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SaleRepsDto_' },
)

export type ODataQueryOptionsSaleRepsDto = Static<typeof ODataQueryOptionsSaleRepsDtoSchema>

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SalesCreditNoteQueryDto_' },
)

export type ODataQueryOptionsSalesCreditNoteQueryDto = Static<
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema
>

export const ODataQueryOptionsSalesEntryQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SalesEntryQueryDto_' },
)

export type ODataQueryOptionsSalesEntryQueryDto = Static<
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema
>

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SalesInvoiceQueryDto_' },
)

export type ODataQueryOptionsSalesInvoiceQueryDto = Static<
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema
>

export const ODataQueryOptionsSalesQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SalesQueryDto_' },
)

export type ODataQueryOptionsSalesQueryDto = Static<typeof ODataQueryOptionsSalesQueryDtoSchema>

export const ODataQueryOptionsSupplierQueryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_SupplierQueryDto_' },
)

export type ODataQueryOptionsSupplierQueryDto = Static<
  typeof ODataQueryOptionsSupplierQueryDtoSchema
>

export const ODataQueryOptionsUserDefinedFieldDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_UserDefinedFieldDto_' },
)

export type ODataQueryOptionsUserDefinedFieldDto = Static<
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema
>

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_VatAnalysisTypeDto_' },
)

export type ODataQueryOptionsVatAnalysisTypeDto = Static<
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema
>

export const ODataQueryOptionsVatCategoryDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_VatCategoryDto_' },
)

export type ODataQueryOptionsVatCategoryDto = Static<typeof ODataQueryOptionsVatCategoryDtoSchema>

export const ODataQueryOptionsVatRateDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_VatRateDto_' },
)

export type ODataQueryOptionsVatRateDto = Static<typeof ODataQueryOptionsVatRateDtoSchema>

export const ODataQueryOptionsVatTypeDtoSchema = Type.Object(
  {
    Context: Type.Optional(ODataQueryContextSchema),
    Filter: Type.Optional(FilterQueryOptionSchema),
    IfMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    IfNoneMatch: Type.Optional(Type.Object({}, { readOnly: true })),
    InlineCount: Type.Optional(InlineCountQueryOptionSchema),
    OrderBy: Type.Optional(OrderByQueryOptionSchema),
    RawValues: Type.Optional(ODataRawQueryOptionsSchema),
    Request: Type.Optional(Type.Object({}, { readOnly: true })),
    SelectExpand: Type.Optional(SelectExpandQueryOptionSchema),
    Skip: Type.Optional(SkipQueryOptionSchema),
    Top: Type.Optional(TopQueryOptionSchema),
    Validator: Type.Optional(ODataQueryValidatorSchema),
  },
  { ref: 'ODataQueryOptions_VatTypeDto_' },
)

export type ODataQueryOptionsVatTypeDto = Static<typeof ODataQueryOptionsVatTypeDtoSchema>

export const OwnerTypeDtoSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    recordTypeGroupId: Type.Optional(Type.Integer()),
  },
  { ref: 'OwnerTypeDto' },
)

export type OwnerTypeDto = Static<typeof OwnerTypeDtoSchema>

export const OwnerTypeGroupDtoSchema = Type.Object(
  { description: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) },
  { ref: 'OwnerTypeGroupDto' },
)

export type OwnerTypeGroupDto = Static<typeof OwnerTypeGroupDtoSchema>

export const PageResultAccountDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(AccountDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_AccountDto_' },
)

export type PageResultAccountDto = Static<typeof PageResultAccountDtoSchema>

export const PageResultAnalysisCategoryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(AnalysisCategoryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_AnalysisCategoryDto_' },
)

export type PageResultAnalysisCategoryDto = Static<typeof PageResultAnalysisCategoryDtoSchema>

export const PageResultBankAccountQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(BankAccountQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_BankAccountQueryDto_' },
)

export type PageResultBankAccountQueryDto = Static<typeof PageResultBankAccountQueryDtoSchema>

export const PageResultBookTranTypeDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(BookTranTypeDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_BookTranTypeDto_' },
)

export type PageResultBookTranTypeDto = Static<typeof PageResultBookTranTypeDtoSchema>

export const PageResultCashPaymentQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(CashPaymentQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_CashPaymentQueryDto_' },
)

export type PageResultCashPaymentQueryDto = Static<typeof PageResultCashPaymentQueryDtoSchema>

export const PageResultCashReceiptQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(CashReceiptQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_CashReceiptQueryDto_' },
)

export type PageResultCashReceiptQueryDto = Static<typeof PageResultCashReceiptQueryDtoSchema>

export const PageResultCategoryTypeDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(CategoryTypeDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_CategoryTypeDto_' },
)

export type PageResultCategoryTypeDto = Static<typeof PageResultCategoryTypeDtoSchema>

export const PageResultCompanySettingDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(CompanySettingDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_CompanySettingDto_' },
)

export type PageResultCompanySettingDto = Static<typeof PageResultCompanySettingDtoSchema>

export const PageResultCustomerQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(CustomerQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_CustomerQueryDto_' },
)

export type PageResultCustomerQueryDto = Static<typeof PageResultCustomerQueryDtoSchema>

export const PageResultOwnerTypeDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(OwnerTypeDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_OwnerTypeDto_' },
)

export type PageResultOwnerTypeDto = Static<typeof PageResultOwnerTypeDtoSchema>

export const PageResultOwnerTypeGroupDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(OwnerTypeGroupDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_OwnerTypeGroupDto_' },
)

export type PageResultOwnerTypeGroupDto = Static<typeof PageResultOwnerTypeGroupDtoSchema>

export const PaymentQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bankAccountCode: Type.Optional(Type.String()),
    bankAccountId: Type.Optional(Type.Integer()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    discount: Type.Optional(Type.Number()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    note: Type.Optional(Type.String()),
    plaidTransactionId: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    transferBankCode: Type.Optional(Type.String()),
    transferBankId: Type.Optional(Type.Integer()),
    unallocated: Type.Optional(Type.Number()),
  },
  { ref: 'PaymentQueryDto' },
)

export type PaymentQueryDto = Static<typeof PaymentQueryDtoSchema>

export const PageResultPaymentQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(PaymentQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_PaymentQueryDto_' },
)

export type PageResultPaymentQueryDto = Static<typeof PageResultPaymentQueryDtoSchema>

export const PageResultProductDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(ProductDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_ProductDto_' },
)

export type PageResultProductDto = Static<typeof PageResultProductDtoSchema>

export const PurchaseQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    postponedAccounting: Type.Optional(Type.Boolean()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    supplierId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unallocated: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'PurchaseQueryDto' },
)

export type PurchaseQueryDto = Static<typeof PurchaseQueryDtoSchema>

export const PageResultPurchaseQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(PurchaseQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_PurchaseQueryDto_' },
)

export type PageResultPurchaseQueryDto = Static<typeof PageResultPurchaseQueryDtoSchema>

export const PageResultQuoteDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(QuoteDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_QuoteDto_' },
)

export type PageResultQuoteDto = Static<typeof PageResultQuoteDtoSchema>

export const PageResultSaleRepsDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SaleRepsDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SaleRepsDto_' },
)

export type PageResultSaleRepsDto = Static<typeof PageResultSaleRepsDtoSchema>

export const ProductTranQueryDtoSchema = Type.Object(
  {
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    amount: Type.Optional(Type.Number({ readOnly: true })),
    amountNet: Type.Optional(Type.Number({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
    productCode: Type.Optional(Type.String()),
    productId: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Number()),
    tranNotes: Type.Optional(Type.Array(Type.String())),
    unitPrice: Type.Optional(Type.Number()),
    vat: Type.Optional(Type.Number({ readOnly: true })),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatRateId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProductTranQueryDto' },
)

export type ProductTranQueryDto = Static<typeof ProductTranQueryDtoSchema>

export const SalesCreditNoteQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    deliveryTo: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    loType: Type.Optional(Type.String()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    ourReference: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    productTrans: Type.Optional(Type.Array(ProductTranQueryDtoSchema)),
    quoteId: Type.Optional(Type.Integer()),
    reference: Type.Optional(Type.String()),
    saleRepCode: Type.Optional(Type.String()),
    saleRepId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatTypeId: Type.Optional(Type.Integer()),
    yourReference: Type.Optional(Type.String()),
  },
  { ref: 'SalesCreditNoteQueryDto' },
)

export type SalesCreditNoteQueryDto = Static<typeof SalesCreditNoteQueryDtoSchema>

export const PageResultSalesCreditNoteQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SalesCreditNoteQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SalesCreditNoteQueryDto_' },
)

export type PageResultSalesCreditNoteQueryDto = Static<
  typeof PageResultSalesCreditNoteQueryDtoSchema
>

export const SalesEntryQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    detailCollection: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'SalesEntryQueryDto' },
)

export type SalesEntryQueryDto = Static<typeof SalesEntryQueryDtoSchema>

export const PageResultSalesEntryQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SalesEntryQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SalesEntryQueryDto_' },
)

export type PageResultSalesEntryQueryDto = Static<typeof PageResultSalesEntryQueryDtoSchema>

export const SalesInvoiceQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    deliveryTo: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    loType: Type.Optional(Type.String()),
    netGoods: Type.Optional(Type.Number()),
    netServices: Type.Optional(Type.Number()),
    note: Type.Optional(Type.String()),
    ourReference: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    productTrans: Type.Optional(Type.Array(ProductTranQueryDtoSchema)),
    quoteId: Type.Optional(Type.Integer()),
    reference: Type.Optional(Type.String()),
    saleRepCode: Type.Optional(Type.String()),
    saleRepId: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatTypeId: Type.Optional(Type.Integer()),
    yourReference: Type.Optional(Type.String()),
  },
  { ref: 'SalesInvoiceQueryDto' },
)

export type SalesInvoiceQueryDto = Static<typeof SalesInvoiceQueryDtoSchema>

export const PageResultSalesInvoiceQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SalesInvoiceQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SalesInvoiceQueryDto_' },
)

export type PageResultSalesInvoiceQueryDto = Static<typeof PageResultSalesInvoiceQueryDtoSchema>

export const SalesQueryDtoSchema = Type.Object(
  {
    acCode: Type.Optional(Type.String()),
    acEntries: Type.Optional(Type.Array(AcEntryDtoSchema)),
    bookTranTypeId: Type.Optional(Type.Integer()),
    customFields: Type.Optional(Type.Array(AcudfValueDtoSchema)),
    customerId: Type.Optional(Type.Integer()),
    details: Type.Optional(Type.String()),
    entryDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    loType: Type.Optional(Type.String()),
    note: Type.Optional(Type.String()),
    procDate: Type.Optional(Type.String({ format: 'date-time' })),
    reference: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
    totalNet: Type.Optional(Type.Number()),
    totalVAT: Type.Optional(Type.Number()),
    unpaid: Type.Optional(Type.Number()),
    vatEntries: Type.Optional(Type.Array(VatEntryDtoSchema)),
    vatTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'SalesQueryDto' },
)

export type SalesQueryDto = Static<typeof SalesQueryDtoSchema>

export const PageResultSalesQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SalesQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SalesQueryDto_' },
)

export type PageResultSalesQueryDto = Static<typeof PageResultSalesQueryDtoSchema>

export const SupplierQueryDtoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
    additionalEmails: Type.Optional(Type.Array(Type.String())),
    address: Type.Optional(Type.Array(Type.String())),
    authCode: Type.Optional(Type.String()),
    bank: Type.Optional(EFTBankDtoSchema),
    businessIdentifierCode: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    contact: Type.Optional(Type.String()),
    eFTReference: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    fax: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    internationalBankAccountNumber: Type.Optional(Type.String()),
    mobile: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    ourCode: Type.Optional(Type.String()),
    ownerTypeId: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.String()),
    postponedAccounting: Type.Optional(Type.Boolean()),
    timestamp: Type.Optional(Type.String()),
    vatAnalysisTypeId: Type.Optional(Type.Integer()),
    vatReg: Type.Optional(Type.String()),
    vatType: Type.Optional(Type.Integer()),
  },
  { ref: 'SupplierQueryDto' },
)

export type SupplierQueryDto = Static<typeof SupplierQueryDtoSchema>

export const PageResultSupplierQueryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(SupplierQueryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_SupplierQueryDto_' },
)

export type PageResultSupplierQueryDto = Static<typeof PageResultSupplierQueryDtoSchema>

export const UserDefinedFieldDtoSchema = Type.Object(
  {
    categoryTypeId: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    orderIndex: Type.Optional(Type.Integer()),
  },
  { ref: 'UserDefinedFieldDto' },
)

export type UserDefinedFieldDto = Static<typeof UserDefinedFieldDtoSchema>

export const PageResultUserDefinedFieldDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(UserDefinedFieldDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_UserDefinedFieldDto_' },
)

export type PageResultUserDefinedFieldDto = Static<typeof PageResultUserDefinedFieldDtoSchema>

export const VatAnalysisTypeDtoSchema = Type.Object(
  { description: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) },
  { ref: 'VatAnalysisTypeDto' },
)

export type VatAnalysisTypeDto = Static<typeof VatAnalysisTypeDtoSchema>

export const PageResultVatAnalysisTypeDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(VatAnalysisTypeDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_VatAnalysisTypeDto_' },
)

export type PageResultVatAnalysisTypeDto = Static<typeof PageResultVatAnalysisTypeDtoSchema>

export const VatCategoryDtoSchema = Type.Object(
  { description: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) },
  { ref: 'VatCategoryDto' },
)

export type VatCategoryDto = Static<typeof VatCategoryDtoSchema>

export const PageResultVatCategoryDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(VatCategoryDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_VatCategoryDto_' },
)

export type PageResultVatCategoryDto = Static<typeof PageResultVatCategoryDtoSchema>

export const VatRateDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    isActive: Type.Optional(Type.Boolean()),
    isDefault: Type.Optional(Type.Boolean()),
    orderIndex: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
    timestamp: Type.Optional(Type.String()),
    vatCategoryId: Type.Optional(Type.Integer()),
  },
  { ref: 'VatRateDto' },
)

export type VatRateDto = Static<typeof VatRateDtoSchema>

export const PageResultVatRateDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(VatRateDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_VatRateDto_' },
)

export type PageResultVatRateDto = Static<typeof PageResultVatRateDtoSchema>

export const VatTypeDtoSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isNotApplicable: Type.Optional(Type.Boolean()),
    isOnlyZero: Type.Optional(Type.Boolean()),
  },
  { ref: 'VatTypeDto' },
)

export type VatTypeDto = Static<typeof VatTypeDtoSchema>

export const PageResultVatTypeDtoSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer()),
    Items: Type.Optional(Type.Array(VatTypeDtoSchema)),
    NextPageLink: Type.Optional(Type.String()),
  },
  { ref: 'PageResult_VatTypeDto_' },
)

export type PageResultVatTypeDto = Static<typeof PageResultVatTypeDtoSchema>

export const QuoteGeneratingInvoiceDtoSchema = Type.Object(
  {
    quoteId: Type.Optional(Type.Integer()),
    saleInvoice: Type.Optional(SalesInvoiceCreditNoteDtoSchema),
  },
  { ref: 'QuoteGeneratingInvoiceDto' },
)

export type QuoteGeneratingInvoiceDto = Static<typeof QuoteGeneratingInvoiceDtoSchema>

export const SalesInvoiceEmailInfoDtoSchema = Type.Object(
  {
    bccAddresses: Type.Optional(Type.Array(Type.String())),
    messageBody: Type.Optional(Type.String()),
    salesInvoiceId: Type.Optional(Type.Integer()),
    toAddress: Type.Optional(Type.String()),
  },
  {
    ref: 'SalesInvoiceEmailInfoDto',
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        salesInvoiceId: 1,
        toAddress: 'to@email.com',
      },
    ],
  },
)

export type SalesInvoiceEmailInfoDto = Static<typeof SalesInvoiceEmailInfoDtoSchema>

export const VatRatesByVatCategoryDtoSchema = Type.Object(
  {
    vatCategoryId: Type.Optional(Type.Integer()),
    vatRates: Type.Optional(Type.Array(VatRateDtoSchema)),
  },
  {
    ref: 'VatRatesByVatCategoryDto',
    examples: [
      {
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
    ],
  },
)

export type VatRatesByVatCategoryDto = Static<typeof VatRatesByVatCategoryDtoSchema>

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuoteDtoSchema)) } },
  description: 'Information of Quote to create.',
  required: true,
}
