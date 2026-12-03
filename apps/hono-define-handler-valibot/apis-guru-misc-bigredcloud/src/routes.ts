import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcEntryDtoSchema = v.partial(
  v.object({
    accountCode: v.string(),
    analysisCategoryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    value: v.number(),
  }),
)

export type AcEntryDto = v.InferOutput<typeof AcEntryDtoSchema>

export const AccountDtoSchema = v.partial(
  v.object({
    accountGroup: v.string(),
    accountType: v.string(),
    code: v.string(),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AccountDto = v.InferOutput<typeof AccountDtoSchema>

export const AccountTranDtoSchema = v.partial(
  v.object({
    bookTranId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bookTransactionReference: v.string(),
    bookTypeDesc: v.string(),
    credit: v.number(),
    debit: v.number(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AccountTranDto = v.InferOutput<typeof AccountTranDtoSchema>

export const AcudfValueDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userDefinedFieldId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    value: v.string(),
  }),
)

export type AcudfValueDto = v.InferOutput<typeof AcudfValueDtoSchema>

export const AnalysisCategoryDtoSchema = v.partial(
  v.object({
    accountCode: v.string(),
    accountId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    categoryTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    orderIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AnalysisCategoryDto = v.InferOutput<typeof AnalysisCategoryDtoSchema>

export const BankAccountDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      accountName: v.string(),
      accountNumber: v.string(),
      address: v.array(v.string()),
      bankFeedSource: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      businessIdentifierCodes: v.string(),
      categoryId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creditorScheme: v.string(),
      details: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      internationalBankAccountNumber: v.string(),
      isDefaultBank: v.boolean(),
      lastChq: v.string(),
      nominalAcCode: v.string(),
      oBalance: v.number(),
      sortCode: v.string(),
      timestamp: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type BankAccountDto = v.InferOutput<typeof BankAccountDtoSchema>

export const BankAccountQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    accountName: v.string(),
    accountNumber: v.string(),
    address: v.array(v.string()),
    bankFeedSource: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    businessIdentifierCodes: v.string(),
    categoryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    creditorScheme: v.string(),
    details: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    internationalBankAccountNumber: v.string(),
    isDefaultBank: v.boolean(),
    lastChq: v.string(),
    nominalAcCode: v.string(),
    sortCode: v.string(),
    timestamp: v.string(),
  }),
)

export type BankAccountQueryDto = v.InferOutput<typeof BankAccountQueryDtoSchema>

export const BatchItemBankAccountDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: BankAccountDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemBankAccountDto = v.InferOutput<typeof BatchItemBankAccountDtoSchema>

export const CashPaymentDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      acEntries: v.array(AcEntryDtoSchema),
      bankAccountCode: v.string(),
      bankAccountId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      detailCollection: v.array(v.string()),
      discount: v.number(),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ledger: v.number(),
      lodgement: v.number(),
      note: v.string(),
      plaidTransactionId: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      supplierId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
      total: v.number(),
    }),
  ),
  v.metadata({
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
  }),
)

export type CashPaymentDto = v.InferOutput<typeof CashPaymentDtoSchema>

export const BatchItemCashPaymentDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: CashPaymentDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemCashPaymentDto = v.InferOutput<typeof BatchItemCashPaymentDtoSchema>

export const VatEntryDtoSchema = v.partial(
  v.object({
    amount: v.number(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentage: v.number(),
    vatRateId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VatEntryDto = v.InferOutput<typeof VatEntryDtoSchema>

export const CashReceiptDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      acEntries: v.array(AcEntryDtoSchema),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      detailCollection: v.array(v.string()),
      discount: v.number(),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ledger: v.number(),
      note: v.string(),
      plaidTransactionId: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      timestamp: v.string(),
      total: v.number(),
      unallocated: v.number(),
      vatEntries: v.array(VatEntryDtoSchema),
      vatTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CashReceiptDto = v.InferOutput<typeof CashReceiptDtoSchema>

export const BatchItemCashReceiptDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: CashReceiptDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemCashReceiptDto = v.InferOutput<typeof BatchItemCashReceiptDtoSchema>

export const EFTBankDtoSchema = v.partial(
  v.object({
    branch: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    sortCode: v.string(),
  }),
)

export type EFTBankDto = v.InferOutput<typeof EFTBankDtoSchema>

export const OwnerOpeningBalanceInPeriodsDtoSchema = v.partial(
  v.object({
    currentMonth: v.number(),
    oneMonthOld: v.number(),
    threeMonthsOld: v.number(),
    twoMonthsOld: v.number(),
  }),
)

export type OwnerOpeningBalanceInPeriodsDto = v.InferOutput<
  typeof OwnerOpeningBalanceInPeriodsDtoSchema
>

export const OwnerOpeningBalanceVatEntryDtoSchema = v.partial(
  v.object({
    amount: v.number(),
    vatRateId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OwnerOpeningBalanceVatEntryDto = v.InferOutput<
  typeof OwnerOpeningBalanceVatEntryDtoSchema
>

export const OwnerOpeningBalanceDtoSchema = v.partial(
  v.object({
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isChanged: v.boolean(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reference: v.string(),
    timestamp: v.string(),
    total: v.number(),
    totalVAT: v.number(),
    unpaid: v.number(),
    vatEntries: v.array(OwnerOpeningBalanceVatEntryDtoSchema),
  }),
)

export type OwnerOpeningBalanceDto = v.InferOutput<typeof OwnerOpeningBalanceDtoSchema>

export const CustomerDtoSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.string(),
      accountNumber: v.string(),
      additionalEmails: v.array(v.string()),
      address: v.array(v.string()),
      authCode: v.string(),
      bank: EFTBankDtoSchema,
      businessIdentifierCode: v.string(),
      code: v.string(),
      contact: v.string(),
      delivery: v.array(v.string()),
      eFTReference: v.string(),
      email: v.string(),
      fax: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      internationalBankAccountNumber: v.string(),
      ledgerBalance: v.number(),
      mobile: v.string(),
      name: v.string(),
      openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema,
      openingBalances: v.array(OwnerOpeningBalanceDtoSchema),
      ourCode: v.string(),
      ownerTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      phone: v.string(),
      timestamp: v.string(),
      vatAnalysisTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vatReg: v.string(),
      vatType: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CustomerDto = v.InferOutput<typeof CustomerDtoSchema>

export const BatchItemCustomerDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: CustomerDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemCustomerDto = v.InferOutput<typeof BatchItemCustomerDtoSchema>

export const PaymentDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      acEntries: v.array(AcEntryDtoSchema),
      bankAccountCode: v.string(),
      bankAccountId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      detailCollection: v.array(v.string()),
      discount: v.number(),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      note: v.string(),
      plaidTransactionId: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reference: v.string(),
      supplierId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
      total: v.number(),
      transferBankCode: v.string(),
      transferBankId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      unallocated: v.number(),
    }),
  ),
  v.metadata({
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
  }),
)

export type PaymentDto = v.InferOutput<typeof PaymentDtoSchema>

export const BatchItemPaymentDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: PaymentDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemPaymentDto = v.InferOutput<typeof BatchItemPaymentDtoSchema>

export const ProductDtoSchema = v.pipe(
  v.partial(
    v.object({
      details: v.array(v.string()),
      grossUnitPrice: v.boolean(),
      hasDefaultVatRate: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      productTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stockCode: v.string(),
      timestamp: v.string(),
      unitPrice: v.number(),
      vatAnalysisTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vatRateId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ProductDto = v.InferOutput<typeof ProductDtoSchema>

export const BatchItemProductDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: ProductDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemProductDto = v.InferOutput<typeof BatchItemProductDtoSchema>

export const PurchaseDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      acEntries: v.array(AcEntryDtoSchema),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      detailCollection: v.array(v.string()),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isDiscrepancyAccepted: v.boolean(),
      netGoods: v.number(),
      netServices: v.number(),
      note: v.string(),
      postponedAccounting: v.boolean(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reference: v.string(),
      supplierId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
      total: v.number(),
      totalNet: v.number(),
      totalVAT: v.number(),
      unallocated: v.number(),
      unpaid: v.number(),
      vatEntries: v.array(VatEntryDtoSchema),
      vatTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PurchaseDto = v.InferOutput<typeof PurchaseDtoSchema>

export const BatchItemPurchaseDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: PurchaseDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemPurchaseDto = v.InferOutput<typeof BatchItemPurchaseDtoSchema>

export const QuoteAcEntriesDtoSchema = v.partial(
  v.object({
    accountCode: v.string(),
    analysisCategoryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    companyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quoteProductTranId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    value: v.number(),
  }),
)

export type QuoteAcEntriesDto = v.InferOutput<typeof QuoteAcEntriesDtoSchema>

export const QuoteProductTransDtoSchema = v.partial(
  v.object({
    acEntries: v.array(QuoteAcEntriesDtoSchema),
    amount: v.number(),
    companyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentage: v.number(),
    productCode: v.string(),
    productId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quantity: v.number(),
    tranNotes: v.array(v.string()),
    unitPrice: v.number(),
    vatAmount: v.number(),
    vatAnalysisTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vatRateId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type QuoteProductTransDto = v.InferOutput<typeof QuoteProductTransDtoSchema>

export const QuoteDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      closedDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      comments: v.string(),
      companyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      customerOwnerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customerOwnerName: v.string(),
      ddNumber: v.string(),
      deliveryList: v.string(),
      deliveryTo: v.array(v.string()),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      layoutType: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      note: v.string(),
      poNumber: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      productTrans: v.array(QuoteProductTransDtoSchema),
      reference: v.string(),
      saleInvoiceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      saleRepCode: v.string(),
      saleRepId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timeStamp: v.string(),
      total: v.number(),
      totalNet: v.number(),
      totalVat: v.number(),
      vatTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type QuoteDto = v.InferOutput<typeof QuoteDtoSchema>

export const BatchItemQuoteDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: QuoteDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemQuoteDto = v.InferOutput<typeof BatchItemQuoteDtoSchema>

export const SaleRepsDtoSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      companyId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      email: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      phone: v.string(),
      timeStamp: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type SaleRepsDto = v.InferOutput<typeof SaleRepsDtoSchema>

export const BatchItemSaleRepsDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: SaleRepsDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemSaleRepsDto = v.InferOutput<typeof BatchItemSaleRepsDtoSchema>

export const SalesEntryDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      acEntries: v.array(AcEntryDtoSchema),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      detailCollection: v.array(v.string()),
      details: v.string(),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      netGoods: v.number(),
      netServices: v.number(),
      note: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reference: v.string(),
      timestamp: v.string(),
      total: v.number(),
      totalNet: v.number(),
      totalVAT: v.number(),
      unpaid: v.number(),
      vatEntries: v.array(VatEntryDtoSchema),
      vatTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SalesEntryDto = v.InferOutput<typeof SalesEntryDtoSchema>

export const BatchItemSalesEntryDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: SalesEntryDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemSalesEntryDto = v.InferOutput<typeof BatchItemSalesEntryDtoSchema>

export const ProductTranDtoSchema = v.object({
  acEntries: v.optional(v.array(AcEntryDtoSchema)),
  amount: v.optional(v.number()),
  amountNet: v.number(),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  percentage: v.optional(v.number()),
  productCode: v.optional(v.string()),
  productId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  quantity: v.optional(v.number()),
  tranNotes: v.optional(v.array(v.string())),
  unitPrice: v.optional(v.number()),
  vat: v.optional(v.number()),
  vatAnalysisTypeId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  vatRateId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type ProductTranDto = v.InferOutput<typeof ProductTranDtoSchema>

export const SalesInvoiceCreditNoteDtoSchema = v.pipe(
  v.partial(
    v.object({
      acCode: v.string(),
      bookTranTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.array(AcudfValueDtoSchema),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      deliveryTo: v.array(v.string()),
      details: v.string(),
      entryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      loType: v.string(),
      netGoods: v.number(),
      netServices: v.number(),
      note: v.string(),
      ourReference: v.string(),
      procDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      productTrans: v.array(ProductTranDtoSchema),
      quoteId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      reference: v.string(),
      saleRepCode: v.string(),
      saleRepId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: v.string(),
      total: v.number(),
      totalNet: v.number(),
      totalVAT: v.number(),
      unpaid: v.number(),
      vatTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      yourReference: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type SalesInvoiceCreditNoteDto = v.InferOutput<typeof SalesInvoiceCreditNoteDtoSchema>

export const BatchItemSalesInvoiceCreditNoteDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: SalesInvoiceCreditNoteDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemSalesInvoiceCreditNoteDto = v.InferOutput<
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema
>

export const SupplierDtoSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.string(),
      accountNumber: v.string(),
      additionalEmails: v.array(v.string()),
      address: v.array(v.string()),
      authCode: v.string(),
      bank: EFTBankDtoSchema,
      businessIdentifierCode: v.string(),
      code: v.string(),
      contact: v.string(),
      eFTReference: v.string(),
      email: v.string(),
      fax: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      internationalBankAccountNumber: v.string(),
      ledgerBalance: v.number(),
      mobile: v.string(),
      name: v.string(),
      openingBalance: OwnerOpeningBalanceInPeriodsDtoSchema,
      openingBalances: v.array(OwnerOpeningBalanceDtoSchema),
      ourCode: v.string(),
      ownerTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      phone: v.string(),
      postponedAccounting: v.boolean(),
      timestamp: v.string(),
      vatAnalysisTypeId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vatReg: v.string(),
      vatType: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SupplierDto = v.InferOutput<typeof SupplierDtoSchema>

export const BatchItemSupplierDtoSchema = v.pipe(
  v.partial(
    v.object({
      item: SupplierDtoSchema,
      opCode: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('1 - Create\r\n2 - Update\r\n3 - Delete'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BatchItemSupplierDto = v.InferOutput<typeof BatchItemSupplierDtoSchema>

export const BookTranTypeDtoSchema = v.partial(
  v.object({
    code: v.string(),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type BookTranTypeDto = v.InferOutput<typeof BookTranTypeDtoSchema>

export const CashPaymentQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bankAccountCode: v.string(),
    bankAccountId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    detailCollection: v.array(v.string()),
    discount: v.number(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ledger: v.number(),
    lodgement: v.number(),
    note: v.string(),
    plaidTransactionId: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    supplierId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timestamp: v.string(),
    total: v.number(),
    unallocated: v.number(),
  }),
)

export type CashPaymentQueryDto = v.InferOutput<typeof CashPaymentQueryDtoSchema>

export const CashReceiptQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    detailCollection: v.array(v.string()),
    discount: v.number(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ledger: v.number(),
    note: v.string(),
    plaidTransactionId: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    timestamp: v.string(),
    total: v.number(),
    unallocated: v.number(),
    vatEntries: v.array(VatEntryDtoSchema),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type CashReceiptQueryDto = v.InferOutput<typeof CashReceiptQueryDtoSchema>

export const CategoryTypeDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type CategoryTypeDto = v.InferOutput<typeof CategoryTypeDtoSchema>

export const CompanyFinancialYearViewModelSchema = v.partial(
  v.object({
    firstMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CompanyFinancialYearViewModel = v.InferOutput<
  typeof CompanyFinancialYearViewModelSchema
>

export const CompanyGeneralDetaisViewModelSchema = v.partial(
  v.object({
    companyAddresses: v.array(v.string()),
    companyName: v.string(),
    currencyCode: v.string(),
    currencyDescription: v.string(),
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currentcySymbol: v.string(),
    emails: v.array(v.string()),
    faxes: v.array(v.string()),
    phones: v.array(v.string()),
    regionDescription: v.string(),
    regionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vatReg: v.string(),
  }),
)

export type CompanyGeneralDetaisViewModel = v.InferOutput<
  typeof CompanyGeneralDetaisViewModelSchema
>

export const CompanyOptionDtoSchema = v.partial(
  v.object({
    allowEntryOfGrossPriceInInvoicing: v.boolean(),
    creditInputForReverseChargeVAT: v.boolean(),
    creditNoteJournalAgeingName: v.string(),
    creditNoteJournalAgeingValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    discrepancyAllowed: v.number(),
    enableVOCRReporting: v.boolean(),
    marginVatScheme: v.boolean(),
    printOSItemsOnly: v.boolean(),
    purchasesVatAnalysisType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    salesVatAnalysisType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    useAllocations: v.boolean(),
    useNominal: v.boolean(),
    useNominalCode: v.boolean(),
    vocrSettingValue: v.boolean(),
  }),
)

export type CompanyOptionDto = v.InferOutput<typeof CompanyOptionDtoSchema>

export const CompanyOptionViewModelSchema = v.partial(
  v.object({
    allowEntryOfGrossPriceInInvoicing: v.boolean(),
    creditInputForReverseChargeVAT: v.boolean(),
    creditNoteJournalAgeingName: v.string(),
    creditNoteJournalAgeingValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    discrepancyAllowed: v.number(),
    enableVOCRReporting: v.boolean(),
    marginVatScheme: v.boolean(),
    printOSItemsOnly: v.boolean(),
    purchasesVatAnalysisType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    salesVatAnalysisType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    useAllocations: v.boolean(),
    useNominal: v.boolean(),
    useNominalCode: v.boolean(),
    vocrSettingValue: v.boolean(),
  }),
)

export type CompanyOptionViewModel = v.InferOutput<typeof CompanyOptionViewModelSchema>

export const CompanyReferenceSettingViewModelSchema = v.partial(
  v.object({
    creditorsJournal: v.boolean(),
    debtorsJournal: v.boolean(),
    purchases: v.boolean(),
    sales: v.boolean(),
  }),
)

export type CompanyReferenceSettingViewModel = v.InferOutput<
  typeof CompanyReferenceSettingViewModelSchema
>

export const CompanySettingDtoSchema = v.partial(
  v.object({
    enableVOCRReporting: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    useAllocations: v.boolean(),
    value: v.string(),
    vocrSettingValue: v.boolean(),
  }),
)

export type CompanySettingDto = v.InferOutput<typeof CompanySettingDtoSchema>

export const CompanySetupConfigViewModelSchema = v.partial(
  v.object({
    financialYear: CompanyFinancialYearViewModelSchema,
    generalDetails: CompanyGeneralDetaisViewModelSchema,
    options: CompanyOptionViewModelSchema,
    referenceSettings: CompanyReferenceSettingViewModelSchema,
  }),
)

export type CompanySetupConfigViewModel = v.InferOutput<typeof CompanySetupConfigViewModelSchema>

export const CustomerQueryDtoSchema = v.partial(
  v.object({
    accountName: v.string(),
    accountNumber: v.string(),
    additionalEmails: v.array(v.string()),
    address: v.array(v.string()),
    authCode: v.string(),
    bank: EFTBankDtoSchema,
    businessIdentifierCode: v.string(),
    code: v.string(),
    contact: v.string(),
    delivery: v.array(v.string()),
    eFTReference: v.string(),
    email: v.string(),
    fax: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    internationalBankAccountNumber: v.string(),
    mobile: v.string(),
    name: v.string(),
    ourCode: v.string(),
    ownerTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    phone: v.string(),
    timestamp: v.string(),
    vatAnalysisTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vatReg: v.string(),
    vatType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type CustomerQueryDto = v.InferOutput<typeof CustomerQueryDtoSchema>

export const EmailQuoteDtoSchema = v.pipe(
  v.partial(
    v.object({
      bccAddresses: v.array(v.string()),
      messageBody: v.string(),
      quoteId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      toAddress: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        quoteId: 1,
        toAddress: 'to@email.com',
      },
    ],
  }),
)

export type EmailQuoteDto = v.InferOutput<typeof EmailQuoteDtoSchema>

export const EmailStatementDtoSchema = v.pipe(
  v.partial(
    v.object({
      bccAddresses: v.array(v.string()),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fromPeriod: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      messageBody: v.string(),
      minimumBalance: v.number(),
      toAddress: v.string(),
      toPeriod: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type EmailStatementDto = v.InferOutput<typeof EmailStatementDtoSchema>

export const IEdmTypeSchema = v.partial(
  v.object({
    TypeKind: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
      ]),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IEdmType = v.InferOutput<typeof IEdmTypeSchema>

export const IEdmTypeReferenceSchema = v.partial(
  v.object({
    Definition: IEdmTypeSchema,
    IsNullable: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type IEdmTypeReference = v.InferOutput<typeof IEdmTypeReferenceSchema>

export const SingleValueNodeSchema = v.partial(
  v.object({
    Kind: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal(7),
        v.literal(8),
        v.literal(9),
        v.literal(10),
        v.literal(11),
        v.literal(12),
        v.literal(13),
        v.literal(14),
        v.literal(15),
        v.literal(16),
        v.literal(17),
        v.literal(18),
        v.literal(19),
        v.literal(20),
      ]),
      v.metadata({ readOnly: true }),
    ),
    TypeReference: IEdmTypeReferenceSchema,
  }),
)

export type SingleValueNode = v.InferOutput<typeof SingleValueNodeSchema>

export const RangeVariableSchema = v.partial(
  v.object({
    Kind: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    Name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    TypeReference: IEdmTypeReferenceSchema,
  }),
)

export type RangeVariable = v.InferOutput<typeof RangeVariableSchema>

export const FilterClauseSchema = v.partial(
  v.object({
    Expression: SingleValueNodeSchema,
    ItemType: IEdmTypeReferenceSchema,
    RangeVariable: RangeVariableSchema,
  }),
)

export type FilterClause = v.InferOutput<typeof FilterClauseSchema>

export const IEdmDirectValueAnnotationsManagerSchema = v.partial(v.object({}))

export type IEdmDirectValueAnnotationsManager = v.InferOutput<
  typeof IEdmDirectValueAnnotationsManagerSchema
>

export const IEdmSchemaElementSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Namespace: v.pipe(v.string(), v.metadata({ readOnly: true })),
    SchemaElementKind: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IEdmSchemaElement = v.InferOutput<typeof IEdmSchemaElementSchema>

export const IEdmVocabularyAnnotatableSchema = v.partial(v.object({}))

export type IEdmVocabularyAnnotatable = v.InferOutput<typeof IEdmVocabularyAnnotatableSchema>

export const IEdmTermSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Namespace: v.pipe(v.string(), v.metadata({ readOnly: true })),
    SchemaElementKind: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
      v.metadata({ readOnly: true }),
    ),
    TermKind: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IEdmTerm = v.InferOutput<typeof IEdmTermSchema>

export const IEdmVocabularyAnnotationSchema = v.partial(
  v.object({
    Qualifier: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Target: IEdmVocabularyAnnotatableSchema,
    Term: IEdmTermSchema,
  }),
)

export type IEdmVocabularyAnnotation = v.InferOutput<typeof IEdmVocabularyAnnotationSchema>

type IEdmModelType = {
  DirectValueAnnotationsManager?:
    | v.InferOutput<typeof IEdmDirectValueAnnotationsManagerSchema>
    | undefined
  ReferencedModels?: IEdmModelType[] | undefined
  SchemaElements?: v.InferOutput<typeof IEdmSchemaElementSchema>[] | undefined
  VocabularyAnnotations?: v.InferOutput<typeof IEdmVocabularyAnnotationSchema>[] | undefined
}

export const IEdmModelSchema: v.GenericSchema<IEdmModelType> = v.partial(
  v.object({
    DirectValueAnnotationsManager: IEdmDirectValueAnnotationsManagerSchema,
    ReferencedModels: v.pipe(
      v.array(v.lazy(() => IEdmModelSchema)),
      v.metadata({ readOnly: true }),
    ),
    SchemaElements: v.pipe(v.array(IEdmSchemaElementSchema), v.metadata({ readOnly: true })),
    VocabularyAnnotations: v.pipe(
      v.array(IEdmVocabularyAnnotationSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IEdmModel = v.InferOutput<typeof IEdmModelSchema>

export const ODataQueryContextSchema = v.partial(
  v.object({
    ElementClrType: v.pipe(v.string(), v.metadata({ readOnly: true })),
    ElementType: IEdmTypeSchema,
    Model: IEdmModelSchema,
  }),
)

export type ODataQueryContext = v.InferOutput<typeof ODataQueryContextSchema>

export const FilterQueryValidatorSchema = v.partial(v.object({}))

export type FilterQueryValidator = v.InferOutput<typeof FilterQueryValidatorSchema>

export const FilterQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    FilterClause: FilterClauseSchema,
    RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Validator: FilterQueryValidatorSchema,
  }),
)

export type FilterQueryOption = v.InferOutput<typeof FilterQueryOptionSchema>

export const FinancialYearDtoSchema = v.partial(
  v.object({
    firstMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type FinancialYearDto = v.InferOutput<typeof FinancialYearDtoSchema>

export const InlineCountQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Value: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
  }),
)

export type InlineCountQueryOption = v.InferOutput<typeof InlineCountQueryOptionSchema>

type OrderByClauseType = {
  Direction?: 0 | 1 | undefined
  Expression?: v.InferOutput<typeof SingleValueNodeSchema> | undefined
  ItemType?: v.InferOutput<typeof IEdmTypeReferenceSchema> | undefined
  RangeVariable?: v.InferOutput<typeof RangeVariableSchema> | undefined
  ThenBy?: OrderByClauseType | undefined
}

export const OrderByClauseSchema: v.GenericSchema<OrderByClauseType> = v.partial(
  v.object({
    Direction: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
    Expression: SingleValueNodeSchema,
    ItemType: IEdmTypeReferenceSchema,
    RangeVariable: RangeVariableSchema,
    ThenBy: v.lazy(() => OrderByClauseSchema),
  }),
)

export type OrderByClause = v.InferOutput<typeof OrderByClauseSchema>

export const OrderByNodeSchema = v.partial(
  v.object({
    Direction: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
  }),
)

export type OrderByNode = v.InferOutput<typeof OrderByNodeSchema>

export const OrderByQueryValidatorSchema = v.partial(v.object({}))

export type OrderByQueryValidator = v.InferOutput<typeof OrderByQueryValidatorSchema>

export const OrderByQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    OrderByClause: OrderByClauseSchema,
    OrderByNodes: v.pipe(v.array(OrderByNodeSchema), v.metadata({ readOnly: true })),
    RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Validator: OrderByQueryValidatorSchema,
  }),
)

export type OrderByQueryOption = v.InferOutput<typeof OrderByQueryOptionSchema>

export const ODataRawQueryOptionsSchema = v.partial(
  v.object({
    Expand: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Filter: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Format: v.pipe(v.string(), v.metadata({ readOnly: true })),
    InlineCount: v.pipe(v.string(), v.metadata({ readOnly: true })),
    OrderBy: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Select: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Skip: v.pipe(v.string(), v.metadata({ readOnly: true })),
    SkipToken: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Top: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type ODataRawQueryOptions = v.InferOutput<typeof ODataRawQueryOptionsSchema>

export const SelectItemSchema = v.partial(v.object({}))

export type SelectItem = v.InferOutput<typeof SelectItemSchema>

export const SelectExpandClauseSchema = v.partial(
  v.object({
    AllSelected: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    SelectedItems: v.pipe(v.array(SelectItemSchema), v.metadata({ readOnly: true })),
  }),
)

export type SelectExpandClause = v.InferOutput<typeof SelectExpandClauseSchema>

export const SelectExpandQueryValidatorSchema = v.partial(v.object({}))

export type SelectExpandQueryValidator = v.InferOutput<typeof SelectExpandQueryValidatorSchema>

export const SelectExpandQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    RawExpand: v.pipe(v.string(), v.metadata({ readOnly: true })),
    RawSelect: v.pipe(v.string(), v.metadata({ readOnly: true })),
    SelectExpandClause: SelectExpandClauseSchema,
    Validator: SelectExpandQueryValidatorSchema,
  }),
)

export type SelectExpandQueryOption = v.InferOutput<typeof SelectExpandQueryOptionSchema>

export const SkipQueryValidatorSchema = v.partial(v.object({}))

export type SkipQueryValidator = v.InferOutput<typeof SkipQueryValidatorSchema>

export const SkipQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Validator: SkipQueryValidatorSchema,
    Value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type SkipQueryOption = v.InferOutput<typeof SkipQueryOptionSchema>

export const TopQueryValidatorSchema = v.partial(v.object({}))

export type TopQueryValidator = v.InferOutput<typeof TopQueryValidatorSchema>

export const TopQueryOptionSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Validator: TopQueryValidatorSchema,
    Value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type TopQueryOption = v.InferOutput<typeof TopQueryOptionSchema>

export const ODataQueryValidatorSchema = v.partial(v.object({}))

export type ODataQueryValidator = v.InferOutput<typeof ODataQueryValidatorSchema>

export const ODataQueryOptionsAccountDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsAccountDto = v.InferOutput<typeof ODataQueryOptionsAccountDtoSchema>

export const ODataQueryOptionsAnalysisCategoryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsAnalysisCategoryDto = v.InferOutput<
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema
>

export const ODataQueryOptionsBankAccountQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsBankAccountQueryDto = v.InferOutput<
  typeof ODataQueryOptionsBankAccountQueryDtoSchema
>

export const ODataQueryOptionsBookTranTypeDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsBookTranTypeDto = v.InferOutput<
  typeof ODataQueryOptionsBookTranTypeDtoSchema
>

export const ODataQueryOptionsCashPaymentQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsCashPaymentQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema
>

export const ODataQueryOptionsCashReceiptQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsCashReceiptQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema
>

export const ODataQueryOptionsCategoryTypeDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsCategoryTypeDto = v.InferOutput<
  typeof ODataQueryOptionsCategoryTypeDtoSchema
>

export const ODataQueryOptionsCompanySettingDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsCompanySettingDto = v.InferOutput<
  typeof ODataQueryOptionsCompanySettingDtoSchema
>

export const ODataQueryOptionsCustomerQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsCustomerQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCustomerQueryDtoSchema
>

export const ODataQueryOptionsOwnerTypeDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsOwnerTypeDto = v.InferOutput<
  typeof ODataQueryOptionsOwnerTypeDtoSchema
>

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsOwnerTypeGroupDto = v.InferOutput<
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema
>

export const ODataQueryOptionsPaymentQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsPaymentQueryDto = v.InferOutput<
  typeof ODataQueryOptionsPaymentQueryDtoSchema
>

export const ODataQueryOptionsProductDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsProductDto = v.InferOutput<typeof ODataQueryOptionsProductDtoSchema>

export const ODataQueryOptionsPurchaseQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsPurchaseQueryDto = v.InferOutput<
  typeof ODataQueryOptionsPurchaseQueryDtoSchema
>

export const ODataQueryOptionsQuoteDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsQuoteDto = v.InferOutput<typeof ODataQueryOptionsQuoteDtoSchema>

export const ODataQueryOptionsSaleRepsDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSaleRepsDto = v.InferOutput<typeof ODataQueryOptionsSaleRepsDtoSchema>

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSalesCreditNoteQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema
>

export const ODataQueryOptionsSalesEntryQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSalesEntryQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema
>

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSalesInvoiceQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema
>

export const ODataQueryOptionsSalesQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSalesQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesQueryDtoSchema
>

export const ODataQueryOptionsSupplierQueryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsSupplierQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSupplierQueryDtoSchema
>

export const ODataQueryOptionsUserDefinedFieldDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsUserDefinedFieldDto = v.InferOutput<
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema
>

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsVatAnalysisTypeDto = v.InferOutput<
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema
>

export const ODataQueryOptionsVatCategoryDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsVatCategoryDto = v.InferOutput<
  typeof ODataQueryOptionsVatCategoryDtoSchema
>

export const ODataQueryOptionsVatRateDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsVatRateDto = v.InferOutput<typeof ODataQueryOptionsVatRateDtoSchema>

export const ODataQueryOptionsVatTypeDtoSchema = v.partial(
  v.object({
    Context: ODataQueryContextSchema,
    Filter: FilterQueryOptionSchema,
    IfMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    IfNoneMatch: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    InlineCount: InlineCountQueryOptionSchema,
    OrderBy: OrderByQueryOptionSchema,
    RawValues: ODataRawQueryOptionsSchema,
    Request: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    SelectExpand: SelectExpandQueryOptionSchema,
    Skip: SkipQueryOptionSchema,
    Top: TopQueryOptionSchema,
    Validator: ODataQueryValidatorSchema,
  }),
)

export type ODataQueryOptionsVatTypeDto = v.InferOutput<typeof ODataQueryOptionsVatTypeDtoSchema>

export const OwnerTypeDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordTypeGroupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OwnerTypeDto = v.InferOutput<typeof OwnerTypeDtoSchema>

export const OwnerTypeGroupDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OwnerTypeGroupDto = v.InferOutput<typeof OwnerTypeGroupDtoSchema>

export const PageResultAccountDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(AccountDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultAccountDto = v.InferOutput<typeof PageResultAccountDtoSchema>

export const PageResultAnalysisCategoryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(AnalysisCategoryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultAnalysisCategoryDto = v.InferOutput<
  typeof PageResultAnalysisCategoryDtoSchema
>

export const PageResultBankAccountQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(BankAccountQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultBankAccountQueryDto = v.InferOutput<
  typeof PageResultBankAccountQueryDtoSchema
>

export const PageResultBookTranTypeDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(BookTranTypeDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultBookTranTypeDto = v.InferOutput<typeof PageResultBookTranTypeDtoSchema>

export const PageResultCashPaymentQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(CashPaymentQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultCashPaymentQueryDto = v.InferOutput<
  typeof PageResultCashPaymentQueryDtoSchema
>

export const PageResultCashReceiptQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(CashReceiptQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultCashReceiptQueryDto = v.InferOutput<
  typeof PageResultCashReceiptQueryDtoSchema
>

export const PageResultCategoryTypeDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(CategoryTypeDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultCategoryTypeDto = v.InferOutput<typeof PageResultCategoryTypeDtoSchema>

export const PageResultCompanySettingDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(CompanySettingDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultCompanySettingDto = v.InferOutput<typeof PageResultCompanySettingDtoSchema>

export const PageResultCustomerQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(CustomerQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultCustomerQueryDto = v.InferOutput<typeof PageResultCustomerQueryDtoSchema>

export const PageResultOwnerTypeDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(OwnerTypeDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultOwnerTypeDto = v.InferOutput<typeof PageResultOwnerTypeDtoSchema>

export const PageResultOwnerTypeGroupDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(OwnerTypeGroupDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultOwnerTypeGroupDto = v.InferOutput<typeof PageResultOwnerTypeGroupDtoSchema>

export const PaymentQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bankAccountCode: v.string(),
    bankAccountId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    detailCollection: v.array(v.string()),
    discount: v.number(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    note: v.string(),
    plaidTransactionId: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reference: v.string(),
    supplierId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timestamp: v.string(),
    total: v.number(),
    transferBankCode: v.string(),
    transferBankId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    unallocated: v.number(),
  }),
)

export type PaymentQueryDto = v.InferOutput<typeof PaymentQueryDtoSchema>

export const PageResultPaymentQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(PaymentQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultPaymentQueryDto = v.InferOutput<typeof PageResultPaymentQueryDtoSchema>

export const PageResultProductDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(ProductDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultProductDto = v.InferOutput<typeof PageResultProductDtoSchema>

export const PurchaseQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    detailCollection: v.array(v.string()),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    netGoods: v.number(),
    netServices: v.number(),
    note: v.string(),
    postponedAccounting: v.boolean(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reference: v.string(),
    supplierId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timestamp: v.string(),
    total: v.number(),
    totalNet: v.number(),
    totalVAT: v.number(),
    unallocated: v.number(),
    unpaid: v.number(),
    vatEntries: v.array(VatEntryDtoSchema),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PurchaseQueryDto = v.InferOutput<typeof PurchaseQueryDtoSchema>

export const PageResultPurchaseQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(PurchaseQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultPurchaseQueryDto = v.InferOutput<typeof PageResultPurchaseQueryDtoSchema>

export const PageResultQuoteDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(QuoteDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultQuoteDto = v.InferOutput<typeof PageResultQuoteDtoSchema>

export const PageResultSaleRepsDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SaleRepsDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSaleRepsDto = v.InferOutput<typeof PageResultSaleRepsDtoSchema>

export const ProductTranQueryDtoSchema = v.partial(
  v.object({
    acEntries: v.array(AcEntryDtoSchema),
    amount: v.pipe(v.number(), v.metadata({ readOnly: true })),
    amountNet: v.pipe(v.number(), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentage: v.number(),
    productCode: v.string(),
    productId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quantity: v.number(),
    tranNotes: v.array(v.string()),
    unitPrice: v.number(),
    vat: v.pipe(v.number(), v.metadata({ readOnly: true })),
    vatAnalysisTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vatRateId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProductTranQueryDto = v.InferOutput<typeof ProductTranQueryDtoSchema>

export const SalesCreditNoteQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deliveryTo: v.array(v.string()),
    details: v.string(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    loType: v.string(),
    netGoods: v.number(),
    netServices: v.number(),
    note: v.string(),
    ourReference: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    productTrans: v.array(ProductTranQueryDtoSchema),
    quoteId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    reference: v.string(),
    saleRepCode: v.string(),
    saleRepId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timestamp: v.string(),
    total: v.number(),
    totalNet: v.number(),
    totalVAT: v.number(),
    unpaid: v.number(),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    yourReference: v.string(),
  }),
)

export type SalesCreditNoteQueryDto = v.InferOutput<typeof SalesCreditNoteQueryDtoSchema>

export const PageResultSalesCreditNoteQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SalesCreditNoteQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSalesCreditNoteQueryDto = v.InferOutput<
  typeof PageResultSalesCreditNoteQueryDtoSchema
>

export const SalesEntryQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    detailCollection: v.array(v.string()),
    details: v.string(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    netGoods: v.number(),
    netServices: v.number(),
    note: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reference: v.string(),
    timestamp: v.string(),
    total: v.number(),
    totalNet: v.number(),
    totalVAT: v.number(),
    unpaid: v.number(),
    vatEntries: v.array(VatEntryDtoSchema),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SalesEntryQueryDto = v.InferOutput<typeof SalesEntryQueryDtoSchema>

export const PageResultSalesEntryQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SalesEntryQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSalesEntryQueryDto = v.InferOutput<typeof PageResultSalesEntryQueryDtoSchema>

export const SalesInvoiceQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deliveryTo: v.array(v.string()),
    details: v.string(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    loType: v.string(),
    netGoods: v.number(),
    netServices: v.number(),
    note: v.string(),
    ourReference: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    productTrans: v.array(ProductTranQueryDtoSchema),
    quoteId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    reference: v.string(),
    saleRepCode: v.string(),
    saleRepId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timestamp: v.string(),
    total: v.number(),
    totalNet: v.number(),
    totalVAT: v.number(),
    unpaid: v.number(),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    yourReference: v.string(),
  }),
)

export type SalesInvoiceQueryDto = v.InferOutput<typeof SalesInvoiceQueryDtoSchema>

export const PageResultSalesInvoiceQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SalesInvoiceQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSalesInvoiceQueryDto = v.InferOutput<
  typeof PageResultSalesInvoiceQueryDtoSchema
>

export const SalesQueryDtoSchema = v.partial(
  v.object({
    acCode: v.string(),
    acEntries: v.array(AcEntryDtoSchema),
    bookTranTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.array(AcudfValueDtoSchema),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    details: v.string(),
    entryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    loType: v.string(),
    note: v.string(),
    procDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    reference: v.string(),
    timestamp: v.string(),
    total: v.number(),
    totalNet: v.number(),
    totalVAT: v.number(),
    unpaid: v.number(),
    vatEntries: v.array(VatEntryDtoSchema),
    vatTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SalesQueryDto = v.InferOutput<typeof SalesQueryDtoSchema>

export const PageResultSalesQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SalesQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSalesQueryDto = v.InferOutput<typeof PageResultSalesQueryDtoSchema>

export const SupplierQueryDtoSchema = v.partial(
  v.object({
    accountName: v.string(),
    accountNumber: v.string(),
    additionalEmails: v.array(v.string()),
    address: v.array(v.string()),
    authCode: v.string(),
    bank: EFTBankDtoSchema,
    businessIdentifierCode: v.string(),
    code: v.string(),
    contact: v.string(),
    eFTReference: v.string(),
    email: v.string(),
    fax: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    internationalBankAccountNumber: v.string(),
    mobile: v.string(),
    name: v.string(),
    ourCode: v.string(),
    ownerTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    phone: v.string(),
    postponedAccounting: v.boolean(),
    timestamp: v.string(),
    vatAnalysisTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vatReg: v.string(),
    vatType: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SupplierQueryDto = v.InferOutput<typeof SupplierQueryDtoSchema>

export const PageResultSupplierQueryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(SupplierQueryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultSupplierQueryDto = v.InferOutput<typeof PageResultSupplierQueryDtoSchema>

export const UserDefinedFieldDtoSchema = v.partial(
  v.object({
    categoryTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    orderIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserDefinedFieldDto = v.InferOutput<typeof UserDefinedFieldDtoSchema>

export const PageResultUserDefinedFieldDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(UserDefinedFieldDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultUserDefinedFieldDto = v.InferOutput<
  typeof PageResultUserDefinedFieldDtoSchema
>

export const VatAnalysisTypeDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VatAnalysisTypeDto = v.InferOutput<typeof VatAnalysisTypeDtoSchema>

export const PageResultVatAnalysisTypeDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(VatAnalysisTypeDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultVatAnalysisTypeDto = v.InferOutput<typeof PageResultVatAnalysisTypeDtoSchema>

export const VatCategoryDtoSchema = v.partial(
  v.object({
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VatCategoryDto = v.InferOutput<typeof VatCategoryDtoSchema>

export const PageResultVatCategoryDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(VatCategoryDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultVatCategoryDto = v.InferOutput<typeof PageResultVatCategoryDtoSchema>

export const VatRateDtoSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isActive: v.boolean(),
    isDefault: v.boolean(),
    orderIndex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    percentage: v.number(),
    timestamp: v.string(),
    vatCategoryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VatRateDto = v.InferOutput<typeof VatRateDtoSchema>

export const PageResultVatRateDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(VatRateDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultVatRateDto = v.InferOutput<typeof PageResultVatRateDtoSchema>

export const VatTypeDtoSchema = v.partial(
  v.object({
    code: v.string(),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isNotApplicable: v.boolean(),
    isOnlyZero: v.boolean(),
  }),
)

export type VatTypeDto = v.InferOutput<typeof VatTypeDtoSchema>

export const PageResultVatTypeDtoSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Items: v.array(VatTypeDtoSchema),
    NextPageLink: v.string(),
  }),
)

export type PageResultVatTypeDto = v.InferOutput<typeof PageResultVatTypeDtoSchema>

export const QuoteGeneratingInvoiceDtoSchema = v.partial(
  v.object({
    quoteId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    saleInvoice: SalesInvoiceCreditNoteDtoSchema,
  }),
)

export type QuoteGeneratingInvoiceDto = v.InferOutput<typeof QuoteGeneratingInvoiceDtoSchema>

export const SalesInvoiceEmailInfoDtoSchema = v.pipe(
  v.partial(
    v.object({
      bccAddresses: v.array(v.string()),
      messageBody: v.string(),
      salesInvoiceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      toAddress: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        bccAddresses: ['bcc1@email.com', 'bcc2@email.com', 'bcc3@email.com'],
        messageBody: 'Email message',
        salesInvoiceId: 1,
        toAddress: 'to@email.com',
      },
    ],
  }),
)

export type SalesInvoiceEmailInfoDto = v.InferOutput<typeof SalesInvoiceEmailInfoDtoSchema>

export const VatRatesByVatCategoryDtoSchema = v.pipe(
  v.partial(
    v.object({
      vatCategoryId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vatRates: v.array(VatRateDtoSchema),
    }),
  ),
  v.metadata({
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
  }),
)

export type VatRatesByVatCategoryDto = v.InferOutput<typeof VatRatesByVatCategoryDtoSchema>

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
  response: v.object({}),
})

export const putV1BankAccountsBatchHandler = defineHandler({
  json: v.array(BatchItemBankAccountDtoSchema),
  response: v.object({}),
})

export const getV1BankAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: BankAccountDtoSchema,
})

export const putV1BankAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: BankAccountDtoSchema,
  response: v.object({}),
})

export const deleteV1BankAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1BookTranTypesHandler = defineHandler({
  response: PageResultBookTranTypeDtoSchema,
})

export const getV1CashPaymentsHandler = defineHandler({
  response: PageResultCashPaymentQueryDtoSchema,
})

export const postV1CashPaymentsHandler = defineHandler({
  json: CashPaymentDtoSchema,
  response: v.object({}),
})

export const putV1CashPaymentsBatchHandler = defineHandler({
  json: v.array(BatchItemCashPaymentDtoSchema),
  response: v.object({}),
})

export const getV1CashPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: CashPaymentDtoSchema,
})

export const putV1CashPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CashPaymentDtoSchema,
  response: v.object({}),
})

export const deleteV1CashPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1CashReceiptsHandler = defineHandler({
  response: PageResultCashReceiptQueryDtoSchema,
})

export const postV1CashReceiptsHandler = defineHandler({
  json: CashReceiptDtoSchema,
  response: v.object({}),
})

export const putV1CashReceiptsBatchHandler = defineHandler({
  json: v.array(BatchItemCashReceiptDtoSchema),
  response: v.object({}),
})

export const getV1CashReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: CashReceiptDtoSchema,
})

export const putV1CashReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CashReceiptDtoSchema,
  response: v.object({}),
})

export const deleteV1CashReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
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
  response: v.object({}),
})

export const putV1CustomersBatchHandler = defineHandler({
  json: v.array(BatchItemCustomerDtoSchema),
  response: v.object({}),
})

export const getV1CustomersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      needBalance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CustomerDtoSchema,
})

export const putV1CustomersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CustomerDtoSchema,
  response: v.object({}),
})

export const deleteV1CustomersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1CustomersItemIdAccountTransHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(AccountTranDtoSchema),
})

export const getV1CustomersItemIdOpeningBalanceHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: OwnerOpeningBalanceInPeriodsDtoSchema,
})

export const getV1CustomersItemIdOpeningBalanceListHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(OwnerOpeningBalanceDtoSchema),
})

export const getV1CustomersItemIdQuotesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(QuoteDtoSchema),
})

export const postV1EmailSendEmailStatementHandler = defineHandler({
  json: EmailStatementDtoSchema,
  response: v.object({}),
})

export const postV1EmailSendQuoteHandler = defineHandler({
  json: EmailQuoteDtoSchema,
  response: v.object({}),
})

export const postV1EmailSendSalesInvoiceHandler = defineHandler({
  json: SalesInvoiceEmailInfoDtoSchema,
  response: v.object({}),
})

export const getV1OwnerTypeGroupsHandler = defineHandler({
  response: PageResultOwnerTypeGroupDtoSchema,
})

export const getV1OwnerTypesHandler = defineHandler({ response: PageResultOwnerTypeDtoSchema })

export const getV1PaymentsHandler = defineHandler({ response: PageResultPaymentQueryDtoSchema })

export const postV1PaymentsHandler = defineHandler({
  json: PaymentDtoSchema,
  response: v.object({}),
})

export const putV1PaymentsBatchHandler = defineHandler({
  json: v.array(BatchItemPaymentDtoSchema),
  response: v.object({}),
})

export const getV1PaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PaymentDtoSchema,
})

export const putV1PaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: PaymentDtoSchema,
  response: v.object({}),
})

export const deleteV1PaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1ProductTypesHandler = defineHandler({ response: PageResultOwnerTypeDtoSchema })

export const getV1ProductsHandler = defineHandler({ response: PageResultProductDtoSchema })

export const postV1ProductsHandler = defineHandler({
  json: ProductDtoSchema,
  response: v.object({}),
})

export const putV1ProductsBatchHandler = defineHandler({
  json: v.array(BatchItemProductDtoSchema),
  response: v.object({}),
})

export const getV1ProductsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProductDtoSchema,
})

export const putV1ProductsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: ProductDtoSchema,
  response: v.object({}),
})

export const deleteV1ProductsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1PurchasesHandler = defineHandler({ response: PageResultPurchaseQueryDtoSchema })

export const postV1PurchasesHandler = defineHandler({
  json: PurchaseDtoSchema,
  response: v.object({}),
})

export const putV1PurchasesBatchHandler = defineHandler({
  json: v.array(BatchItemPurchaseDtoSchema),
  response: v.object({}),
})

export const getV1PurchasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PurchaseDtoSchema,
})

export const putV1PurchasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: PurchaseDtoSchema,
  response: v.object({}),
})

export const deleteV1PurchasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1QuotesHandler = defineHandler({ response: PageResultQuoteDtoSchema })

export const postV1QuotesHandler = defineHandler({ json: QuoteDtoSchema, response: v.object({}) })

export const putV1QuotesBatchHandler = defineHandler({
  json: v.array(BatchItemQuoteDtoSchema),
  response: v.object({}),
})

export const putV1QuotesCloseIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({}),
})

export const postV1QuotesCreateQuoteWithGeneratingReferenceHandler = defineHandler({
  json: QuoteDtoSchema,
  response: v.object({}),
})

export const postV1QuotesGenerateSaleInvoiceHandler = defineHandler({
  json: QuoteGeneratingInvoiceDtoSchema,
  response: v.object({}),
})

export const putV1QuotesReopenIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({}),
})

export const getV1QuotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: QuoteDtoSchema,
})

export const putV1QuotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: QuoteDtoSchema,
  response: v.object({}),
})

export const deleteV1QuotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SalesHandler = defineHandler({ response: PageResultSalesQueryDtoSchema })

export const getV1SalesCreditNotesHandler = defineHandler({
  response: PageResultSalesCreditNoteQueryDtoSchema,
})

export const postV1SalesCreditNotesHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: v.object({}),
})

export const putV1SalesCreditNotesBatchHandler = defineHandler({
  json: v.array(BatchItemSalesInvoiceCreditNoteDtoSchema),
  response: v.object({}),
})

export const getV1SalesCreditNotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SalesInvoiceCreditNoteDtoSchema,
})

export const putV1SalesCreditNotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SalesInvoiceCreditNoteDtoSchema,
  response: v.object({}),
})

export const deleteV1SalesCreditNotesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SalesEntriesHandler = defineHandler({
  response: PageResultSalesEntryQueryDtoSchema,
})

export const postV1SalesEntriesHandler = defineHandler({
  json: SalesEntryDtoSchema,
  response: v.object({}),
})

export const putV1SalesEntriesBatchHandler = defineHandler({
  json: v.array(BatchItemSalesEntryDtoSchema),
  response: v.object({}),
})

export const getV1SalesEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SalesEntryDtoSchema,
})

export const putV1SalesEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SalesEntryDtoSchema,
  response: v.object({}),
})

export const deleteV1SalesEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SalesInvoicesHandler = defineHandler({
  response: PageResultSalesInvoiceQueryDtoSchema,
})

export const postV1SalesInvoicesHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: v.object({}),
})

export const putV1SalesInvoicesBatchHandler = defineHandler({
  json: v.array(BatchItemSalesInvoiceCreditNoteDtoSchema),
  response: v.object({}),
})

export const postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceHandler = defineHandler({
  json: SalesInvoiceCreditNoteDtoSchema,
  response: v.object({}),
})

export const getV1SalesInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SalesInvoiceCreditNoteDtoSchema,
})

export const putV1SalesInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SalesInvoiceCreditNoteDtoSchema,
  response: v.object({}),
})

export const deleteV1SalesInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SalesRepsHandler = defineHandler({ response: PageResultSaleRepsDtoSchema })

export const postV1SalesRepsHandler = defineHandler({
  json: SaleRepsDtoSchema,
  response: v.object({}),
})

export const putV1SalesRepsBatchHandler = defineHandler({
  json: v.array(BatchItemSaleRepsDtoSchema),
  response: v.object({}),
})

export const getV1SalesRepsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: SaleRepsDtoSchema,
})

export const putV1SalesRepsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SaleRepsDtoSchema,
  response: v.object({}),
})

export const deleteV1SalesRepsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SuppliersHandler = defineHandler({ response: PageResultSupplierQueryDtoSchema })

export const postV1SuppliersHandler = defineHandler({
  json: SupplierDtoSchema,
  response: v.object({}),
})

export const putV1SuppliersBatchHandler = defineHandler({
  json: v.array(BatchItemSupplierDtoSchema),
  response: v.object({}),
})

export const getV1SuppliersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      needBalance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SupplierDtoSchema,
})

export const putV1SuppliersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SupplierDtoSchema,
  response: v.object({}),
})

export const deleteV1SuppliersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ timestamp: v.string() }),
  response: v.object({}),
})

export const getV1SuppliersItemIdAccountTransHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(AccountTranDtoSchema),
})

export const getV1SuppliersItemIdOpeningBalanceHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: OwnerOpeningBalanceInPeriodsDtoSchema,
})

export const getV1SuppliersItemIdOpeningBalanceListHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(OwnerOpeningBalanceDtoSchema),
})

export const getV1UserDefinedFieldsHandler = defineHandler({
  response: PageResultUserDefinedFieldDtoSchema,
})

export const getV1VatAnalysisTypesHandler = defineHandler({
  response: PageResultVatAnalysisTypeDtoSchema,
})

export const getV1VatCategoriesHandler = defineHandler({ response: PageResultVatCategoryDtoSchema })

export const postV1VatCategoriesVatRatesHandler = defineHandler({
  json: v.array(VatRatesByVatCategoryDtoSchema),
  response: v.object({}),
})

export const getV1VatRatesHandler = defineHandler({ response: PageResultVatRateDtoSchema })

export const getV1VatTypesHandler = defineHandler({ response: PageResultVatTypeDtoSchema })
