import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcEntryDtoSchema = z.object({
  accountCode: z.string().exactOptional(),
  analysisCategoryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.number().exactOptional(),
})

export type AcEntryDto = z.infer<typeof AcEntryDtoSchema>

export const AccountDtoSchema = z.object({
  accountGroup: z.string().exactOptional(),
  accountType: z.string().exactOptional(),
  code: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AccountDto = z.infer<typeof AccountDtoSchema>

export const AccountTranDtoSchema = z.object({
  bookTranId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bookTransactionReference: z.string().exactOptional(),
  bookTypeDesc: z.string().exactOptional(),
  credit: z.number().exactOptional(),
  debit: z.number().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AccountTranDto = z.infer<typeof AccountTranDtoSchema>

export const AcudfValueDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  userDefinedFieldId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.string().exactOptional(),
})

export type AcudfValueDto = z.infer<typeof AcudfValueDtoSchema>

export const AnalysisCategoryDtoSchema = z.object({
  accountCode: z.string().exactOptional(),
  accountId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  categoryTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  orderIndex: z.int32().exactOptional(),
})

export type AnalysisCategoryDto = z.infer<typeof AnalysisCategoryDtoSchema>

export const BankAccountDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    accountName: z.string().exactOptional(),
    accountNumber: z.string().exactOptional(),
    address: z.array(z.string()).exactOptional(),
    bankFeedSource: z.int32().exactOptional(),
    businessIdentifierCodes: z.string().exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    creditorScheme: z.string().exactOptional(),
    details: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    internationalBankAccountNumber: z.string().exactOptional(),
    isDefaultBank: z.boolean().exactOptional(),
    lastChq: z.string().exactOptional(),
    nominalAcCode: z.string().exactOptional(),
    oBalance: z.number().exactOptional(),
    sortCode: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
  })
  .meta({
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
  })

export type BankAccountDto = z.infer<typeof BankAccountDtoSchema>

export const BankAccountQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  accountName: z.string().exactOptional(),
  accountNumber: z.string().exactOptional(),
  address: z.array(z.string()).exactOptional(),
  bankFeedSource: z.int32().exactOptional(),
  businessIdentifierCodes: z.string().exactOptional(),
  categoryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creditorScheme: z.string().exactOptional(),
  details: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  internationalBankAccountNumber: z.string().exactOptional(),
  isDefaultBank: z.boolean().exactOptional(),
  lastChq: z.string().exactOptional(),
  nominalAcCode: z.string().exactOptional(),
  sortCode: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
})

export type BankAccountQueryDto = z.infer<typeof BankAccountQueryDtoSchema>

export const BatchItemBankAccountDtoSchema = z
  .object({
    item: BankAccountDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemBankAccountDto = z.infer<typeof BatchItemBankAccountDtoSchema>

export const CashPaymentDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    acEntries: z.array(AcEntryDtoSchema).exactOptional(),
    bankAccountCode: z.string().exactOptional(),
    bankAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    detailCollection: z.array(z.string()).exactOptional(),
    discount: z.number().exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ledger: z.number().exactOptional(),
    lodgement: z.number().exactOptional(),
    note: z.string().exactOptional(),
    plaidTransactionId: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    supplierId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
  })
  .meta({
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
  })

export type CashPaymentDto = z.infer<typeof CashPaymentDtoSchema>

export const BatchItemCashPaymentDtoSchema = z
  .object({
    item: CashPaymentDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemCashPaymentDto = z.infer<typeof BatchItemCashPaymentDtoSchema>

export const VatEntryDtoSchema = z.object({
  amount: z.number().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentage: z.number().exactOptional(),
  vatRateId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VatEntryDto = z.infer<typeof VatEntryDtoSchema>

export const CashReceiptDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    acEntries: z.array(AcEntryDtoSchema).exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    detailCollection: z.array(z.string()).exactOptional(),
    discount: z.number().exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ledger: z.number().exactOptional(),
    note: z.string().exactOptional(),
    plaidTransactionId: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    unallocated: z.number().exactOptional(),
    vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
    vatTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type CashReceiptDto = z.infer<typeof CashReceiptDtoSchema>

export const BatchItemCashReceiptDtoSchema = z
  .object({
    item: CashReceiptDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemCashReceiptDto = z.infer<typeof BatchItemCashReceiptDtoSchema>

export const EFTBankDtoSchema = z.object({
  branch: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  sortCode: z.string().exactOptional(),
})

export type EFTBankDto = z.infer<typeof EFTBankDtoSchema>

export const OwnerOpeningBalanceInPeriodsDtoSchema = z.object({
  currentMonth: z.number().exactOptional(),
  oneMonthOld: z.number().exactOptional(),
  threeMonthsOld: z.number().exactOptional(),
  twoMonthsOld: z.number().exactOptional(),
})

export type OwnerOpeningBalanceInPeriodsDto = z.infer<typeof OwnerOpeningBalanceInPeriodsDtoSchema>

export const OwnerOpeningBalanceVatEntryDtoSchema = z.object({
  amount: z.number().exactOptional(),
  vatRateId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OwnerOpeningBalanceVatEntryDto = z.infer<typeof OwnerOpeningBalanceVatEntryDtoSchema>

export const OwnerOpeningBalanceDtoSchema = z.object({
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isChanged: z.boolean().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  reference: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatEntries: z.array(OwnerOpeningBalanceVatEntryDtoSchema).exactOptional(),
})

export type OwnerOpeningBalanceDto = z.infer<typeof OwnerOpeningBalanceDtoSchema>

export const CustomerDtoSchema = z
  .object({
    accountName: z.string().exactOptional(),
    accountNumber: z.string().exactOptional(),
    additionalEmails: z.array(z.string()).exactOptional(),
    address: z.array(z.string()).exactOptional(),
    authCode: z.string().exactOptional(),
    bank: EFTBankDtoSchema.exactOptional(),
    businessIdentifierCode: z.string().exactOptional(),
    code: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    delivery: z.array(z.string()).exactOptional(),
    eFTReference: z.string().exactOptional(),
    email: z.string().exactOptional(),
    fax: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    internationalBankAccountNumber: z.string().exactOptional(),
    ledgerBalance: z.number().exactOptional(),
    mobile: z.string().exactOptional(),
    name: z.string().exactOptional(),
    openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema.exactOptional(),
    openingBalances: z.array(OwnerOpeningBalanceDtoSchema).exactOptional(),
    ourCode: z.string().exactOptional(),
    ownerTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    phone: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
    vatAnalysisTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vatReg: z.string().exactOptional(),
    vatType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type CustomerDto = z.infer<typeof CustomerDtoSchema>

export const BatchItemCustomerDtoSchema = z
  .object({
    item: CustomerDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemCustomerDto = z.infer<typeof BatchItemCustomerDtoSchema>

export const PaymentDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    acEntries: z.array(AcEntryDtoSchema).exactOptional(),
    bankAccountCode: z.string().exactOptional(),
    bankAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    detailCollection: z.array(z.string()).exactOptional(),
    discount: z.number().exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    note: z.string().exactOptional(),
    plaidTransactionId: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    reference: z.string().exactOptional(),
    supplierId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    transferBankCode: z.string().exactOptional(),
    transferBankId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    unallocated: z.number().exactOptional(),
  })
  .meta({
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
  })

export type PaymentDto = z.infer<typeof PaymentDtoSchema>

export const BatchItemPaymentDtoSchema = z
  .object({
    item: PaymentDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemPaymentDto = z.infer<typeof BatchItemPaymentDtoSchema>

export const ProductDtoSchema = z
  .object({
    details: z.array(z.string()).exactOptional(),
    grossUnitPrice: z.boolean().exactOptional(),
    hasDefaultVatRate: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    productTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stockCode: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
    unitPrice: z.number().exactOptional(),
    vatAnalysisTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vatRateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type ProductDto = z.infer<typeof ProductDtoSchema>

export const BatchItemProductDtoSchema = z
  .object({
    item: ProductDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemProductDto = z.infer<typeof BatchItemProductDtoSchema>

export const PurchaseDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    acEntries: z.array(AcEntryDtoSchema).exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    detailCollection: z.array(z.string()).exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isDiscrepancyAccepted: z.boolean().exactOptional(),
    netGoods: z.number().exactOptional(),
    netServices: z.number().exactOptional(),
    note: z.string().exactOptional(),
    postponedAccounting: z.boolean().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    reference: z.string().exactOptional(),
    supplierId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    totalNet: z.number().exactOptional(),
    totalVAT: z.number().exactOptional(),
    unallocated: z.number().exactOptional(),
    unpaid: z.number().exactOptional(),
    vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
    vatTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type PurchaseDto = z.infer<typeof PurchaseDtoSchema>

export const BatchItemPurchaseDtoSchema = z
  .object({
    item: PurchaseDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemPurchaseDto = z.infer<typeof BatchItemPurchaseDtoSchema>

export const QuoteAcEntriesDtoSchema = z.object({
  accountCode: z.string().exactOptional(),
  analysisCategoryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  companyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quoteProductTranId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.number().exactOptional(),
})

export type QuoteAcEntriesDto = z.infer<typeof QuoteAcEntriesDtoSchema>

export const QuoteProductTransDtoSchema = z.object({
  acEntries: z.array(QuoteAcEntriesDtoSchema).exactOptional(),
  amount: z.number().exactOptional(),
  companyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentage: z.number().exactOptional(),
  productCode: z.string().exactOptional(),
  productId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quantity: z.number().exactOptional(),
  tranNotes: z.array(z.string()).exactOptional(),
  unitPrice: z.number().exactOptional(),
  vatAmount: z.number().exactOptional(),
  vatAnalysisTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatRateId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type QuoteProductTransDto = z.infer<typeof QuoteProductTransDtoSchema>

export const QuoteDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    closedDate: z.iso.datetime({ offset: true }).exactOptional(),
    comments: z.string().exactOptional(),
    companyId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    customerOwnerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customerOwnerName: z.string().exactOptional(),
    ddNumber: z.string().exactOptional(),
    deliveryList: z.string().exactOptional(),
    deliveryTo: z.array(z.string()).exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    layoutType: z.int32().exactOptional(),
    note: z.string().exactOptional(),
    poNumber: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    productTrans: z.array(QuoteProductTransDtoSchema).exactOptional(),
    reference: z.string().exactOptional(),
    saleInvoiceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    saleRepCode: z.string().exactOptional(),
    saleRepId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timeStamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    totalNet: z.number().exactOptional(),
    totalVat: z.number().exactOptional(),
    vatTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type QuoteDto = z.infer<typeof QuoteDtoSchema>

export const BatchItemQuoteDtoSchema = z
  .object({
    item: QuoteDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemQuoteDto = z.infer<typeof BatchItemQuoteDtoSchema>

export const SaleRepsDtoSchema = z
  .object({
    code: z.string().exactOptional(),
    companyId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    email: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    timeStamp: z.string().exactOptional(),
  })
  .meta({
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
  })

export type SaleRepsDto = z.infer<typeof SaleRepsDtoSchema>

export const BatchItemSaleRepsDtoSchema = z
  .object({
    item: SaleRepsDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemSaleRepsDto = z.infer<typeof BatchItemSaleRepsDtoSchema>

export const SalesEntryDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    acEntries: z.array(AcEntryDtoSchema).exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    detailCollection: z.array(z.string()).exactOptional(),
    details: z.string().exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    netGoods: z.number().exactOptional(),
    netServices: z.number().exactOptional(),
    note: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    reference: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    totalNet: z.number().exactOptional(),
    totalVAT: z.number().exactOptional(),
    unpaid: z.number().exactOptional(),
    vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
    vatTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type SalesEntryDto = z.infer<typeof SalesEntryDtoSchema>

export const BatchItemSalesEntryDtoSchema = z
  .object({
    item: SalesEntryDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemSalesEntryDto = z.infer<typeof BatchItemSalesEntryDtoSchema>

export const ProductTranDtoSchema = z.object({
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  amount: z.number().exactOptional(),
  amountNet: z.number(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentage: z.number().exactOptional(),
  productCode: z.string().exactOptional(),
  productId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quantity: z.number().exactOptional(),
  tranNotes: z.array(z.string()).exactOptional(),
  unitPrice: z.number().exactOptional(),
  vat: z.number().exactOptional(),
  vatAnalysisTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatRateId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProductTranDto = z.infer<typeof ProductTranDtoSchema>

export const SalesInvoiceCreditNoteDtoSchema = z
  .object({
    acCode: z.string().exactOptional(),
    bookTranTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    customFields: z.array(AcudfValueDtoSchema).exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deliveryTo: z.array(z.string()).exactOptional(),
    details: z.string().exactOptional(),
    entryDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    loType: z.string().exactOptional(),
    netGoods: z.number().exactOptional(),
    netServices: z.number().exactOptional(),
    note: z.string().exactOptional(),
    ourReference: z.string().exactOptional(),
    procDate: z.iso.datetime({ offset: true }).exactOptional(),
    productTrans: z.array(ProductTranDtoSchema).exactOptional(),
    quoteId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    reference: z.string().exactOptional(),
    saleRepCode: z.string().exactOptional(),
    saleRepId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timestamp: z.string().exactOptional(),
    total: z.number().exactOptional(),
    totalNet: z.number().exactOptional(),
    totalVAT: z.number().exactOptional(),
    unpaid: z.number().exactOptional(),
    vatTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    yourReference: z.string().exactOptional(),
  })
  .meta({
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
  })

export type SalesInvoiceCreditNoteDto = z.infer<typeof SalesInvoiceCreditNoteDtoSchema>

export const BatchItemSalesInvoiceCreditNoteDtoSchema = z
  .object({
    item: SalesInvoiceCreditNoteDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemSalesInvoiceCreditNoteDto = z.infer<
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema
>

export const SupplierDtoSchema = z
  .object({
    accountName: z.string().exactOptional(),
    accountNumber: z.string().exactOptional(),
    additionalEmails: z.array(z.string()).exactOptional(),
    address: z.array(z.string()).exactOptional(),
    authCode: z.string().exactOptional(),
    bank: EFTBankDtoSchema.exactOptional(),
    businessIdentifierCode: z.string().exactOptional(),
    code: z.string().exactOptional(),
    contact: z.string().exactOptional(),
    eFTReference: z.string().exactOptional(),
    email: z.string().exactOptional(),
    fax: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    internationalBankAccountNumber: z.string().exactOptional(),
    ledgerBalance: z.number().exactOptional(),
    mobile: z.string().exactOptional(),
    name: z.string().exactOptional(),
    openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema.exactOptional(),
    openingBalances: z.array(OwnerOpeningBalanceDtoSchema).exactOptional(),
    ourCode: z.string().exactOptional(),
    ownerTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    phone: z.string().exactOptional(),
    postponedAccounting: z.boolean().exactOptional(),
    timestamp: z.string().exactOptional(),
    vatAnalysisTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vatReg: z.string().exactOptional(),
    vatType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type SupplierDto = z.infer<typeof SupplierDtoSchema>

export const BatchItemSupplierDtoSchema = z
  .object({
    item: SupplierDtoSchema.exactOptional(),
    opCode: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BatchItemSupplierDto = z.infer<typeof BatchItemSupplierDtoSchema>

export const BookTranTypeDtoSchema = z.object({
  code: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BookTranTypeDto = z.infer<typeof BookTranTypeDtoSchema>

export const CashPaymentQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bankAccountCode: z.string().exactOptional(),
  bankAccountId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  detailCollection: z.array(z.string()).exactOptional(),
  discount: z.number().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ledger: z.number().exactOptional(),
  lodgement: z.number().exactOptional(),
  note: z.string().exactOptional(),
  plaidTransactionId: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  supplierId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  unallocated: z.number().exactOptional(),
})

export type CashPaymentQueryDto = z.infer<typeof CashPaymentQueryDtoSchema>

export const CashReceiptQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  detailCollection: z.array(z.string()).exactOptional(),
  discount: z.number().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ledger: z.number().exactOptional(),
  note: z.string().exactOptional(),
  plaidTransactionId: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  unallocated: z.number().exactOptional(),
  vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CashReceiptQueryDto = z.infer<typeof CashReceiptQueryDtoSchema>

export const CategoryTypeDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CategoryTypeDto = z.infer<typeof CategoryTypeDtoSchema>

export const CompanyFinancialYearViewModelSchema = z.object({
  firstMonth: z.int32().exactOptional(),
  startMonth: z.int32().exactOptional(),
  startYear: z.int32().exactOptional(),
})

export type CompanyFinancialYearViewModel = z.infer<typeof CompanyFinancialYearViewModelSchema>

export const CompanyGeneralDetaisViewModelSchema = z.object({
  companyAddresses: z.array(z.string()).exactOptional(),
  companyName: z.string().exactOptional(),
  currencyCode: z.string().exactOptional(),
  currencyDescription: z.string().exactOptional(),
  currencyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currentcySymbol: z.string().exactOptional(),
  emails: z.array(z.string()).exactOptional(),
  faxes: z.array(z.string()).exactOptional(),
  phones: z.array(z.string()).exactOptional(),
  regionDescription: z.string().exactOptional(),
  regionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatReg: z.string().exactOptional(),
})

export type CompanyGeneralDetaisViewModel = z.infer<typeof CompanyGeneralDetaisViewModelSchema>

export const CompanyOptionDtoSchema = z.object({
  allowEntryOfGrossPriceInInvoicing: z.boolean().exactOptional(),
  creditInputForReverseChargeVAT: z.boolean().exactOptional(),
  creditNoteJournalAgeingName: z.string().exactOptional(),
  creditNoteJournalAgeingValue: z.int32().exactOptional(),
  discrepancyAllowed: z.number().exactOptional(),
  enableVOCRReporting: z.boolean().exactOptional(),
  marginVatScheme: z.boolean().exactOptional(),
  printOSItemsOnly: z.boolean().exactOptional(),
  purchasesVatAnalysisType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  salesVatAnalysisType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  useAllocations: z.boolean().exactOptional(),
  useNominal: z.boolean().exactOptional(),
  useNominalCode: z.boolean().exactOptional(),
  vocrSettingValue: z.boolean().exactOptional(),
})

export type CompanyOptionDto = z.infer<typeof CompanyOptionDtoSchema>

export const CompanyOptionViewModelSchema = z.object({
  allowEntryOfGrossPriceInInvoicing: z.boolean().exactOptional(),
  creditInputForReverseChargeVAT: z.boolean().exactOptional(),
  creditNoteJournalAgeingName: z.string().exactOptional(),
  creditNoteJournalAgeingValue: z.int32().exactOptional(),
  discrepancyAllowed: z.number().exactOptional(),
  enableVOCRReporting: z.boolean().exactOptional(),
  marginVatScheme: z.boolean().exactOptional(),
  printOSItemsOnly: z.boolean().exactOptional(),
  purchasesVatAnalysisType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  salesVatAnalysisType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  useAllocations: z.boolean().exactOptional(),
  useNominal: z.boolean().exactOptional(),
  useNominalCode: z.boolean().exactOptional(),
  vocrSettingValue: z.boolean().exactOptional(),
})

export type CompanyOptionViewModel = z.infer<typeof CompanyOptionViewModelSchema>

export const CompanyReferenceSettingViewModelSchema = z.object({
  creditorsJournal: z.boolean().exactOptional(),
  debtorsJournal: z.boolean().exactOptional(),
  purchases: z.boolean().exactOptional(),
  sales: z.boolean().exactOptional(),
})

export type CompanyReferenceSettingViewModel = z.infer<
  typeof CompanyReferenceSettingViewModelSchema
>

export const CompanySettingDtoSchema = z.object({
  enableVOCRReporting: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  useAllocations: z.boolean().exactOptional(),
  value: z.string().exactOptional(),
  vocrSettingValue: z.boolean().exactOptional(),
})

export type CompanySettingDto = z.infer<typeof CompanySettingDtoSchema>

export const CompanySetupConfigViewModelSchema = z.object({
  financialYear: CompanyFinancialYearViewModelSchema.exactOptional(),
  generalDetails: CompanyGeneralDetaisViewModelSchema.exactOptional(),
  options: CompanyOptionViewModelSchema.exactOptional(),
  referenceSettings: CompanyReferenceSettingViewModelSchema.exactOptional(),
})

export type CompanySetupConfigViewModel = z.infer<typeof CompanySetupConfigViewModelSchema>

export const CustomerQueryDtoSchema = z.object({
  accountName: z.string().exactOptional(),
  accountNumber: z.string().exactOptional(),
  additionalEmails: z.array(z.string()).exactOptional(),
  address: z.array(z.string()).exactOptional(),
  authCode: z.string().exactOptional(),
  bank: EFTBankDtoSchema.exactOptional(),
  businessIdentifierCode: z.string().exactOptional(),
  code: z.string().exactOptional(),
  contact: z.string().exactOptional(),
  delivery: z.array(z.string()).exactOptional(),
  eFTReference: z.string().exactOptional(),
  email: z.string().exactOptional(),
  fax: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  internationalBankAccountNumber: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  name: z.string().exactOptional(),
  ourCode: z.string().exactOptional(),
  ownerTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  phone: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
  vatAnalysisTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatReg: z.string().exactOptional(),
  vatType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CustomerQueryDto = z.infer<typeof CustomerQueryDtoSchema>

export const EmailQuoteDtoSchema = z
  .object({
    bccAddresses: z.array(z.string()).exactOptional(),
    messageBody: z.string().exactOptional(),
    quoteId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    toAddress: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        quoteId: 1,
        toAddress: 'to@email.com',
      },
    ],
  })

export type EmailQuoteDto = z.infer<typeof EmailQuoteDtoSchema>

export const EmailStatementDtoSchema = z
  .object({
    bccAddresses: z.array(z.string()).exactOptional(),
    customerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fromPeriod: z.iso.datetime({ offset: true }).exactOptional(),
    messageBody: z.string().exactOptional(),
    minimumBalance: z.number().exactOptional(),
    toAddress: z.string().exactOptional(),
    toPeriod: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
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
  })

export type EmailStatementDto = z.infer<typeof EmailStatementDtoSchema>

export const IEdmTypeSchema = z.object({
  TypeKind: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
    ])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type IEdmType = z.infer<typeof IEdmTypeSchema>

export const IEdmTypeReferenceSchema = z.object({
  Definition: IEdmTypeSchema.exactOptional(),
  IsNullable: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type IEdmTypeReference = z.infer<typeof IEdmTypeReferenceSchema>

export const SingleValueNodeSchema = z.object({
  Kind: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal(7),
      z.literal(8),
      z.literal(9),
      z.literal(10),
      z.literal(11),
      z.literal(12),
      z.literal(13),
      z.literal(14),
      z.literal(15),
      z.literal(16),
      z.literal(17),
      z.literal(18),
      z.literal(19),
      z.literal(20),
    ])
    .meta({ readOnly: true })
    .exactOptional(),
  TypeReference: IEdmTypeReferenceSchema.exactOptional(),
})

export type SingleValueNode = z.infer<typeof SingleValueNodeSchema>

export const RangeVariableSchema = z.object({
  Kind: z.int32().meta({ readOnly: true }).exactOptional(),
  Name: z.string().meta({ readOnly: true }).exactOptional(),
  TypeReference: IEdmTypeReferenceSchema.exactOptional(),
})

export type RangeVariable = z.infer<typeof RangeVariableSchema>

export const FilterClauseSchema = z.object({
  Expression: SingleValueNodeSchema.exactOptional(),
  ItemType: IEdmTypeReferenceSchema.exactOptional(),
  RangeVariable: RangeVariableSchema.exactOptional(),
})

export type FilterClause = z.infer<typeof FilterClauseSchema>

export const IEdmDirectValueAnnotationsManagerSchema = z.object({})

export type IEdmDirectValueAnnotationsManager = z.infer<
  typeof IEdmDirectValueAnnotationsManagerSchema
>

export const IEdmSchemaElementSchema = z.object({
  Name: z.string().meta({ readOnly: true }).exactOptional(),
  Namespace: z.string().meta({ readOnly: true }).exactOptional(),
  SchemaElementKind: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type IEdmSchemaElement = z.infer<typeof IEdmSchemaElementSchema>

export const IEdmVocabularyAnnotatableSchema = z.object({})

export type IEdmVocabularyAnnotatable = z.infer<typeof IEdmVocabularyAnnotatableSchema>

export const IEdmTermSchema = z.object({
  Name: z.string().meta({ readOnly: true }).exactOptional(),
  Namespace: z.string().meta({ readOnly: true }).exactOptional(),
  SchemaElementKind: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .meta({ readOnly: true })
    .exactOptional(),
  TermKind: z
    .union([z.literal(0), z.literal(1), z.literal(2)])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type IEdmTerm = z.infer<typeof IEdmTermSchema>

export const IEdmVocabularyAnnotationSchema = z.object({
  Qualifier: z.string().meta({ readOnly: true }).exactOptional(),
  Target: IEdmVocabularyAnnotatableSchema.exactOptional(),
  Term: IEdmTermSchema.exactOptional(),
})

export type IEdmVocabularyAnnotation = z.infer<typeof IEdmVocabularyAnnotationSchema>

type IEdmModelType = {
  DirectValueAnnotationsManager?: z.infer<typeof IEdmDirectValueAnnotationsManagerSchema>
  ReferencedModels?: IEdmModelType[]
  SchemaElements?: z.infer<typeof IEdmSchemaElementSchema>[]
  VocabularyAnnotations?: z.infer<typeof IEdmVocabularyAnnotationSchema>[]
}

export const IEdmModelSchema: z.ZodType<IEdmModelType> = z.object({
  DirectValueAnnotationsManager: IEdmDirectValueAnnotationsManagerSchema.exactOptional(),
  ReferencedModels: z
    .array(z.lazy(() => IEdmModelSchema))
    .meta({ readOnly: true })
    .exactOptional(),
  SchemaElements: z.array(IEdmSchemaElementSchema).meta({ readOnly: true }).exactOptional(),
  VocabularyAnnotations: z
    .array(IEdmVocabularyAnnotationSchema)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type IEdmModel = z.infer<typeof IEdmModelSchema>

export const ODataQueryContextSchema = z.object({
  ElementClrType: z.string().meta({ readOnly: true }).exactOptional(),
  ElementType: IEdmTypeSchema.exactOptional(),
  Model: IEdmModelSchema.exactOptional(),
})

export type ODataQueryContext = z.infer<typeof ODataQueryContextSchema>

export const FilterQueryValidatorSchema = z.object({})

export type FilterQueryValidator = z.infer<typeof FilterQueryValidatorSchema>

export const FilterQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  FilterClause: FilterClauseSchema.exactOptional(),
  RawValue: z.string().meta({ readOnly: true }).exactOptional(),
  Validator: FilterQueryValidatorSchema.exactOptional(),
})

export type FilterQueryOption = z.infer<typeof FilterQueryOptionSchema>

export const FinancialYearDtoSchema = z.object({
  firstMonth: z.int32().exactOptional(),
  startMonth: z.int32().exactOptional(),
  startYear: z.int32().exactOptional(),
})

export type FinancialYearDto = z.infer<typeof FinancialYearDtoSchema>

export const InlineCountQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  RawValue: z.string().meta({ readOnly: true }).exactOptional(),
  Value: z
    .union([z.literal(0), z.literal(1)])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type InlineCountQueryOption = z.infer<typeof InlineCountQueryOptionSchema>

type OrderByClauseType = {
  Direction?: 0 | 1
  Expression?: z.infer<typeof SingleValueNodeSchema>
  ItemType?: z.infer<typeof IEdmTypeReferenceSchema>
  RangeVariable?: z.infer<typeof RangeVariableSchema>
  ThenBy?: OrderByClauseType
}

export const OrderByClauseSchema: z.ZodType<OrderByClauseType> = z.object({
  Direction: z
    .union([z.literal(0), z.literal(1)])
    .meta({ readOnly: true })
    .exactOptional(),
  Expression: SingleValueNodeSchema.exactOptional(),
  ItemType: IEdmTypeReferenceSchema.exactOptional(),
  RangeVariable: RangeVariableSchema.exactOptional(),
  ThenBy: z.lazy(() => OrderByClauseSchema).exactOptional(),
})

export type OrderByClause = z.infer<typeof OrderByClauseSchema>

export const OrderByNodeSchema = z.object({
  Direction: z
    .union([z.literal(0), z.literal(1)])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type OrderByNode = z.infer<typeof OrderByNodeSchema>

export const OrderByQueryValidatorSchema = z.object({})

export type OrderByQueryValidator = z.infer<typeof OrderByQueryValidatorSchema>

export const OrderByQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  OrderByClause: OrderByClauseSchema.exactOptional(),
  OrderByNodes: z.array(OrderByNodeSchema).meta({ readOnly: true }).exactOptional(),
  RawValue: z.string().meta({ readOnly: true }).exactOptional(),
  Validator: OrderByQueryValidatorSchema.exactOptional(),
})

export type OrderByQueryOption = z.infer<typeof OrderByQueryOptionSchema>

export const ODataRawQueryOptionsSchema = z.object({
  Expand: z.string().meta({ readOnly: true }).exactOptional(),
  Filter: z.string().meta({ readOnly: true }).exactOptional(),
  Format: z.string().meta({ readOnly: true }).exactOptional(),
  InlineCount: z.string().meta({ readOnly: true }).exactOptional(),
  OrderBy: z.string().meta({ readOnly: true }).exactOptional(),
  Select: z.string().meta({ readOnly: true }).exactOptional(),
  Skip: z.string().meta({ readOnly: true }).exactOptional(),
  SkipToken: z.string().meta({ readOnly: true }).exactOptional(),
  Top: z.string().meta({ readOnly: true }).exactOptional(),
})

export type ODataRawQueryOptions = z.infer<typeof ODataRawQueryOptionsSchema>

export const SelectItemSchema = z.object({})

export type SelectItem = z.infer<typeof SelectItemSchema>

export const SelectExpandClauseSchema = z.object({
  AllSelected: z.boolean().meta({ readOnly: true }).exactOptional(),
  SelectedItems: z.array(SelectItemSchema).meta({ readOnly: true }).exactOptional(),
})

export type SelectExpandClause = z.infer<typeof SelectExpandClauseSchema>

export const SelectExpandQueryValidatorSchema = z.object({})

export type SelectExpandQueryValidator = z.infer<typeof SelectExpandQueryValidatorSchema>

export const SelectExpandQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  RawExpand: z.string().meta({ readOnly: true }).exactOptional(),
  RawSelect: z.string().meta({ readOnly: true }).exactOptional(),
  SelectExpandClause: SelectExpandClauseSchema.exactOptional(),
  Validator: SelectExpandQueryValidatorSchema.exactOptional(),
})

export type SelectExpandQueryOption = z.infer<typeof SelectExpandQueryOptionSchema>

export const SkipQueryValidatorSchema = z.object({})

export type SkipQueryValidator = z.infer<typeof SkipQueryValidatorSchema>

export const SkipQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  RawValue: z.string().meta({ readOnly: true }).exactOptional(),
  Validator: SkipQueryValidatorSchema.exactOptional(),
  Value: z.int32().meta({ readOnly: true }).exactOptional(),
})

export type SkipQueryOption = z.infer<typeof SkipQueryOptionSchema>

export const TopQueryValidatorSchema = z.object({})

export type TopQueryValidator = z.infer<typeof TopQueryValidatorSchema>

export const TopQueryOptionSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  RawValue: z.string().meta({ readOnly: true }).exactOptional(),
  Validator: TopQueryValidatorSchema.exactOptional(),
  Value: z.int32().meta({ readOnly: true }).exactOptional(),
})

export type TopQueryOption = z.infer<typeof TopQueryOptionSchema>

export const ODataQueryValidatorSchema = z.object({})

export type ODataQueryValidator = z.infer<typeof ODataQueryValidatorSchema>

export const ODataQueryOptionsAccountDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsAccountDto = z.infer<typeof ODataQueryOptionsAccountDtoSchema>

export const ODataQueryOptionsAnalysisCategoryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsAnalysisCategoryDto = z.infer<
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema
>

export const ODataQueryOptionsBankAccountQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsBankAccountQueryDto = z.infer<
  typeof ODataQueryOptionsBankAccountQueryDtoSchema
>

export const ODataQueryOptionsBookTranTypeDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsBookTranTypeDto = z.infer<
  typeof ODataQueryOptionsBookTranTypeDtoSchema
>

export const ODataQueryOptionsCashPaymentQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsCashPaymentQueryDto = z.infer<
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema
>

export const ODataQueryOptionsCashReceiptQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsCashReceiptQueryDto = z.infer<
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema
>

export const ODataQueryOptionsCategoryTypeDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsCategoryTypeDto = z.infer<
  typeof ODataQueryOptionsCategoryTypeDtoSchema
>

export const ODataQueryOptionsCompanySettingDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsCompanySettingDto = z.infer<
  typeof ODataQueryOptionsCompanySettingDtoSchema
>

export const ODataQueryOptionsCustomerQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsCustomerQueryDto = z.infer<
  typeof ODataQueryOptionsCustomerQueryDtoSchema
>

export const ODataQueryOptionsOwnerTypeDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsOwnerTypeDto = z.infer<typeof ODataQueryOptionsOwnerTypeDtoSchema>

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsOwnerTypeGroupDto = z.infer<
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema
>

export const ODataQueryOptionsPaymentQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsPaymentQueryDto = z.infer<
  typeof ODataQueryOptionsPaymentQueryDtoSchema
>

export const ODataQueryOptionsProductDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsProductDto = z.infer<typeof ODataQueryOptionsProductDtoSchema>

export const ODataQueryOptionsPurchaseQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsPurchaseQueryDto = z.infer<
  typeof ODataQueryOptionsPurchaseQueryDtoSchema
>

export const ODataQueryOptionsQuoteDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsQuoteDto = z.infer<typeof ODataQueryOptionsQuoteDtoSchema>

export const ODataQueryOptionsSaleRepsDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSaleRepsDto = z.infer<typeof ODataQueryOptionsSaleRepsDtoSchema>

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSalesCreditNoteQueryDto = z.infer<
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema
>

export const ODataQueryOptionsSalesEntryQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSalesEntryQueryDto = z.infer<
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema
>

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSalesInvoiceQueryDto = z.infer<
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema
>

export const ODataQueryOptionsSalesQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSalesQueryDto = z.infer<typeof ODataQueryOptionsSalesQueryDtoSchema>

export const ODataQueryOptionsSupplierQueryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsSupplierQueryDto = z.infer<
  typeof ODataQueryOptionsSupplierQueryDtoSchema
>

export const ODataQueryOptionsUserDefinedFieldDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsUserDefinedFieldDto = z.infer<
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema
>

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsVatAnalysisTypeDto = z.infer<
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema
>

export const ODataQueryOptionsVatCategoryDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsVatCategoryDto = z.infer<typeof ODataQueryOptionsVatCategoryDtoSchema>

export const ODataQueryOptionsVatRateDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsVatRateDto = z.infer<typeof ODataQueryOptionsVatRateDtoSchema>

export const ODataQueryOptionsVatTypeDtoSchema = z.object({
  Context: ODataQueryContextSchema.exactOptional(),
  Filter: FilterQueryOptionSchema.exactOptional(),
  IfMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  IfNoneMatch: z.object({}).meta({ readOnly: true }).exactOptional(),
  InlineCount: InlineCountQueryOptionSchema.exactOptional(),
  OrderBy: OrderByQueryOptionSchema.exactOptional(),
  RawValues: ODataRawQueryOptionsSchema.exactOptional(),
  Request: z.object({}).meta({ readOnly: true }).exactOptional(),
  SelectExpand: SelectExpandQueryOptionSchema.exactOptional(),
  Skip: SkipQueryOptionSchema.exactOptional(),
  Top: TopQueryOptionSchema.exactOptional(),
  Validator: ODataQueryValidatorSchema.exactOptional(),
})

export type ODataQueryOptionsVatTypeDto = z.infer<typeof ODataQueryOptionsVatTypeDtoSchema>

export const OwnerTypeDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordTypeGroupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OwnerTypeDto = z.infer<typeof OwnerTypeDtoSchema>

export const OwnerTypeGroupDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OwnerTypeGroupDto = z.infer<typeof OwnerTypeGroupDtoSchema>

export const PageResultAccountDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(AccountDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultAccountDto = z.infer<typeof PageResultAccountDtoSchema>

export const PageResultAnalysisCategoryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(AnalysisCategoryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultAnalysisCategoryDto = z.infer<typeof PageResultAnalysisCategoryDtoSchema>

export const PageResultBankAccountQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(BankAccountQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultBankAccountQueryDto = z.infer<typeof PageResultBankAccountQueryDtoSchema>

export const PageResultBookTranTypeDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(BookTranTypeDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultBookTranTypeDto = z.infer<typeof PageResultBookTranTypeDtoSchema>

export const PageResultCashPaymentQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(CashPaymentQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultCashPaymentQueryDto = z.infer<typeof PageResultCashPaymentQueryDtoSchema>

export const PageResultCashReceiptQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(CashReceiptQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultCashReceiptQueryDto = z.infer<typeof PageResultCashReceiptQueryDtoSchema>

export const PageResultCategoryTypeDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(CategoryTypeDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultCategoryTypeDto = z.infer<typeof PageResultCategoryTypeDtoSchema>

export const PageResultCompanySettingDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(CompanySettingDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultCompanySettingDto = z.infer<typeof PageResultCompanySettingDtoSchema>

export const PageResultCustomerQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(CustomerQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultCustomerQueryDto = z.infer<typeof PageResultCustomerQueryDtoSchema>

export const PageResultOwnerTypeDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(OwnerTypeDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultOwnerTypeDto = z.infer<typeof PageResultOwnerTypeDtoSchema>

export const PageResultOwnerTypeGroupDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(OwnerTypeGroupDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultOwnerTypeGroupDto = z.infer<typeof PageResultOwnerTypeGroupDtoSchema>

export const PaymentQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bankAccountCode: z.string().exactOptional(),
  bankAccountId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  detailCollection: z.array(z.string()).exactOptional(),
  discount: z.number().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  note: z.string().exactOptional(),
  plaidTransactionId: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  reference: z.string().exactOptional(),
  supplierId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  transferBankCode: z.string().exactOptional(),
  transferBankId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unallocated: z.number().exactOptional(),
})

export type PaymentQueryDto = z.infer<typeof PaymentQueryDtoSchema>

export const PageResultPaymentQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(PaymentQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultPaymentQueryDto = z.infer<typeof PageResultPaymentQueryDtoSchema>

export const PageResultProductDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(ProductDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultProductDto = z.infer<typeof PageResultProductDtoSchema>

export const PurchaseQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  detailCollection: z.array(z.string()).exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  netGoods: z.number().exactOptional(),
  netServices: z.number().exactOptional(),
  note: z.string().exactOptional(),
  postponedAccounting: z.boolean().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  reference: z.string().exactOptional(),
  supplierId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalNet: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unallocated: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PurchaseQueryDto = z.infer<typeof PurchaseQueryDtoSchema>

export const PageResultPurchaseQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(PurchaseQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultPurchaseQueryDto = z.infer<typeof PageResultPurchaseQueryDtoSchema>

export const PageResultQuoteDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(QuoteDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultQuoteDto = z.infer<typeof PageResultQuoteDtoSchema>

export const PageResultSaleRepsDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SaleRepsDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSaleRepsDto = z.infer<typeof PageResultSaleRepsDtoSchema>

export const ProductTranQueryDtoSchema = z.object({
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  amount: z.number().meta({ readOnly: true }).exactOptional(),
  amountNet: z.number().meta({ readOnly: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentage: z.number().exactOptional(),
  productCode: z.string().exactOptional(),
  productId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quantity: z.number().exactOptional(),
  tranNotes: z.array(z.string()).exactOptional(),
  unitPrice: z.number().exactOptional(),
  vat: z.number().meta({ readOnly: true }).exactOptional(),
  vatAnalysisTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatRateId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProductTranQueryDto = z.infer<typeof ProductTranQueryDtoSchema>

export const SalesCreditNoteQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deliveryTo: z.array(z.string()).exactOptional(),
  details: z.string().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  loType: z.string().exactOptional(),
  netGoods: z.number().exactOptional(),
  netServices: z.number().exactOptional(),
  note: z.string().exactOptional(),
  ourReference: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  productTrans: z.array(ProductTranQueryDtoSchema).exactOptional(),
  quoteId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  reference: z.string().exactOptional(),
  saleRepCode: z.string().exactOptional(),
  saleRepId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalNet: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  yourReference: z.string().exactOptional(),
})

export type SalesCreditNoteQueryDto = z.infer<typeof SalesCreditNoteQueryDtoSchema>

export const PageResultSalesCreditNoteQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SalesCreditNoteQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSalesCreditNoteQueryDto = z.infer<
  typeof PageResultSalesCreditNoteQueryDtoSchema
>

export const SalesEntryQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  detailCollection: z.array(z.string()).exactOptional(),
  details: z.string().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  netGoods: z.number().exactOptional(),
  netServices: z.number().exactOptional(),
  note: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  reference: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalNet: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SalesEntryQueryDto = z.infer<typeof SalesEntryQueryDtoSchema>

export const PageResultSalesEntryQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SalesEntryQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSalesEntryQueryDto = z.infer<typeof PageResultSalesEntryQueryDtoSchema>

export const SalesInvoiceQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deliveryTo: z.array(z.string()).exactOptional(),
  details: z.string().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  loType: z.string().exactOptional(),
  netGoods: z.number().exactOptional(),
  netServices: z.number().exactOptional(),
  note: z.string().exactOptional(),
  ourReference: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  productTrans: z.array(ProductTranQueryDtoSchema).exactOptional(),
  quoteId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  reference: z.string().exactOptional(),
  saleRepCode: z.string().exactOptional(),
  saleRepId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalNet: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  yourReference: z.string().exactOptional(),
})

export type SalesInvoiceQueryDto = z.infer<typeof SalesInvoiceQueryDtoSchema>

export const PageResultSalesInvoiceQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SalesInvoiceQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSalesInvoiceQueryDto = z.infer<typeof PageResultSalesInvoiceQueryDtoSchema>

export const SalesQueryDtoSchema = z.object({
  acCode: z.string().exactOptional(),
  acEntries: z.array(AcEntryDtoSchema).exactOptional(),
  bookTranTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  customFields: z.array(AcudfValueDtoSchema).exactOptional(),
  customerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  details: z.string().exactOptional(),
  entryDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  loType: z.string().exactOptional(),
  note: z.string().exactOptional(),
  procDate: z.iso.datetime({ offset: true }).exactOptional(),
  reference: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
  total: z.number().exactOptional(),
  totalNet: z.number().exactOptional(),
  totalVAT: z.number().exactOptional(),
  unpaid: z.number().exactOptional(),
  vatEntries: z.array(VatEntryDtoSchema).exactOptional(),
  vatTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SalesQueryDto = z.infer<typeof SalesQueryDtoSchema>

export const PageResultSalesQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SalesQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSalesQueryDto = z.infer<typeof PageResultSalesQueryDtoSchema>

export const SupplierQueryDtoSchema = z.object({
  accountName: z.string().exactOptional(),
  accountNumber: z.string().exactOptional(),
  additionalEmails: z.array(z.string()).exactOptional(),
  address: z.array(z.string()).exactOptional(),
  authCode: z.string().exactOptional(),
  bank: EFTBankDtoSchema.exactOptional(),
  businessIdentifierCode: z.string().exactOptional(),
  code: z.string().exactOptional(),
  contact: z.string().exactOptional(),
  eFTReference: z.string().exactOptional(),
  email: z.string().exactOptional(),
  fax: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  internationalBankAccountNumber: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  name: z.string().exactOptional(),
  ourCode: z.string().exactOptional(),
  ownerTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  phone: z.string().exactOptional(),
  postponedAccounting: z.boolean().exactOptional(),
  timestamp: z.string().exactOptional(),
  vatAnalysisTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  vatReg: z.string().exactOptional(),
  vatType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SupplierQueryDto = z.infer<typeof SupplierQueryDtoSchema>

export const PageResultSupplierQueryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(SupplierQueryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultSupplierQueryDto = z.infer<typeof PageResultSupplierQueryDtoSchema>

export const UserDefinedFieldDtoSchema = z.object({
  categoryTypeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  orderIndex: z.int32().exactOptional(),
})

export type UserDefinedFieldDto = z.infer<typeof UserDefinedFieldDtoSchema>

export const PageResultUserDefinedFieldDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(UserDefinedFieldDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultUserDefinedFieldDto = z.infer<typeof PageResultUserDefinedFieldDtoSchema>

export const VatAnalysisTypeDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VatAnalysisTypeDto = z.infer<typeof VatAnalysisTypeDtoSchema>

export const PageResultVatAnalysisTypeDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(VatAnalysisTypeDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultVatAnalysisTypeDto = z.infer<typeof PageResultVatAnalysisTypeDtoSchema>

export const VatCategoryDtoSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VatCategoryDto = z.infer<typeof VatCategoryDtoSchema>

export const PageResultVatCategoryDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(VatCategoryDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultVatCategoryDto = z.infer<typeof PageResultVatCategoryDtoSchema>

export const VatRateDtoSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isActive: z.boolean().exactOptional(),
  isDefault: z.boolean().exactOptional(),
  orderIndex: z.int32().exactOptional(),
  percentage: z.number().exactOptional(),
  timestamp: z.string().exactOptional(),
  vatCategoryId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VatRateDto = z.infer<typeof VatRateDtoSchema>

export const PageResultVatRateDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(VatRateDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultVatRateDto = z.infer<typeof PageResultVatRateDtoSchema>

export const VatTypeDtoSchema = z.object({
  code: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isNotApplicable: z.boolean().exactOptional(),
  isOnlyZero: z.boolean().exactOptional(),
})

export type VatTypeDto = z.infer<typeof VatTypeDtoSchema>

export const PageResultVatTypeDtoSchema = z.object({
  Count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Items: z.array(VatTypeDtoSchema).exactOptional(),
  NextPageLink: z.string().exactOptional(),
})

export type PageResultVatTypeDto = z.infer<typeof PageResultVatTypeDtoSchema>

export const QuoteGeneratingInvoiceDtoSchema = z.object({
  quoteId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  saleInvoice: SalesInvoiceCreditNoteDtoSchema.exactOptional(),
})

export type QuoteGeneratingInvoiceDto = z.infer<typeof QuoteGeneratingInvoiceDtoSchema>

export const SalesInvoiceEmailInfoDtoSchema = z
  .object({
    bccAddresses: z.array(z.string()).exactOptional(),
    messageBody: z.string().exactOptional(),
    salesInvoiceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    toAddress: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        salesInvoiceId: 1,
        toAddress: 'to@email.com',
      },
    ],
  })

export type SalesInvoiceEmailInfoDto = z.infer<typeof SalesInvoiceEmailInfoDtoSchema>

export const VatRatesByVatCategoryDtoSchema = z
  .object({
    vatCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vatRates: z.array(VatRateDtoSchema).exactOptional(),
  })
  .meta({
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
  })

export type VatRatesByVatCategoryDto = z.infer<typeof VatRatesByVatCategoryDtoSchema>

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: QuoteDtoSchema } },
  description: 'Information of Quote to create.',
  required: true,
}

export const getV1AccountsHandler = defineHandler({ response: PageResultAccountDtoSchema })

export const getV1AnalysisCategoriesHandler = defineHandler({
  response: PageResultAnalysisCategoryDtoSchema,
})

export const getV1BankAccountsHandler = defineHandler({
  response: PageResultBankAccountQueryDtoSchema,
})

export const postV1BankAccountsHandler = defineHandler({
  json: BankAccountDtoSchema,
  response: z.object({}),
})

export const putV1BankAccountsBatchHandler = defineHandler({
  json: z.array(BatchItemBankAccountDtoSchema),
  response: z.object({}),
})

export const getV1BankAccountsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: BankAccountDtoSchema,
})

export const putV1BankAccountsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: BankAccountDtoSchema,
  response: z.object({}),
})

export const deleteV1BankAccountsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1BookTranTypesHandler = defineHandler({
  response: PageResultBookTranTypeDtoSchema,
})

export const getV1CashPaymentsHandler = defineHandler({
  response: PageResultCashPaymentQueryDtoSchema,
})

export const postV1CashPaymentsHandler = defineHandler({
  json: CashPaymentDtoSchema,
  response: z.object({}),
})

export const putV1CashPaymentsBatchHandler = defineHandler({
  json: z.array(BatchItemCashPaymentDtoSchema),
  response: z.object({}),
})

export const getV1CashPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: CashPaymentDtoSchema,
})

export const putV1CashPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CashPaymentDtoSchema,
  response: z.object({}),
})

export const deleteV1CashPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1CashReceiptsHandler = defineHandler({
  response: PageResultCashReceiptQueryDtoSchema,
})

export const postV1CashReceiptsHandler = defineHandler({
  json: CashReceiptDtoSchema,
  response: z.object({}),
})

export const putV1CashReceiptsBatchHandler = defineHandler({
  json: z.array(BatchItemCashReceiptDtoSchema),
  response: z.object({}),
})

export const getV1CashReceiptsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: CashReceiptDtoSchema,
})

export const putV1CashReceiptsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CashReceiptDtoSchema,
  response: z.object({}),
})

export const deleteV1CashReceiptsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1CategoryTypesHandler = defineHandler({
  response: PageResultCategoryTypeDtoSchema,
})

export const getV1CompanySettingsHandler = defineHandler({
  response: PageResultCompanySettingDtoSchema,
})

export const getV1CompanySetupConfigHandler = defineHandler({
  response: CompanySetupConfigViewModelSchema,
})

export const getV1CompanySetupConfigGetCompanyOptionsHandler = defineHandler({
  response: CompanyOptionDtoSchema,
})

export const getV1CompanySetupConfigGetFinancialYearHandler = defineHandler({
  response: FinancialYearDtoSchema,
})

export const getV1CustomersHandler = defineHandler({ response: PageResultCustomerQueryDtoSchema })

export const postV1CustomersHandler = defineHandler({
  json: CustomerDtoSchema,
  response: z.object({}),
})

export const putV1CustomersBatchHandler = defineHandler({
  json: z.array(BatchItemCustomerDtoSchema),
  response: z.object({}),
})

export const getV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ needBalance: z.stringbool().exactOptional() }),
  response: CustomerDtoSchema,
})

export const putV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CustomerDtoSchema,
  response: z.object({}),
})

export const deleteV1CustomersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1CustomersItemIdAccountTransHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(AccountTranDtoSchema),
})

export const getV1CustomersItemIdOpeningBalanceHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: OwnerOpeningBalanceInPeriodsDtoSchema,
})

export const getV1CustomersItemIdOpeningBalanceListHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(OwnerOpeningBalanceDtoSchema),
})

export const getV1CustomersItemIdQuotesHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(QuoteDtoSchema),
})

export const postV1EmailSendEmailStatementHandler = defineHandler({
  json: EmailStatementDtoSchema,
  response: z.object({}),
})

export const postV1EmailSendQuoteHandler = defineHandler({
  json: EmailQuoteDtoSchema,
  response: z.object({}),
})

export const postV1EmailSendSalesInvoiceHandler = defineHandler({
  json: SalesInvoiceEmailInfoDtoSchema,
  response: z.object({}),
})

export const getV1OwnerTypeGroupsHandler = defineHandler({
  response: PageResultOwnerTypeGroupDtoSchema,
})

export const getV1OwnerTypesHandler = defineHandler({ response: PageResultOwnerTypeDtoSchema })

export const getV1PaymentsHandler = defineHandler({ response: PageResultPaymentQueryDtoSchema })

export const postV1PaymentsHandler = defineHandler({
  json: PaymentDtoSchema,
  response: z.object({}),
})

export const putV1PaymentsBatchHandler = defineHandler({
  json: z.array(BatchItemPaymentDtoSchema),
  response: z.object({}),
})

export const getV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: PaymentDtoSchema,
})

export const putV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: PaymentDtoSchema,
  response: z.object({}),
})

export const deleteV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1ProductTypesHandler = defineHandler({ response: PageResultOwnerTypeDtoSchema })

export const getV1ProductsHandler = defineHandler({ response: PageResultProductDtoSchema })

export const postV1ProductsHandler = defineHandler({
  json: ProductDtoSchema,
  response: z.object({}),
})

export const putV1ProductsBatchHandler = defineHandler({
  json: z.array(BatchItemProductDtoSchema),
  response: z.object({}),
})

export const getV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProductDtoSchema,
})

export const putV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ProductDtoSchema,
  response: z.object({}),
})

export const deleteV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1PurchasesHandler = defineHandler({ response: PageResultPurchaseQueryDtoSchema })

export const postV1PurchasesHandler = defineHandler({
  json: PurchaseDtoSchema,
  response: z.object({}),
})

export const putV1PurchasesBatchHandler = defineHandler({
  json: z.array(BatchItemPurchaseDtoSchema),
  response: z.object({}),
})

export const getV1PurchasesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: PurchaseDtoSchema,
})

export const putV1PurchasesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: PurchaseDtoSchema,
  response: z.object({}),
})

export const deleteV1PurchasesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1QuotesHandler = defineHandler({ response: PageResultQuoteDtoSchema })

export const postV1QuotesHandler = defineHandler({ json: QuoteDtoSchema, response: z.object({}) })

export const putV1QuotesBatchHandler = defineHandler({
  json: z.array(BatchItemQuoteDtoSchema),
  response: z.object({}),
})

export const putV1QuotesCloseIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({}),
})

export const postV1QuotesCreateQuoteWithGeneratingReferenceHandler = defineHandler({
  json: QuoteDtoSchema,
  response: z.object({}),
})

export const postV1QuotesGenerateSaleInvoiceHandler = defineHandler({
  json: QuoteGeneratingInvoiceDtoSchema,
  response: z.object({}),
})

export const putV1QuotesReopenIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({}),
})

export const getV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: QuoteDtoSchema,
})

export const putV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: QuoteDtoSchema,
  response: z.object({}),
})

export const deleteV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SalesHandler = defineHandler({ response: PageResultSalesQueryDtoSchema })

export const getV1SalesCreditNotesHandler = defineHandler({
  response: PageResultSalesCreditNoteQueryDtoSchema,
})

export const postV1SalesCreditNotesHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: z.object({}),
})

export const putV1SalesCreditNotesBatchHandler = defineHandler({
  json: z.array(BatchItemSalesInvoiceCreditNoteDtoSchema),
  response: z.object({}),
})

export const getV1SalesCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SalesInvoiceCreditNoteDtoSchema,
})

export const putV1SalesCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SalesInvoiceCreditNoteDtoSchema,
  response: z.object({}),
})

export const deleteV1SalesCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SalesEntriesHandler = defineHandler({
  response: PageResultSalesEntryQueryDtoSchema,
})

export const postV1SalesEntriesHandler = defineHandler({
  json: SalesEntryDtoSchema,
  response: z.object({}),
})

export const putV1SalesEntriesBatchHandler = defineHandler({
  json: z.array(BatchItemSalesEntryDtoSchema),
  response: z.object({}),
})

export const getV1SalesEntriesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SalesEntryDtoSchema,
})

export const putV1SalesEntriesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SalesEntryDtoSchema,
  response: z.object({}),
})

export const deleteV1SalesEntriesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SalesInvoicesHandler = defineHandler({
  response: PageResultSalesInvoiceQueryDtoSchema,
})

export const postV1SalesInvoicesHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: z.object({}),
})

export const putV1SalesInvoicesBatchHandler = defineHandler({
  json: z.array(BatchItemSalesInvoiceCreditNoteDtoSchema),
  response: z.object({}),
})

export const postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: z.object({}),
})

export const getV1SalesInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SalesInvoiceCreditNoteDtoSchema,
})

export const putV1SalesInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SalesInvoiceCreditNoteDtoSchema,
  response: z.object({}),
})

export const deleteV1SalesInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SalesRepsHandler = defineHandler({ response: PageResultSaleRepsDtoSchema })

export const postV1SalesRepsHandler = defineHandler({
  json: SaleRepsDtoSchema,
  response: z.object({}),
})

export const putV1SalesRepsBatchHandler = defineHandler({
  json: z.array(BatchItemSaleRepsDtoSchema),
  response: z.object({}),
})

export const getV1SalesRepsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SaleRepsDtoSchema,
})

export const putV1SalesRepsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SaleRepsDtoSchema,
  response: z.object({}),
})

export const deleteV1SalesRepsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SuppliersHandler = defineHandler({ response: PageResultSupplierQueryDtoSchema })

export const postV1SuppliersHandler = defineHandler({
  json: SupplierDtoSchema,
  response: z.object({}),
})

export const putV1SuppliersBatchHandler = defineHandler({
  json: z.array(BatchItemSupplierDtoSchema),
  response: z.object({}),
})

export const getV1SuppliersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ needBalance: z.stringbool().exactOptional() }),
  response: SupplierDtoSchema,
})

export const putV1SuppliersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SupplierDtoSchema,
  response: z.object({}),
})

export const deleteV1SuppliersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ timestamp: z.string() }),
  response: z.object({}),
})

export const getV1SuppliersItemIdAccountTransHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(AccountTranDtoSchema),
})

export const getV1SuppliersItemIdOpeningBalanceHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: OwnerOpeningBalanceInPeriodsDtoSchema,
})

export const getV1SuppliersItemIdOpeningBalanceListHandler = defineHandler({
  param: z.object({ itemId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(OwnerOpeningBalanceDtoSchema),
})

export const getV1UserDefinedFieldsHandler = defineHandler({
  response: PageResultUserDefinedFieldDtoSchema,
})

export const getV1VatAnalysisTypesHandler = defineHandler({
  response: PageResultVatAnalysisTypeDtoSchema,
})

export const getV1VatCategoriesHandler = defineHandler({ response: PageResultVatCategoryDtoSchema })

export const postV1VatCategoriesVatRatesHandler = defineHandler({
  json: z.array(VatRatesByVatCategoryDtoSchema),
  response: z.object({}),
})

export const getV1VatRatesHandler = defineHandler({ response: PageResultVatRateDtoSchema })

export const getV1VatTypesHandler = defineHandler({ response: PageResultVatTypeDtoSchema })
