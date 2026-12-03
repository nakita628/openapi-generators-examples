import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcEntryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AcEntryDto' }),
)

export type AcEntryDto = v.InferOutput<typeof AcEntryDtoSchema>

export const AccountDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccountDto' }),
)

export type AccountDto = v.InferOutput<typeof AccountDtoSchema>

export const AccountTranDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccountTranDto' }),
)

export type AccountTranDto = v.InferOutput<typeof AccountTranDtoSchema>

export const AcudfValueDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AcudfValueDto' }),
)

export type AcudfValueDto = v.InferOutput<typeof AcudfValueDtoSchema>

export const AnalysisCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnalysisCategoryDto' }),
)

export type AnalysisCategoryDto = v.InferOutput<typeof AnalysisCategoryDtoSchema>

export const BankAccountDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BankAccountDto' }),
)

export type BankAccountDto = v.InferOutput<typeof BankAccountDtoSchema>

export const BankAccountQueryDtoSchema = v.pipe(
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
      sortCode: v.string(),
      timestamp: v.string(),
    }),
  ),
  v.metadata({ ref: 'BankAccountQueryDto' }),
)

export type BankAccountQueryDto = v.InferOutput<typeof BankAccountQueryDtoSchema>

export const BatchItemBankAccountDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_BankAccountDto_' }),
)

export type BatchItemBankAccountDto = v.InferOutput<typeof BatchItemBankAccountDtoSchema>

export const CashPaymentDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CashPaymentDto' }),
)

export type CashPaymentDto = v.InferOutput<typeof CashPaymentDtoSchema>

export const BatchItemCashPaymentDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_CashPaymentDto_' }),
)

export type BatchItemCashPaymentDto = v.InferOutput<typeof BatchItemCashPaymentDtoSchema>

export const VatEntryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VatEntryDto' }),
)

export type VatEntryDto = v.InferOutput<typeof VatEntryDtoSchema>

export const CashReceiptDtoSchema = v.pipe(
  v.pipe(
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
          timestamp: '0OkTcBIe2wg=',
          total: 50,
          unallocated: 0,
          vatEntries: [{ amount: 50, id: 1, percentage: 15, vatRateId: 1 }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CashReceiptDto' }),
)

export type CashReceiptDto = v.InferOutput<typeof CashReceiptDtoSchema>

export const BatchItemCashReceiptDtoSchema = v.pipe(
  v.pipe(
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
              {
                accountCode: '000',
                analysisCategoryId: 1,
                description: 'AnCat1',
                id: 1,
                value: 30,
              },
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
  ),
  v.metadata({ ref: 'BatchItem_CashReceiptDto_' }),
)

export type BatchItemCashReceiptDto = v.InferOutput<typeof BatchItemCashReceiptDtoSchema>

export const EFTBankDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EFTBankDto' }),
)

export type EFTBankDto = v.InferOutput<typeof EFTBankDtoSchema>

export const OwnerOpeningBalanceInPeriodsDtoSchema = v.pipe(
  v.partial(
    v.object({
      currentMonth: v.number(),
      oneMonthOld: v.number(),
      threeMonthsOld: v.number(),
      twoMonthsOld: v.number(),
    }),
  ),
  v.metadata({ ref: 'OwnerOpeningBalanceInPeriodsDto' }),
)

export type OwnerOpeningBalanceInPeriodsDto = v.InferOutput<
  typeof OwnerOpeningBalanceInPeriodsDtoSchema
>

export const OwnerOpeningBalanceVatEntryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OwnerOpeningBalanceVatEntryDto' }),
)

export type OwnerOpeningBalanceVatEntryDto = v.InferOutput<
  typeof OwnerOpeningBalanceVatEntryDtoSchema
>

export const OwnerOpeningBalanceDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OwnerOpeningBalanceDto' }),
)

export type OwnerOpeningBalanceDto = v.InferOutput<typeof OwnerOpeningBalanceDtoSchema>

export const CustomerDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CustomerDto' }),
)

export type CustomerDto = v.InferOutput<typeof CustomerDtoSchema>

export const BatchItemCustomerDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_CustomerDto_' }),
)

export type BatchItemCustomerDto = v.InferOutput<typeof BatchItemCustomerDtoSchema>

export const PaymentDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PaymentDto' }),
)

export type PaymentDto = v.InferOutput<typeof PaymentDtoSchema>

export const BatchItemPaymentDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_PaymentDto_' }),
)

export type BatchItemPaymentDto = v.InferOutput<typeof BatchItemPaymentDtoSchema>

export const ProductDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProductDto' }),
)

export type ProductDto = v.InferOutput<typeof ProductDtoSchema>

export const BatchItemProductDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_ProductDto_' }),
)

export type BatchItemProductDto = v.InferOutput<typeof BatchItemProductDtoSchema>

export const PurchaseDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PurchaseDto' }),
)

export type PurchaseDto = v.InferOutput<typeof PurchaseDtoSchema>

export const BatchItemPurchaseDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_PurchaseDto_' }),
)

export type BatchItemPurchaseDto = v.InferOutput<typeof BatchItemPurchaseDtoSchema>

export const QuoteAcEntriesDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QuoteAcEntriesDto' }),
)

export type QuoteAcEntriesDto = v.InferOutput<typeof QuoteAcEntriesDtoSchema>

export const QuoteProductTransDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QuoteProductTransDto' }),
)

export type QuoteProductTransDto = v.InferOutput<typeof QuoteProductTransDtoSchema>

export const QuoteDtoSchema = v.pipe(
  v.pipe(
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
        layoutType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
  ),
  v.metadata({ ref: 'QuoteDto' }),
)

export type QuoteDto = v.InferOutput<typeof QuoteDtoSchema>

export const BatchItemQuoteDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_QuoteDto_' }),
)

export type BatchItemQuoteDto = v.InferOutput<typeof BatchItemQuoteDtoSchema>

export const SaleRepsDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SaleRepsDto' }),
)

export type SaleRepsDto = v.InferOutput<typeof SaleRepsDtoSchema>

export const BatchItemSaleRepsDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_SaleRepsDto_' }),
)

export type BatchItemSaleRepsDto = v.InferOutput<typeof BatchItemSaleRepsDtoSchema>

export const SalesEntryDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SalesEntryDto' }),
)

export type SalesEntryDto = v.InferOutput<typeof SalesEntryDtoSchema>

export const BatchItemSalesEntryDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_SalesEntryDto_' }),
)

export type BatchItemSalesEntryDto = v.InferOutput<typeof BatchItemSalesEntryDtoSchema>

export const ProductTranDtoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProductTranDto' }),
)

export type ProductTranDto = v.InferOutput<typeof ProductTranDtoSchema>

export const SalesInvoiceCreditNoteDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SalesInvoiceCreditNoteDto' }),
)

export type SalesInvoiceCreditNoteDto = v.InferOutput<typeof SalesInvoiceCreditNoteDtoSchema>

export const BatchItemSalesInvoiceCreditNoteDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_SalesInvoiceCreditNoteDto_' }),
)

export type BatchItemSalesInvoiceCreditNoteDto = v.InferOutput<
  typeof BatchItemSalesInvoiceCreditNoteDtoSchema
>

export const SupplierDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SupplierDto' }),
)

export type SupplierDto = v.InferOutput<typeof SupplierDtoSchema>

export const BatchItemSupplierDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BatchItem_SupplierDto_' }),
)

export type BatchItemSupplierDto = v.InferOutput<typeof BatchItemSupplierDtoSchema>

export const BookTranTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BookTranTypeDto' }),
)

export type BookTranTypeDto = v.InferOutput<typeof BookTranTypeDtoSchema>

export const CashPaymentQueryDtoSchema = v.pipe(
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
      unallocated: v.number(),
    }),
  ),
  v.metadata({ ref: 'CashPaymentQueryDto' }),
)

export type CashPaymentQueryDto = v.InferOutput<typeof CashPaymentQueryDtoSchema>

export const CashReceiptQueryDtoSchema = v.pipe(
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
  v.metadata({ ref: 'CashReceiptQueryDto' }),
)

export type CashReceiptQueryDto = v.InferOutput<typeof CashReceiptQueryDtoSchema>

export const CategoryTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CategoryTypeDto' }),
)

export type CategoryTypeDto = v.InferOutput<typeof CategoryTypeDtoSchema>

export const CompanyFinancialYearViewModelSchema = v.pipe(
  v.partial(
    v.object({
      firstMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CompanyFinancialYearViewModel' }),
)

export type CompanyFinancialYearViewModel = v.InferOutput<
  typeof CompanyFinancialYearViewModelSchema
>

export const CompanyGeneralDetaisViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CompanyGeneralDetaisViewModel' }),
)

export type CompanyGeneralDetaisViewModel = v.InferOutput<
  typeof CompanyGeneralDetaisViewModelSchema
>

export const CompanyOptionDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CompanyOptionDto' }),
)

export type CompanyOptionDto = v.InferOutput<typeof CompanyOptionDtoSchema>

export const CompanyOptionViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CompanyOptionViewModel' }),
)

export type CompanyOptionViewModel = v.InferOutput<typeof CompanyOptionViewModelSchema>

export const CompanyReferenceSettingViewModelSchema = v.pipe(
  v.partial(
    v.object({
      creditorsJournal: v.boolean(),
      debtorsJournal: v.boolean(),
      purchases: v.boolean(),
      sales: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'CompanyReferenceSettingViewModel' }),
)

export type CompanyReferenceSettingViewModel = v.InferOutput<
  typeof CompanyReferenceSettingViewModelSchema
>

export const CompanySettingDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CompanySettingDto' }),
)

export type CompanySettingDto = v.InferOutput<typeof CompanySettingDtoSchema>

export const CompanySetupConfigViewModelSchema = v.pipe(
  v.partial(
    v.object({
      financialYear: CompanyFinancialYearViewModelSchema,
      generalDetails: CompanyGeneralDetaisViewModelSchema,
      options: CompanyOptionViewModelSchema,
      referenceSettings: CompanyReferenceSettingViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'CompanySetupConfigViewModel' }),
)

export type CompanySetupConfigViewModel = v.InferOutput<typeof CompanySetupConfigViewModelSchema>

export const CustomerQueryDtoSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'CustomerQueryDto' }),
)

export type CustomerQueryDto = v.InferOutput<typeof CustomerQueryDtoSchema>

export const EmailQuoteDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EmailQuoteDto' }),
)

export type EmailQuoteDto = v.InferOutput<typeof EmailQuoteDtoSchema>

export const EmailStatementDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EmailStatementDto' }),
)

export type EmailStatementDto = v.InferOutput<typeof EmailStatementDtoSchema>

export const IEdmTypeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IEdmType' }),
)

export type IEdmType = v.InferOutput<typeof IEdmTypeSchema>

export const IEdmTypeReferenceSchema = v.pipe(
  v.partial(
    v.object({
      Definition: IEdmTypeSchema,
      IsNullable: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'IEdmTypeReference' }),
)

export type IEdmTypeReference = v.InferOutput<typeof IEdmTypeReferenceSchema>

export const SingleValueNodeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SingleValueNode' }),
)

export type SingleValueNode = v.InferOutput<typeof SingleValueNodeSchema>

export const RangeVariableSchema = v.pipe(
  v.partial(
    v.object({
      Kind: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      Name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      TypeReference: IEdmTypeReferenceSchema,
    }),
  ),
  v.metadata({ ref: 'RangeVariable' }),
)

export type RangeVariable = v.InferOutput<typeof RangeVariableSchema>

export const FilterClauseSchema = v.pipe(
  v.partial(
    v.object({
      Expression: SingleValueNodeSchema,
      ItemType: IEdmTypeReferenceSchema,
      RangeVariable: RangeVariableSchema,
    }),
  ),
  v.metadata({ ref: 'FilterClause' }),
)

export type FilterClause = v.InferOutput<typeof FilterClauseSchema>

export const IEdmDirectValueAnnotationsManagerSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'IEdmDirectValueAnnotationsManager' }),
)

export type IEdmDirectValueAnnotationsManager = v.InferOutput<
  typeof IEdmDirectValueAnnotationsManagerSchema
>

export const IEdmSchemaElementSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Namespace: v.pipe(v.string(), v.metadata({ readOnly: true })),
      SchemaElementKind: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'IEdmSchemaElement' }),
)

export type IEdmSchemaElement = v.InferOutput<typeof IEdmSchemaElementSchema>

export const IEdmVocabularyAnnotatableSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'IEdmVocabularyAnnotatable' }),
)

export type IEdmVocabularyAnnotatable = v.InferOutput<typeof IEdmVocabularyAnnotatableSchema>

export const IEdmTermSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IEdmTerm' }),
)

export type IEdmTerm = v.InferOutput<typeof IEdmTermSchema>

export const IEdmVocabularyAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      Qualifier: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Target: IEdmVocabularyAnnotatableSchema,
      Term: IEdmTermSchema,
    }),
  ),
  v.metadata({ ref: 'IEdmVocabularyAnnotation' }),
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

export const IEdmModelSchema: v.GenericSchema<IEdmModelType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IEdmModel' }),
)

export type IEdmModel = v.InferOutput<typeof IEdmModelSchema>

export const ODataQueryContextSchema = v.pipe(
  v.partial(
    v.object({
      ElementClrType: v.pipe(v.string(), v.metadata({ readOnly: true })),
      ElementType: IEdmTypeSchema,
      Model: IEdmModelSchema,
    }),
  ),
  v.metadata({ ref: 'ODataQueryContext' }),
)

export type ODataQueryContext = v.InferOutput<typeof ODataQueryContextSchema>

export const FilterQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'FilterQueryValidator' }),
)

export type FilterQueryValidator = v.InferOutput<typeof FilterQueryValidatorSchema>

export const FilterQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      FilterClause: FilterClauseSchema,
      RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Validator: FilterQueryValidatorSchema,
    }),
  ),
  v.metadata({ ref: 'FilterQueryOption' }),
)

export type FilterQueryOption = v.InferOutput<typeof FilterQueryOptionSchema>

export const FinancialYearDtoSchema = v.pipe(
  v.partial(
    v.object({
      firstMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'FinancialYearDto' }),
)

export type FinancialYearDto = v.InferOutput<typeof FinancialYearDtoSchema>

export const InlineCountQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Value: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'InlineCountQueryOption' }),
)

export type InlineCountQueryOption = v.InferOutput<typeof InlineCountQueryOptionSchema>

type OrderByClauseType = {
  Direction?: 0 | 1 | undefined
  Expression?: v.InferOutput<typeof SingleValueNodeSchema> | undefined
  ItemType?: v.InferOutput<typeof IEdmTypeReferenceSchema> | undefined
  RangeVariable?: v.InferOutput<typeof RangeVariableSchema> | undefined
  ThenBy?: OrderByClauseType | undefined
}

export const OrderByClauseSchema: v.GenericSchema<OrderByClauseType> = v.pipe(
  v.partial(
    v.object({
      Direction: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
      Expression: SingleValueNodeSchema,
      ItemType: IEdmTypeReferenceSchema,
      RangeVariable: RangeVariableSchema,
      ThenBy: v.lazy(() => OrderByClauseSchema),
    }),
  ),
  v.metadata({ ref: 'OrderByClause' }),
)

export type OrderByClause = v.InferOutput<typeof OrderByClauseSchema>

export const OrderByNodeSchema = v.pipe(
  v.partial(
    v.object({
      Direction: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'OrderByNode' }),
)

export type OrderByNode = v.InferOutput<typeof OrderByNodeSchema>

export const OrderByQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'OrderByQueryValidator' }),
)

export type OrderByQueryValidator = v.InferOutput<typeof OrderByQueryValidatorSchema>

export const OrderByQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      OrderByClause: OrderByClauseSchema,
      OrderByNodes: v.pipe(v.array(OrderByNodeSchema), v.metadata({ readOnly: true })),
      RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Validator: OrderByQueryValidatorSchema,
    }),
  ),
  v.metadata({ ref: 'OrderByQueryOption' }),
)

export type OrderByQueryOption = v.InferOutput<typeof OrderByQueryOptionSchema>

export const ODataRawQueryOptionsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataRawQueryOptions' }),
)

export type ODataRawQueryOptions = v.InferOutput<typeof ODataRawQueryOptionsSchema>

export const SelectItemSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'SelectItem' }))

export type SelectItem = v.InferOutput<typeof SelectItemSchema>

export const SelectExpandClauseSchema = v.pipe(
  v.partial(
    v.object({
      AllSelected: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      SelectedItems: v.pipe(v.array(SelectItemSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'SelectExpandClause' }),
)

export type SelectExpandClause = v.InferOutput<typeof SelectExpandClauseSchema>

export const SelectExpandQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SelectExpandQueryValidator' }),
)

export type SelectExpandQueryValidator = v.InferOutput<typeof SelectExpandQueryValidatorSchema>

export const SelectExpandQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      RawExpand: v.pipe(v.string(), v.metadata({ readOnly: true })),
      RawSelect: v.pipe(v.string(), v.metadata({ readOnly: true })),
      SelectExpandClause: SelectExpandClauseSchema,
      Validator: SelectExpandQueryValidatorSchema,
    }),
  ),
  v.metadata({ ref: 'SelectExpandQueryOption' }),
)

export type SelectExpandQueryOption = v.InferOutput<typeof SelectExpandQueryOptionSchema>

export const SkipQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SkipQueryValidator' }),
)

export type SkipQueryValidator = v.InferOutput<typeof SkipQueryValidatorSchema>

export const SkipQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Validator: SkipQueryValidatorSchema,
      Value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'SkipQueryOption' }),
)

export type SkipQueryOption = v.InferOutput<typeof SkipQueryOptionSchema>

export const TopQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TopQueryValidator' }),
)

export type TopQueryValidator = v.InferOutput<typeof TopQueryValidatorSchema>

export const TopQueryOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: ODataQueryContextSchema,
      RawValue: v.pipe(v.string(), v.metadata({ readOnly: true })),
      Validator: TopQueryValidatorSchema,
      Value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TopQueryOption' }),
)

export type TopQueryOption = v.InferOutput<typeof TopQueryOptionSchema>

export const ODataQueryValidatorSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ODataQueryValidator' }),
)

export type ODataQueryValidator = v.InferOutput<typeof ODataQueryValidatorSchema>

export const ODataQueryOptionsAccountDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_AccountDto_' }),
)

export type ODataQueryOptionsAccountDto = v.InferOutput<typeof ODataQueryOptionsAccountDtoSchema>

export const ODataQueryOptionsAnalysisCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_AnalysisCategoryDto_' }),
)

export type ODataQueryOptionsAnalysisCategoryDto = v.InferOutput<
  typeof ODataQueryOptionsAnalysisCategoryDtoSchema
>

export const ODataQueryOptionsBankAccountQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_BankAccountQueryDto_' }),
)

export type ODataQueryOptionsBankAccountQueryDto = v.InferOutput<
  typeof ODataQueryOptionsBankAccountQueryDtoSchema
>

export const ODataQueryOptionsBookTranTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_BookTranTypeDto_' }),
)

export type ODataQueryOptionsBookTranTypeDto = v.InferOutput<
  typeof ODataQueryOptionsBookTranTypeDtoSchema
>

export const ODataQueryOptionsCashPaymentQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_CashPaymentQueryDto_' }),
)

export type ODataQueryOptionsCashPaymentQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCashPaymentQueryDtoSchema
>

export const ODataQueryOptionsCashReceiptQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_CashReceiptQueryDto_' }),
)

export type ODataQueryOptionsCashReceiptQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCashReceiptQueryDtoSchema
>

export const ODataQueryOptionsCategoryTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_CategoryTypeDto_' }),
)

export type ODataQueryOptionsCategoryTypeDto = v.InferOutput<
  typeof ODataQueryOptionsCategoryTypeDtoSchema
>

export const ODataQueryOptionsCompanySettingDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_CompanySettingDto_' }),
)

export type ODataQueryOptionsCompanySettingDto = v.InferOutput<
  typeof ODataQueryOptionsCompanySettingDtoSchema
>

export const ODataQueryOptionsCustomerQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_CustomerQueryDto_' }),
)

export type ODataQueryOptionsCustomerQueryDto = v.InferOutput<
  typeof ODataQueryOptionsCustomerQueryDtoSchema
>

export const ODataQueryOptionsOwnerTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_OwnerTypeDto_' }),
)

export type ODataQueryOptionsOwnerTypeDto = v.InferOutput<
  typeof ODataQueryOptionsOwnerTypeDtoSchema
>

export const ODataQueryOptionsOwnerTypeGroupDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_OwnerTypeGroupDto_' }),
)

export type ODataQueryOptionsOwnerTypeGroupDto = v.InferOutput<
  typeof ODataQueryOptionsOwnerTypeGroupDtoSchema
>

export const ODataQueryOptionsPaymentQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_PaymentQueryDto_' }),
)

export type ODataQueryOptionsPaymentQueryDto = v.InferOutput<
  typeof ODataQueryOptionsPaymentQueryDtoSchema
>

export const ODataQueryOptionsProductDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_ProductDto_' }),
)

export type ODataQueryOptionsProductDto = v.InferOutput<typeof ODataQueryOptionsProductDtoSchema>

export const ODataQueryOptionsPurchaseQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_PurchaseQueryDto_' }),
)

export type ODataQueryOptionsPurchaseQueryDto = v.InferOutput<
  typeof ODataQueryOptionsPurchaseQueryDtoSchema
>

export const ODataQueryOptionsQuoteDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_QuoteDto_' }),
)

export type ODataQueryOptionsQuoteDto = v.InferOutput<typeof ODataQueryOptionsQuoteDtoSchema>

export const ODataQueryOptionsSaleRepsDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SaleRepsDto_' }),
)

export type ODataQueryOptionsSaleRepsDto = v.InferOutput<typeof ODataQueryOptionsSaleRepsDtoSchema>

export const ODataQueryOptionsSalesCreditNoteQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SalesCreditNoteQueryDto_' }),
)

export type ODataQueryOptionsSalesCreditNoteQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesCreditNoteQueryDtoSchema
>

export const ODataQueryOptionsSalesEntryQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SalesEntryQueryDto_' }),
)

export type ODataQueryOptionsSalesEntryQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesEntryQueryDtoSchema
>

export const ODataQueryOptionsSalesInvoiceQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SalesInvoiceQueryDto_' }),
)

export type ODataQueryOptionsSalesInvoiceQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesInvoiceQueryDtoSchema
>

export const ODataQueryOptionsSalesQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SalesQueryDto_' }),
)

export type ODataQueryOptionsSalesQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSalesQueryDtoSchema
>

export const ODataQueryOptionsSupplierQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_SupplierQueryDto_' }),
)

export type ODataQueryOptionsSupplierQueryDto = v.InferOutput<
  typeof ODataQueryOptionsSupplierQueryDtoSchema
>

export const ODataQueryOptionsUserDefinedFieldDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_UserDefinedFieldDto_' }),
)

export type ODataQueryOptionsUserDefinedFieldDto = v.InferOutput<
  typeof ODataQueryOptionsUserDefinedFieldDtoSchema
>

export const ODataQueryOptionsVatAnalysisTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_VatAnalysisTypeDto_' }),
)

export type ODataQueryOptionsVatAnalysisTypeDto = v.InferOutput<
  typeof ODataQueryOptionsVatAnalysisTypeDtoSchema
>

export const ODataQueryOptionsVatCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_VatCategoryDto_' }),
)

export type ODataQueryOptionsVatCategoryDto = v.InferOutput<
  typeof ODataQueryOptionsVatCategoryDtoSchema
>

export const ODataQueryOptionsVatRateDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_VatRateDto_' }),
)

export type ODataQueryOptionsVatRateDto = v.InferOutput<typeof ODataQueryOptionsVatRateDtoSchema>

export const ODataQueryOptionsVatTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ODataQueryOptions_VatTypeDto_' }),
)

export type ODataQueryOptionsVatTypeDto = v.InferOutput<typeof ODataQueryOptionsVatTypeDtoSchema>

export const OwnerTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OwnerTypeDto' }),
)

export type OwnerTypeDto = v.InferOutput<typeof OwnerTypeDtoSchema>

export const OwnerTypeGroupDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OwnerTypeGroupDto' }),
)

export type OwnerTypeGroupDto = v.InferOutput<typeof OwnerTypeGroupDtoSchema>

export const PageResultAccountDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_AccountDto_' }),
)

export type PageResultAccountDto = v.InferOutput<typeof PageResultAccountDtoSchema>

export const PageResultAnalysisCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_AnalysisCategoryDto_' }),
)

export type PageResultAnalysisCategoryDto = v.InferOutput<
  typeof PageResultAnalysisCategoryDtoSchema
>

export const PageResultBankAccountQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_BankAccountQueryDto_' }),
)

export type PageResultBankAccountQueryDto = v.InferOutput<
  typeof PageResultBankAccountQueryDtoSchema
>

export const PageResultBookTranTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_BookTranTypeDto_' }),
)

export type PageResultBookTranTypeDto = v.InferOutput<typeof PageResultBookTranTypeDtoSchema>

export const PageResultCashPaymentQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_CashPaymentQueryDto_' }),
)

export type PageResultCashPaymentQueryDto = v.InferOutput<
  typeof PageResultCashPaymentQueryDtoSchema
>

export const PageResultCashReceiptQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_CashReceiptQueryDto_' }),
)

export type PageResultCashReceiptQueryDto = v.InferOutput<
  typeof PageResultCashReceiptQueryDtoSchema
>

export const PageResultCategoryTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_CategoryTypeDto_' }),
)

export type PageResultCategoryTypeDto = v.InferOutput<typeof PageResultCategoryTypeDtoSchema>

export const PageResultCompanySettingDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_CompanySettingDto_' }),
)

export type PageResultCompanySettingDto = v.InferOutput<typeof PageResultCompanySettingDtoSchema>

export const PageResultCustomerQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_CustomerQueryDto_' }),
)

export type PageResultCustomerQueryDto = v.InferOutput<typeof PageResultCustomerQueryDtoSchema>

export const PageResultOwnerTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_OwnerTypeDto_' }),
)

export type PageResultOwnerTypeDto = v.InferOutput<typeof PageResultOwnerTypeDtoSchema>

export const PageResultOwnerTypeGroupDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_OwnerTypeGroupDto_' }),
)

export type PageResultOwnerTypeGroupDto = v.InferOutput<typeof PageResultOwnerTypeGroupDtoSchema>

export const PaymentQueryDtoSchema = v.pipe(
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
  v.metadata({ ref: 'PaymentQueryDto' }),
)

export type PaymentQueryDto = v.InferOutput<typeof PaymentQueryDtoSchema>

export const PageResultPaymentQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_PaymentQueryDto_' }),
)

export type PageResultPaymentQueryDto = v.InferOutput<typeof PageResultPaymentQueryDtoSchema>

export const PageResultProductDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_ProductDto_' }),
)

export type PageResultProductDto = v.InferOutput<typeof PageResultProductDtoSchema>

export const PurchaseQueryDtoSchema = v.pipe(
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
  v.metadata({ ref: 'PurchaseQueryDto' }),
)

export type PurchaseQueryDto = v.InferOutput<typeof PurchaseQueryDtoSchema>

export const PageResultPurchaseQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_PurchaseQueryDto_' }),
)

export type PageResultPurchaseQueryDto = v.InferOutput<typeof PageResultPurchaseQueryDtoSchema>

export const PageResultQuoteDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_QuoteDto_' }),
)

export type PageResultQuoteDto = v.InferOutput<typeof PageResultQuoteDtoSchema>

export const PageResultSaleRepsDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SaleRepsDto_' }),
)

export type PageResultSaleRepsDto = v.InferOutput<typeof PageResultSaleRepsDtoSchema>

export const ProductTranQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProductTranQueryDto' }),
)

export type ProductTranQueryDto = v.InferOutput<typeof ProductTranQueryDtoSchema>

export const SalesCreditNoteQueryDtoSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SalesCreditNoteQueryDto' }),
)

export type SalesCreditNoteQueryDto = v.InferOutput<typeof SalesCreditNoteQueryDtoSchema>

export const PageResultSalesCreditNoteQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SalesCreditNoteQueryDto_' }),
)

export type PageResultSalesCreditNoteQueryDto = v.InferOutput<
  typeof PageResultSalesCreditNoteQueryDtoSchema
>

export const SalesEntryQueryDtoSchema = v.pipe(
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
  v.metadata({ ref: 'SalesEntryQueryDto' }),
)

export type SalesEntryQueryDto = v.InferOutput<typeof SalesEntryQueryDtoSchema>

export const PageResultSalesEntryQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SalesEntryQueryDto_' }),
)

export type PageResultSalesEntryQueryDto = v.InferOutput<typeof PageResultSalesEntryQueryDtoSchema>

export const SalesInvoiceQueryDtoSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SalesInvoiceQueryDto' }),
)

export type SalesInvoiceQueryDto = v.InferOutput<typeof SalesInvoiceQueryDtoSchema>

export const PageResultSalesInvoiceQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SalesInvoiceQueryDto_' }),
)

export type PageResultSalesInvoiceQueryDto = v.InferOutput<
  typeof PageResultSalesInvoiceQueryDtoSchema
>

export const SalesQueryDtoSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SalesQueryDto' }),
)

export type SalesQueryDto = v.InferOutput<typeof SalesQueryDtoSchema>

export const PageResultSalesQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SalesQueryDto_' }),
)

export type PageResultSalesQueryDto = v.InferOutput<typeof PageResultSalesQueryDtoSchema>

export const SupplierQueryDtoSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SupplierQueryDto' }),
)

export type SupplierQueryDto = v.InferOutput<typeof SupplierQueryDtoSchema>

export const PageResultSupplierQueryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_SupplierQueryDto_' }),
)

export type PageResultSupplierQueryDto = v.InferOutput<typeof PageResultSupplierQueryDtoSchema>

export const UserDefinedFieldDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserDefinedFieldDto' }),
)

export type UserDefinedFieldDto = v.InferOutput<typeof UserDefinedFieldDtoSchema>

export const PageResultUserDefinedFieldDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_UserDefinedFieldDto_' }),
)

export type PageResultUserDefinedFieldDto = v.InferOutput<
  typeof PageResultUserDefinedFieldDtoSchema
>

export const VatAnalysisTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VatAnalysisTypeDto' }),
)

export type VatAnalysisTypeDto = v.InferOutput<typeof VatAnalysisTypeDtoSchema>

export const PageResultVatAnalysisTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_VatAnalysisTypeDto_' }),
)

export type PageResultVatAnalysisTypeDto = v.InferOutput<typeof PageResultVatAnalysisTypeDtoSchema>

export const VatCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VatCategoryDto' }),
)

export type VatCategoryDto = v.InferOutput<typeof VatCategoryDtoSchema>

export const PageResultVatCategoryDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_VatCategoryDto_' }),
)

export type PageResultVatCategoryDto = v.InferOutput<typeof PageResultVatCategoryDtoSchema>

export const VatRateDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VatRateDto' }),
)

export type VatRateDto = v.InferOutput<typeof VatRateDtoSchema>

export const PageResultVatRateDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_VatRateDto_' }),
)

export type PageResultVatRateDto = v.InferOutput<typeof PageResultVatRateDtoSchema>

export const VatTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'VatTypeDto' }),
)

export type VatTypeDto = v.InferOutput<typeof VatTypeDtoSchema>

export const PageResultVatTypeDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageResult_VatTypeDto_' }),
)

export type PageResultVatTypeDto = v.InferOutput<typeof PageResultVatTypeDtoSchema>

export const QuoteGeneratingInvoiceDtoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QuoteGeneratingInvoiceDto' }),
)

export type QuoteGeneratingInvoiceDto = v.InferOutput<typeof QuoteGeneratingInvoiceDtoSchema>

export const SalesInvoiceEmailInfoDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SalesInvoiceEmailInfoDto' }),
)

export type SalesInvoiceEmailInfoDto = v.InferOutput<typeof SalesInvoiceEmailInfoDtoSchema>

export const VatRatesByVatCategoryDtoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VatRatesByVatCategoryDto' }),
)

export type VatRatesByVatCategoryDto = v.InferOutput<typeof VatRatesByVatCategoryDtoSchema>

export const QuoteDtoRequestBody = {
  content: { 'application/json': { schema: resolver(QuoteDtoSchema) } },
  description: 'Information of Quote to create.',
  required: true,
}
