import { type, scope } from 'arktype'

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type BankAccountQueryDto = typeof BankAccountQueryDtoSchema.infer

export const BatchItemBankAccountDtoSchema = type({
  'item?': BankAccountDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type CashPaymentDto = typeof CashPaymentDtoSchema.infer

export const BatchItemCashPaymentDtoSchema = type({
  'item?': CashPaymentDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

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
})

export type CashReceiptDto = typeof CashReceiptDtoSchema.infer

export const BatchItemCashReceiptDtoSchema = type({
  'item?': CashReceiptDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type EFTBankDto = typeof EFTBankDtoSchema.infer

export const OwnerOpeningBalanceInPeriodsDtoSchema = type({
  'currentMonth?': 'number',
  'oneMonthOld?': 'number',
  'threeMonthsOld?': 'number',
  'twoMonthsOld?': 'number',
})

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
})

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
})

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
})

export type CustomerDto = typeof CustomerDtoSchema.infer

export const BatchItemCustomerDtoSchema = type({
  'item?': CustomerDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type PaymentDto = typeof PaymentDtoSchema.infer

export const BatchItemPaymentDtoSchema = type({
  'item?': PaymentDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type ProductDto = typeof ProductDtoSchema.infer

export const BatchItemProductDtoSchema = type({
  'item?': ProductDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type PurchaseDto = typeof PurchaseDtoSchema.infer

export const BatchItemPurchaseDtoSchema = type({
  'item?': PurchaseDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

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
})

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
})

export type QuoteDto = typeof QuoteDtoSchema.infer

export const BatchItemQuoteDtoSchema = type({
  'item?': QuoteDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type SaleRepsDto = typeof SaleRepsDtoSchema.infer

export const BatchItemSaleRepsDtoSchema = type({
  'item?': SaleRepsDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type SalesEntryDto = typeof SalesEntryDtoSchema.infer

export const BatchItemSalesEntryDtoSchema = type({
  'item?': SalesEntryDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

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
})

export type SalesInvoiceCreditNoteDto = typeof SalesInvoiceCreditNoteDtoSchema.infer

export const BatchItemSalesInvoiceCreditNoteDtoSchema = type({
  'item?': SalesInvoiceCreditNoteDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

export type SupplierDto = typeof SupplierDtoSchema.infer

export const BatchItemSupplierDtoSchema = type({
  'item?': SupplierDtoSchema,
  'opCode?': type('1 | 2 | 3').describe('1 - Create\r\n2 - Update\r\n3 - Delete'),
})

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
})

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
})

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
})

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
})

export type CategoryTypeDto = typeof CategoryTypeDtoSchema.infer

export const CompanyFinancialYearViewModelSchema = type({
  'firstMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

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
})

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
})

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
})

export type CompanyOptionViewModel = typeof CompanyOptionViewModelSchema.infer

export const CompanyReferenceSettingViewModelSchema = type({
  'creditorsJournal?': 'boolean',
  'debtorsJournal?': 'boolean',
  'purchases?': 'boolean',
  'sales?': 'boolean',
})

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
})

export type CompanySettingDto = typeof CompanySettingDtoSchema.infer

export const CompanySetupConfigViewModelSchema = type({
  'financialYear?': CompanyFinancialYearViewModelSchema,
  'generalDetails?': CompanyGeneralDetaisViewModelSchema,
  'options?': CompanyOptionViewModelSchema,
  'referenceSettings?': CompanyReferenceSettingViewModelSchema,
})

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
})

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
})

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
})

export type EmailStatementDto = typeof EmailStatementDtoSchema.infer

export const IEdmTypeSchema = type({ 'TypeKind?': '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7' })

export type IEdmType = typeof IEdmTypeSchema.infer

export const IEdmTypeReferenceSchema = type({
  'Definition?': IEdmTypeSchema,
  'IsNullable?': 'boolean',
})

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
})

export type SingleValueNode = typeof SingleValueNodeSchema.infer

export const RangeVariableSchema = type({
  'Kind?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'TypeReference?': IEdmTypeReferenceSchema,
})

export type RangeVariable = typeof RangeVariableSchema.infer

export const FilterClauseSchema = type({
  'Expression?': SingleValueNodeSchema,
  'ItemType?': IEdmTypeReferenceSchema,
  'RangeVariable?': RangeVariableSchema,
})

export type FilterClause = typeof FilterClauseSchema.infer

export const IEdmDirectValueAnnotationsManagerSchema = type({})

export type IEdmDirectValueAnnotationsManager = typeof IEdmDirectValueAnnotationsManagerSchema.infer

export const IEdmSchemaElementSchema = type({
  'Name?': 'string',
  'Namespace?': 'string',
  'SchemaElementKind?': '0 | 1 | 2 | 3 | 4',
})

export type IEdmSchemaElement = typeof IEdmSchemaElementSchema.infer

export const IEdmVocabularyAnnotatableSchema = type({})

export type IEdmVocabularyAnnotatable = typeof IEdmVocabularyAnnotatableSchema.infer

export const IEdmTermSchema = type({
  'Name?': 'string',
  'Namespace?': 'string',
  'SchemaElementKind?': '0 | 1 | 2 | 3 | 4',
  'TermKind?': '0 | 1 | 2',
})

export type IEdmTerm = typeof IEdmTermSchema.infer

export const IEdmVocabularyAnnotationSchema = type({
  'Qualifier?': 'string',
  'Target?': IEdmVocabularyAnnotatableSchema,
  'Term?': IEdmTermSchema,
})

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
}).export().IEdmModelSchema

export type IEdmModel = typeof IEdmModelSchema.infer

export const ODataQueryContextSchema = type({
  'ElementClrType?': 'string',
  'ElementType?': IEdmTypeSchema,
  'Model?': IEdmModelSchema,
})

export type ODataQueryContext = typeof ODataQueryContextSchema.infer

export const FilterQueryValidatorSchema = type({})

export type FilterQueryValidator = typeof FilterQueryValidatorSchema.infer

export const FilterQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'FilterClause?': FilterClauseSchema,
  'RawValue?': 'string',
  'Validator?': FilterQueryValidatorSchema,
})

export type FilterQueryOption = typeof FilterQueryOptionSchema.infer

export const FinancialYearDtoSchema = type({
  'firstMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type FinancialYearDto = typeof FinancialYearDtoSchema.infer

export const InlineCountQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Value?': '0 | 1',
})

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
}).export().OrderByClauseSchema

export type OrderByClause = typeof OrderByClauseSchema.infer

export const OrderByNodeSchema = type({ 'Direction?': '0 | 1' })

export type OrderByNode = typeof OrderByNodeSchema.infer

export const OrderByQueryValidatorSchema = type({})

export type OrderByQueryValidator = typeof OrderByQueryValidatorSchema.infer

export const OrderByQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'OrderByClause?': OrderByClauseSchema,
  'OrderByNodes?': type(OrderByNodeSchema).array(),
  'RawValue?': 'string',
  'Validator?': OrderByQueryValidatorSchema,
})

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
})

export type ODataRawQueryOptions = typeof ODataRawQueryOptionsSchema.infer

export const SelectItemSchema = type({})

export type SelectItem = typeof SelectItemSchema.infer

export const SelectExpandClauseSchema = type({
  'AllSelected?': 'boolean',
  'SelectedItems?': type(SelectItemSchema).array(),
})

export type SelectExpandClause = typeof SelectExpandClauseSchema.infer

export const SelectExpandQueryValidatorSchema = type({})

export type SelectExpandQueryValidator = typeof SelectExpandQueryValidatorSchema.infer

export const SelectExpandQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawExpand?': 'string',
  'RawSelect?': 'string',
  'SelectExpandClause?': SelectExpandClauseSchema,
  'Validator?': SelectExpandQueryValidatorSchema,
})

export type SelectExpandQueryOption = typeof SelectExpandQueryOptionSchema.infer

export const SkipQueryValidatorSchema = type({})

export type SkipQueryValidator = typeof SkipQueryValidatorSchema.infer

export const SkipQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Validator?': SkipQueryValidatorSchema,
  'Value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SkipQueryOption = typeof SkipQueryOptionSchema.infer

export const TopQueryValidatorSchema = type({})

export type TopQueryValidator = typeof TopQueryValidatorSchema.infer

export const TopQueryOptionSchema = type({
  'Context?': ODataQueryContextSchema,
  'RawValue?': 'string',
  'Validator?': TopQueryValidatorSchema,
  'Value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TopQueryOption = typeof TopQueryOptionSchema.infer

export const ODataQueryValidatorSchema = type({})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type VatRatesByVatCategoryDto = typeof VatRatesByVatCategoryDtoSchema.infer

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: QuoteDtoSchema } },
  description: 'Information of Quote to create.',
  required: true,
}
