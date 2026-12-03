import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcEntryDtoSchema = Schema.Struct({
  accountCode: Schema.optionalKey(Schema.String),
  analysisCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.optionalKey(Schema.Number),
})

export type AcEntryDto = Schema.Schema.Type<typeof AcEntryDtoSchema>

export const AccountDtoSchema = Schema.Struct({
  accountGroup: Schema.optionalKey(Schema.String),
  accountType: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AccountDto = Schema.Schema.Type<typeof AccountDtoSchema>

export const AccountTranDtoSchema = Schema.Struct({
  bookTranId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTransactionReference: Schema.optionalKey(Schema.String),
  bookTypeDesc: Schema.optionalKey(Schema.String),
  credit: Schema.optionalKey(Schema.Number),
  debit: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AccountTranDto = Schema.Schema.Type<typeof AccountTranDtoSchema>

export const AcudfValueDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userDefinedFieldId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.optionalKey(Schema.String),
})

export type AcudfValueDto = Schema.Schema.Type<typeof AcudfValueDtoSchema>

export const AnalysisCategoryDtoSchema = Schema.Struct({
  accountCode: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  categoryTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  orderIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type AnalysisCategoryDto = Schema.Schema.Type<typeof AnalysisCategoryDtoSchema>

export const BankAccountDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  bankFeedSource: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  businessIdentifierCodes: Schema.optionalKey(Schema.String),
  categoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creditorScheme: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  isDefaultBank: Schema.optionalKey(Schema.Boolean),
  lastChq: Schema.optionalKey(Schema.String),
  nominalAcCode: Schema.optionalKey(Schema.String),
  oBalance: Schema.optionalKey(Schema.Number),
  sortCode: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type BankAccountDto = Schema.Schema.Type<typeof BankAccountDtoSchema>

export const BankAccountQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  bankFeedSource: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  businessIdentifierCodes: Schema.optionalKey(Schema.String),
  categoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creditorScheme: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  isDefaultBank: Schema.optionalKey(Schema.Boolean),
  lastChq: Schema.optionalKey(Schema.String),
  nominalAcCode: Schema.optionalKey(Schema.String),
  sortCode: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
})

export type BankAccountQueryDto = Schema.Schema.Type<typeof BankAccountQueryDtoSchema>

export const BatchItemBankAccountDtoSchema = Schema.Struct({
  item: Schema.optionalKey(BankAccountDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemBankAccountDto = Schema.Schema.Type<typeof BatchItemBankAccountDtoSchema>

export const CashPaymentDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bankAccountCode: Schema.optionalKey(Schema.String),
  bankAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ledger: Schema.optionalKey(Schema.Number),
  lodgement: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type CashPaymentDto = Schema.Schema.Type<typeof CashPaymentDtoSchema>

export const BatchItemCashPaymentDtoSchema = Schema.Struct({
  item: Schema.optionalKey(CashPaymentDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemCashPaymentDto = Schema.Schema.Type<typeof BatchItemCashPaymentDtoSchema>

export const VatEntryDtoSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  percentage: Schema.optionalKey(Schema.Number),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VatEntryDto = Schema.Schema.Type<typeof VatEntryDtoSchema>

export const CashReceiptDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ledger: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  unallocated: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CashReceiptDto = Schema.Schema.Type<typeof CashReceiptDtoSchema>

export const BatchItemCashReceiptDtoSchema = Schema.Struct({
  item: Schema.optionalKey(CashReceiptDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type BatchItemCashReceiptDto = Schema.Schema.Type<typeof BatchItemCashReceiptDtoSchema>

export const EFTBankDtoSchema = Schema.Struct({
  branch: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  sortCode: Schema.optionalKey(Schema.String),
})

export type EFTBankDto = Schema.Schema.Type<typeof EFTBankDtoSchema>

export const OwnerOpeningBalanceInPeriodsDtoSchema = Schema.Struct({
  currentMonth: Schema.optionalKey(Schema.Number),
  oneMonthOld: Schema.optionalKey(Schema.Number),
  threeMonthsOld: Schema.optionalKey(Schema.Number),
  twoMonthsOld: Schema.optionalKey(Schema.Number),
})

export type OwnerOpeningBalanceInPeriodsDto = Schema.Schema.Type<
  typeof OwnerOpeningBalanceInPeriodsDtoSchema
>

export const OwnerOpeningBalanceVatEntryDtoSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OwnerOpeningBalanceVatEntryDto = Schema.Schema.Type<
  typeof OwnerOpeningBalanceVatEntryDtoSchema
>

export const OwnerOpeningBalanceDtoSchema = Schema.Struct({
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isChanged: Schema.optionalKey(Schema.Boolean),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(OwnerOpeningBalanceVatEntryDtoSchema)),
})

export type OwnerOpeningBalanceDto = Schema.Schema.Type<typeof OwnerOpeningBalanceDtoSchema>

export const CustomerDtoSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  additionalEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  authCode: Schema.optionalKey(Schema.String),
  bank: Schema.optionalKey(EFTBankDtoSchema),
  businessIdentifierCode: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.String),
  delivery: Schema.optionalKey(Schema.Array(Schema.String)),
  eFTReference: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  fax: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  ledgerBalance: Schema.optionalKey(Schema.Number),
  mobile: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  openingBalance: Schema.optionalKey(OwnerOpeningBalanceInPeriodsDtoSchema),
  openingBalances: Schema.optionalKey(Schema.Array(OwnerOpeningBalanceDtoSchema)),
  ourCode: Schema.optionalKey(Schema.String),
  ownerTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  phone: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatReg: Schema.optionalKey(Schema.String),
  vatType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CustomerDto = Schema.Schema.Type<typeof CustomerDtoSchema>

export const BatchItemCustomerDtoSchema = Schema.Struct({
  item: Schema.optionalKey(CustomerDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemCustomerDto = Schema.Schema.Type<typeof BatchItemCustomerDtoSchema>

export const PaymentDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bankAccountCode: Schema.optionalKey(Schema.String),
  bankAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  transferBankCode: Schema.optionalKey(Schema.String),
  transferBankId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unallocated: Schema.optionalKey(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type PaymentDto = Schema.Schema.Type<typeof PaymentDtoSchema>

export const BatchItemPaymentDtoSchema = Schema.Struct({
  item: Schema.optionalKey(PaymentDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemPaymentDto = Schema.Schema.Type<typeof BatchItemPaymentDtoSchema>

export const ProductDtoSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.Array(Schema.String)),
  grossUnitPrice: Schema.optionalKey(Schema.Boolean),
  hasDefaultVatRate: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  productTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stockCode: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  unitPrice: Schema.optionalKey(Schema.Number),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type ProductDto = Schema.Schema.Type<typeof ProductDtoSchema>

export const BatchItemProductDtoSchema = Schema.Struct({
  item: Schema.optionalKey(ProductDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemProductDto = Schema.Schema.Type<typeof BatchItemProductDtoSchema>

export const PurchaseDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isDiscrepancyAccepted: Schema.optionalKey(Schema.Boolean),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  postponedAccounting: Schema.optionalKey(Schema.Boolean),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unallocated: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type PurchaseDto = Schema.Schema.Type<typeof PurchaseDtoSchema>

export const BatchItemPurchaseDtoSchema = Schema.Struct({
  item: Schema.optionalKey(PurchaseDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemPurchaseDto = Schema.Schema.Type<typeof BatchItemPurchaseDtoSchema>

export const QuoteAcEntriesDtoSchema = Schema.Struct({
  accountCode: Schema.optionalKey(Schema.String),
  analysisCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  companyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quoteProductTranId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.optionalKey(Schema.Number),
})

export type QuoteAcEntriesDto = Schema.Schema.Type<typeof QuoteAcEntriesDtoSchema>

export const QuoteProductTransDtoSchema = Schema.Struct({
  acEntries: Schema.optionalKey(Schema.Array(QuoteAcEntriesDtoSchema)),
  amount: Schema.optionalKey(Schema.Number),
  companyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  percentage: Schema.optionalKey(Schema.Number),
  productCode: Schema.optionalKey(Schema.String),
  productId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quantity: Schema.optionalKey(Schema.Number),
  tranNotes: Schema.optionalKey(Schema.Array(Schema.String)),
  unitPrice: Schema.optionalKey(Schema.Number),
  vatAmount: Schema.optionalKey(Schema.Number),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type QuoteProductTransDto = Schema.Schema.Type<typeof QuoteProductTransDtoSchema>

export const QuoteDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  closedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  companyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerOwnerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customerOwnerName: Schema.optionalKey(Schema.String),
  ddNumber: Schema.optionalKey(Schema.String),
  deliveryList: Schema.optionalKey(Schema.String),
  deliveryTo: Schema.optionalKey(Schema.Array(Schema.String)),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  layoutType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  note: Schema.optionalKey(Schema.String),
  poNumber: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  productTrans: Schema.optionalKey(Schema.Array(QuoteProductTransDtoSchema)),
  reference: Schema.optionalKey(Schema.String),
  saleInvoiceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  saleRepCode: Schema.optionalKey(Schema.String),
  saleRepId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timeStamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVat: Schema.optionalKey(Schema.Number),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type QuoteDto = Schema.Schema.Type<typeof QuoteDtoSchema>

export const BatchItemQuoteDtoSchema = Schema.Struct({
  item: Schema.optionalKey(QuoteDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemQuoteDto = Schema.Schema.Type<typeof BatchItemQuoteDtoSchema>

export const SaleRepsDtoSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  companyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  timeStamp: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type SaleRepsDto = Schema.Schema.Type<typeof SaleRepsDtoSchema>

export const BatchItemSaleRepsDtoSchema = Schema.Struct({
  item: Schema.optionalKey(SaleRepsDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemSaleRepsDto = Schema.Schema.Type<typeof BatchItemSaleRepsDtoSchema>

export const SalesEntryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type SalesEntryDto = Schema.Schema.Type<typeof SalesEntryDtoSchema>

export const BatchItemSalesEntryDtoSchema = Schema.Struct({
  item: Schema.optionalKey(SalesEntryDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemSalesEntryDto = Schema.Schema.Type<typeof BatchItemSalesEntryDtoSchema>

export const ProductTranDtoSchema = Schema.Struct({
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  amount: Schema.optionalKey(Schema.Number),
  amountNet: Schema.Number,
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  percentage: Schema.optionalKey(Schema.Number),
  productCode: Schema.optionalKey(Schema.String),
  productId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quantity: Schema.optionalKey(Schema.Number),
  tranNotes: Schema.optionalKey(Schema.Array(Schema.String)),
  unitPrice: Schema.optionalKey(Schema.Number),
  vat: Schema.optionalKey(Schema.Number),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ProductTranDto = Schema.Schema.Type<typeof ProductTranDtoSchema>

export const SalesInvoiceCreditNoteDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  deliveryTo: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  loType: Schema.optionalKey(Schema.String),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  ourReference: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  productTrans: Schema.optionalKey(Schema.Array(ProductTranDtoSchema)),
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  reference: Schema.optionalKey(Schema.String),
  saleRepCode: Schema.optionalKey(Schema.String),
  saleRepId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  yourReference: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type SalesInvoiceCreditNoteDto = Schema.Schema.Type<typeof SalesInvoiceCreditNoteDtoSchema>

export const BatchItemSalesInvoiceCreditNoteDtoSchema = Schema.Struct({
  item: Schema.optionalKey(SalesInvoiceCreditNoteDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemSalesInvoiceCreditNoteDto = Schema.Schema.Type<
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema
>

export const SupplierDtoSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  additionalEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  authCode: Schema.optionalKey(Schema.String),
  bank: Schema.optionalKey(EFTBankDtoSchema),
  businessIdentifierCode: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.String),
  eFTReference: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  fax: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  ledgerBalance: Schema.optionalKey(Schema.Number),
  mobile: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  openingBalance: Schema.optionalKey(OwnerOpeningBalanceInPeriodsDtoSchema),
  openingBalances: Schema.optionalKey(Schema.Array(OwnerOpeningBalanceDtoSchema)),
  ourCode: Schema.optionalKey(Schema.String),
  ownerTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  phone: Schema.optionalKey(Schema.String),
  postponedAccounting: Schema.optionalKey(Schema.Boolean),
  timestamp: Schema.optionalKey(Schema.String),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatReg: Schema.optionalKey(Schema.String),
  vatType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type SupplierDto = Schema.Schema.Type<typeof SupplierDtoSchema>

export const BatchItemSupplierDtoSchema = Schema.Struct({
  item: Schema.optionalKey(SupplierDtoSchema),
  opCode: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({ description: '1 - Create\r\n2 - Update\r\n3 - Delete' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchItemSupplierDto = Schema.Schema.Type<typeof BatchItemSupplierDtoSchema>

export const BookTranTypeDtoSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BookTranTypeDto = Schema.Schema.Type<typeof BookTranTypeDtoSchema>

export const CashPaymentQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bankAccountCode: Schema.optionalKey(Schema.String),
  bankAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ledger: Schema.optionalKey(Schema.Number),
  lodgement: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  unallocated: Schema.optionalKey(Schema.Number),
})

export type CashPaymentQueryDto = Schema.Schema.Type<typeof CashPaymentQueryDtoSchema>

export const CashReceiptQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ledger: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  unallocated: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CashReceiptQueryDto = Schema.Schema.Type<typeof CashReceiptQueryDtoSchema>

export const CategoryTypeDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CategoryTypeDto = Schema.Schema.Type<typeof CategoryTypeDtoSchema>

export const CompanyFinancialYearViewModelSchema = Schema.Struct({
  firstMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type CompanyFinancialYearViewModel = Schema.Schema.Type<
  typeof CompanyFinancialYearViewModelSchema
>

export const CompanyGeneralDetaisViewModelSchema = Schema.Struct({
  companyAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  companyName: Schema.optionalKey(Schema.String),
  currencyCode: Schema.optionalKey(Schema.String),
  currencyDescription: Schema.optionalKey(Schema.String),
  currencyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currentcySymbol: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  faxes: Schema.optionalKey(Schema.Array(Schema.String)),
  phones: Schema.optionalKey(Schema.Array(Schema.String)),
  regionDescription: Schema.optionalKey(Schema.String),
  regionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatReg: Schema.optionalKey(Schema.String),
})

export type CompanyGeneralDetaisViewModel = Schema.Schema.Type<
  typeof CompanyGeneralDetaisViewModelSchema
>

export const CompanyOptionDtoSchema = Schema.Struct({
  allowEntryOfGrossPriceInInvoicing: Schema.optionalKey(Schema.Boolean),
  creditInputForReverseChargeVAT: Schema.optionalKey(Schema.Boolean),
  creditNoteJournalAgeingName: Schema.optionalKey(Schema.String),
  creditNoteJournalAgeingValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  discrepancyAllowed: Schema.optionalKey(Schema.Number),
  enableVOCRReporting: Schema.optionalKey(Schema.Boolean),
  marginVatScheme: Schema.optionalKey(Schema.Boolean),
  printOSItemsOnly: Schema.optionalKey(Schema.Boolean),
  purchasesVatAnalysisType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  salesVatAnalysisType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  useAllocations: Schema.optionalKey(Schema.Boolean),
  useNominal: Schema.optionalKey(Schema.Boolean),
  useNominalCode: Schema.optionalKey(Schema.Boolean),
  vocrSettingValue: Schema.optionalKey(Schema.Boolean),
})

export type CompanyOptionDto = Schema.Schema.Type<typeof CompanyOptionDtoSchema>

export const CompanyOptionViewModelSchema = Schema.Struct({
  allowEntryOfGrossPriceInInvoicing: Schema.optionalKey(Schema.Boolean),
  creditInputForReverseChargeVAT: Schema.optionalKey(Schema.Boolean),
  creditNoteJournalAgeingName: Schema.optionalKey(Schema.String),
  creditNoteJournalAgeingValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  discrepancyAllowed: Schema.optionalKey(Schema.Number),
  enableVOCRReporting: Schema.optionalKey(Schema.Boolean),
  marginVatScheme: Schema.optionalKey(Schema.Boolean),
  printOSItemsOnly: Schema.optionalKey(Schema.Boolean),
  purchasesVatAnalysisType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  salesVatAnalysisType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  useAllocations: Schema.optionalKey(Schema.Boolean),
  useNominal: Schema.optionalKey(Schema.Boolean),
  useNominalCode: Schema.optionalKey(Schema.Boolean),
  vocrSettingValue: Schema.optionalKey(Schema.Boolean),
})

export type CompanyOptionViewModel = Schema.Schema.Type<typeof CompanyOptionViewModelSchema>

export const CompanyReferenceSettingViewModelSchema = Schema.Struct({
  creditorsJournal: Schema.optionalKey(Schema.Boolean),
  debtorsJournal: Schema.optionalKey(Schema.Boolean),
  purchases: Schema.optionalKey(Schema.Boolean),
  sales: Schema.optionalKey(Schema.Boolean),
})

export type CompanyReferenceSettingViewModel = Schema.Schema.Type<
  typeof CompanyReferenceSettingViewModelSchema
>

export const CompanySettingDtoSchema = Schema.Struct({
  enableVOCRReporting: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  useAllocations: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
  vocrSettingValue: Schema.optionalKey(Schema.Boolean),
})

export type CompanySettingDto = Schema.Schema.Type<typeof CompanySettingDtoSchema>

export const CompanySetupConfigViewModelSchema = Schema.Struct({
  financialYear: Schema.optionalKey(CompanyFinancialYearViewModelSchema),
  generalDetails: Schema.optionalKey(CompanyGeneralDetaisViewModelSchema),
  options: Schema.optionalKey(CompanyOptionViewModelSchema),
  referenceSettings: Schema.optionalKey(CompanyReferenceSettingViewModelSchema),
})

export type CompanySetupConfigViewModel = Schema.Schema.Type<
  typeof CompanySetupConfigViewModelSchema
>

export const CustomerQueryDtoSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  additionalEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  authCode: Schema.optionalKey(Schema.String),
  bank: Schema.optionalKey(EFTBankDtoSchema),
  businessIdentifierCode: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.String),
  delivery: Schema.optionalKey(Schema.Array(Schema.String)),
  eFTReference: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  fax: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  ourCode: Schema.optionalKey(Schema.String),
  ownerTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  phone: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatReg: Schema.optionalKey(Schema.String),
  vatType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CustomerQueryDto = Schema.Schema.Type<typeof CustomerQueryDtoSchema>

export const EmailQuoteDtoSchema = Schema.Struct({
  bccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  messageBody: Schema.optionalKey(Schema.String),
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  toAddress: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
      messageBody: 'Email message',
      quoteId: 1,
      toAddress: 'to@email.com',
    },
  ],
})

export type EmailQuoteDto = Schema.Schema.Type<typeof EmailQuoteDtoSchema>

export const EmailStatementDtoSchema = Schema.Struct({
  bccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  fromPeriod: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  messageBody: Schema.optionalKey(Schema.String),
  minimumBalance: Schema.optionalKey(Schema.Number),
  toAddress: Schema.optionalKey(Schema.String),
  toPeriod: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type EmailStatementDto = Schema.Schema.Type<typeof EmailStatementDtoSchema>

export const IEdmTypeSchema = Schema.Struct({
  TypeKind: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({ readOnly: true }),
  ),
})

export type IEdmType = Schema.Schema.Type<typeof IEdmTypeSchema>

export const IEdmTypeReferenceSchema = Schema.Struct({
  Definition: Schema.optionalKey(IEdmTypeSchema),
  IsNullable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
})

export type IEdmTypeReference = Schema.Schema.Type<typeof IEdmTypeReferenceSchema>

export const SingleValueNodeSchema = Schema.Struct({
  Kind: Schema.optionalKey(
    Schema.Literals([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ]).annotate({ readOnly: true }),
  ),
  TypeReference: Schema.optionalKey(IEdmTypeReferenceSchema),
})

export type SingleValueNode = Schema.Schema.Type<typeof SingleValueNodeSchema>

export const RangeVariableSchema = Schema.Struct({
  Kind: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  Name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  TypeReference: Schema.optionalKey(IEdmTypeReferenceSchema),
})

export type RangeVariable = Schema.Schema.Type<typeof RangeVariableSchema>

export const FilterClauseSchema = Schema.Struct({
  Expression: Schema.optionalKey(SingleValueNodeSchema),
  ItemType: Schema.optionalKey(IEdmTypeReferenceSchema),
  RangeVariable: Schema.optionalKey(RangeVariableSchema),
})

export type FilterClause = Schema.Schema.Type<typeof FilterClauseSchema>

export const IEdmDirectValueAnnotationsManagerSchema = Schema.Struct({})

export type IEdmDirectValueAnnotationsManager = Schema.Schema.Type<
  typeof IEdmDirectValueAnnotationsManagerSchema
>

export const IEdmSchemaElementSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Namespace: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  SchemaElementKind: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({ readOnly: true }),
  ),
})

export type IEdmSchemaElement = Schema.Schema.Type<typeof IEdmSchemaElementSchema>

export const IEdmVocabularyAnnotatableSchema = Schema.Struct({})

export type IEdmVocabularyAnnotatable = Schema.Schema.Type<typeof IEdmVocabularyAnnotatableSchema>

export const IEdmTermSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Namespace: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  SchemaElementKind: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({ readOnly: true }),
  ),
  TermKind: Schema.optionalKey(Schema.Literals([0, 1, 2]).annotate({ readOnly: true })),
})

export type IEdmTerm = Schema.Schema.Type<typeof IEdmTermSchema>

export const IEdmVocabularyAnnotationSchema = Schema.Struct({
  Qualifier: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Target: Schema.optionalKey(IEdmVocabularyAnnotatableSchema),
  Term: Schema.optionalKey(IEdmTermSchema),
})

export type IEdmVocabularyAnnotation = Schema.Schema.Type<typeof IEdmVocabularyAnnotationSchema>

type IEdmModelType = {
  DirectValueAnnotationsManager?: Schema.Schema.Type<typeof IEdmDirectValueAnnotationsManagerSchema>
  ReferencedModels?: readonly IEdmModelType[]
  SchemaElements?: readonly Schema.Schema.Type<typeof IEdmSchemaElementSchema>[]
  VocabularyAnnotations?: readonly Schema.Schema.Type<typeof IEdmVocabularyAnnotationSchema>[]
}

export const IEdmModelSchema: Schema.Codec<IEdmModelType, unknown> = Schema.Struct({
  DirectValueAnnotationsManager: Schema.optionalKey(IEdmDirectValueAnnotationsManagerSchema),
  ReferencedModels: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => IEdmModelSchema)).annotate({ readOnly: true }),
  ),
  SchemaElements: Schema.optionalKey(
    Schema.Array(IEdmSchemaElementSchema).annotate({ readOnly: true }),
  ),
  VocabularyAnnotations: Schema.optionalKey(
    Schema.Array(IEdmVocabularyAnnotationSchema).annotate({ readOnly: true }),
  ),
})

export type IEdmModel = Schema.Schema.Type<typeof IEdmModelSchema>

export const ODataQueryContextSchema = Schema.Struct({
  ElementClrType: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  ElementType: Schema.optionalKey(IEdmTypeSchema),
  Model: Schema.optionalKey(IEdmModelSchema),
})

export type ODataQueryContext = Schema.Schema.Type<typeof ODataQueryContextSchema>

export const FilterQueryValidatorSchema = Schema.Struct({})

export type FilterQueryValidator = Schema.Schema.Type<typeof FilterQueryValidatorSchema>

export const FilterQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  FilterClause: Schema.optionalKey(FilterClauseSchema),
  RawValue: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Validator: Schema.optionalKey(FilterQueryValidatorSchema),
})

export type FilterQueryOption = Schema.Schema.Type<typeof FilterQueryOptionSchema>

export const FinancialYearDtoSchema = Schema.Struct({
  firstMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type FinancialYearDto = Schema.Schema.Type<typeof FinancialYearDtoSchema>

export const InlineCountQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  RawValue: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Value: Schema.optionalKey(Schema.Literals([0, 1]).annotate({ readOnly: true })),
})

export type InlineCountQueryOption = Schema.Schema.Type<typeof InlineCountQueryOptionSchema>

type OrderByClauseType = {
  Direction?: 0 | 1
  Expression?: Schema.Schema.Type<typeof SingleValueNodeSchema>
  ItemType?: Schema.Schema.Type<typeof IEdmTypeReferenceSchema>
  RangeVariable?: Schema.Schema.Type<typeof RangeVariableSchema>
  ThenBy?: OrderByClauseType
}

export const OrderByClauseSchema: Schema.Codec<OrderByClauseType, unknown> = Schema.Struct({
  Direction: Schema.optionalKey(Schema.Literals([0, 1]).annotate({ readOnly: true })),
  Expression: Schema.optionalKey(SingleValueNodeSchema),
  ItemType: Schema.optionalKey(IEdmTypeReferenceSchema),
  RangeVariable: Schema.optionalKey(RangeVariableSchema),
  ThenBy: Schema.optionalKey(Schema.suspend(() => OrderByClauseSchema)),
})

export type OrderByClause = Schema.Schema.Type<typeof OrderByClauseSchema>

export const OrderByNodeSchema = Schema.Struct({
  Direction: Schema.optionalKey(Schema.Literals([0, 1]).annotate({ readOnly: true })),
})

export type OrderByNode = Schema.Schema.Type<typeof OrderByNodeSchema>

export const OrderByQueryValidatorSchema = Schema.Struct({})

export type OrderByQueryValidator = Schema.Schema.Type<typeof OrderByQueryValidatorSchema>

export const OrderByQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  OrderByClause: Schema.optionalKey(OrderByClauseSchema),
  OrderByNodes: Schema.optionalKey(Schema.Array(OrderByNodeSchema).annotate({ readOnly: true })),
  RawValue: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Validator: Schema.optionalKey(OrderByQueryValidatorSchema),
})

export type OrderByQueryOption = Schema.Schema.Type<typeof OrderByQueryOptionSchema>

export const ODataRawQueryOptionsSchema = Schema.Struct({
  Expand: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Filter: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Format: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  OrderBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Select: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Skip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  SkipToken: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Top: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type ODataRawQueryOptions = Schema.Schema.Type<typeof ODataRawQueryOptionsSchema>

export const SelectItemSchema = Schema.Struct({})

export type SelectItem = Schema.Schema.Type<typeof SelectItemSchema>

export const SelectExpandClauseSchema = Schema.Struct({
  AllSelected: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  SelectedItems: Schema.optionalKey(Schema.Array(SelectItemSchema).annotate({ readOnly: true })),
})

export type SelectExpandClause = Schema.Schema.Type<typeof SelectExpandClauseSchema>

export const SelectExpandQueryValidatorSchema = Schema.Struct({})

export type SelectExpandQueryValidator = Schema.Schema.Type<typeof SelectExpandQueryValidatorSchema>

export const SelectExpandQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  RawExpand: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  RawSelect: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  SelectExpandClause: Schema.optionalKey(SelectExpandClauseSchema),
  Validator: Schema.optionalKey(SelectExpandQueryValidatorSchema),
})

export type SelectExpandQueryOption = Schema.Schema.Type<typeof SelectExpandQueryOptionSchema>

export const SkipQueryValidatorSchema = Schema.Struct({})

export type SkipQueryValidator = Schema.Schema.Type<typeof SkipQueryValidatorSchema>

export const SkipQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  RawValue: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Validator: Schema.optionalKey(SkipQueryValidatorSchema),
  Value: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
})

export type SkipQueryOption = Schema.Schema.Type<typeof SkipQueryOptionSchema>

export const TopQueryValidatorSchema = Schema.Struct({})

export type TopQueryValidator = Schema.Schema.Type<typeof TopQueryValidatorSchema>

export const TopQueryOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  RawValue: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Validator: Schema.optionalKey(TopQueryValidatorSchema),
  Value: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
})

export type TopQueryOption = Schema.Schema.Type<typeof TopQueryOptionSchema>

export const ODataQueryValidatorSchema = Schema.Struct({})

export type ODataQueryValidator = Schema.Schema.Type<typeof ODataQueryValidatorSchema>

export const ODataQueryOptionsAccountDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsAccountDto = Schema.Schema.Type<
  typeof ODataQueryOptionsAccountDtoSchema
>

export const ODataQueryOptionsAnalysisCategoryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsAnalysisCategoryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema
>

export const ODataQueryOptionsBankAccountQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsBankAccountQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsBankAccountQueryDtoSchema
>

export const ODataQueryOptionsBookTranTypeDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsBookTranTypeDto = Schema.Schema.Type<
  typeof ODataQueryOptionsBookTranTypeDtoSchema
>

export const ODataQueryOptionsCashPaymentQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsCashPaymentQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema
>

export const ODataQueryOptionsCashReceiptQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsCashReceiptQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema
>

export const ODataQueryOptionsCategoryTypeDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsCategoryTypeDto = Schema.Schema.Type<
  typeof ODataQueryOptionsCategoryTypeDtoSchema
>

export const ODataQueryOptionsCompanySettingDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsCompanySettingDto = Schema.Schema.Type<
  typeof ODataQueryOptionsCompanySettingDtoSchema
>

export const ODataQueryOptionsCustomerQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsCustomerQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsCustomerQueryDtoSchema
>

export const ODataQueryOptionsOwnerTypeDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsOwnerTypeDto = Schema.Schema.Type<
  typeof ODataQueryOptionsOwnerTypeDtoSchema
>

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsOwnerTypeGroupDto = Schema.Schema.Type<
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema
>

export const ODataQueryOptionsPaymentQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsPaymentQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsPaymentQueryDtoSchema
>

export const ODataQueryOptionsProductDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsProductDto = Schema.Schema.Type<
  typeof ODataQueryOptionsProductDtoSchema
>

export const ODataQueryOptionsPurchaseQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsPurchaseQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsPurchaseQueryDtoSchema
>

export const ODataQueryOptionsQuoteDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsQuoteDto = Schema.Schema.Type<typeof ODataQueryOptionsQuoteDtoSchema>

export const ODataQueryOptionsSaleRepsDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSaleRepsDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSaleRepsDtoSchema
>

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSalesCreditNoteQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema
>

export const ODataQueryOptionsSalesEntryQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSalesEntryQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema
>

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSalesInvoiceQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema
>

export const ODataQueryOptionsSalesQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSalesQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSalesQueryDtoSchema
>

export const ODataQueryOptionsSupplierQueryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsSupplierQueryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsSupplierQueryDtoSchema
>

export const ODataQueryOptionsUserDefinedFieldDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsUserDefinedFieldDto = Schema.Schema.Type<
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema
>

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsVatAnalysisTypeDto = Schema.Schema.Type<
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema
>

export const ODataQueryOptionsVatCategoryDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsVatCategoryDto = Schema.Schema.Type<
  typeof ODataQueryOptionsVatCategoryDtoSchema
>

export const ODataQueryOptionsVatRateDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsVatRateDto = Schema.Schema.Type<
  typeof ODataQueryOptionsVatRateDtoSchema
>

export const ODataQueryOptionsVatTypeDtoSchema = Schema.Struct({
  Context: Schema.optionalKey(ODataQueryContextSchema),
  Filter: Schema.optionalKey(FilterQueryOptionSchema),
  IfMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  IfNoneMatch: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  InlineCount: Schema.optionalKey(InlineCountQueryOptionSchema),
  OrderBy: Schema.optionalKey(OrderByQueryOptionSchema),
  RawValues: Schema.optionalKey(ODataRawQueryOptionsSchema),
  Request: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  SelectExpand: Schema.optionalKey(SelectExpandQueryOptionSchema),
  Skip: Schema.optionalKey(SkipQueryOptionSchema),
  Top: Schema.optionalKey(TopQueryOptionSchema),
  Validator: Schema.optionalKey(ODataQueryValidatorSchema),
})

export type ODataQueryOptionsVatTypeDto = Schema.Schema.Type<
  typeof ODataQueryOptionsVatTypeDtoSchema
>

export const OwnerTypeDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  recordTypeGroupId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OwnerTypeDto = Schema.Schema.Type<typeof OwnerTypeDtoSchema>

export const OwnerTypeGroupDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OwnerTypeGroupDto = Schema.Schema.Type<typeof OwnerTypeGroupDtoSchema>

export const PageResultAccountDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(AccountDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultAccountDto = Schema.Schema.Type<typeof PageResultAccountDtoSchema>

export const PageResultAnalysisCategoryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(AnalysisCategoryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultAnalysisCategoryDto = Schema.Schema.Type<
  typeof PageResultAnalysisCategoryDtoSchema
>

export const PageResultBankAccountQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(BankAccountQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultBankAccountQueryDto = Schema.Schema.Type<
  typeof PageResultBankAccountQueryDtoSchema
>

export const PageResultBookTranTypeDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(BookTranTypeDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultBookTranTypeDto = Schema.Schema.Type<typeof PageResultBookTranTypeDtoSchema>

export const PageResultCashPaymentQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(CashPaymentQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultCashPaymentQueryDto = Schema.Schema.Type<
  typeof PageResultCashPaymentQueryDtoSchema
>

export const PageResultCashReceiptQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(CashReceiptQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultCashReceiptQueryDto = Schema.Schema.Type<
  typeof PageResultCashReceiptQueryDtoSchema
>

export const PageResultCategoryTypeDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(CategoryTypeDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultCategoryTypeDto = Schema.Schema.Type<typeof PageResultCategoryTypeDtoSchema>

export const PageResultCompanySettingDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(CompanySettingDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultCompanySettingDto = Schema.Schema.Type<
  typeof PageResultCompanySettingDtoSchema
>

export const PageResultCustomerQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(CustomerQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultCustomerQueryDto = Schema.Schema.Type<typeof PageResultCustomerQueryDtoSchema>

export const PageResultOwnerTypeDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(OwnerTypeDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultOwnerTypeDto = Schema.Schema.Type<typeof PageResultOwnerTypeDtoSchema>

export const PageResultOwnerTypeGroupDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(OwnerTypeGroupDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultOwnerTypeGroupDto = Schema.Schema.Type<
  typeof PageResultOwnerTypeGroupDtoSchema
>

export const PaymentQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bankAccountCode: Schema.optionalKey(Schema.String),
  bankAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  discount: Schema.optionalKey(Schema.Number),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  note: Schema.optionalKey(Schema.String),
  plaidTransactionId: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  transferBankCode: Schema.optionalKey(Schema.String),
  transferBankId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unallocated: Schema.optionalKey(Schema.Number),
})

export type PaymentQueryDto = Schema.Schema.Type<typeof PaymentQueryDtoSchema>

export const PageResultPaymentQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(PaymentQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultPaymentQueryDto = Schema.Schema.Type<typeof PageResultPaymentQueryDtoSchema>

export const PageResultProductDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(ProductDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultProductDto = Schema.Schema.Type<typeof PageResultProductDtoSchema>

export const PurchaseQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  postponedAccounting: Schema.optionalKey(Schema.Boolean),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  supplierId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unallocated: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PurchaseQueryDto = Schema.Schema.Type<typeof PurchaseQueryDtoSchema>

export const PageResultPurchaseQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(PurchaseQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultPurchaseQueryDto = Schema.Schema.Type<typeof PageResultPurchaseQueryDtoSchema>

export const PageResultQuoteDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(QuoteDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultQuoteDto = Schema.Schema.Type<typeof PageResultQuoteDtoSchema>

export const PageResultSaleRepsDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SaleRepsDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSaleRepsDto = Schema.Schema.Type<typeof PageResultSaleRepsDtoSchema>

export const ProductTranQueryDtoSchema = Schema.Struct({
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  amount: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  amountNet: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  percentage: Schema.optionalKey(Schema.Number),
  productCode: Schema.optionalKey(Schema.String),
  productId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quantity: Schema.optionalKey(Schema.Number),
  tranNotes: Schema.optionalKey(Schema.Array(Schema.String)),
  unitPrice: Schema.optionalKey(Schema.Number),
  vat: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatRateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ProductTranQueryDto = Schema.Schema.Type<typeof ProductTranQueryDtoSchema>

export const SalesCreditNoteQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  deliveryTo: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  loType: Schema.optionalKey(Schema.String),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  ourReference: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  productTrans: Schema.optionalKey(Schema.Array(ProductTranQueryDtoSchema)),
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  reference: Schema.optionalKey(Schema.String),
  saleRepCode: Schema.optionalKey(Schema.String),
  saleRepId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  yourReference: Schema.optionalKey(Schema.String),
})

export type SalesCreditNoteQueryDto = Schema.Schema.Type<typeof SalesCreditNoteQueryDtoSchema>

export const PageResultSalesCreditNoteQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SalesCreditNoteQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSalesCreditNoteQueryDto = Schema.Schema.Type<
  typeof PageResultSalesCreditNoteQueryDtoSchema
>

export const SalesEntryQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detailCollection: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SalesEntryQueryDto = Schema.Schema.Type<typeof SalesEntryQueryDtoSchema>

export const PageResultSalesEntryQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SalesEntryQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSalesEntryQueryDto = Schema.Schema.Type<
  typeof PageResultSalesEntryQueryDtoSchema
>

export const SalesInvoiceQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  deliveryTo: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  loType: Schema.optionalKey(Schema.String),
  netGoods: Schema.optionalKey(Schema.Number),
  netServices: Schema.optionalKey(Schema.Number),
  note: Schema.optionalKey(Schema.String),
  ourReference: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  productTrans: Schema.optionalKey(Schema.Array(ProductTranQueryDtoSchema)),
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  reference: Schema.optionalKey(Schema.String),
  saleRepCode: Schema.optionalKey(Schema.String),
  saleRepId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  yourReference: Schema.optionalKey(Schema.String),
})

export type SalesInvoiceQueryDto = Schema.Schema.Type<typeof SalesInvoiceQueryDtoSchema>

export const PageResultSalesInvoiceQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SalesInvoiceQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSalesInvoiceQueryDto = Schema.Schema.Type<
  typeof PageResultSalesInvoiceQueryDtoSchema
>

export const SalesQueryDtoSchema = Schema.Struct({
  acCode: Schema.optionalKey(Schema.String),
  acEntries: Schema.optionalKey(Schema.Array(AcEntryDtoSchema)),
  bookTranTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  customFields: Schema.optionalKey(Schema.Array(AcudfValueDtoSchema)),
  customerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  details: Schema.optionalKey(Schema.String),
  entryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  loType: Schema.optionalKey(Schema.String),
  note: Schema.optionalKey(Schema.String),
  procDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reference: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
  totalNet: Schema.optionalKey(Schema.Number),
  totalVAT: Schema.optionalKey(Schema.Number),
  unpaid: Schema.optionalKey(Schema.Number),
  vatEntries: Schema.optionalKey(Schema.Array(VatEntryDtoSchema)),
  vatTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SalesQueryDto = Schema.Schema.Type<typeof SalesQueryDtoSchema>

export const PageResultSalesQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SalesQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSalesQueryDto = Schema.Schema.Type<typeof PageResultSalesQueryDtoSchema>

export const SupplierQueryDtoSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
  additionalEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  authCode: Schema.optionalKey(Schema.String),
  bank: Schema.optionalKey(EFTBankDtoSchema),
  businessIdentifierCode: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.String),
  eFTReference: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  fax: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  internationalBankAccountNumber: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  ourCode: Schema.optionalKey(Schema.String),
  ownerTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  phone: Schema.optionalKey(Schema.String),
  postponedAccounting: Schema.optionalKey(Schema.Boolean),
  timestamp: Schema.optionalKey(Schema.String),
  vatAnalysisTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatReg: Schema.optionalKey(Schema.String),
  vatType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SupplierQueryDto = Schema.Schema.Type<typeof SupplierQueryDtoSchema>

export const PageResultSupplierQueryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(SupplierQueryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultSupplierQueryDto = Schema.Schema.Type<typeof PageResultSupplierQueryDtoSchema>

export const UserDefinedFieldDtoSchema = Schema.Struct({
  categoryTypeId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  orderIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type UserDefinedFieldDto = Schema.Schema.Type<typeof UserDefinedFieldDtoSchema>

export const PageResultUserDefinedFieldDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(UserDefinedFieldDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultUserDefinedFieldDto = Schema.Schema.Type<
  typeof PageResultUserDefinedFieldDtoSchema
>

export const VatAnalysisTypeDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VatAnalysisTypeDto = Schema.Schema.Type<typeof VatAnalysisTypeDtoSchema>

export const PageResultVatAnalysisTypeDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(VatAnalysisTypeDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultVatAnalysisTypeDto = Schema.Schema.Type<
  typeof PageResultVatAnalysisTypeDtoSchema
>

export const VatCategoryDtoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VatCategoryDto = Schema.Schema.Type<typeof VatCategoryDtoSchema>

export const PageResultVatCategoryDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(VatCategoryDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultVatCategoryDto = Schema.Schema.Type<typeof PageResultVatCategoryDtoSchema>

export const VatRateDtoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isActive: Schema.optionalKey(Schema.Boolean),
  isDefault: Schema.optionalKey(Schema.Boolean),
  orderIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  percentage: Schema.optionalKey(Schema.Number),
  timestamp: Schema.optionalKey(Schema.String),
  vatCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type VatRateDto = Schema.Schema.Type<typeof VatRateDtoSchema>

export const PageResultVatRateDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(VatRateDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultVatRateDto = Schema.Schema.Type<typeof PageResultVatRateDtoSchema>

export const VatTypeDtoSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isNotApplicable: Schema.optionalKey(Schema.Boolean),
  isOnlyZero: Schema.optionalKey(Schema.Boolean),
})

export type VatTypeDto = Schema.Schema.Type<typeof VatTypeDtoSchema>

export const PageResultVatTypeDtoSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Items: Schema.optionalKey(Schema.Array(VatTypeDtoSchema)),
  NextPageLink: Schema.optionalKey(Schema.String),
})

export type PageResultVatTypeDto = Schema.Schema.Type<typeof PageResultVatTypeDtoSchema>

export const QuoteGeneratingInvoiceDtoSchema = Schema.Struct({
  quoteId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  saleInvoice: Schema.optionalKey(SalesInvoiceCreditNoteDtoSchema),
})

export type QuoteGeneratingInvoiceDto = Schema.Schema.Type<typeof QuoteGeneratingInvoiceDtoSchema>

export const SalesInvoiceEmailInfoDtoSchema = Schema.Struct({
  bccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  messageBody: Schema.optionalKey(Schema.String),
  salesInvoiceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  toAddress: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
      messageBody: 'Email message',
      salesInvoiceId: 1,
      toAddress: 'to@email.com',
    },
  ],
})

export type SalesInvoiceEmailInfoDto = Schema.Schema.Type<typeof SalesInvoiceEmailInfoDtoSchema>

export const VatRatesByVatCategoryDtoSchema = Schema.Struct({
  vatCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vatRates: Schema.optionalKey(Schema.Array(VatRateDtoSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type VatRatesByVatCategoryDto = Schema.Schema.Type<typeof VatRatesByVatCategoryDtoSchema>

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: QuoteDtoSchema } },
  description: 'Information of Quote to create.',
  required: true,
}

export const getV1AccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultAccountDtoSchema),
})

export const getV1AnalysisCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultAnalysisCategoryDtoSchema),
})

export const getV1BankAccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultBankAccountQueryDtoSchema),
})

export const postV1BankAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BankAccountDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1BankAccountsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemBankAccountDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1BankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankAccountDtoSchema),
})

export const putV1BankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankAccountDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1BankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1BookTranTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultBookTranTypeDtoSchema),
})

export const getV1CashPaymentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultCashPaymentQueryDtoSchema),
})

export const postV1CashPaymentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CashPaymentDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1CashPaymentsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemCashPaymentDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CashPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashPaymentDtoSchema),
})

export const putV1CashPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CashPaymentDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1CashPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CashReceiptsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultCashReceiptQueryDtoSchema),
})

export const postV1CashReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CashReceiptDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1CashReceiptsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemCashReceiptDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CashReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashReceiptDtoSchema),
})

export const putV1CashReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CashReceiptDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1CashReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CategoryTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultCategoryTypeDtoSchema),
})

export const getV1CompanySettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultCompanySettingDtoSchema),
})

export const getV1CompanySetupConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CompanySetupConfigViewModelSchema),
})

export const getV1CompanySetupConfigGetCompanyOptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CompanyOptionDtoSchema),
})

export const getV1CompanySetupConfigGetFinancialYearHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FinancialYearDtoSchema),
})

export const getV1CustomersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultCustomerQueryDtoSchema),
})

export const postV1CustomersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1CustomersBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemCustomerDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      needBalance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerDtoSchema),
})

export const putV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1CustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1CustomersItemIdAccountTransHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountTranDtoSchema)),
})

export const getV1CustomersItemIdOpeningBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OwnerOpeningBalanceInPeriodsDtoSchema),
})

export const getV1CustomersItemIdOpeningBalanceListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OwnerOpeningBalanceDtoSchema)),
})

export const getV1CustomersItemIdQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(QuoteDtoSchema)),
})

export const postV1EmailSendEmailStatementHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmailStatementDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1EmailSendQuoteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmailQuoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1EmailSendSalesInvoiceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SalesInvoiceEmailInfoDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1OwnerTypeGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultOwnerTypeGroupDtoSchema),
})

export const getV1OwnerTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultOwnerTypeDtoSchema),
})

export const getV1PaymentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultPaymentQueryDtoSchema),
})

export const postV1PaymentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1PaymentsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemPaymentDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentDtoSchema),
})

export const putV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1ProductTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultOwnerTypeDtoSchema),
})

export const getV1ProductsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultProductDtoSchema),
})

export const postV1ProductsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1ProductsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemProductDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductDtoSchema),
})

export const putV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1PurchasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultPurchaseQueryDtoSchema),
})

export const postV1PurchasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PurchaseDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1PurchasesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemPurchaseDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1PurchasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseDtoSchema),
})

export const putV1PurchasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1PurchasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1QuotesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultQuoteDtoSchema),
})

export const postV1QuotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QuoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1QuotesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemQuoteDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1QuotesCloseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1QuotesCreateQuoteWithGeneratingReferenceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QuoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1QuotesGenerateSaleInvoiceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QuoteGeneratingInvoiceDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1QuotesReopenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteDtoSchema),
})

export const putV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSalesQueryDtoSchema),
})

export const getV1SalesCreditNotesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSalesCreditNoteQueryDtoSchema),
})

export const postV1SalesCreditNotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SalesCreditNotesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
})

export const putV1SalesCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1SalesCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesEntriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSalesEntryQueryDtoSchema),
})

export const postV1SalesEntriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SalesEntryDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SalesEntriesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesEntryDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesEntryDtoSchema),
})

export const putV1SalesEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalesEntryDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1SalesEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesInvoicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSalesInvoiceQueryDtoSchema),
})

export const postV1SalesInvoicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SalesInvoicesBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
})

export const putV1SalesInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1SalesInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesRepsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSaleRepsDtoSchema),
})

export const postV1SalesRepsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SaleRepsDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SalesRepsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemSaleRepsDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SalesRepsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SaleRepsDtoSchema),
})

export const putV1SalesRepsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaleRepsDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1SalesRepsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SuppliersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultSupplierQueryDtoSchema),
})

export const postV1SuppliersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SupplierDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV1SuppliersBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(BatchItemSupplierDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      needBalance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SupplierDtoSchema),
})

export const putV1SuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SupplierDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteV1SuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1SuppliersItemIdAccountTransHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountTranDtoSchema)),
})

export const getV1SuppliersItemIdOpeningBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OwnerOpeningBalanceInPeriodsDtoSchema),
})

export const getV1SuppliersItemIdOpeningBalanceListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OwnerOpeningBalanceDtoSchema)),
})

export const getV1UserDefinedFieldsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultUserDefinedFieldDtoSchema),
})

export const getV1VatAnalysisTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultVatAnalysisTypeDtoSchema),
})

export const getV1VatCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultVatCategoryDtoSchema),
})

export const postV1VatCategoriesVatRatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(VatRatesByVatCategoryDtoSchema)),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1VatRatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultVatRateDtoSchema),
})

export const getV1VatTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PageResultVatTypeDtoSchema),
})
