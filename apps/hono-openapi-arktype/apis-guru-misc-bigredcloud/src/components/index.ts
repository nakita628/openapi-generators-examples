import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcEntryDtoSchema = type({
  'accountCode?': 'string',
  'analysisCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'number',
}).configure({ ref: 'AcEntryDto' })

export type AcEntryDto = typeof AcEntryDtoSchema.infer

export const AccountDtoSchema = type({
  'accountGroup?': 'string',
  'accountType?': 'string',
  'code?': 'string',
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AccountDto' })

export type AccountDto = typeof AccountDtoSchema.infer

export const AccountTranDtoSchema = type({
  'bookTranId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTransactionReference?': 'string',
  'bookTypeDesc?': 'string',
  'credit?': 'number',
  'debit?': 'number',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AccountTranDto' })

export type AccountTranDto = typeof AccountTranDtoSchema.infer

export const AcudfValueDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userDefinedFieldId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'string',
}).configure({ ref: 'AcudfValueDto' })

export type AcudfValueDto = typeof AcudfValueDtoSchema.infer

export const AnalysisCategoryDtoSchema = type({
  'accountCode?': 'string',
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'categoryTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'orderIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AnalysisCategoryDto' })

export type AnalysisCategoryDto = typeof AnalysisCategoryDtoSchema.infer

export const BankAccountDtoSchema = type({
  'acCode?': 'string',
  'accountName?': 'string',
  'accountNumber?': 'string',
  'address?': 'string[]',
  'bankFeedSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'businessIdentifierCodes?': 'string',
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'creditorScheme?': 'string',
  'details?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'isDefaultBank?': 'boolean',
  'lastChq?': 'string',
  'nominalAcCode?': 'string',
  'oBalance?': 'number',
  'sortCode?': 'string',
  'timestamp?': 'string',
}).configure({ ref: 'BankAccountDto' })

export type BankAccountDto = typeof BankAccountDtoSchema.infer

export const BankAccountQueryDtoSchema = type({
  'acCode?': 'string',
  'accountName?': 'string',
  'accountNumber?': 'string',
  'address?': 'string[]',
  'bankFeedSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'businessIdentifierCodes?': 'string',
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'creditorScheme?': 'string',
  'details?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'isDefaultBank?': 'boolean',
  'lastChq?': 'string',
  'nominalAcCode?': 'string',
  'sortCode?': 'string',
  'timestamp?': 'string',
}).configure({ ref: 'BankAccountQueryDto' })

export type BankAccountQueryDto = typeof BankAccountQueryDtoSchema.infer

export const BatchItemBankAccountDtoSchema = type({
  'item?': BankAccountDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_BankAccountDto_' })

export type BatchItemBankAccountDto = typeof BatchItemBankAccountDtoSchema.infer

export const CashPaymentDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bankAccountCode?': 'string',
  'bankAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ledger?': 'number',
  'lodgement?': 'number',
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
}).configure({ ref: 'CashPaymentDto' })

export type CashPaymentDto = typeof CashPaymentDtoSchema.infer

export const BatchItemCashPaymentDtoSchema = type({
  'item?': CashPaymentDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_CashPaymentDto_' })

export type BatchItemCashPaymentDto = typeof BatchItemCashPaymentDtoSchema.infer

export const VatEntryDtoSchema = type({
  'amount?': 'number',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentage?': 'number',
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'VatEntryDto' })

export type VatEntryDto = typeof VatEntryDtoSchema.infer

export const CashReceiptDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ledger?': 'number',
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'timestamp?': 'string',
  'total?': 'number',
  'unallocated?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CashReceiptDto' })

export type CashReceiptDto = typeof CashReceiptDtoSchema.infer

export const BatchItemCashReceiptDtoSchema = type({
  'item?': CashReceiptDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_CashReceiptDto_' })

export type BatchItemCashReceiptDto = typeof BatchItemCashReceiptDtoSchema.infer

export const EFTBankDtoSchema = type({
  'branch?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'sortCode?': 'string',
}).configure({ ref: 'EFTBankDto' })

export type EFTBankDto = typeof EFTBankDtoSchema.infer

export const OwnerOpeningBalanceInPeriodsDtoSchema = type({
  'currentMonth?': 'number',
  'oneMonthOld?': 'number',
  'threeMonthsOld?': 'number',
  'twoMonthsOld?': 'number',
}).configure({ ref: 'OwnerOpeningBalanceInPeriodsDto' })

export type OwnerOpeningBalanceInPeriodsDto = typeof OwnerOpeningBalanceInPeriodsDtoSchema.infer

export const OwnerOpeningBalanceVatEntryDtoSchema = type({
  'amount?': 'number',
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OwnerOpeningBalanceVatEntryDto' })

export type OwnerOpeningBalanceVatEntryDto = typeof OwnerOpeningBalanceVatEntryDtoSchema.infer

export const OwnerOpeningBalanceDtoSchema = type({
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isChanged?': 'boolean',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'timestamp?': 'string',
  'total?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(OwnerOpeningBalanceVatEntryDtoSchema).array(),
}).configure({ ref: 'OwnerOpeningBalanceDto' })

export type OwnerOpeningBalanceDto = typeof OwnerOpeningBalanceDtoSchema.infer

export const CustomerDtoSchema = type({
  'accountName?': 'string',
  'accountNumber?': 'string',
  'additionalEmails?': 'string[]',
  'address?': 'string[]',
  'authCode?': 'string',
  'bank?': EFTBankDtoSchema,
  'businessIdentifierCode?': 'string',
  'code?': 'string',
  'contact?': 'string',
  'delivery?': 'string[]',
  'eFTReference?': 'string',
  'email?': 'string',
  'fax?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'ledgerBalance?': 'number',
  'mobile?': 'string',
  'name?': 'string',
  'openingBalance?': OwnerOpeningBalanceInPeriodsDtoSchema,
  'openingBalances?': type(OwnerOpeningBalanceDtoSchema).array(),
  'ourCode?': 'string',
  'ownerTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'phone?': 'string',
  'timestamp?': 'string',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatReg?': 'string',
  'vatType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CustomerDto' })

export type CustomerDto = typeof CustomerDtoSchema.infer

export const BatchItemCustomerDtoSchema = type({
  'item?': CustomerDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_CustomerDto_' })

export type BatchItemCustomerDto = typeof BatchItemCustomerDtoSchema.infer

export const PaymentDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bankAccountCode?': 'string',
  'bankAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'transferBankCode?': 'string',
  'transferBankId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unallocated?': 'number',
}).configure({ ref: 'PaymentDto' })

export type PaymentDto = typeof PaymentDtoSchema.infer

export const BatchItemPaymentDtoSchema = type({
  'item?': PaymentDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_PaymentDto_' })

export type BatchItemPaymentDto = typeof BatchItemPaymentDtoSchema.infer

export const ProductDtoSchema = type({
  'details?': 'string[]',
  'grossUnitPrice?': 'boolean',
  'hasDefaultVatRate?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'productTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stockCode?': 'string',
  'timestamp?': 'string',
  'unitPrice?': 'number',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ProductDto' })

export type ProductDto = typeof ProductDtoSchema.infer

export const BatchItemProductDtoSchema = type({
  'item?': ProductDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_ProductDto_' })

export type BatchItemProductDto = typeof BatchItemProductDtoSchema.infer

export const PurchaseDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDiscrepancyAccepted?': 'boolean',
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'postponedAccounting?': 'boolean',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unallocated?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PurchaseDto' })

export type PurchaseDto = typeof PurchaseDtoSchema.infer

export const BatchItemPurchaseDtoSchema = type({
  'item?': PurchaseDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_PurchaseDto_' })

export type BatchItemPurchaseDto = typeof BatchItemPurchaseDtoSchema.infer

export const QuoteAcEntriesDtoSchema = type({
  'accountCode?': 'string',
  'analysisCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'companyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quoteProductTranId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'number',
}).configure({ ref: 'QuoteAcEntriesDto' })

export type QuoteAcEntriesDto = typeof QuoteAcEntriesDtoSchema.infer

export const QuoteProductTransDtoSchema = type({
  'acEntries?': type(QuoteAcEntriesDtoSchema).array(),
  'amount?': 'number',
  'companyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentage?': 'number',
  'productCode?': 'string',
  'productId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quantity?': 'number',
  'tranNotes?': 'string[]',
  'unitPrice?': 'number',
  'vatAmount?': 'number',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'QuoteProductTransDto' })

export type QuoteProductTransDto = typeof QuoteProductTransDtoSchema.infer

export const QuoteDtoSchema = type({
  'acCode?': 'string',
  'closedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'comments?': 'string',
  'companyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerOwnerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customerOwnerName?': 'string',
  'ddNumber?': 'string',
  'deliveryList?': 'string',
  'deliveryTo?': 'string[]',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'layoutType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'note?': 'string',
  'poNumber?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productTrans?': type(QuoteProductTransDtoSchema).array(),
  'reference?': 'string',
  'saleInvoiceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'saleRepCode?': 'string',
  'saleRepId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timeStamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVat?': 'number',
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'QuoteDto' })

export type QuoteDto = typeof QuoteDtoSchema.infer

export const BatchItemQuoteDtoSchema = type({
  'item?': QuoteDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_QuoteDto_' })

export type BatchItemQuoteDto = typeof BatchItemQuoteDtoSchema.infer

export const SaleRepsDtoSchema = type({
  'code?': 'string',
  'companyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'email?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'phone?': 'string',
  'timeStamp?': 'string',
}).configure({ ref: 'SaleRepsDto' })

export type SaleRepsDto = typeof SaleRepsDtoSchema.infer

export const BatchItemSaleRepsDtoSchema = type({
  'item?': SaleRepsDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_SaleRepsDto_' })

export type BatchItemSaleRepsDto = typeof BatchItemSaleRepsDtoSchema.infer

export const SalesEntryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detailCollection?': 'string[]',
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SalesEntryDto' })

export type SalesEntryDto = typeof SalesEntryDtoSchema.infer

export const BatchItemSalesEntryDtoSchema = type({
  'item?': SalesEntryDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_SalesEntryDto_' })

export type BatchItemSalesEntryDto = typeof BatchItemSalesEntryDtoSchema.infer

export const ProductTranDtoSchema = type({
  'acEntries?': type(AcEntryDtoSchema).array(),
  'amount?': 'number',
  amountNet: 'number',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentage?': 'number',
  'productCode?': 'string',
  'productId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quantity?': 'number',
  'tranNotes?': 'string[]',
  'unitPrice?': 'number',
  'vat?': 'number',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ProductTranDto' })

export type ProductTranDto = typeof ProductTranDtoSchema.infer

export const SalesInvoiceCreditNoteDtoSchema = type({
  'acCode?': 'string',
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deliveryTo?': 'string[]',
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'loType?': 'string',
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'ourReference?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productTrans?': type(ProductTranDtoSchema).array(),
  'quoteId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'reference?': 'string',
  'saleRepCode?': 'string',
  'saleRepId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'yourReference?': 'string',
}).configure({ ref: 'SalesInvoiceCreditNoteDto' })

export type SalesInvoiceCreditNoteDto = typeof SalesInvoiceCreditNoteDtoSchema.infer

export const BatchItemSalesInvoiceCreditNoteDtoSchema = type({
  'item?': SalesInvoiceCreditNoteDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_SalesInvoiceCreditNoteDto_' })

export type BatchItemSalesInvoiceCreditNoteDto =
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema.infer

export const SupplierDtoSchema = type({
  'accountName?': 'string',
  'accountNumber?': 'string',
  'additionalEmails?': 'string[]',
  'address?': 'string[]',
  'authCode?': 'string',
  'bank?': EFTBankDtoSchema,
  'businessIdentifierCode?': 'string',
  'code?': 'string',
  'contact?': 'string',
  'eFTReference?': 'string',
  'email?': 'string',
  'fax?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'ledgerBalance?': 'number',
  'mobile?': 'string',
  'name?': 'string',
  'openingBalance?': OwnerOpeningBalanceInPeriodsDtoSchema,
  'openingBalances?': type(OwnerOpeningBalanceDtoSchema).array(),
  'ourCode?': 'string',
  'ownerTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'phone?': 'string',
  'postponedAccounting?': 'boolean',
  'timestamp?': 'string',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatReg?': 'string',
  'vatType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SupplierDto' })

export type SupplierDto = typeof SupplierDtoSchema.infer

export const BatchItemSupplierDtoSchema = type({
  'item?': SupplierDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
}).configure({ ref: 'BatchItem_SupplierDto_' })

export type BatchItemSupplierDto = typeof BatchItemSupplierDtoSchema.infer

export const BookTranTypeDtoSchema = type({
  'code?': 'string',
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'BookTranTypeDto' })

export type BookTranTypeDto = typeof BookTranTypeDtoSchema.infer

export const CashPaymentQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bankAccountCode?': 'string',
  'bankAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ledger?': 'number',
  'lodgement?': 'number',
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'unallocated?': 'number',
}).configure({ ref: 'CashPaymentQueryDto' })

export type CashPaymentQueryDto = typeof CashPaymentQueryDtoSchema.infer

export const CashReceiptQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ledger?': 'number',
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'timestamp?': 'string',
  'total?': 'number',
  'unallocated?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CashReceiptQueryDto' })

export type CashReceiptQueryDto = typeof CashReceiptQueryDtoSchema.infer

export const CategoryTypeDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CategoryTypeDto' })

export type CategoryTypeDto = typeof CategoryTypeDtoSchema.infer

export const CompanyFinancialYearViewModelSchema = type({
  'firstMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'CompanyFinancialYearViewModel' })

export type CompanyFinancialYearViewModel = typeof CompanyFinancialYearViewModelSchema.infer

export const CompanyGeneralDetaisViewModelSchema = type({
  'companyAddresses?': 'string[]',
  'companyName?': 'string',
  'currencyCode?': 'string',
  'currencyDescription?': 'string',
  'currencyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'currentcySymbol?': 'string',
  'emails?': 'string[]',
  'faxes?': 'string[]',
  'phones?': 'string[]',
  'regionDescription?': 'string',
  'regionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatReg?': 'string',
}).configure({ ref: 'CompanyGeneralDetaisViewModel' })

export type CompanyGeneralDetaisViewModel = typeof CompanyGeneralDetaisViewModelSchema.infer

export const CompanyOptionDtoSchema = type({
  'allowEntryOfGrossPriceInInvoicing?': 'boolean',
  'creditInputForReverseChargeVAT?': 'boolean',
  'creditNoteJournalAgeingName?': 'string',
  'creditNoteJournalAgeingValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discrepancyAllowed?': 'number',
  'enableVOCRReporting?': 'boolean',
  'marginVatScheme?': 'boolean',
  'printOSItemsOnly?': 'boolean',
  'purchasesVatAnalysisType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'salesVatAnalysisType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'useAllocations?': 'boolean',
  'useNominal?': 'boolean',
  'useNominalCode?': 'boolean',
  'vocrSettingValue?': 'boolean',
}).configure({ ref: 'CompanyOptionDto' })

export type CompanyOptionDto = typeof CompanyOptionDtoSchema.infer

export const CompanyOptionViewModelSchema = type({
  'allowEntryOfGrossPriceInInvoicing?': 'boolean',
  'creditInputForReverseChargeVAT?': 'boolean',
  'creditNoteJournalAgeingName?': 'string',
  'creditNoteJournalAgeingValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discrepancyAllowed?': 'number',
  'enableVOCRReporting?': 'boolean',
  'marginVatScheme?': 'boolean',
  'printOSItemsOnly?': 'boolean',
  'purchasesVatAnalysisType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'salesVatAnalysisType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'useAllocations?': 'boolean',
  'useNominal?': 'boolean',
  'useNominalCode?': 'boolean',
  'vocrSettingValue?': 'boolean',
}).configure({ ref: 'CompanyOptionViewModel' })

export type CompanyOptionViewModel = typeof CompanyOptionViewModelSchema.infer

export const CompanyReferenceSettingViewModelSchema = type({
  'creditorsJournal?': 'boolean',
  'debtorsJournal?': 'boolean',
  'purchases?': 'boolean',
  'sales?': 'boolean',
}).configure({ ref: 'CompanyReferenceSettingViewModel' })

export type CompanyReferenceSettingViewModel = typeof CompanyReferenceSettingViewModelSchema.infer

export const CompanySettingDtoSchema = type({
  'enableVOCRReporting?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'useAllocations?': 'boolean',
  'value?': 'string',
  'vocrSettingValue?': 'boolean',
}).configure({ ref: 'CompanySettingDto' })

export type CompanySettingDto = typeof CompanySettingDtoSchema.infer

export const CompanySetupConfigViewModelSchema = type({
  'financialYear?': CompanyFinancialYearViewModelSchema,
  'generalDetails?': CompanyGeneralDetaisViewModelSchema,
  'options?': CompanyOptionViewModelSchema,
  'referenceSettings?': CompanyReferenceSettingViewModelSchema,
}).configure({ ref: 'CompanySetupConfigViewModel' })

export type CompanySetupConfigViewModel = typeof CompanySetupConfigViewModelSchema.infer

export const CustomerQueryDtoSchema = type({
  'accountName?': 'string',
  'accountNumber?': 'string',
  'additionalEmails?': 'string[]',
  'address?': 'string[]',
  'authCode?': 'string',
  'bank?': EFTBankDtoSchema,
  'businessIdentifierCode?': 'string',
  'code?': 'string',
  'contact?': 'string',
  'delivery?': 'string[]',
  'eFTReference?': 'string',
  'email?': 'string',
  'fax?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'mobile?': 'string',
  'name?': 'string',
  'ourCode?': 'string',
  'ownerTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'phone?': 'string',
  'timestamp?': 'string',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatReg?': 'string',
  'vatType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CustomerQueryDto' })

export type CustomerQueryDto = typeof CustomerQueryDtoSchema.infer

export const EmailQuoteDtoSchema = type({
  'bccAddresses?': 'string[]',
  'messageBody?': 'string',
  'quoteId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'toAddress?': 'string',
}).configure({ ref: 'EmailQuoteDto' })

export type EmailQuoteDto = typeof EmailQuoteDtoSchema.infer

export const EmailStatementDtoSchema = type({
  'bccAddresses?': 'string[]',
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fromPeriod?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'messageBody?': 'string',
  'minimumBalance?': 'number',
  'toAddress?': 'string',
  'toPeriod?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'EmailStatementDto' })

export type EmailStatementDto = typeof EmailStatementDtoSchema.infer

export const IEdmTypeSchema = type({ 'TypeKind?': '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7' }).configure({
  ref: 'IEdmType',
})

export type IEdmType = typeof IEdmTypeSchema.infer

export const IEdmTypeReferenceSchema = type({
  'Definition?': IEdmTypeSchema,
  'IsNullable?': 'boolean',
}).configure({ ref: 'IEdmTypeReference' })

export type IEdmTypeReference = typeof IEdmTypeReferenceSchema.infer

export const SingleValueNodeSchema = type({
  'Kind?': type.enumerated(
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
  ),
  'TypeReference?': IEdmTypeReferenceSchema,
}).configure({ ref: 'SingleValueNode' })

export type SingleValueNode = typeof SingleValueNodeSchema.infer

export const RangeVariableSchema = type({
  'Kind?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'TypeReference?': IEdmTypeReferenceSchema,
}).configure({ ref: 'RangeVariable' })

export type RangeVariable = typeof RangeVariableSchema.infer

export const FilterClauseSchema = type({
  'Expression?': SingleValueNodeSchema,
  'ItemType?': IEdmTypeReferenceSchema,
  'RangeVariable?': RangeVariableSchema,
}).configure({ ref: 'FilterClause' })

export type FilterClause = typeof FilterClauseSchema.infer

export const IEdmDirectValueAnnotationsManagerSchema = type({}).configure({
  ref: 'IEdmDirectValueAnnotationsManager',
})

export type IEdmDirectValueAnnotationsManager = typeof IEdmDirectValueAnnotationsManagerSchema.infer

export const IEdmSchemaElementSchema = type({
  'Name?': 'string',
  'Namespace?': 'string',
  'SchemaElementKind?': '0 | 1 | 2 | 3 | 4',
}).configure({ ref: 'IEdmSchemaElement' })

export type IEdmSchemaElement = typeof IEdmSchemaElementSchema.infer

export const IEdmVocabularyAnnotatableSchema = type({}).configure({
  ref: 'IEdmVocabularyAnnotatable',
})

export type IEdmVocabularyAnnotatable = typeof IEdmVocabularyAnnotatableSchema.infer

export const IEdmTermSchema = type({
  'Name?': 'string',
  'Namespace?': 'string',
  'SchemaElementKind?': '0 | 1 | 2 | 3 | 4',
  'TermKind?': '0 | 1 | 2',
}).configure({ ref: 'IEdmTerm' })

export type IEdmTerm = typeof IEdmTermSchema.infer

export const IEdmVocabularyAnnotationSchema = type({
  'Qualifier?': 'string',
  'Target?': IEdmVocabularyAnnotatableSchema,
  'Term?': IEdmTermSchema,
}).configure({ ref: 'IEdmVocabularyAnnotation' })

export type IEdmVocabularyAnnotation = typeof IEdmVocabularyAnnotationSchema.infer

export const IEdmModelSchema = scope({
  IEdmDirectValueAnnotationsManagerSchema: IEdmDirectValueAnnotationsManagerSchema,
  IEdmSchemaElementSchema: IEdmSchemaElementSchema,
  IEdmVocabularyAnnotationSchema: IEdmVocabularyAnnotationSchema,
  IEdmModelSchema: {
    'DirectValueAnnotationsManager?': 'IEdmDirectValueAnnotationsManagerSchema',
    'ReferencedModels?': 'IEdmModelSchema[]',
    'SchemaElements?': 'IEdmSchemaElementSchema[]',
    'VocabularyAnnotations?': 'IEdmVocabularyAnnotationSchema[]',
  },
})
  .export()
  .IEdmModelSchema.configure({ ref: 'IEdmModel' })

export type IEdmModel = typeof IEdmModelSchema.infer

export const ODataQueryContextSchema = type({
  'ElementClrType?': 'string',
  'ElementType?': IEdmTypeSchema,
  'Model?': IEdmModelSchema,
}).configure({ ref: 'ODataQueryContext' })

export type ODataQueryContext = typeof ODataQueryContextSchema.infer

export const FilterQueryValidatorSchema = type({}).configure({ ref: 'FilterQueryValidator' })

export type FilterQueryValidator = typeof FilterQueryValidatorSchema.infer

export const FilterQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'FilterClause?': FilterClauseSchema,
  'RawValue?': 'string',
  'Validator?': FilterQueryValidatorSchema,
}).configure({ ref: 'FilterQueryOption' })

export type FilterQueryOption = typeof FilterQueryOptionSchema.infer

export const FinancialYearDtoSchema = type({
  'firstMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'FinancialYearDto' })

export type FinancialYearDto = typeof FinancialYearDtoSchema.infer

export const InlineCountQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Value?': '0 | 1',
}).configure({ ref: 'InlineCountQueryOption' })

export type InlineCountQueryOption = typeof InlineCountQueryOptionSchema.infer

export const OrderByClauseSchema = scope({
  SingleValueNodeSchema: SingleValueNodeSchema,
  IEdmTypeReferenceSchema: IEdmTypeReferenceSchema,
  RangeVariableSchema: RangeVariableSchema,
  OrderByClauseSchema: {
    'Direction?': '0 | 1',
    'Expression?': 'SingleValueNodeSchema',
    'ItemType?': 'IEdmTypeReferenceSchema',
    'RangeVariable?': 'RangeVariableSchema',
    'ThenBy?': 'OrderByClauseSchema',
  },
})
  .export()
  .OrderByClauseSchema.configure({ ref: 'OrderByClause' })

export type OrderByClause = typeof OrderByClauseSchema.infer

export const OrderByNodeSchema = type({ 'Direction?': '0 | 1' }).configure({ ref: 'OrderByNode' })

export type OrderByNode = typeof OrderByNodeSchema.infer

export const OrderByQueryValidatorSchema = type({}).configure({ ref: 'OrderByQueryValidator' })

export type OrderByQueryValidator = typeof OrderByQueryValidatorSchema.infer

export const OrderByQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'OrderByClause?': OrderByClauseSchema,
  'OrderByNodes?': type(OrderByNodeSchema).array(),
  'RawValue?': 'string',
  'Validator?': OrderByQueryValidatorSchema,
}).configure({ ref: 'OrderByQueryOption' })

export type OrderByQueryOption = typeof OrderByQueryOptionSchema.infer

export const ODataRawQueryOptionsSchema = type({
  'Expand?': 'string',
  'Filter?': 'string',
  'Format?': 'string',
  'InlineCount?': 'string',
  'OrderBy?': 'string',
  'Select?': 'string',
  'Skip?': 'string',
  'SkipToken?': 'string',
  'Top?': 'string',
}).configure({ ref: 'ODataRawQueryOptions' })

export type ODataRawQueryOptions = typeof ODataRawQueryOptionsSchema.infer

export const SelectItemSchema = type({}).configure({ ref: 'SelectItem' })

export type SelectItem = typeof SelectItemSchema.infer

export const SelectExpandClauseSchema = type({
  'AllSelected?': 'boolean',
  'SelectedItems?': type(SelectItemSchema).array(),
}).configure({ ref: 'SelectExpandClause' })

export type SelectExpandClause = typeof SelectExpandClauseSchema.infer

export const SelectExpandQueryValidatorSchema = type({}).configure({
  ref: 'SelectExpandQueryValidator',
})

export type SelectExpandQueryValidator = typeof SelectExpandQueryValidatorSchema.infer

export const SelectExpandQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawExpand?': 'string',
  'RawSelect?': 'string',
  'SelectExpandClause?': SelectExpandClauseSchema,
  'Validator?': SelectExpandQueryValidatorSchema,
}).configure({ ref: 'SelectExpandQueryOption' })

export type SelectExpandQueryOption = typeof SelectExpandQueryOptionSchema.infer

export const SkipQueryValidatorSchema = type({}).configure({ ref: 'SkipQueryValidator' })

export type SkipQueryValidator = typeof SkipQueryValidatorSchema.infer

export const SkipQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Validator?': SkipQueryValidatorSchema,
  'Value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'SkipQueryOption' })

export type SkipQueryOption = typeof SkipQueryOptionSchema.infer

export const TopQueryValidatorSchema = type({}).configure({ ref: 'TopQueryValidator' })

export type TopQueryValidator = typeof TopQueryValidatorSchema.infer

export const TopQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Validator?': TopQueryValidatorSchema,
  'Value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TopQueryOption' })

export type TopQueryOption = typeof TopQueryOptionSchema.infer

export const ODataQueryValidatorSchema = type({}).configure({ ref: 'ODataQueryValidator' })

export type ODataQueryValidator = typeof ODataQueryValidatorSchema.infer

export const ODataQueryOptionsAccountDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_AccountDto_' })

export type ODataQueryOptionsAccountDto = typeof ODataQueryOptionsAccountDtoSchema.infer

export const ODataQueryOptionsAnalysisCategoryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_AnalysisCategoryDto_' })

export type ODataQueryOptionsAnalysisCategoryDto =
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema.infer

export const ODataQueryOptionsBankAccountQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_BankAccountQueryDto_' })

export type ODataQueryOptionsBankAccountQueryDto =
  typeof ODataQueryOptionsBankAccountQueryDtoSchema.infer

export const ODataQueryOptionsBookTranTypeDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_BookTranTypeDto_' })

export type ODataQueryOptionsBookTranTypeDto = typeof ODataQueryOptionsBookTranTypeDtoSchema.infer

export const ODataQueryOptionsCashPaymentQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_CashPaymentQueryDto_' })

export type ODataQueryOptionsCashPaymentQueryDto =
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema.infer

export const ODataQueryOptionsCashReceiptQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_CashReceiptQueryDto_' })

export type ODataQueryOptionsCashReceiptQueryDto =
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema.infer

export const ODataQueryOptionsCategoryTypeDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_CategoryTypeDto_' })

export type ODataQueryOptionsCategoryTypeDto = typeof ODataQueryOptionsCategoryTypeDtoSchema.infer

export const ODataQueryOptionsCompanySettingDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_CompanySettingDto_' })

export type ODataQueryOptionsCompanySettingDto =
  typeof ODataQueryOptionsCompanySettingDtoSchema.infer

export const ODataQueryOptionsCustomerQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_CustomerQueryDto_' })

export type ODataQueryOptionsCustomerQueryDto = typeof ODataQueryOptionsCustomerQueryDtoSchema.infer

export const ODataQueryOptionsOwnerTypeDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_OwnerTypeDto_' })

export type ODataQueryOptionsOwnerTypeDto = typeof ODataQueryOptionsOwnerTypeDtoSchema.infer

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_OwnerTypeGroupDto_' })

export type ODataQueryOptionsOwnerTypeGroupDto =
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema.infer

export const ODataQueryOptionsPaymentQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_PaymentQueryDto_' })

export type ODataQueryOptionsPaymentQueryDto = typeof ODataQueryOptionsPaymentQueryDtoSchema.infer

export const ODataQueryOptionsProductDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_ProductDto_' })

export type ODataQueryOptionsProductDto = typeof ODataQueryOptionsProductDtoSchema.infer

export const ODataQueryOptionsPurchaseQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_PurchaseQueryDto_' })

export type ODataQueryOptionsPurchaseQueryDto = typeof ODataQueryOptionsPurchaseQueryDtoSchema.infer

export const ODataQueryOptionsQuoteDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_QuoteDto_' })

export type ODataQueryOptionsQuoteDto = typeof ODataQueryOptionsQuoteDtoSchema.infer

export const ODataQueryOptionsSaleRepsDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SaleRepsDto_' })

export type ODataQueryOptionsSaleRepsDto = typeof ODataQueryOptionsSaleRepsDtoSchema.infer

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SalesCreditNoteQueryDto_' })

export type ODataQueryOptionsSalesCreditNoteQueryDto =
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema.infer

export const ODataQueryOptionsSalesEntryQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SalesEntryQueryDto_' })

export type ODataQueryOptionsSalesEntryQueryDto =
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema.infer

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SalesInvoiceQueryDto_' })

export type ODataQueryOptionsSalesInvoiceQueryDto =
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema.infer

export const ODataQueryOptionsSalesQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SalesQueryDto_' })

export type ODataQueryOptionsSalesQueryDto = typeof ODataQueryOptionsSalesQueryDtoSchema.infer

export const ODataQueryOptionsSupplierQueryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_SupplierQueryDto_' })

export type ODataQueryOptionsSupplierQueryDto = typeof ODataQueryOptionsSupplierQueryDtoSchema.infer

export const ODataQueryOptionsUserDefinedFieldDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_UserDefinedFieldDto_' })

export type ODataQueryOptionsUserDefinedFieldDto =
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema.infer

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_VatAnalysisTypeDto_' })

export type ODataQueryOptionsVatAnalysisTypeDto =
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema.infer

export const ODataQueryOptionsVatCategoryDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_VatCategoryDto_' })

export type ODataQueryOptionsVatCategoryDto = typeof ODataQueryOptionsVatCategoryDtoSchema.infer

export const ODataQueryOptionsVatRateDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_VatRateDto_' })

export type ODataQueryOptionsVatRateDto = typeof ODataQueryOptionsVatRateDtoSchema.infer

export const ODataQueryOptionsVatTypeDtoSchema = type({
  'Context?': ODataQueryContextSchema,
  'Filter?': FilterQueryOptionSchema,
  'IfMatch?': type({}),
  'IfNoneMatch?': type({}),
  'InlineCount?': InlineCountQueryOptionSchema,
  'OrderBy?': OrderByQueryOptionSchema,
  'RawValues?': ODataRawQueryOptionsSchema,
  'Request?': type({}),
  'SelectExpand?': SelectExpandQueryOptionSchema,
  'Skip?': SkipQueryOptionSchema,
  'Top?': TopQueryOptionSchema,
  'Validator?': ODataQueryValidatorSchema,
}).configure({ ref: 'ODataQueryOptions_VatTypeDto_' })

export type ODataQueryOptionsVatTypeDto = typeof ODataQueryOptionsVatTypeDtoSchema.infer

export const OwnerTypeDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordTypeGroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OwnerTypeDto' })

export type OwnerTypeDto = typeof OwnerTypeDtoSchema.infer

export const OwnerTypeGroupDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OwnerTypeGroupDto' })

export type OwnerTypeGroupDto = typeof OwnerTypeGroupDtoSchema.infer

export const PageResultAccountDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(AccountDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_AccountDto_' })

export type PageResultAccountDto = typeof PageResultAccountDtoSchema.infer

export const PageResultAnalysisCategoryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(AnalysisCategoryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_AnalysisCategoryDto_' })

export type PageResultAnalysisCategoryDto = typeof PageResultAnalysisCategoryDtoSchema.infer

export const PageResultBankAccountQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(BankAccountQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_BankAccountQueryDto_' })

export type PageResultBankAccountQueryDto = typeof PageResultBankAccountQueryDtoSchema.infer

export const PageResultBookTranTypeDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(BookTranTypeDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_BookTranTypeDto_' })

export type PageResultBookTranTypeDto = typeof PageResultBookTranTypeDtoSchema.infer

export const PageResultCashPaymentQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(CashPaymentQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_CashPaymentQueryDto_' })

export type PageResultCashPaymentQueryDto = typeof PageResultCashPaymentQueryDtoSchema.infer

export const PageResultCashReceiptQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(CashReceiptQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_CashReceiptQueryDto_' })

export type PageResultCashReceiptQueryDto = typeof PageResultCashReceiptQueryDtoSchema.infer

export const PageResultCategoryTypeDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(CategoryTypeDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_CategoryTypeDto_' })

export type PageResultCategoryTypeDto = typeof PageResultCategoryTypeDtoSchema.infer

export const PageResultCompanySettingDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(CompanySettingDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_CompanySettingDto_' })

export type PageResultCompanySettingDto = typeof PageResultCompanySettingDtoSchema.infer

export const PageResultCustomerQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(CustomerQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_CustomerQueryDto_' })

export type PageResultCustomerQueryDto = typeof PageResultCustomerQueryDtoSchema.infer

export const PageResultOwnerTypeDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(OwnerTypeDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_OwnerTypeDto_' })

export type PageResultOwnerTypeDto = typeof PageResultOwnerTypeDtoSchema.infer

export const PageResultOwnerTypeGroupDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(OwnerTypeGroupDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_OwnerTypeGroupDto_' })

export type PageResultOwnerTypeGroupDto = typeof PageResultOwnerTypeGroupDtoSchema.infer

export const PaymentQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bankAccountCode?': 'string',
  'bankAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'discount?': 'number',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'note?': 'string',
  'plaidTransactionId?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'transferBankCode?': 'string',
  'transferBankId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unallocated?': 'number',
}).configure({ ref: 'PaymentQueryDto' })

export type PaymentQueryDto = typeof PaymentQueryDtoSchema.infer

export const PageResultPaymentQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(PaymentQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_PaymentQueryDto_' })

export type PageResultPaymentQueryDto = typeof PageResultPaymentQueryDtoSchema.infer

export const PageResultProductDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(ProductDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_ProductDto_' })

export type PageResultProductDto = typeof PageResultProductDtoSchema.infer

export const PurchaseQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'detailCollection?': 'string[]',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'postponedAccounting?': 'boolean',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'supplierId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unallocated?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'PurchaseQueryDto' })

export type PurchaseQueryDto = typeof PurchaseQueryDtoSchema.infer

export const PageResultPurchaseQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(PurchaseQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_PurchaseQueryDto_' })

export type PageResultPurchaseQueryDto = typeof PageResultPurchaseQueryDtoSchema.infer

export const PageResultQuoteDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(QuoteDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_QuoteDto_' })

export type PageResultQuoteDto = typeof PageResultQuoteDtoSchema.infer

export const PageResultSaleRepsDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SaleRepsDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SaleRepsDto_' })

export type PageResultSaleRepsDto = typeof PageResultSaleRepsDtoSchema.infer

export const ProductTranQueryDtoSchema = type({
  'acEntries?': type(AcEntryDtoSchema).array(),
  'amount?': 'number',
  'amountNet?': 'number',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentage?': 'number',
  'productCode?': 'string',
  'productId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quantity?': 'number',
  'tranNotes?': 'string[]',
  'unitPrice?': 'number',
  'vat?': 'number',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatRateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ProductTranQueryDto' })

export type ProductTranQueryDto = typeof ProductTranQueryDtoSchema.infer

export const SalesCreditNoteQueryDtoSchema = type({
  'acCode?': 'string',
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deliveryTo?': 'string[]',
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'loType?': 'string',
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'ourReference?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productTrans?': type(ProductTranQueryDtoSchema).array(),
  'quoteId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'reference?': 'string',
  'saleRepCode?': 'string',
  'saleRepId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'yourReference?': 'string',
}).configure({ ref: 'SalesCreditNoteQueryDto' })

export type SalesCreditNoteQueryDto = typeof SalesCreditNoteQueryDtoSchema.infer

export const PageResultSalesCreditNoteQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SalesCreditNoteQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SalesCreditNoteQueryDto_' })

export type PageResultSalesCreditNoteQueryDto = typeof PageResultSalesCreditNoteQueryDtoSchema.infer

export const SalesEntryQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detailCollection?': 'string[]',
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SalesEntryQueryDto' })

export type SalesEntryQueryDto = typeof SalesEntryQueryDtoSchema.infer

export const PageResultSalesEntryQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SalesEntryQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SalesEntryQueryDto_' })

export type PageResultSalesEntryQueryDto = typeof PageResultSalesEntryQueryDtoSchema.infer

export const SalesInvoiceQueryDtoSchema = type({
  'acCode?': 'string',
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deliveryTo?': 'string[]',
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'loType?': 'string',
  'netGoods?': 'number',
  'netServices?': 'number',
  'note?': 'string',
  'ourReference?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productTrans?': type(ProductTranQueryDtoSchema).array(),
  'quoteId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'reference?': 'string',
  'saleRepCode?': 'string',
  'saleRepId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'yourReference?': 'string',
}).configure({ ref: 'SalesInvoiceQueryDto' })

export type SalesInvoiceQueryDto = typeof SalesInvoiceQueryDtoSchema.infer

export const PageResultSalesInvoiceQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SalesInvoiceQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SalesInvoiceQueryDto_' })

export type PageResultSalesInvoiceQueryDto = typeof PageResultSalesInvoiceQueryDtoSchema.infer

export const SalesQueryDtoSchema = type({
  'acCode?': 'string',
  'acEntries?': type(AcEntryDtoSchema).array(),
  'bookTranTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'customFields?': type(AcudfValueDtoSchema).array(),
  'customerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'details?': 'string',
  'entryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'loType?': 'string',
  'note?': 'string',
  'procDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reference?': 'string',
  'timestamp?': 'string',
  'total?': 'number',
  'totalNet?': 'number',
  'totalVAT?': 'number',
  'unpaid?': 'number',
  'vatEntries?': type(VatEntryDtoSchema).array(),
  'vatTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SalesQueryDto' })

export type SalesQueryDto = typeof SalesQueryDtoSchema.infer

export const PageResultSalesQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SalesQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SalesQueryDto_' })

export type PageResultSalesQueryDto = typeof PageResultSalesQueryDtoSchema.infer

export const SupplierQueryDtoSchema = type({
  'accountName?': 'string',
  'accountNumber?': 'string',
  'additionalEmails?': 'string[]',
  'address?': 'string[]',
  'authCode?': 'string',
  'bank?': EFTBankDtoSchema,
  'businessIdentifierCode?': 'string',
  'code?': 'string',
  'contact?': 'string',
  'eFTReference?': 'string',
  'email?': 'string',
  'fax?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internationalBankAccountNumber?': 'string',
  'mobile?': 'string',
  'name?': 'string',
  'ourCode?': 'string',
  'ownerTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'phone?': 'string',
  'postponedAccounting?': 'boolean',
  'timestamp?': 'string',
  'vatAnalysisTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatReg?': 'string',
  'vatType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'SupplierQueryDto' })

export type SupplierQueryDto = typeof SupplierQueryDtoSchema.infer

export const PageResultSupplierQueryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(SupplierQueryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_SupplierQueryDto_' })

export type PageResultSupplierQueryDto = typeof PageResultSupplierQueryDtoSchema.infer

export const UserDefinedFieldDtoSchema = type({
  'categoryTypeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'orderIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'UserDefinedFieldDto' })

export type UserDefinedFieldDto = typeof UserDefinedFieldDtoSchema.infer

export const PageResultUserDefinedFieldDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(UserDefinedFieldDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_UserDefinedFieldDto_' })

export type PageResultUserDefinedFieldDto = typeof PageResultUserDefinedFieldDtoSchema.infer

export const VatAnalysisTypeDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'VatAnalysisTypeDto' })

export type VatAnalysisTypeDto = typeof VatAnalysisTypeDtoSchema.infer

export const PageResultVatAnalysisTypeDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(VatAnalysisTypeDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_VatAnalysisTypeDto_' })

export type PageResultVatAnalysisTypeDto = typeof PageResultVatAnalysisTypeDtoSchema.infer

export const VatCategoryDtoSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'VatCategoryDto' })

export type VatCategoryDto = typeof VatCategoryDtoSchema.infer

export const PageResultVatCategoryDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(VatCategoryDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_VatCategoryDto_' })

export type PageResultVatCategoryDto = typeof PageResultVatCategoryDtoSchema.infer

export const VatRateDtoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isActive?': 'boolean',
  'isDefault?': 'boolean',
  'orderIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'percentage?': 'number',
  'timestamp?': 'string',
  'vatCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'VatRateDto' })

export type VatRateDto = typeof VatRateDtoSchema.infer

export const PageResultVatRateDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(VatRateDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_VatRateDto_' })

export type PageResultVatRateDto = typeof PageResultVatRateDtoSchema.infer

export const VatTypeDtoSchema = type({
  'code?': 'string',
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isNotApplicable?': 'boolean',
  'isOnlyZero?': 'boolean',
}).configure({ ref: 'VatTypeDto' })

export type VatTypeDto = typeof VatTypeDtoSchema.infer

export const PageResultVatTypeDtoSchema = type({
  'Count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Items?': type(VatTypeDtoSchema).array(),
  'NextPageLink?': 'string',
}).configure({ ref: 'PageResult_VatTypeDto_' })

export type PageResultVatTypeDto = typeof PageResultVatTypeDtoSchema.infer

export const QuoteGeneratingInvoiceDtoSchema = type({
  'quoteId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'saleInvoice?': SalesInvoiceCreditNoteDtoSchema,
}).configure({ ref: 'QuoteGeneratingInvoiceDto' })

export type QuoteGeneratingInvoiceDto = typeof QuoteGeneratingInvoiceDtoSchema.infer

export const SalesInvoiceEmailInfoDtoSchema = type({
  'bccAddresses?': 'string[]',
  'messageBody?': 'string',
  'salesInvoiceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'toAddress?': 'string',
}).configure({ ref: 'SalesInvoiceEmailInfoDto' })

export type SalesInvoiceEmailInfoDto = typeof SalesInvoiceEmailInfoDtoSchema.infer

export const VatRatesByVatCategoryDtoSchema = type({
  'vatCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vatRates?': type(VatRateDtoSchema).array(),
}).configure({ ref: 'VatRatesByVatCategoryDto' })

export type VatRatesByVatCategoryDto = typeof VatRatesByVatCategoryDtoSchema.infer

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: resolver(QuoteDtoSchema) } },
  description: 'Information of Quote to create.',
  required: true,
}
