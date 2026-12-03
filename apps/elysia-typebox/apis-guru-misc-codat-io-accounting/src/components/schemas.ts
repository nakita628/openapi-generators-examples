import { t } from 'elysia'

export const MetadataSchema = t.Object({
  isDeleted: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Indicates whether the record has been deleted in the third-party system this record originated from.',
      }),
      t.Null(),
    ]),
  ),
})

export const ValidDataTypeLinksSchema = t.Object(
  {
    links: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Supported `dataTypes` that the record can be linked to.',
        }),
        t.Null(),
      ]),
    ),
    property: t.Optional(
      t.Union([
        t.String({ description: 'The property from the account that can be linked.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Valid data type links',
    description:
      'When querying Codat\'s data model, some data types return `validDatatypeLinks` metadata in the JSON response. This indicates where that object can be used as a reference—a _valid link_—when creating or updating other data.\n\nFor example, `validDatatypeLinks` might indicate the following references:\n\n- Which tax rates are valid to use on the line item of a bill.\n- Which items can be used when creating an invoice. \n\nYou can use `validDatatypeLinks` to present your SMB customers with only valid choices when selecting objects from a list, for example.\n\n## `validDatatypeLinks` example\n\nThe following example uses the `Accounting.Accounts` data type. It shows that, on the linked integration, this account is valid as the account on a payment or bill payment; and as the account referenced on the line item of a direct income or direct cost. Because there is no valid link to Invoices or Bills, using this account on those data types will result in an error.\n\n```json validDatatypeLinks for an account\n{\n            "id": "bd9e85e0-0478-433d-ae9f-0b3c4f04bfe4",\n            "nominalCode": "090",\n            "name": "Business Bank Account",\n            #...\n            "validDatatypeLinks": [\n                {\n                    "property": "Id",\n                    "links": [\n                        "Payment.AccountRef.Id",\n                        "BillPayment.AccountRef.Id",\n                        "DirectIncome.LineItems.AccountRef.Id",\n                        "DirectCost.LineItems.AccountRef.Id"\n                    ]\n                }\n            ]\n        }\n```\n\n\n\n## Support for `validDatatypeLinks`\n\nCodat currently supports `validDatatypeLinks` for some data types on our Xero, QuickBooks Online, QuickBooks Desktop, Exact (NL), and Sage Business Cloud integrations. \n\nIf you\'d like us to extend support to more data types or integrations, suggest or vote for this on our <a href="https://portal.productboard.com/codat/5-product-roadmap">Product Roadmap</a>.',
  },
)

export const DateTimeSchema = t.String({
  examples: ['2022-10-23T00:00:00Z'],
  title: 'Date time',
  description:
    'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
})

export const ModifiedDatesSchema = t.Intersect([
  t.Object({ modifiedDate: t.Optional(DateTimeSchema) }, { title: 'ModifiedDate' }),
  t.Object({ sourceModifiedDate: t.Optional(DateTimeSchema) }, { title: 'Source Modified Date' }),
])

export const AccountSchema = t.Intersect(
  [
    t.Object({
      currency: t.Optional(t.Unknown()),
      currentBalance: t.Optional(
        t.Union([t.Number({ description: 'Current balance in the account.' }), t.Null()]),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'Description for the account.' }), t.Null()]),
      ),
      fullyQualifiedCategory: t.Optional(
        t.Union([
          t.String({
            description:
              'Full category of the account. For example:\nLiability.Current or Income.Revenue. See example data.',
          }),
          t.Null(),
        ]),
      ),
      fullyQualifiedName: t.Optional(
        t.Union([
          t.String({
            description:
              'Full name of the account, for example:\n- `Liability.Current.VAT`\n- `Income.Revenue.Sales`',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({ description: 'Identifier for the account, unique for the company.' }),
      ),
      isBankAccount: t.Optional(
        t.Boolean({ description: 'Confirms whether the account is a bank account or not.' }),
      ),
      metadata: t.Optional(MetadataSchema),
      name: t.Optional(t.Union([t.String({ description: 'Name of the account.' }), t.Null()])),
      nominalCode: t.Optional(
        t.Union([
          t.String({
            description:
              "Reference given to each nominal account for a business. It ensures money is allocated to the correct account. This code isn't a unique identifier in the Codat system.",
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      type: t.Optional(t.Unknown()),
      validDatatypeLinks: t.Optional(
        t.Union([
          t.Array(ValidDataTypeLinksSchema, {
            description:
              "'The validDatatypeLinks can be used to determine whether an account can be correctly mapped to another object; for example, accounts with a `type` of `income` might only support being used on an Invoice and Direct Income. For more information, see Valid Data Type Links.'",
          }),
          t.Null(),
        ]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Account',
    description:
      '> **Language tip:** Accounts are also referred to as **chart of accounts**, **nominal accounts**, and **general ledger**.\n\nView the coverage for accounts in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=chartOfAccounts" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nAccounts are the categories a business uses to record accounting transactions. From the Accounts endpoints, you can retrieve a list of all accounts for a specified company. \n\nThe categories for an account include:\n  * Asset\n  * Expense\n  * Income\n  * Liability\n  * Equity.\n\n> **Accounts with no category**\n> \n> If an account is pulled from the chart of accounts and its nominal code does not lie within the category layout for the company\'s accounts, then the **type** is `Unknown`. The **fullyQualifiedCategory** and **fullyQualifiedName** fields return `null`.\n> \n> This approach gives a true representation of the company\'s accounts whilst preventing distorting financials such as a company\'s profit and loss and balance sheet reports.',
  },
)

export const AccountTransactionSchema = t.Intersect(
  [
    t.Object({
      bankAccountRef: t.Optional(t.Unknown()),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      date: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({ description: 'Identifier of the direct cost (unique to the company).' }),
      ),
      lines: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { description: 'Array of account transaction lines.' }),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({
            description: 'Additional information about the account transaction, if available.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(
        t.UnionEnum(['Unknown', 'Unreconciled', 'Reconciled', 'Void'], {
          description: 'The status of the account transaction.',
          default: undefined,
        }),
      ),
      totalAmount: t.Optional(
        t.Number({ description: 'Total amount of the account transactions, inclusive of tax.' }),
      ),
      transactionId: t.Optional(
        t.Union([
          t.String({ description: 'Identifier of the transaction (unique to the company).' }),
          t.Null(),
        ]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Account transaction',
    description:
      '> **Language tip:** In Codat, account transactions represent all transactions posted to a bank account within an accounting platform. For bank transactions posted within a banking platform, refer to [Banking transactions](https://docs.codat.io/banking-api#/operations/list-all-banking-transactions).\n\n> View the coverage for account transactions in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=accountTransactions" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nIn Codat’s data model, account transactions represent bank activity within an accounting platform. All transactions that go through a bank account are recorded as account transactions.\n\nAccount transactions are created as a result of different business activities, for example:\n\n* Payments: for example, receiving money for payment against an invoice.\n* Bill payments: for example, spending money for a payment against a bill.\n* Direct costs: for example, withdrawing money from a bank account, either for cash purposes or to make a payment.\n* Direct incomes: for example, selling an item directly to a contact and receiving payment at point of sale.\n* Transfers: for example, transferring money between two bank accounts.\n\nAccount transactions is the parent data type of [payments](https://docs.codat.io/accounting-api#/schemas/Payment), [bill payments](https://docs.codat.io/accounting-api#/schemas/BillPayment), [direct costs](https://docs.codat.io/accounting-api#/schemas/DirectCost), [direct incomes](https://docs.codat.io/accounting-api#/schemas/DirectIncome), and [transfers](https://docs.codat.io/accounting-api#/schemas/Transfer).',
  },
)

export const HalRefSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri-reference' })) },
  { title: 'Hypertext reference' },
)

export const LinksSchema = t.Object(
  {
    current: HalRefSchema,
    next: t.Optional(HalRefSchema),
    previous: t.Optional(HalRefSchema),
    self: HalRefSchema,
  },
  {
    examples: [
      {
        current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
        self: { href: '/companies/{id}/data/{dataType}' },
      },
    ],
  },
)

export const PagingInfoSchema = t.Object(
  {
    _links: LinksSchema,
    pageNumber: t.Integer({ maximum: 9007199254740991 }),
    pageSize: t.Integer({ maximum: 9007199254740991 }),
    totalResults: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    examples: [
      {
        _links: {
          current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
          pageNumber: 1,
          pageSize: 10,
          self: { href: '/companies/{id}/data/{dataType}' },
          totalResults: 1,
        },
      },
    ],
  },
)

export const AccountTransactionsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(AccountTransactionSchema)) }),
  PagingInfoSchema,
])

export const AccountsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(AccountSchema)) }),
  PagingInfoSchema,
])

export const AgedCreditorReportSchema = t.Object(
  {
    data: t.Optional(t.Array(t.Unknown(), { description: 'Array of aged creditor.' })),
    generated: t.Optional(DateTimeSchema),
    reportDate: t.Optional(DateTimeSchema),
  },
  {
    examples: [
      {
        data: [
          {
            agedCurrencyOutstanding: [
              {
                agedOutstandingAmounts: [
                  {
                    amount: 1547.5,
                    details: [{ amount: 1547.5, name: 'Bills' }],
                    fromDate: '2022-10-01T00:00:00Z',
                    toDate: '2022-10-31T00:00:00Z',
                  },
                ],
                currency: 'GBP',
              },
            ],
            customerId: 'f594cefb-7750-4c3a-bab2-b5322026dee9',
            customerName: 'John Doe',
          },
        ],
        generated: '2022-10-23T00:00:00Z',
        reportDate: '2022-10-23T00:00:00Z',
      },
    ],
    title: 'Aged creditors report',
    description:
      "The Aged Creditors report shows the total balance owed by a business to its suppliers over time.\n\nYou can generate it for a company based on recently synced data from your customers' accounting platforms. The report is available in the **Reports** tab in the Codat portal.\n\nTotal assets or liabilities are grouped into 30-day periods for each supplier, up to the current date. You can adjust the report date, period length, and number of periods to show on each report. The data can be grouped by customer or currency.\n\n> It is not guaranteed that write-offs are included in the Aged Creditors report.\n\n## Underlying data\n\nThe Aged Creditors report is generated from a set of required data types: [Suppliers](https://docs.codat.io/accounting-api#/schemas/Supplier), [Bills](https://docs.codat.io/accounting-api#/schemas/Bill), [Bill credit notes](https://docs.codat.io/accounting-api#/schemas/BillCreditNote), and [Bill payments](https://docs.codat.io/accounting-api#/schemas/BillPayment).\n\nTo generate the report, the underlying data types must have been synced within 24 hours of each other. Otherwise an error is displayed when you try to run the report. Sync the required data types by clicking the link in the error, and then run the report again.\n\n> The Aged Creditor report runs based on the **issue dates** of the underlying data types rather than the due date.\n\n## Accessing the Aged Creditors report in Portal\n\nApart from returning the report via the API as JSON and query, you can also return the Aged Creditors report in the Codat portal.\n\n1. In the navigation bar, click **Companies**.\n2. Click the name of the company you want to generate the report for. The company's data page is displayed.\n3. Click the **Accounting** tab then click **Reports**.\n4. Select **Aged Creditors**.\n5. _(Optional)_ Edit the default reporting parameters.\n   a. You can change the report date in the **Date** box. By default, the report includes transactions that occurred up to, but not including, today's date. To include transactions for today, enter tomorrow's date. \n   b. In the **Period Length Days** box, select the default period length for each column (the default is 30 days).\n   b. In the **Number of Periods** box, enter the number of periods to show as columns in the report (the default is 4 periods).\n6. To run the report, click **Load aged creditors**.\n7. The report is generated and displayed at the bottom of the page.\n\nThe report will be grouped per supplier and depending on the periods requested. The details indicates whether the amounts owed come from outstanding bills or bill credit notes.",
  },
)

export const AgedDebtorReportSchema = t.Object(
  {
    data: t.Optional(t.Array(t.Unknown(), { description: 'Array of aged debtors.' })),
    generated: t.Optional(DateTimeSchema),
    reportDate: t.Optional(DateTimeSchema),
  },
  {
    examples: [
      {
        data: [
          {
            agedCurrencyOutstanding: [
              {
                agedOutstandingAmounts: [
                  {
                    amount: 1547.5,
                    details: [{ amount: 1547.5, name: 'Invoices' }],
                    fromDate: '2022-10-01T00:00:00Z',
                    toDate: '2022-10-31T00:00:00Z',
                  },
                ],
                currency: 'GBP',
              },
            ],
            customerId: 'f594cefb-7750-4c3a-bab2-b5322026dee9',
            customerName: 'John Doe',
          },
        ],
        generated: '2022-10-23T00:00:00Z',
        reportDate: '2022-10-23T00:00:00Z',
      },
    ],
    title: 'Aged debtors report',
    description:
      "The Aged Debtors report shows the total outstanding balance due from customers to the business over time. \n\nYou can generate it for a company based on recently synced data from your customers' accounting platforms. The report is available in the **Reports** tab in the Codat portal.\n\nTotal assets or liabilities are grouped into 30-day periods for each customer, up to the current date. You can adjust the report date, period length, and number of periods to show on each report. The data can be grouped by customer or currency.\n\n> It is not guaranteed that write-offs are included in the Aged Debtors report.\n\n## Underlying data\n\nThe Aged Debtors report is generated from a set of required data types: [Customers](https://docs.codat.io/accounting-api#/schemas/Customer), [Invoices](https://docs.codat.io/accounting-api#/schemas/Invoice), [Credit notes](https://docs.codat.io/accounting-api#/schemas/CreditNote), and [Payments](https://docs.codat.io/accounting-api#/schemas/Payment).\n\nTo generate the report, the underlying data types must have been synced within 24 hours of each other. Otherwise an error is displayed when you try to run the report. Sync the required data types by clicking the link in the error, and then run the report again.\n\n> The Aged Debtors report runs based on the **issue dates** of the underlying data types rather than the due date.\n\n## Accessing the Aged Debtors report in Portal\n\nApart from returning the report via the API as JSON and query, you can also return the Aged Debtors report in the Codat portal.\n\n1. In the navigation bar, click **Companies**.\n2. Click the name of the company you want to generate the report for. The company's data page is displayed.\n3. Click the **Accounting** tab then click **Reports**.\n4. Select **Aged Debtors**.\n5. _(Optional)_ Edit the default reporting parameters.\n   a. You can change the report date in the **Date** box. By default, the report includes transactions that occurred up to, but not including, today's date. To include transactions for today, enter tomorrow's date. \n   b. In the **Period Length Days** box, select the default period length for each column (the default is 30 days).\n   b. In the **Number of Periods** box, enter the number of periods to show as columns in the report (the default is 4 periods).\n6. To run the report, click **Load aged debtors**.\n7. The report is generated and displayed at the bottom of the page.\n\nThe report will be grouped per supplier and depending on the periods requested. The details indicates whether the amounts owed come from outstanding invoices or credit notes.",
  },
)

export const AttachmentSchema = t.Intersect(
  [
    t.Object({
      contentType: t.Optional(
        t.Union([
          t.String({
            description:
              'File type of the attachment. This is represented by appending the file type to the [IETF standard file naming requirements](https://tools.ietf.org/html/rfc6838). For example, for a jpeg file the output is **image/jpeg**.\n\nSupported file types vary per platform. ',
          }),
          t.Null(),
        ]),
      ),
      dateCreated: t.Optional(DateTimeSchema),
      fileSize: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'File size in bytes. For example, if this reads **46153**, then the file size is 46kb.',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the attachment, unique for the company in the accounting platform.',
        }),
      ),
      includeWhenSent: t.Optional(
        t.Boolean({
          description:
            'If `true`, then the attachment is included with the associated invoice, bill or direct costs when it is printed, emailed, or sent to a customer, if the underlying accounting platform allows this.',
        }),
      ),
      name: t.Optional(
        t.Union([t.String({ description: 'Name of the attachment file.' }), t.Null()]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [],
    title: 'Attachment',
    description:
      'The Codat API supports pulling and pushing of file attachments for invoices, bills, direct costs, and direct incomes.\n\n> **Retrieving attachments**\n> \n> If a company is authorized, you can query the Codat API to read, download, and upload attachments without requiring a fresh sync of data.\n\nUnlike other data types, Codat doesn\'t support sync settings for attachments.\n\nView the coverage for accounts in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=chartOfAccounts" target="_blank">Data coverage explorer</a>.\n',
  },
)

export const AttachmentsDatasetSchema = t.Object(
  { attachments: t.Optional(t.Union([t.Array(AttachmentSchema), t.Null()])) },
  { title: 'Attachments' },
)

export const BalanceSheetSchema = t.Object(
  {
    currency: t.Unknown(),
    earliestAvailableMonth: t.Optional(DateTimeSchema),
    mostRecentAvailableMonth: t.Optional(DateTimeSchema),
    reports: t.Array(t.Unknown(), { description: 'An array of balance sheet reports.' }),
  },
  {
    additionalProperties: false,
    title: 'Balance sheet',
    description:
      '> View the coverage for balance sheet in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=balanceSheet" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nThe balance sheet is a snapshot of a company\'s accounts at a single point in time that provides a statement of the assets, liabilities and equity of an organization. It gives interested parties an idea of the company\'s financial position, in addition to displaying what the company owns and owes.\n\n> **Balance sheet or profit and loss report?**\n>\n> A profit and loss report summarises the total revenue, expenses, and profit or loss during a specified time period. A balance sheet report shows the financial position of a company at a specific moment in time.\n\n**Structure of this report**\nThis report will reflect the structure and line descriptions that the business has set in their own accounting platform.\n\n**History**\nBy default, Codat pulls (up to) 24 months of balance sheets for a company. You can adjust this to fetch more history, where available, by updating the `monthsToSync` value for `balanceSheet` on the [data type settings endpoint](https://docs.codat.io/codat-api#/operations/post-profile-syncSettings).\n\n**Want to pull this in a standardised structure?**\nOur [Enhanced Financials](https://docs.codat.io/assess/reports/enhanced-financials/financials) endpoints provide the same report under standardized headings, allowing you to pull it in the same format for all of your business customers.',
  },
)

export const BankAccountSchema = t.Intersect(
  [
    t.Object({
      accountName: t.Optional(
        t.Union([
          t.String({ description: 'Name of the bank account in the accounting platform.' }),
          t.Null(),
        ]),
      ),
      accountNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Account number for the bank account.\n\nXero integrations\nOnly a UK account number shows for bank accounts with GBP currency and a combined total of sort code and account number that equals 14 digits, For non-GBP accounts, the full bank account number is populated.\n\nFreeAgent integrations\nFor Credit accounts, only the last four digits are required. For other types, the field is optional.',
          }),
          t.Null(),
        ]),
      ),
      accountType: t.Optional(
        t.UnionEnum(['Unknown', 'Credit', 'Debit'], {
          title: 'Bank Account Type',
          description:
            'The type of transactions and balances on the account.  \nFor Credit accounts, positive balances are liabilities, and positive transactions **reduce** liabilities.  \nFor Debit accounts, positive balances are assets, and positive transactions **increase** assets.',
          default: undefined,
        }),
      ),
      availableBalance: t.Optional(
        t.Union([
          t.Number({
            description:
              'Total available balance of the bank account as reported by the underlying data source. This may take into account overdrafts or pending transactions for example.',
          }),
          t.Null(),
        ]),
      ),
      balance: t.Optional(
        t.Union([t.Number({ description: 'Balance of the bank account.' }), t.Null()]),
      ),
      currency: t.Optional(t.Unknown()),
      iBan: t.Optional(
        t.Union([
          t.String({
            description:
              'International bank account number of the account. Often used when making or receiving international payments.',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the account, unique for the company in the accounting platform.',
        }),
      ),
      institution: t.Optional(
        t.Union([t.String({ description: 'The institution of the bank account.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      nominalCode: t.Optional(
        t.Union([
          t.String({ description: 'Code used to identify each nominal account for a business.' }),
          t.Null(),
        ]),
      ),
      overdraftLimit: t.Optional(
        t.Union([
          t.Number({
            description:
              'Pre-arranged overdraft limit of the account.\n\nThe value is always positive. For example, an overdraftLimit of `1000` means that the balance of the account can go down to `-1000`.',
          }),
          t.Null(),
        ]),
      ),
      sortCode: t.Optional(
        t.Union([
          t.String({
            description:
              'Sort code for the bank account.\n\nXero integrations\nThe sort code is only displayed when the currency = GBP and the sort code and account number sum to 14 digits. For non-GBP accounts, this field is not populated.',
          }),
          t.Null(),
        ]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Bank account',
    description:
      '> **Accessing Bank Accounts through Banking API**\n> \n> This datatype was originally used for accessing bank account data both in accounting integrations and open banking aggregators. \n> \n> To view bank account data through the Banking API, please refer to the new datatype [here](https://docs.codat.io/banking-api#/schemas/Account)\n\n> View the coverage for bank accounts in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA list of bank accounts associated with a company and a specific data connection.\n\nBank accounts data includes:\n* The name and ID of the account in the accounting platform.\n* The currency and balance of the account.\n* The sort code and account number.',
  },
)

export const BankAccountTransactionsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(t.Unknown())) }),
  PagingInfoSchema,
])

export const BankAccountsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BankAccountSchema)) }),
  PagingInfoSchema,
])

export const BankStatementAccountSchema = t.Object(
  {
    accountName: t.Optional(t.Union([t.String(), t.Null()])),
    accountNumber: t.Optional(t.Union([t.String(), t.Null()])),
    availableBalance: t.Optional(t.Union([t.Number(), t.Null()])),
    balance: t.Optional(t.Union([t.Number(), t.Null()])),
    currency: t.Optional(t.Union([t.String(), t.Null()])),
    fromDate: t.Optional(DateTimeSchema),
    iban: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.String()),
    institution: t.Optional(t.Union([t.String(), t.Null()])),
    modifiedDate: t.Optional(t.Unknown()),
    nominalCode: t.Optional(t.Union([t.String(), t.Null()])),
    overdraftLimit: t.Optional(t.Union([t.Number(), t.Null()])),
    sortCode: t.Optional(t.Union([t.String(), t.Null()])),
    sourceModifiedDate: t.Optional(t.Unknown()),
    toDate: t.Optional(DateTimeSchema),
  },
  { title: 'Bank statement account' },
)

export const BankTransactionsSchema = t.Object(
  {
    accountId: t.Optional(t.Union([t.String(), t.Null()])),
    transactions: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  },
  {
    title: 'Bank account transactions',
    description:
      '> **Accessing Bank Accounts through Banking API**\n> \n> This datatype was originally used for accessing bank account data both in accounting integrations and open banking aggregators. \n>\n> To view bank account data through the Banking API, please refer to the new datatype [here](https://docs.codat.io/banking-api#/operations/list-all-banking-transactions)\n\n> View the coverage for bank transactions in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankTransactions" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nTransactional banking data for a specific company and account.\n\nBank transactions include the:\n* Amount of the transaction.\n* Current account balance.\n* Transaction type, for example, credit, debit, or transfer.',
  },
)

export const BankTransactionsResponseSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BankTransactionsSchema)) }),
  PagingInfoSchema,
])

export const BillSchema = t.Intersect(
  [
    t.Object({
      amountDue: t.Optional(
        t.Union([t.Number({ description: 'Amount outstanding on the bill.' }), t.Null()]),
      ),
      currency: t.Optional(t.Intersect([t.Unknown(), t.Null()])),
      currencyRate: t.Optional(t.Unknown()),
      dueDate: t.Optional(t.Intersect([t.Unknown(), DateTimeSchema])),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the bill, unique for the company in the accounting platform.',
        }),
      ),
      issueDate: t.Optional(t.Intersect([t.Unknown(), DateTimeSchema])),
      lineItems: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'Array of Bill line items.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({
            description: 'Any private, company notes about the bill, such as payment information.',
          }),
          t.Null(),
        ]),
      ),
      paymentAllocations: t.Optional(
        t.Union([
          t.Array(
            t.Object(
              {
                allocation: t.Object({
                  allocatedOnDate: t.Optional(DateTimeSchema),
                  currency: t.Optional(t.Unknown()),
                  currencyRate: t.Optional(t.Unknown()),
                  totalAmount: t.Optional(
                    t.Number({ description: 'The total amount that has been allocated.' }),
                  ),
                }),
                payment: t.Unknown(),
              },
              { title: 'Payment allocation' },
            ),
            { description: 'An array of payment allocations.' },
          ),
          t.Null(),
        ]),
      ),
      purchaseOrderRefs: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
      reference: t.Optional(
        t.Union([t.String({ description: 'User-friendly reference for the bill.' }), t.Null()]),
      ),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Number({ description: 'Total amount of the bill, excluding any taxes.' }),
      ),
      supplementalData: t.Optional(
        t.Object(
          {
            content: t.Optional(
              t.Union([t.Record(t.String(), t.Record(t.String(), t.Unknown())), t.Null()]),
            ),
          },
          {
            description:
              'Reference to a configured dynamic key value pair that is unique to the accounting platform. This feature is in private beta, contact us if you would like to learn more.',
          },
        ),
      ),
      supplierRef: t.Optional(t.Unknown()),
      taxAmount: t.Optional(t.Number({ description: 'Amount of tax on the bill.' })),
      totalAmount: t.Optional(t.Number({ description: 'Amount of the bill, including tax.' })),
      withholdingTax: t.Optional(
        t.Union([
          t.Array(t.Object({ amount: t.Number(), name: t.String({ minLength: 1 }) })),
          t.Null(),
        ]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Bill',
    description:
      '> **Invoices or bills?**\n>\n> In Codat, bills are for accounts payable only. For the accounts receivable equivalent of bills, see [Invoices](https://docs.codat.io/accounting-api#/schemas/Invoice).\n\nView the coverage for bills in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nIn Codat, a bill contains details of:\n* When the bill was recorded in the accounting system.\n* How much the bill is for and the currency of the amount.\n* Who the bill was received from — the *supplier*.\n* What the bill is for — the *line items*.\n\nSome accounting platforms give a separate name to purchases where the payment is made immediately, such as something bought with a credit card or online payment. One example of this would be QuickBooks Online\'s *expenses*.\n\nYou can find these types of transactions in our [Direct costs](https://docs.codat.io/accounting-api#/schemas/DirectCost) data model.',
  },
)

export const BillCreditNoteSchema = t.Intersect(
  [
    t.Object({
      allocatedOnDate: t.Optional(DateTimeSchema),
      billCreditNoteNumber: t.Optional(
        t.Union([
          t.String({ description: 'Friendly reference for the bill credit note.' }),
          t.Null(),
        ]),
      ),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      discountPercentage: t.Optional(
        t.Number({
          description: 'Percentage rate of any discount applied to the bill credit note.',
        }),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the bill credit note that is unique to a company in the accounting platform.',
        }),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of line ' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({ description: 'Any additional information about the bill credit note.' }),
          t.Null(),
        ]),
      ),
      paymentAllocations: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { description: 'An array of payment allocations.' }),
          t.Null(),
        ]),
      ),
      remainingCredit: t.Optional(
        t.Number({ description: 'Amount of the bill credit note that is still outstanding.' }),
      ),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Number({
          description:
            'Total amount of the bill credit note, including discounts but excluding tax.',
        }),
      ),
      supplementalData: t.Optional(t.Unknown()),
      supplierRef: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          description:
            "Total amount of credit that has been applied to the business' account with the supplier, including discounts and tax.",
        }),
      ),
      totalDiscount: t.Optional(t.Number({ description: 'Total value of any discounts applied.' })),
      totalTaxAmount: t.Optional(
        t.Number({ description: 'Amount of tax included in the bill credit note.' }),
      ),
      withholdingTax: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        billCreditNoteNumber: '14763237',
        currency: 'USD',
        id: '6a0e9dfb-87b0-47d3-aaaf-9753ae9e757d',
        issueDate: '2019-02-18T16:03:07.268Z',
        lineItems: [
          {
            accountRef: { id: '3f267b10-757d-44c0-bef9-20f70cc8fbe3' },
            description: 'AcmeMagnet',
            discountAmount: 0,
            itemRef: { id: '3' },
            quantity: 4,
            subTotal: 100,
            taxAmount: 10,
            taxRateRef: { id: '6c88aff3-7cb9-4980-a3d3-443e72e02498' },
            totalAmount: 110,
            trackingCategoryRefs: [
              { id: 'department_1', name: 'ACMERockets' },
              { id: 'costcode_2', name: 'ACM2-ACMESigns' },
            ],
            unitAmount: 25,
          },
          {
            accountRef: { id: '3f267b10-757d-44c0-bef9-20f70cc8fbe3' },
            description: 'ACMEDisintegratingPistol',
            discountAmount: 0,
            itemRef: { id: '3abf0883-03f7-44c6-bc15-1372522d25e1' },
            quantity: 3,
            subTotal: 75,
            taxAmount: 7.5,
            taxRateRef: { id: '6c88aff3-7cb9-4980-a3d3-443e72e02498' },
            totalAmount: 82.5,
            unitAmount: 25,
          },
          {
            accountRef: { id: '3f267b10-757d-44c0-bef9-20f70cc8fbe3' },
            description: 'ACMEWhippedCreamDispenser',
            discountAmount: 0,
            itemRef: { id: '3691f3d9-0ff7-4358-8a93-bed31c1b4b03' },
            quantity: 6,
            subTotal: 312,
            taxAmount: 31.2,
            taxRateRef: { id: '6c88aff3-7cb9-4980-a3d3-443e72e02498' },
            totalAmount: 343.2,
            unitAmount: 52,
          },
          {
            accountRef: { id: '3f267b10-757d-44c0-bef9-20f70cc8fbe3' },
            description: 'ACMEJetPropelledPogoStick',
            discountAmount: 0,
            itemRef: { id: '075410d4-7edc-4936-ba52-9e1e43cbe300' },
            quantity: 1,
            subTotal: 130,
            taxAmount: 27.3,
            taxRateRef: { id: 'd606732b-db18-44d7-823b-7f15f42c32ea' },
            totalAmount: 157.3,
            unitAmount: 130,
          },
        ],
        note: 'Track separately',
        remainingCredit: 693,
        status: 'Submitted',
        supplierRef: {
          id: '67C6A7A1-5E84-4AC4-B950-24A114E379D0',
          supplierName: "Chin's Gas and Oil",
        },
        totalAmount: 693,
      },
    ],
    title: 'Bill credit note',
    description:
      '> **Bill credit notes or credit notes?**\n> \n> In Codat, bill credit notes represent accounts payable only. For accounts receivable, see [Credit notes](https://docs.codat.io/accounting-api#/schemas/CreditNote).\n\nView the coverage for bill credit notes in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billCreditNotes" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA bill credit note is issued by a supplier for the purpose of recording credit. For example, if a supplier was unable to fulfil an order that was placed by a business, or delivered damaged goods, they would issue a bill credit note. A bill credit note reduces the amount a business owes to the supplier. It can be refunded to the business or used to pay off future bills.\n\nIn the Codat API, a bill credit note is an accounts payable record issued by a [supplier](https://docs.codat.io/accounting-api#/schemas/Supplier). \n\nA bill credit note includes details of:\n* The original and remaining credit.\n* Any allocations of the credit against other records, such as [bills](https://docs.codat.io/accounting-api#/schemas/Bill).\n* The supplier that issued the bill credit note.',
  },
)

export const BillCreditNotesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BillCreditNoteSchema)) }),
  PagingInfoSchema,
])

export const BillPaymentSchema = t.Intersect(
  [
    t.Object({
      accountRef: t.Optional(t.Unknown()),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      date: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the bill payment, unique for the company in the accounting platform.',
        }),
      ),
      lines: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { description: 'An array of bill payment lines.' }),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({ description: 'Additional information associated with the payment.' }),
          t.Null(),
        ]),
      ),
      paymentMethodRef: t.Optional(t.Unknown()),
      reference: t.Optional(
        t.Union([
          t.String({ description: 'Additional information associated with the payment.' }),
          t.Null(),
        ]),
      ),
      supplementalData: t.Optional(t.Unknown()),
      supplierRef: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          description:
            "Amount of the payment in the payment currency. This value never changes and represents the amount of money that is paid into the supplier's account.",
        }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        lines: [{ amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] }],
        totalAmount: 1000,
      },
      {
        lines: [
          {
            amount: 0,
            links: [
              { amount: -1000, id: 'x', type: 'Bill' },
              { amount: 1000, id: 'y', type: 'CreditNote' },
            ],
          },
        ],
        totalAmount: 0,
      },
      {
        lines: [
          { amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] },
          { amount: 1000, links: [{ amount: -1000, id: 'y', type: 'PaymentOnAccount' }] },
        ],
        totalAmount: 2000,
      },
      {
        lines: [{ amount: -1000, links: [{ amount: 1000, id: 'y', type: 'CreditNote' }] }],
        totalAmount: -1000,
      },
      {
        lines: [{ amount: -1000, links: [{ amount: 1000, id: 'y', type: 'PaymentOnAccount' }] }],
        totalAmount: -1000,
      },
      {
        lines: [
          {
            amount: 0,
            links: [
              { amount: -750, id: 'x', type: 'Bill' },
              { amount: 750, id: 'y', type: 'CreditNote' },
            ],
          },
          { amount: 250, links: [{ amount: -250, id: 'x', type: 'Bill' }] },
        ],
        totalAmount: 250,
      },
      {
        lines: [{ amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] }],
        modifiedDate: '2022-10-23T00:00:00Z',
        sourceModifiedDate: '2022-10-23T00:00:00Z',
        totalAmount: 1000,
      },
      {
        lines: [
          {
            amount: 0,
            links: [
              { amount: -1000, id: 'x', type: 'Bill' },
              { amount: 1000, id: 'y', type: 'CreditNote' },
            ],
          },
          {
            amount: 0,
            links: [
              { amount: -1000, id: 'x', type: 'Bill' },
              { amount: 1000, id: 'z', type: 'CreditNote' },
            ],
          },
          { amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] },
          {
            amount: 1000,
            links: [{ amount: -1000, id: 'customer-001', type: 'PaymentOnAccount' }],
          },
        ],
        totalAmount: 2000,
      },
      {
        lines: [
          {
            amount: 0,
            links: [
              { amount: -1000, id: 'w', type: 'Bill' },
              { amount: -1000, id: 'x', type: 'Bill' },
              { amount: 1000, id: 'y', type: 'CreditNote' },
              { amount: 1000, id: 'z', type: 'CreditNote' },
            ],
          },
        ],
        totalAmount: 0,
      },
      {
        lines: [{ amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] }],
        modifiedDate: '2022-10-23T00:00:00Z',
        sourceModifiedDate: '2022-10-23T00:00:00Z',
        totalAmount: 1000,
      },
      {
        date: '1901-01-01',
        id: '001',
        lines: [
          { amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] },
          { amount: 4000, links: [{ amount: -4000, id: 'y', type: 'PaymentOnAccount' }] },
        ],
        totalAmount: 5000,
      },
      {
        date: '1901-01-01',
        id: '001',
        lines: [
          { amount: 1000, links: [{ amount: -1000, id: 'x', type: 'Bill' }] },
          { amount: 1000, links: [{ amount: -1000, id: 'y', type: 'Bill' }] },
          { amount: 3000, links: [{ amount: -3000, id: 'y', type: 'PaymentOnAccount' }] },
        ],
        totalAmount: 5000,
      },
      {
        lines: [
          {
            amount: 500,
            links: [
              { amount: -1000, id: 'a', type: 'Bill' },
              { amount: -1000, id: 'b', type: 'Bill' },
              { amount: 750, id: 'y', type: 'CreditNote' },
              { amount: 750, id: 'z', type: 'CreditNote' },
            ],
          },
        ],
        totalAmount: 500,
      },
    ],
    title: 'Bill payment',
    description:
      '> **Bill payments or payments?**  \n> \n> In Codat, bill payments represent accounts payable only. For accounts receivable, see [payments](https://docs.codat.io/accounting-api#/schemas/Payment), which includes [invoices](https://docs.codat.io/accounting-api#/schemas/Invoice) and [credit notes](https://docs.codat.io/accounting-api#/schemas/CreditNote).\n\n> View the coverage for bill payments in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billPayments" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nBill payments include all accounts payable transaction data. This includes [bills](https://docs.codat.io/accounting-api#/schemas/Bill) and [credit notes against bills](https://docs.codat.io/accounting-api#/schemas/BillCreditNote).\n\nA bill payment in Codat usually represents an allocation of money within any customer accounts payable account. This includes, but is not strictly limited to:\n\n- A payment made against a bill — for example, a credit card payment, cheque payment, or cash payment.\n- An allocation of a supplier\'s credit note to a bill or perhaps a refund.\n- A bill payment made directly to an accounts payable account. This could be an overpayment or a prepayment, or a refund of a payment made directly to an accounts payable account.\n\nDepending on the bill payments which are allowed by the underlying accounting package, some of these types may be combined. Please see the example data section for samples of what these cases look like.\n\nIn Codat, a bill payment contains details of:\n\n- When the bill payment was recorded in the accounting system.\n- How much it is for and in the currency.\n- Who the payment has been paid to, the _supplier_.\n- The types of bill payments, the _line items_.  \n\nSome accounting platforms give a separate name to purchases where the payment is made immediately, such as something bought with a credit card or online payment. One example of this would be QuickBooks Online\'s _expenses_. You can find these types of transactions in our [Direct costs](https://docs.codat.io/accounting-api#/schemas/DirectCost) data model.\n\nBill payments is a child data type of [account transactions](https://docs.codat.io/accounting-api#/schemas/AccountTransaction).\n\n---\n\n## Bill payment types\n\n### Payment of a bill\n\nA payment paying a single bill should have the following properties:\n\n- A `totalAmount` indicating the amount of the bill that was paid. This is always positive.\n- A `lines` array containing one element with the following properties:\n  - An `amount` equal to the `totalAmount` above.\n  - A `links` array containing one element with the following properties:\n    - A `type` indicating the type of link, in this case a `Bill`.\n    - An `id` containing the ID of the bill that was paid.\n    - An amount of `-totalAmount` (negative `totalAmount`), indicating that the entirety of the paid amount is allocated to the bill.\n\n### Payment of multiple bills\n\nIt is possible for one payment to pay multiple bills. This can be represented using two possible formats, depending on how the supplier keeps their books:\n\n1. The payment has multiple entries in its **lines** array, one for each bill that is paid. Each line will follow the above example for paying a bill, and the rules detailed in the data model.\n2. The payment has a line with multiple links to each bill. This occurs when the proportion of the original payment allocated to each bill is not available.\n\nEach line is the same as those described above, with the **amount** indicating how much of the payment is allocated to the bill. The **amount** on the lines sum to the **totalAmount** on the payment.\n\n> Pushing batch payments to Xero\n> \n> When pushing a single bill payment to Xero to pay multiple bills, only the first format is supported—multiple entries in the payment **lines** array.\n\n### Payments and refunds on account\n\nA payment on account, that is a payment that doesn’t pay a specific bill, has one entry in its lines array.\n\nThe line has the following properties:\n\n- A **totalAmount** indicating the amount paid by a supplier or refunded to them by a company. A payment to the supplier is always negative. A refund is always positive.\n- A **links** array containing one element with the following properties:\n  - A **type** indicating the type of link. For a payment this is `PaymentOnAccount`. For a refund this is `Refund`.\n  - The **id** containing the ID of the supplier.\n  - An amount for the link is `0` **totalAmount** or the amount of the payment or refund.\n\nIt is possible to have a payment that is part on account and part allocated to a bill. Each line should follow the examples above.\n\n### Using a credit note to pay a bill\n\nThe payment of a bill using a credit note has one entry in its `lines` array. This **line** has the following properties:\n\n- An **amount** indicating the amount of money moved, which in this case is `0`, as the credit note and bill allocation must balance each other.\n- A **links** array containing two elements:\n  - The first link has:\n    - A **type** indicating the type of link, in this case a `Bill`.\n    - An **id** containing the ID of the bill that was paid.\n  - The second link has:\n    - A **type** indicating the type of link, in this case a `CreditNote`.\n    - An **id** containing the ID of the credit note used by this payment.\n\nThe **amount** field on the **line** equals the **totalAmount** on the payment.\n\n### Refunding a credit note\n\nA bill payment refunding a credit note has one entry in its **lines** array. This line has the following properties:\n\n- An **amount** indicating the amount of the credit note that was refunded. This is always negative, indicating that it is a refund.\n- A **links** array containing one element with the following properties:\n  - A **type** indicating the type of `link`, in this case a `CreditNote`.\n  - An **id** containing the ID of the credit note that was refunded.\n\nThe **totalAmount** field on the payment equals the line\'s **amount** field. These are both negative, as this is money leaving accounts payable.\n\n### Refunding a payment\n\nIf a payment is refunded, for example, when a company overpaid a bill and the overpayment is returned, there are two payment records: \n\n- One for the incoming overpayment.\n- Another for the outgoing refund.\n\nThe payment issuing the refund is identified by the fact that the **totalAmount** is negative. This payment has one entry in its lines array that have the following properties:\n\n- An **amount** indicating the amount that was refunded. This is always negative.\n- A **links** array containing one element with the following properties:\n  - A **type** indicating the type of a the link, in this case a `BillPayment`.\n  - An **id** containing the ID of the payment that was refunded.\n\nThe **amount** field on the line equals the **totalAmount** on the payment and is negative as this is money leaving accounts payable.\n\nThe payment that was refunded can be identified as it has a line where the `amount` on its `line` is positive and the type of the link is `Refund`. This payment may have several entries in its **lines** array if it was partly used to pay an bill. For example, a £1,050 payment paying a £1,000 bill with a refund of £50 has two lines: \n\n- One for £1,000 linked to the bill that was paid\n- Another for £50 linked to the payment that refunded the over payment. This link is of type `Refund` but the ID corresponds to a bill payment.\n\nThe line linked to the bill payment has the following properties:\n\n- An **amount** indicating the amount that was refunded. This is positive as its money that was added to accounts payable, but is balanced out by the negative amount of the refund.\n- A **links** array containing one element with the following properties:\n  - A **type** indicating the type of the link, in this case a `Refund`.\n  - An **id** containing the ID of the payment that refunded this line.\n\n> Linked payments\n> \n> Not all accounting packages support linked payments in this way. In these platforms you may see a payment on account and a refund on account.\n\n## Foreign currencies\n\nThere are two types of currency rate that are detailed in the bill payments data type: \n\nPayment currency rate: \n\n- Base currency of the accounts payable account.\n- Foreign currency of the bill payment.\n\nPayment line link currency rate: \n\n- Base currency of the item that the link represents.\n- Foreign currency of the payment.\n\nThese two rates allow the calculation of currency loss or gain for any of the transactions affected by the payment lines. The second rate is used when a bill payment is applied to an item in a currency that does not match either:\n\n- The base currency for the accounts payable account. \n- The currency of the item.\n',
  },
)

export const BillPaymentsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BillPaymentSchema)) }),
  PagingInfoSchema,
])

export const BillsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BillSchema)) }),
  PagingInfoSchema,
])

export const CashFlowStatementSchema = t.Object(
  {
    currency: t.Unknown(),
    earliestAvailableMonth: t.Optional(DateTimeSchema),
    mostRecentAvailableMonth: t.Optional(DateTimeSchema),
    reportBasis: t.Unknown(),
    reportInput: t.Unknown(),
    reports: t.Array(t.Unknown(), { description: 'Array of cash flow statements.' }),
  },
  {
    title: 'Cash flow statement',
    description:
      '> View the coverage for cash flow statement in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=cashFlowStatement" target="_blank">Data coverage explorer</a>.\n\n> **Operating activities only**  \n> \n> Currently, the cash flow statement shows cash that flows into and out of the company from operating activities *only*. Operating activities generate cash from the sale of goods or services.\n\n## Overview\n\nA cash flow statement is a financial report that records all cash that is received or spent by a company during a given period. It gives you a clearer picture of the company’s performance, and their ability to pay creditors and finance growth.\n\n> **Cash flow statement or balance sheet?**\n> \n> Look at the cash flow statement to understand a company\'s ability to pay its bills. Although the balance sheet may show healthy earnings at a specific point in time, the cash flow statement allows you to see whether the company is meeting its financial commitments, such as paying creditors or its employees.',
  },
)

export const CompanyDatasetSchema = t.Object(
  {
    accountingPlatformRef: t.Optional(
      t.Union([
        t.String({
          description: 'Identifier or reference for the company in the accounting platform.',
        }),
        t.Null(),
      ]),
    ),
    addresses: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            city: t.Optional(
              t.Union([t.String({ description: 'City of the customer address.' }), t.Null()]),
            ),
            country: t.Optional(
              t.Union([t.String({ description: 'Country of the customer address.' }), t.Null()]),
            ),
            line1: t.Optional(
              t.Union([t.String({ description: 'Line 1 of the customer address.' }), t.Null()]),
            ),
            line2: t.Optional(
              t.Union([t.String({ description: 'Line 2 of the customer address.' }), t.Null()]),
            ),
            postalCode: t.Optional(
              t.Union([t.String({ description: 'Postal code or zip code.' }), t.Null()]),
            ),
            region: t.Optional(
              t.Union([t.String({ description: 'Region of the customer address.' }), t.Null()]),
            ),
            type: t.Unknown(),
          }),
          { description: 'An array of Addresses.' },
        ),
        t.Null(),
      ]),
    ),
    baseCurrency: t.Optional(
      t.Union([
        t.String({
          description:
            'Currency set in the accounting platform of the linked company. Used by the currency rate.',
        }),
        t.Null(),
      ]),
    ),
    companyLegalName: t.Optional(
      t.Union([
        t.String({ description: 'Registered legal name of the linked company.' }),
        t.Null(),
      ]),
    ),
    companyName: t.Optional(
      t.Union([t.String({ description: 'Name of the linked company.' }), t.Null()]),
    ),
    createdDate: t.Optional(DateTimeSchema),
    financialYearStartDate: t.Optional(DateTimeSchema),
    ledgerLockDate: t.Optional(DateTimeSchema),
    phoneNumbers: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              number: t.Union([
                t.String({
                  examples: ['+44 25691 154789', '(877) 492-8687', '01224 658 999'],
                  description: 'A phone number.',
                }),
                t.Null(),
              ]),
              type: t.Unknown(),
            },
            { title: 'Phone' },
          ),
          { description: 'An array of phone numbers.' },
        ),
        t.Null(),
      ]),
    ),
    registrationNumber: t.Optional(
      t.Union([
        t.String({
          description:
            'Registration number given to the linked company by the companies authority in the country of origin. In the UK this is Companies House.',
        }),
        t.Null(),
      ]),
    ),
    sourceUrls: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description:
            'URL addresses for the accounting source.\n\nFor example, for Xero integrations two URLs are returned. These have many potential use cases, such as [deep linking](https://developer.xero.com/documentation/api-guides/deep-link-xero).',
        }),
        t.Null(),
      ]),
    ),
    taxNumber: t.Optional(t.Union([t.String({ description: 'Company tax number.' }), t.Null()])),
    webLinks: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['Website', 'Social', 'Unknown'], {
                  description: 'The type of the weblink.',
                  default: undefined,
                }),
              ),
              url: t.Optional(
                t.String({ format: 'url', description: 'The full URL for the weblink.' }),
              ),
            },
            {
              examples: [{ type: 'Website', url: 'https://codat.io' }],
              title: 'Weblink',
              description: 'Weblink associated with the company.',
            },
          ),
          { description: 'An array of weblinks.' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    examples: [
      {
        accountingPlatformRef: '4444e827-401b-4925-92cb-d79086bf3b6b',
        addresses: [
          {
            city: 'London',
            country: 'United Kingdom',
            line1: 'Warner House',
            line2: "98 Theobald's Road",
            postalcode: 'WC1X 8WB',
            region: '',
            type: 'Billing',
          },
          {
            city: 'San Pablo',
            country: '',
            line1: '123 Sierra Way',
            line2: '',
            postalCode: '87999',
            region: 'CA',
            type: 'Unknown',
          },
        ],
        baseCurrency: 'USD',
        companyLegalName: 'ACME Corporation Ltd.',
        companyName: 'ACME Corporation',
        createdDate: '2020-02-03T16:42:02Z',
        financialYearStartDate: '2019-04-01T00:00:00Z',
        ledgerLockDate: '2019-03-04T12:08:01.881Z',
        phoneNumbers: [{ number: '010 1234 5678', type: 'Landline' }],
        registrationNumber: '1234567890',
        sourceUrls: {
          url1: 'https://go.xero.com/organisationlogin/default.aspx?shortcode=!rxs0Q',
          url2: 'https://reporting.xero.com/!rxs0Q',
        },
        taxNumber: 'GB 123456789',
        webLinks: [{ type: 'Website', url: 'https://www.wbsl.com/' }],
      },
    ],
    title: 'Company information',
    description:
      '> View the coverage for company info in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=cashFlowStatement" target="_blank">Data coverage explorer</a>.\n\nCompany info provides standard details about a linked company such as their address, phone number, and company registration.\n\n> **Company information or companies?**\n> \n> Company information is standard information that is held in the accounting platform about a company. `Companies` is an endpoint that lists businesses in the Codat system that have linked and shared their data sources.',
  },
)

export const DataTypeSchema = t.UnionEnum(
  [
    'accountTransactions',
    'balanceSheet',
    'bankAccounts',
    'bankTransactions',
    'billCreditNotes',
    'billPayments',
    'bills',
    'cashFlowStatement',
    'chartOfAccounts',
    'company',
    'creditNotes',
    'customers',
    'directCosts',
    'directIncomes',
    'invoices',
    'items',
    'journalEntries',
    'journals',
    'paymentMethods',
    'payments',
    'profitAndLoss',
    'purchaseOrders',
    'salesOrders',
    'suppliers',
    'taxRates',
    'trackingCategories',
    'transfers',
    'banking-accountBalances',
    'banking-accounts',
    'banking-transactionCategories',
    'banking-transactions',
    'commerce-companyInfo',
    'commerce-customers',
    'commerce-disputes',
    'commerce-locations',
    'commerce-orders',
    'commerce-paymentMethods',
    'commerce-payments',
    'commerce-productCategories',
    'commerce-products',
    'commerce-taxComponents',
    'commerce-transactions',
  ],
  { examples: ['invoices'], description: 'Available Data types', default: undefined },
)

export const PushOperationSummarySchema = t.Object({
  changes: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  companyId: t.Unknown(),
  completedOnUtc: t.Optional(DateTimeSchema),
  dataConnectionKey: t.Unknown(),
  dataType: t.Optional(DataTypeSchema),
  errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
  pushOperationKey: t.String({
    format: 'uuid',
    description:
      'A unique identifier generated by Codat to represent this single push operation. This identifier can be used to track the status of the push, and should be persisted.',
  }),
  requestedOnUtc: DateTimeSchema,
  status: t.Unknown(),
  statusCode: t.Integer({ maximum: 9007199254740991 }),
  timeoutInMinutes: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  timeoutInSeconds: t.Optional(
    t.Union([
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
      t.Null(),
    ]),
  ),
  validation: t.Optional(t.Unknown()),
})

export const CreateAccountResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(AccountSchema) }),
  PushOperationSummarySchema,
])

export const CreateBankAccountResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(AccountSchema) }),
  PushOperationSummarySchema,
])

export const CreateBankTransactionsResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BankTransactionsSchema) }),
  PushOperationSummarySchema,
])

export const CreateBillCreditNoteResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BillCreditNoteSchema) }),
  PushOperationSummarySchema,
])

export const CreateBillPaymentResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BillPaymentSchema) }),
  PushOperationSummarySchema,
])

export const CreateBillResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BillSchema) }),
  PushOperationSummarySchema,
])

export const CreditNoteSchema = t.Intersect(
  [
    t.Object({
      additionalTaxAmount: t.Optional(t.Number()),
      additionalTaxPercentage: t.Optional(t.Number()),
      allocatedOnDate: t.Optional(DateTimeSchema),
      creditNoteNumber: t.Optional(
        t.Union([t.String({ description: 'Friendly reference for the credit note.' }), t.Null()]),
      ),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      customerRef: t.Optional(t.Unknown()),
      discountPercentage: t.Optional(
        t.Number({
          description: 'Percentage rate (from 0 to 100) of discounts applied to the credit note.',
        }),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the credit note, unique to the company in the accounting platform.',
        }),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({
            description:
              'Any additional information about the credit note. Where possible, Codat links to a data field in the accounting platform that is publicly available. This means that the contents of the note field are included when a credit note is emailed from the accounting platform to the customer.',
          }),
          t.Null(),
        ]),
      ),
      paymentAllocations: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { description: 'An array of payment allocations.' }),
          t.Null(),
        ]),
      ),
      remainingCredit: t.Optional(
        t.Number({ description: 'Unused balance of totalAmount originally raised.' }),
      ),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Number({
          description: 'Value of the credit note, including discounts and excluding tax.',
        }),
      ),
      supplementalData: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          description:
            "Total amount of credit that has been applied to the customer's accounts receivable",
        }),
      ),
      totalDiscount: t.Optional(
        t.Number({ description: 'Any discounts applied to the credit note amount.' }),
      ),
      totalTaxAmount: t.Optional(
        t.Number({ description: 'Any tax applied to the credit note amount.' }),
      ),
      withholdingTax: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      [
        {
          allocatedOnDate: null,
          creditNoteNumber: '5239277',
          currency: 'USD',
          currencyRate: null,
          customerRef: {
            companyName: 'Tool Hire Company',
            id: 'b5511228-b9ef-4713-91b1-ad2cf60eadb1',
          },
          discountPercentage: 0,
          id: '0316bd24-8a01-4a3a-a0e5-a73f14ebcbec',
          issueDate: '2018-03-28T21:28:58.249Z',
          lineItems: [
            {
              accountRef: { id: '3f267b10-757d-44c0-bef9-20f70cc8fbe3', name: null },
              description: 'Anvil10000Lb',
              discountAmount: 0,
              discountPercentage: null,
              itemRef: { id: '1', name: null },
              quantity: 10,
              subTotal: 500,
              taxAmount: 50,
              taxRateRef: { id: '6c88aff3-7cb9-4980-a3d3-443e72e02498', name: null },
              totalAmount: 550,
              unitAmount: 50,
            },
          ],
          modifiedDate: null,
          note: 'More information available on request.',
          paymentAllocations: [],
          remainingCredit: 550,
          sourceModifiedDate: null,
          status: 'Submitted',
          subTotal: 0,
          totalAmount: 550,
          totalDiscount: 0,
          totalTaxAmount: 0,
        },
      ],
    ],
    title: 'CreditNote',
    description:
      '> View the coverage for credit notes in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=creditNotes" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nThink of a credit note as a voucher issued to a customer. It is a reduction that can be applied against one or multiple invoices. A credit note can either reduce the amount owed or cancel out an invoice entirely.\n\nIn the Codat system a credit note is issued to a [customer\'s](https://docs.codat.io/accounting-api#/schemas/Customer) accounts receivable. \n\nIt contains details of:\n* The amount of credit remaining and its status.\n* Payment allocations against the payments type, in this case an invoice.\n* Which customers the credit notes have been issued to.',
  },
)

export const CreateCreditNoteResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(CreditNoteSchema) }),
  PushOperationSummarySchema,
])

export const CustomerSchema = t.Intersect(
  [
    t.Object({
      addresses: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of Addresses.' }), t.Null()]),
      ),
      contactName: t.Optional(
        t.Union([
          t.String({ description: 'Name of the main contact for the identified customer.' }),
          t.Null(),
        ]),
      ),
      contacts: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of Contacts.' }), t.Null()]),
      ),
      customerName: t.Optional(
        t.Union([
          t.String({
            description:
              'Name of the customer as recorded in the accounting system, typically the company name.',
          }),
          t.Null(),
        ]),
      ),
      defaultCurrency: t.Optional(t.Unknown()),
      emailAddress: t.Optional(
        t.Union([
          t.String({ description: 'Email address the customer can be contacted by.' }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the customer, unique to the company in the accounting platform.',
        }),
      ),
      metadata: t.Optional(MetadataSchema),
      phone: t.Optional(
        t.Union([
          t.String({ description: 'Phone number the customer can be contacted by.' }),
          t.Null(),
        ]),
      ),
      registrationNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Company number. In the UK, this is typically the Companies House company registration number.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      supplementalData: t.Optional(t.Unknown()),
      taxNumber: t.Optional(t.Union([t.String({ description: 'Company tax number.' }), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Customer',
    description:
      '> View the coverage for customers in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=customers" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA customer is a person or organisation that buys goods or services. From the Customers endpoints, you can retrieve a [list of all the customers of a company](https://api.codat.io/swagger/index.html#/Customers/get_companies__companyId__data_customers).\n\nCustomers\' data links to accounts receivable [invoices](https://docs.codat.io/accounting-api#/schemas/Invoice).\n',
  },
)

export const CreateCustomerResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(CustomerSchema) }),
  PushOperationSummarySchema,
])

export const DirectCostSchema = t.Intersect(
  [
    t.Object({
      contactRef: t.Optional(t.Unknown()),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      id: t.Optional(
        t.String({ description: 'Identifier of the direct cost, unique for the company.' }),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(t.Array(t.Unknown(), { description: 'An array of line items.' })),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([t.String({ description: 'A note attached to the direct cost.' }), t.Null()]),
      ),
      paymentAllocations: t.Optional(
        t.Array(t.Unknown(), { description: 'An array of payment allocations.' }),
      ),
      reference: t.Optional(
        t.Union([
          t.String({ description: 'User-friendly reference for the direct cost.' }),
          t.Null(),
        ]),
      ),
      subTotal: t.Optional(
        t.Number({ description: 'The total amount of the direct costs, excluding any taxes.' }),
      ),
      supplementalData: t.Optional(t.Unknown()),
      taxAmount: t.Optional(
        t.Number({ description: 'The total amount of tax on the direct costs.' }),
      ),
      totalAmount: t.Optional(
        t.Number({ description: 'The amount of the direct costs, inclusive of tax.' }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Direct cost',
    description:
      '> **Language tip:** Direct costs may also be referred to as **Spend transactions**, **Spend money transactions**, or **Payments** in various accounting platforms.\n\n> View the coverage for direct costs in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directCosts" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nDirect costs include:\n  * Purchasing an item and paying it off at the point of the purchase\n  * Receiving cash from a refunded item if the refund is made by the supplier\n  * Withdrawing money from a bank account \n  * Writing a cheque\n\nDirect costs is a child data type of [account transactions](https://docs.codat.io/accounting-api#/schemas/AccountTransaction).',
  },
)

export const CreateDirectCostResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(DirectCostSchema) }),
  PushOperationSummarySchema,
])

export const DirectIncomeSchema = t.Intersect(
  [
    t.Object({
      contactRef: t.Optional(t.Unknown()),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      id: t.Optional(
        t.String({ description: 'Identifier of the direct income, unique for the company.' }),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(t.Array(t.Unknown(), { description: 'An array of line items.' })),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(t.Union([t.String(), t.Null()])),
      paymentAllocations: t.Optional(t.Array(t.Unknown())),
      reference: t.Optional(
        t.Union([
          t.String({ description: 'User-friendly reference for the direct income.' }),
          t.Null(),
        ]),
      ),
      subTotal: t.Optional(
        t.Number({ description: 'The total amount of the direct incomes, excluding any taxes.' }),
      ),
      supplementalData: t.Optional(t.Unknown()),
      taxAmount: t.Optional(
        t.Number({ description: 'The total amount of tax on the direct incomes.' }),
      ),
      totalAmount: t.Optional(
        t.Number({ description: 'The amount of the direct incomes, inclusive of tax.' }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Direct income',
    description:
      '> **Language tip:**  Direct incomes may also be referred to as **Receive transactions**, **Receive money transactions**, **Sales receipts**, or **Cash sales** in various accounting platforms.\n\n> View the coverage for direct incomes in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directIncomes" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nDirect incomes include: \n\n- Selling an item directly to a contact, and receiving payment at the point of the sale.\n- Refunding an item in cash to a contact.\n- Depositing money into a bank account.\n\nDirect incomes is a child data type of [account transactions](https://docs.codat.io/accounting-api#/schemas/AccountTransaction).\n',
  },
)

export const CreateDirectIncomeResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(DirectIncomeSchema) }),
  PushOperationSummarySchema,
])

export const InvoiceSchema = t.Intersect(
  [
    t.Object({
      additionalTaxAmount: t.Optional(t.Number()),
      additionalTaxPercentage: t.Optional(t.Number()),
      amountDue: t.Optional(t.Number({ description: 'Amount outstanding on the invoice.' })),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      customerRef: t.Optional(t.Unknown()),
      discountPercentage: t.Optional(
        t.Union([
          t.Number({
            description:
              'Percentage rate (from 0 to 100) of discounts applied to the invoice. For example: A 5% discount will return a value of `5`, not `0.05`.',
          }),
          t.Null(),
        ]),
      ),
      dueDate: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the invoice, unique to the company in the accounting platform.',
        }),
      ),
      invoiceNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Friendly reference for the invoice. If available, this appears in the file name of invoice attachments.',
          }),
          t.Null(),
        ]),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of line items.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({
            description:
              'Any additional information about the invoice. Where possible, Codat links to a data field in the accounting platform that is publicly available. This means that the contents of the note field are included when an invoice is emailed from the accounting platform to the customer.',
          }),
          t.Null(),
        ]),
      ),
      paidOnDate: t.Optional(DateTimeSchema),
      paymentAllocations: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { description: 'An array of payment allocations.' }),
          t.Null(),
        ]),
      ),
      salesOrderRefs: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'List of references to related Sales orders.' }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Union([
          t.Number({ description: 'Total amount of the invoice excluding any taxes.' }),
          t.Null(),
        ]),
      ),
      supplementalData: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({ description: 'Amount of the invoice, inclusive of tax.' }),
      ),
      totalDiscount: t.Optional(
        t.Union([
          t.Number({ description: 'Numerical value of discounts applied to the invoice.' }),
          t.Null(),
        ]),
      ),
      totalTaxAmount: t.Optional(t.Number({ description: 'Amount of tax on the invoice.' })),
      withholdingTax: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Invoice',
    description:
      '> View the coverage for invoices in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nAn invoice is an itemized record of goods sold or services provided to a [customer](https://docs.codat.io/accounting-api#/schemas/Customer).\n\nIn Codat, an invoice contains details of:\n\n- The timeline of the invoice—when it was raised, marked as paid, last edited, and so on.\n- How much the invoice is for, what portion of the invoice is tax or discounts, and what currency the amounts are represented in. \n- Who the invoice has been raised to; the _customer_.\n- The breakdown of what the invoice is for; the _line items_.\n- Any [payments](https://docs.codat.io/accounting-api#/schemas/Payment) assigned to the invoice; the _payment allocations_.\n\n> **Invoices or bills?**  \n>\n> In Codat, invoices represent accounts receivable only. For accounts payable invoices, see [Bills](https://docs.codat.io/accounting-api#/schemas/Bill).\n\n> **Invoice PDF downloads**  \n>\n> You can <a className="external" href="https://docs.codat.io/accounting-api#/operations/get-invoice-pdf" target="_blank">download a PDF version</a> of an invoice for supported integrations.\n> \n> The filename will be invoice-{number}.pdf.\n\n> **Referencing an invoice in Sage 50 and ClearBooks**\n>\n> In Sage 50 and ClearBooks, you may prefer to use the **invoiceNumber** to identify an invoice rather than the invoice **id**. Each time a draft invoice is submitted or printed, the draft **id** becomes void and a submitted invoice with a new **id** exists in its place. In both platforms, the **invoiceNumber** should remain the same.',
  },
)

export const CreateInvoiceResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(InvoiceSchema) }),
  PushOperationSummarySchema,
])

export const ItemSchema = t.Intersect(
  [
    t.Object({
      billItem: t.Optional(t.Unknown()),
      code: t.Optional(
        t.Union([t.String({ description: 'Friendly reference for the item.' }), t.Null()]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the item that is unique to a company in the accounting platform.',
        }),
      ),
      invoiceItem: t.Optional(t.Unknown()),
      isBillItem: t.Optional(
        t.Boolean({ description: 'Whether you can use this item for bills.' }),
      ),
      isInvoiceItem: t.Optional(
        t.Boolean({ description: 'Whether you can use this item for invoices.' }),
      ),
      itemStatus: t.Optional(t.Unknown()),
      metadata: t.Optional(MetadataSchema),
      name: t.Optional(
        t.Union([
          t.String({ description: 'Name of the item in the accounting platform.' }),
          t.Null(),
        ]),
      ),
      type: t.Optional(t.Unknown()),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Item',
    description:
      '> View the coverage for items in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=items" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\n**Items** allow your customers to save and track details of the products and services that they buy and sell.\n',
  },
)

export const CreateItemResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(ItemSchema) }),
  PushOperationSummarySchema,
])

export const JournalEntrySchema = t.Intersect(
  [
    t.Object({
      createdOn: t.Optional(DateTimeSchema),
      description: t.Optional(
        t.Union([
          t.String({ description: 'Optional description of the journal entry.' }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Unique identifier of the journal entry for the company in the accounting platform.',
        }),
      ),
      journalLines: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of journal lines.' }), t.Null()]),
      ),
      journalRef: t.Optional(t.Unknown()),
      metadata: t.Optional(MetadataSchema),
      postedOn: t.Optional(DateTimeSchema),
      recordRef: t.Optional(t.Unknown()),
      supplementalData: t.Optional(t.Unknown()),
      updatedOn: t.Optional(DateTimeSchema),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Journal entry',
    description:
      '> **Language tip:** For the top-level record of a company\'s financial transactions, refer to the [Journals](https://docs.codat.io/accounting-api#/schemas/Journal) data type\n\n> View the coverage for journal entries in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journalEntries" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA journal entry report shows the entries made in a company\'s general ledger, or [accounts](https://docs.codat.io/accounting-api#/schemas/Account), when transactions are approved. The journal line items for each journal entry should balance.\n\nA journal entry line item is a single transaction line on the journal entry. For example: \n\n- When a journal entry is recording a receipt of cash, the credit to accounts receivable and the debit to cash are separate line items. \n- When a company needs to recognise revenue from an annual contract on a monthly basis, on receipt of cash for month one, they make a debit to deferred income and a credit to revenue.\n\nIn Codat a journal entry contains details of:\n\n- The date on which the entry was created and posted.\n- Itemised lines, including amounts and currency.\n- A reference to the associated accounts.\n- A reference to the underlying record. For example, the invoice, bill, or other data type that triggered the posting of the journal entry to the general ledger. \n\n> **Pushing journal entries**  \n> Codat only supports journal entries in the base currency of the company that are pushed into accounts denominated in the same base currency.',
  },
)

export const CreateJournalEntryResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(JournalEntrySchema) }),
  PushOperationSummarySchema,
])

export const PaymentSchema = t.Intersect(
  [
    t.Object({
      accountRef: t.Optional(t.Unknown()),
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      customerRef: t.Optional(t.Unknown()),
      date: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the payment, unique to the company in the accounting platform.',
        }),
      ),
      lines: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of payment lines.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({ description: 'Any additional information associated with the payment.' }),
          t.Null(),
        ]),
      ),
      paymentMethodRef: t.Optional(t.Unknown()),
      reference: t.Optional(
        t.Union([t.String({ description: 'Friendly reference for the payment.' }), t.Null()]),
      ),
      supplementalData: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          description:
            "Amount of the payment in the payment currency. This value should never change and represents the amount of money paid into the customer's account.",
        }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Payment',
    description:
      '> **Payments or bill payments?**  \n> \n>  In Codat, payments represent accounts receivable only. For accounts payable, see [bill payments](https://docs.codat.io/accounting-api#/schemas/BillPayment). These include [bills](https://docs.codat.io/accounting-api#/schemas/Bill) and credit notes against bills.\n\n> View the coverage for payments in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=payments" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nPayments include all accounts receivable transaction data. This includes [invoices](https://docs.codat.io/accounting-api#/schemas/Invoice) and [credit notes](https://docs.codat.io/accounting-api#/schemas/CreditNote).\n\nA payment in Codat usually represents an allocation of money within any customer accounts receivable account. This includes, but is not strictly limited to: \n\n- A payment made against an invoice, like a credit card, cheque, or cash payment.\n- An allocation of a customer\'s credit note, either to an invoice or maybe a refund.\n- A payment made directly to that accounts receivable account. This might be an overpayment or a prepayment. It might also be the refund of a payment made directly to an accounts receivable account.\n\nDepending on the payments allowed by the underlying accounting package, some payment types may be combined. Please see the example for more details.\n\nIn Codat, a payment contains details of:\n\n- When the payment was recorded in the accounting system.\n- How much it is for and in what currency that amount is in.\n- Who the payment was _paid by_ – the _customer_.\n- The payment method used.\n- The breakdown of the types of payments – the _line items_.\n\nPayments is a child data type of [account transactions](https://docs.codat.io/accounting-api#/schemas/AccountTransaction).\n\n## Payment types\n\n## Payment of an invoice\n\nA payment paying a single invoice has one entry in its `lines` array. This **line** has the following properties:\n\n- An _amount_ that indicates the amount of the invoice that was paid. This is always positive.\n- A **links** array containing one element with the following properties:\n  - A **type** that indicates the type of **link**, in this case an `Invoice`.\n  - An **id** that contains the ID of the invoice that was paid.\n  - An **amount** for the link. The sum of the **line.amount** and the **links.amount** must equal `0`.\n\nThe **amount** field on the **line** equals the **totalAmount** on the payment.\n\n## Payment of multiple invoices\n\nA single payment can pay multiple invoices. This can be represented in one of two formats depending on how the customer keeps their books:\n\n- The payment has multiple entries in its **lines** array, one for each invoice that is paid. Each line follows the example and rules described in [Payment of an invoice](#payment-of-an-invoice).\n- The payment has a line with multiple links to each invoice. This occurs when the proportion of the original payment allocated to each invoice is not available.\n\nEach **line** has the same properties as those described in [Payment of an invoice](#payment-of-an-invoice), with the **amount** indicating how much of the payment was allocated to the invoice. The sum of line amounts equals the **totalAmount** on the payment.\n\n## Payments and refunds on account\n\nA payment on account, that is a payment that doesn’t pay a specific invoice, has one entry in its lines array. The **line** has the following properties:\n\n- A **totalAmount** that indicates the amount paid by a customer or refunded to them by a company. A payment to the customer is always negative. A refund is always positive.\n- A **links** array containing one element with the following properties:\n- A **type** that indicates the type of link. For a payment this is `PaymentOnAccount`. For a refund this is `Refund`.\n- The **id** containing the ID of the customer.\n- The **amount** for the link is `0` – the **totalAmount** _or_ the amount of the payment or refund.\n\nIt is possible to have a payment that is part _on account_ and part _allocated_ to an invoice. Each line should follow the examples above.\n\n## Using a credit note to pay an invoice\n\nThe payment of an invoice using a credit note has one entry in its **lines** array. This **line** has the following properties:\n\n- An **amount** that indicates the amount of money moved, which in this case is `0`, as the credit note and invoice allocation must balance each other.\n- A **links** array containing two elements:\n  - The first **link** has:\n    - A **type** that indicates the type of **link**, in this case an `Invoice`.\n    - An **id** that contains the ID of the invoice that was paid.\n  - The second **link** has:\n    - A **type** that indicates the type of **link**, in this case a `CreditNote`.\n    - An **id** that contains the ID of the credit note used by this payment.\n\nThe **amount** field on the **line** equals the **totalAmount** on the payment.\n\n## Refunding a credit note\n\nA payment refunding a credit note has one entry in its **lines** array. This **line** has the following properties:\n\n- An **amount** that indicates the amount of the credit note that was refunded. This is always negative for a refund.\n- A **links** array that contains one element with the following properties:\n  - A **type** that indicates the type of **link**, in this case a `CreditNote`.\n  - An **id** that contains the ID of the credit note that was refunded.\n\nThe **totalAmount** field on the payment equals the **amount** field of the **line**. These are both negative, as this is money leaving accounts receivable.\n\n## Refunding a payment\n\nIf a payment is refunded, for example, if a customer overpaid an invoice and the overpayment is returned to the customer, there are two payment records: \n\n- One for the incoming over payment.\n- Another for the outgoing refund.\n\nThe payment issuing the refund has a negative **totalAmount**. This payment also has one entry in its lines array with the following properties:\n\n- An **amount** that indicates the amount that was refunded. This is always negative.\n- A **links** array that contains one element with the following properties:\n  - A **type** that indicates the type of **link**, in this case a `Payment`.\n  - An **id** that contains the ID of the payment that was refunded.\n\nThe **amount** field on the **line** equals the **totalAmount** on the payment and is negative, as this is money leaving accounts receivable.\n\nThe payment that was refunded has a line where the **amount** is positive and the type of the link is `Refund`. This payment may have several entries in its **lines** array if it was used to partly pay an invoice. \n\nFor example: A £1,050 payment on a £1,000 invoice with a refund of £50 has two lines: \n\n- One for £1,000 linked to the invoice that was paid.\n- Another for £50 linked to the payment that refunded the overpayment with a** type** of `Refund` and an ID that corresponds to the payment.\n\nThe **line** linked to the payment has the following properties:\n\n- An **amount** that indicates the amount that was refunded. This is positive as its money that was added to accounts receivable. It\'s balanced out by the negative amount of the refund.\n- A **links** array containing one element with the following properties:\n  - A **type** that indicates the type of **link**, in this case a `Refund`.\n  - An **id** that contains the ID of the payment that refunded this line.\n\n> **Support for linked payments**\n> \n> Not all accounting packages support linking payments in this way. In some platforms, you may see a payment on account and a refund on account.\n\n## Foreign currencies\n\nThere are two types of currency rate that are included in the payments data type: \n\nPayment currency rate: \n\n- Base currency of the accounts receivable account.\n- Foreign currency of the payment.\n\nPayment line link currency rate: \n\n- Base currency of the item the link represents.\n- Foreign currency of the payment.\n\nThese two rates allow the calculation of currency loss or gain for any of the transactions affected by the payment lines. The second rate is used when a payment is applied to an item in a currency that doesn\'t match either:\n\n- The base currency for the accounts receivable account. \n- The currency of the item.\n\n```json title="Currency rate example"\n{\n    "id": "123",\n    "note": ""\n    "totalAmount": 99.99,\n    "currency": "GBP",\n    "lines": [\n        {\n            "amount": 99.99,\n            "links": [\n                {\n                    "type": "Invoice",\n                    "id": "178",\n                    "amount": -50,\n                    "currencyRate":  1.9998,\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n## Example data\n\n> **Object properties**\n> \n> For the sake of brevity, the examples here may omit properties from objects. For the full object definition, see [Payments](https://api.codat.io/swagger/index.html#/Payments).\n\n## Simple examples\n\n```json title="Payment for invoice"\n{\n    "totalAmount": 1000,\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Allocation of credit note"\n{\n    "totalAmount": 0,\n    "lines": [\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Payment of invoice and payment on account"\n{\n    "totalAmount": 2000,\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "PaymentOnAccount",\n                    "id" : "y",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Refund of credit note"\n{\n    "totalAmount": -1000,\n    "lines": [\n        {\n            "amount" : -1000,\n            "links" : [\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Refund on accounts receivable account"\n{\n    "totalAmount": -1000,\n    "lines": [\n        {\n            "amount" : -1000,\n            "links" : [\n                {\n                    "type" : "PaymentOnAccount",\n                    "id" : "y",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Linked refund on accounts receivable account"\n{\n    "id" : "payment-001",\n    "totalAmount": 1000,\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Refund",\n                    "id" : "refund-001",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n{\n    "id" : "refund-001",\n    "totalAmount": -1000,\n    "lines": [\n        {\n            "amount" : -1000,\n            "links" : [\n                {\n                    "type" : "Payment",\n                    "id" : "payment-001",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Using a credit note and cash to pay an invoice"\n{\n    "totalAmount": 250,\n    "lines": [\n        {\n            "amount": 0,\n            "links": [\n                {\n                    "type": "Invoice",\n                    "id": "x",\n                    "amount": -750\n                }, \n                {\n                    "type": "CreditNote",\n                    "id": "y",\n                    "amount": 750\n                }\n            ]\n        },\n        {\n            "amount": 250,\n            "links": [\n                {\n                    "type": "Invoice",\n                    "id": "x",\n                    "amount": -250\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n## Complex examples\n\n```json title="Use two credit notes and 1000 in to "bank" (cash, cheque etc.) to pay invoice"\n{\n    "totalAmount": 1000,\n    "lines": [\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                }\n            ]\n        },\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "z",\n                    "amount" : 1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Pay an invoice with two credit notes and cash, with 1000 left \'on account\'"\n{\n    "totalAmount": 2000,\n    "lines": [\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                }\n            ]\n        },\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "z",\n                    "amount" : 1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "PaymentOnAccount",\n                    "id" : "customer-001",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Two credit notes pay two invoices with no allocation amount specified"\n{\n    "totalAmount": 0,\n    "lines": [\n        {\n            "amount" : 0,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "w",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "z",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Two credit notes and cash pay three invoices with no allocation amount specified, and refund cash"\n{\n    "totalAmount": 2000,\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "w",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "Invoice",\n                    "id" : "x",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "Invoice",\n                    "id" : "u",\n                    "amount" : -1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "y",\n                    "amount" : 1000\n                },\n                {\n                    "type" : "CreditNote",\n                    "id" : "z",\n                    "amount" : 1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Refund",\n                    "id" : "refund-001",\n                    "amount" : -1000\n                }\n            ]\n        }\n    ]\n}\n{\n    "id" : "refund-001",\n    "totalAmount": -1000,\n    "lines": [\n        {\n            "amount" : -1000,\n            "links" : [\n                {\n                    "type" : "Payment",\n                    "id" : "payment-001",\n                    "amount" : 1000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\nIn this example, a payment on account is used to pay the same invoice in January and again in February.\n\n```json title="January"\n{\n    "id": "001",\n    "totalAmount": 5000,\n    "date" : "1901-01-01",\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "Invoice-x",\n                    "amount" : -1000\n                }\n            ]\n        },\n        {\n            "amount" : 4000,\n            "links" : [\n                {\n                    "type" : "PaymentOnAccount",\n                    "id" : "PaymentOnAccount-y",\n                    "amount" : -4000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="February"\n{\n    "id": "001",\n    "totalAmount": 5000,\n    "date" : "1901-02-01",\n    "lines": [\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "Invoice-x",\n                    "amount" : -1000\n                }\n            ]\n        },\n        {\n            "amount" : 1000,\n            "links" : [\n                {\n                    "type" : "Invoice",\n                    "id" : "Invoice-y",\n                    "amount" : -1000\n                }\n            ]\n        },\n        {\n            "amount" : 3000,\n            "links" : [\n                {\n                    "type" : "PaymentOnAccount",\n                    "id" : "PaymentOnAccount-y",\n                    "amount" : -3000\n                }\n            ]\n        }\n    ]\n}\n```\n\n\n\n```json title="Two credit notes and some cash pay two invoices with no allocations specified"\n{\n    "totalAmount": 500,\n    "lines": [\n        {\n            "amount": 500,\n            "links": [{\n                    "type": "Invoice",\n                    "id": "a",\n                    "amount": -1000\n                }, {\n                    "type": "Invoice",\n                    "id": "b",\n                    "amount": -1000\n                }, {\n                    "type": "CreditNote",\n                    "id": "y",\n                    "amount": 750\n                },{\n                    "type": "CreditNote",\n                    "id": "z",\n                    "amount": 750\n                }\n            ]\n        }\n    ]\n}\n```',
  },
)

export const CreatePaymentResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(PaymentSchema) }),
  PushOperationSummarySchema,
])

export const PurchaseOrderSchema = t.Intersect(
  [
    t.Object({
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      deliveryDate: t.Optional(DateTimeSchema),
      expectedDeliveryDate: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the purchase order, unique for the company in the accounting platform.',
        }),
      ),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'Array of line items.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({
            description: 'Any additional information associated with the purchase order.',
          }),
          t.Null(),
        ]),
      ),
      paymentDueDate: t.Optional(DateTimeSchema),
      purchaseOrderNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Friendly reference for the purchase order, commonly generated by the accounting platform.',
          }),
          t.Null(),
        ]),
      ),
      shipTo: t.Optional(t.Unknown()),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Number({
          description: 'Total amount of the purchase order, including discounts but excluding tax.',
        }),
      ),
      supplierRef: t.Optional(t.Unknown()),
      totalAmount: t.Optional(
        t.Number({
          description: 'Total amount of the purchase order, including discounts and tax.',
        }),
      ),
      totalDiscount: t.Optional(
        t.Number({ description: 'Total value of any discounts applied to the purchase order.' }),
      ),
      totalTaxAmount: t.Optional(
        t.Number({ description: '\t\nTotal amount of tax included in the purchase order.' }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        currency: 'GBP',
        currencyRate: 1,
        deliveryDate: '2021-02-02T00:00:00Z',
        expectedDeliveryDate: '2021-01-29T00:00:00Z',
        id: '7e2380af-b51f-4393-92d7-6ff0382da26c',
        issueDate: '2020-10-24T00:00:00Z',
        lineItems: [
          {
            accountRef: { id: '13931cbf-ea06-4d6e-9538-a8457fa66011', name: 'Cost of Goods Sold' },
            description: 'Electric Eye purchase',
            discountAmount: 0,
            discountPercentage: 0,
            itemRef: { id: '9409d23d-1011-432e-98a4-591fcd8d5404', name: 'ACME Electric Eye' },
            quantity: 9,
            subTotal: 1035,
            taxAmount: 103.5,
            taxRateRef: {
              id: '6c88aff3-7cb9-4980-a3d3-443e72e02498',
              name: 'ACME Sales Tax (10%)',
            },
            totalAmount: 1138.5,
            trackingCategoryRefs: [],
            unitAmount: 115,
          },
        ],
        modifiedDate: '2020-11-17T21:11:20Z',
        note: 'purchaseorder with 1 line items, totalling 1138.5',
        paymentDueDate: '2021-09-13T00:00:00Z',
        purchaseOrderNumber: '89443280',
        shipTo: {
          address: {
            city: 'Dallas',
            country: 'USA',
            line1: '1 Carolyns Circle',
            line2: '',
            postalCode: '511210',
            region: 'Texas',
            type: 'Billing',
          },
          contact: { email: 'sales@carltoninnov.com', name: 'Carlton Innovations', phone: '' },
        },
        sourceModifiedDate: '2020-10-25T06:37:33Z',
        status: 'Closed',
        subTotal: 1035,
        supplierRef: {
          id: '7ff6add1-b0e7-496f-b655-48e20c8fdb2e',
          supplierName: 'Carlton Innovations',
        },
        totalAmount: 1138.5,
        totalDiscount: 0,
        totalTaxAmount: 103.5,
      },
    ],
    title: 'Purchase order',
    description:
      '> View the coverage for purchase orders in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=purchaseOrders" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nPurchase orders represent a business\'s intent to purchase goods or services from a supplier and normally include information such as expected delivery dates and shipping details.  \n\nThis information can be used to provide visibility on a business\'s expected payables and to track a purchase through the full procurement process.',
  },
)

export const CreatePurchaseOrderResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  PushOperationSummarySchema,
])

export const SupplierSchema = t.Intersect(
  [
    t.Object({
      addresses: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of Addresses.' }), t.Null()]),
      ),
      contactName: t.Optional(
        t.Union([
          t.String({ description: 'Name of the main contact for the supplier.' }),
          t.Null(),
        ]),
      ),
      defaultCurrency: t.Optional(
        t.Union([
          t.String({
            description: "Default currency the supplier's transactional data is recorded in.",
          }),
          t.Null(),
        ]),
      ),
      emailAddress: t.Optional(
        t.Union([
          t.String({ description: 'Email address that the supplier may be contacted on.' }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the supplier, unique to the company in the accounting platform.',
        }),
      ),
      metadata: t.Optional(MetadataSchema),
      phone: t.Optional(
        t.Union([
          t.String({
            examples: ['+44 25691 154789', '(877) 492-8687', '01224 658 999'],
            description: 'Phone number that the supplier may be contacted on.',
          }),
          t.Null(),
        ]),
      ),
      registrationNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Company number of the supplier. In the UK, this is typically the company registration number issued by Companies House.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      supplementalData: t.Optional(t.Unknown()),
      supplierName: t.Optional(
        t.Union([
          t.String({
            description:
              'Name of the supplier as recorded in the accounting system, typically the company name.',
          }),
          t.Null(),
        ]),
      ),
      taxNumber: t.Optional(
        t.Union([t.String({ description: "Supplier's company tax number." }), t.Null()]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        addresses: [
          {
            city: 'Bakersfield',
            country: 'USA',
            line1: 'Unit 51',
            line2: 'Bakersfield Industrial Estate',
            postalcode: '93308',
            region: 'California',
            type: 'Billing',
          },
        ],
        contactName: "Kelly's Industrial Supplies",
        defaultCurrency: 'string',
        emailAddress: 'sales@kellysupplies.com',
        id: 'C520FFD4-F6F6-4FC2-A6D2-5D7088B2B14F',
        metadata: { isDeleted: true },
        modifiedDate: '2022-10-23T00:00:00Z',
        phone: '07999 999999',
        registrationNumber: 'string',
        sourceModifiedDate: '2022-10-23T00:00:00Z',
        status: 'Unknown',
        supplementalData: {
          content: {
            property1: { property1: null, property2: null },
            property2: { property1: null, property2: null },
          },
        },
        supplierName: "Kelly's Industrial Supplies",
        taxNumber: 'string',
      },
    ],
    title: 'Supplier',
    description:
      '> View the coverage for suppliers in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=suppliers" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nFrom the **Suppliers** endpoints, you can retrieve a list of [all the suppliers for a company](https://docs.codat.io/accounting-api#/operations/list-suppliers). Suppliers\' data links to accounts payable [bills](https://docs.codat.io/accounting-api#/schemas/Bill).',
  },
)

export const CreateSupplierResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(SupplierSchema) }),
  PushOperationSummarySchema,
])

export const TransferSchema = t.Intersect(
  [
    t.Object({
      contactRef: t.Optional(
        t.Object(
          { dataType: t.Optional(t.Union([t.String(), t.Null()])), id: t.String({ minLength: 1 }) },
          { description: 'The customer or supplier for the transfer, if available.' },
        ),
      ),
      date: t.Optional(DateTimeSchema),
      depositedRecordRefs: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      description: t.Optional(
        t.Union([t.String({ description: 'Description of the transfer.' }), t.Null()]),
      ),
      from: t.Optional(t.Unknown()),
      id: t.Optional(t.String({ description: 'Unique identifier for the transfer.' })),
      metadata: t.Optional(MetadataSchema),
      supplementalData: t.Optional(t.Unknown()),
      to: t.Optional(t.Unknown()),
      trackingCategoryRefs: t.Optional(
        t.Union([
          t.Array(t.Unknown(), {
            description:
              'Reference to the tracking categories this transfer is being tracked against.',
          }),
          t.Null(),
        ]),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Transfer',
    description:
      '> View the coverage for transfers in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=transfers" target="_blank">Data coverage explorer</a>.\n\nA transfer records the movement of money between two bank accounts, or between a bank account and a nominal account. It is a child data type of [account transactions](https://docs.codat.io/accounting-api#/schemas/AccountTransaction).',
  },
)

export const CreateTransferResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(TransferSchema) }),
  PushOperationSummarySchema,
])

export const CreditNotesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(CreditNoteSchema)) }),
  PagingInfoSchema,
])

export const CustomersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(CustomerSchema)) }),
  PagingInfoSchema,
])

export const DatasetSchema = t.Object(
  {
    companyId: t.String({ format: 'uuid' }),
    completed: t.Optional(DateTimeSchema),
    connectionId: t.String({ format: 'uuid' }),
    dataType: t.Optional(t.Union([t.String(), t.Null()])),
    datasetLogsUrl: t.Optional(t.Union([t.String(), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.String({ format: 'uuid' }),
    isCompleted: t.Boolean(),
    isErrored: t.Boolean(),
    progress: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    requested: DateTimeSchema,
    status: t.UnionEnum(
      [
        'Initial',
        'Queued',
        'Fetching',
        'MapQueued',
        'Mapping',
        'Complete',
        'FetchError',
        'MapError',
        'InternalError',
        'ProcessingQueued',
        'Processing',
        'ProcessingError',
        'ValidationQueued',
        'Validating',
        'ValidationError',
        'AuthError',
        'Cancelled',
        'NotSupported',
        'RateLimitError',
        'PermissionsError',
        'PrerequisiteNotMet',
      ],
      { default: undefined },
    ),
    validationInformationUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { title: '' },
)

export const DirectCostsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(DirectCostSchema)) }),
  PagingInfoSchema,
])

export const DirectIncomesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(DirectIncomeSchema)) }),
  PagingInfoSchema,
])

export const InvoicesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(InvoiceSchema)) }),
  PagingInfoSchema,
])

export const ItemsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(ItemSchema)) }),
  PagingInfoSchema,
])

export const JournalSchema = t.Intersect(
  [
    t.Object({
      createdOn: t.Optional(DateTimeSchema),
      hasChildren: t.Optional(
        t.Boolean({
          description:
            'If the journal has child journals, this value is true. If it doesn’t, it is false.',
        }),
      ),
      id: t.Optional(t.String({ description: 'Journal ID.' })),
      journalCode: t.Optional(
        t.Union([t.String({ description: 'Native journal number or code.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      name: t.Optional(
        t.Union([
          t.String({
            description:
              'Journal name.\nThe maximum length for a journal name is 256 characters. All characters above that number will be truncated.',
          }),
          t.Null(),
        ]),
      ),
      parentId: t.Optional(
        t.Union([
          t.String({
            description:
              'Parent journal ID.\nIf the journal is a parent journal, this value is not present.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      type: t.Optional(t.Union([t.String({ description: 'The type of the journal.' }), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Journal',
    description:
      '> **Language tip:** For line items, or individual transactions, of a company\'s financial documents, refer to the [Journal entries](https://docs.codat.io/accounting-api#/schemas/JournalEntry) data type\n\n> View the coverage for journals in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journals" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nIn accounting software, journals are used to record all the financial transactions of a company. Each transaction in a journal is represented by a separate [journal entry](https://docs.codat.io/accounting-api#/schemas/JournalEntry). These entries are used to create the general ledger, which is then used to create the financial statements of a business.\n\nWhen a company records all their transactions in a single journal, it can become large and difficult to maintain and track. This is why large companies often use multiple journals (also known as subjournals) to categorize and manage journal entries.\n\nSuch journals can be divided into two categories:\n\n- Special journals: journals used to record specific types of transactions; for example, a purchases journal, a sales journal, or a cash management journal.\n- General journals: journals used to record transactions that fall outside the scope of the special journals.\n\nMultiple journals or subjournals are used in the following Codat integrations:\n\n- [Sage Intacct](https://docs.codat.io/integrations/accounting/sage-intacct/accounting-sage-intacct)  (mandatory)\n- [Exact Online](https://docs.codat.io/integrations/accounting/exact-online/accounting-exact-online)  (mandatory)\n- [Oracle NetSuite](https://docs.codat.io/integrations/accounting/netsuite/accounting-netsuite) (optional)\n\n> When pushing journal entries to an accounting platform that doesn’t support multiple journals (multi-book accounting), the entries will be linked to the platform-generic journal. The Journals data type will only include one object.\n',
  },
)

export const JournalEntriesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(JournalEntrySchema)) }),
  PagingInfoSchema,
])

export const JournalsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(JournalSchema)) }),
  PagingInfoSchema,
])

export const PaymentMethodSchema = t.Intersect(
  [
    t.Object({
      id: t.Optional(t.String({ description: 'Unique identifier for the payment method.' })),
      metadata: t.Optional(MetadataSchema),
      name: t.Optional(
        t.Union([t.String({ description: 'Name of the payment method.' }), t.Null()]),
      ),
      status: t.Optional(t.Unknown()),
      type: t.Optional(t.Unknown()),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Payment method',
    description:
      '> View the coverage for payment methods in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=paymentMethods" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA Payment Method represents the payment method(s) used to pay a Bill. Payment Methods are referenced on [Bill Payments](https://docs.codat.io/accounting-api#/schemas/BillPayment) and [Payments](https://docs.codat.io/accounting-api#/schemas/Payment).',
  },
)

export const PaymentMethodsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BillSchema)) }),
  PagingInfoSchema,
])

export const PaymentsSchema = t.Recursive((Self) =>
  t.Intersect([t.Object({ results: t.Optional(t.Array(Self)) }), PagingInfoSchema]),
)

export const ProfitAndLossReportSchema = t.Object(
  {
    currency: t.String({
      minLength: 1,
      description: 'Base currency of the company in which the profit and loss report is presented.',
    }),
    earliestAvailableMonth: t.Optional(DateTimeSchema),
    mostRecentAvailableMonth: t.Optional(DateTimeSchema),
    reportBasis: t.Unknown(),
    reports: t.Array(t.Unknown(), { description: 'An array of profit and loss reports.' }),
  },
  {
    title: 'Profit and loss report',
    description:
      '> **Language tip:** Profit and loss statement is also referred to as **income statement** under US GAAP (Generally Accepted Accounting Principles).\n\n> View the coverage for profit and loss in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=profitAndLoss" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nThe purpose of a profit and loss report is to present the financial performance of a company over a specified time period.\n\nA profit and loss report shows a company\'s total income and expenses for a specified period of time and whether a profit or loss has been made.\n\n> **Profit and loss or balance sheet?**  \n> Profit and loss reports summarise the total revenue, expenses, and profit or loss over a specified time period. A balance sheet report presents all assets, liability, and equity for a given date.\n\n\n**Structure of this report**  \nThis report will reflect the structure and line descriptions that the business has set in their own accounting platform.\n\n**History**  \nBy default, Codat pulls (up to) 24 months of profit and loss history for a company. You can adjust this to fetch more history, where available, by updating the `monthsToSync` value for `profitAndLoss` on the [data type settings endpoint](https://docs.codat.io/codat-api#/operations/post-profile-syncSettings).\n\n**Want to pull this in a standardised structure?**  \nOur [Enhanced Financials](https://docs.codat.io/assess/reports/enhanced-financials/financials) endpoints provide the same report under standardized headings, allowing you to pull it in the same format for all of your business customers.',
  },
)

export const ProjectRefSchema = t.Object({
  id: t.String({ minLength: 1 }),
  name: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PurchaseOrdersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(PurchaseOrderSchema)) }),
  PagingInfoSchema,
])

export const PushOptionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    displayName: t.String({ minLength: 1 }),
    options: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    properties: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    required: t.Boolean(),
    type: t.Unknown(),
    validation: t.Optional(t.Unknown()),
  },
  { title: 'Push Option' },
)

export const ReportLineSchema = t.Recursive((Self) =>
  t.Object(
    {
      accountId: t.Optional(
        t.Union([
          t.String({
            description:
              'Identifier for the account, unique for the company in the accounting platform.',
          }),
          t.Null(),
        ]),
      ),
      items: t.Optional(
        t.Union([t.Array(Self, { description: 'An array of ReportLine items.' }), t.Null()]),
      ),
      name: t.Optional(
        t.Union([t.String({ description: 'Name of the report line item.' }), t.Null()]),
      ),
      value: t.Number({ description: 'Numerical value of the line item.' }),
    },
    { title: 'Report Line' },
  ),
)

export const SalesOrderSchema = t.Intersect(
  [
    t.Object({
      currency: t.Optional(t.Unknown()),
      currencyRate: t.Optional(t.Unknown()),
      customerPurchaseOrderNumber: t.Optional(
        t.Union([
          t.String({
            description:
              "A customer-supplied identifier for the purchase order in the customer's system.",
          }),
          t.Null(),
        ]),
      ),
      customerRef: t.Optional(t.Unknown()),
      expectedDeliveryDate: t.Optional(DateTimeSchema),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the sales order, unique for the company in the accounting platform.',
        }),
      ),
      invoicingStatus: t.Optional(t.Unknown()),
      issueDate: t.Optional(DateTimeSchema),
      lineItems: t.Optional(
        t.Union([t.Array(t.Unknown(), { description: 'An array of line items.' }), t.Null()]),
      ),
      metadata: t.Optional(MetadataSchema),
      note: t.Optional(
        t.Union([
          t.String({ description: 'Any additional information associated with the sales order.' }),
          t.Null(),
        ]),
      ),
      salesOrderNumber: t.Optional(
        t.Union([
          t.String({
            description:
              'Friendly reference for the sales order, commonly generated by the accounting platform.',
          }),
          t.Null(),
        ]),
      ),
      shipTo: t.Optional(
        t.Object(
          {
            address: t.Optional(t.Unknown()),
            contact: t.Optional(
              t.Object(
                {
                  email: t.Optional(
                    t.Union([
                      t.String({
                        description: 'Email address of the contact at the delivery address.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({ description: 'Name of the contact at the delivery address.' }),
                      t.Null(),
                    ]),
                  ),
                  phone: t.Optional(
                    t.Union([
                      t.String({
                        description: 'Phone number of the contact at the delivery address.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Details of the named contact at the delivery address.' },
              ),
            ),
          },
          {
            title: 'Ship to',
            description: 'Delivery details for any goods that have been ordered.',
          },
        ),
      ),
      status: t.Optional(t.Unknown()),
      subTotal: t.Optional(
        t.Number({
          description: 'Total amount of the sales order, including discounts but excluding tax.',
        }),
      ),
      totalAmount: t.Optional(
        t.Number({ description: 'Total amount of the sales order, including discounts and tax.' }),
      ),
      totalDiscount: t.Optional(
        t.Number({ description: '\t\nTotal value of any discounts applied to the sales order.' }),
      ),
      totalTaxAmount: t.Optional(
        t.Number({ description: 'Total amount of tax included in the sales order.' }),
      ),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        currency: 'GBP',
        currencyRate: 0,
        customerPurchaseOrderNumber: 'string',
        customerRef: { companyName: 'string', id: 'string' },
        expectedDeliveryDate: '2022-10-23T00:00:00Z',
        id: 'string',
        invoicingStatus: 'Unknown',
        issueDate: '2022-10-23T00:00:00Z',
        lineItems: [
          {
            accountRef: { id: 'string', name: 'string' },
            description: 'string',
            discountAmount: 0,
            discountPercentage: 0,
            itemRef: { id: 'string', name: 'string' },
            quantity: 0,
            subTotal: 0,
            taxAmount: 0,
            taxRateRef: { effectiveTaxRate: 0, id: 'string', name: 'string' },
            totalAmount: 0,
            tracking: { recordRefs: ['string'] },
            unitAmount: 0,
          },
        ],
        metadata: { isDeleted: true },
        modifiedDate: '2022-10-23T00:00:00Z',
        note: 'string',
        salesOrderNumber: 'string',
        shipTo: {
          address: {
            city: 'string',
            country: 'string',
            line1: 'string',
            line2: 'string',
            postalCode: 'string',
            region: 'string',
            type: 'Unknown',
          },
          contact: { email: 'string', name: 'string', phone: 'string' },
        },
        sourceModifiedDate: '2022-10-23T00:00:00Z',
        status: 'Unknown',
        subTotal: 0,
        totalAmount: 0,
        totalDiscount: 0,
        totalTaxAmount: 0,
      },
    ],
    title: 'Sales order',
    description:
      '> View the coverage for sales orders in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=salesOrders" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nA sales order represents a customer\'s intention to purchase goods or services from a seller and usually includes information such as the expected delivery date and shipping details. This information can be used to provide visibility on a business\'s expected receivables and to track sales through the full procurement process.\n\nA sales order is typically converted to an [invoice](https://docs.codat.io/accounting-api#/schemas/Invoice) after approval.',
  },
)

export const SalesOrdersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(SalesOrderSchema)) }),
  PagingInfoSchema,
])

export const SuppliersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(SupplierSchema)) }),
  PagingInfoSchema,
])

export const TaxRateSchema = t.Intersect(
  [
    t.Object({
      code: t.Optional(
        t.Union([
          t.String({ description: 'Code for the tax rate from the accounting platform.' }),
          t.Null(),
        ]),
      ),
      components: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
      effectiveTaxRate: t.Optional(
        t.Union([t.Number({ description: 'See Effective tax rates description.' }), t.Null()]),
      ),
      id: t.Optional(
        t.String({
          description:
            'Identifier for the tax rate, unique for the company in the accounting platform.',
        }),
      ),
      metadata: t.Optional(MetadataSchema),
      name: t.Optional(
        t.Union([
          t.String({
            description: 'Codat-augmented name of the tax rate in the accounting platform.',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
      totalTaxRate: t.Optional(
        t.Union([
          t.Number({ description: 'Total (not compounded) sum of the components of a tax rate.' }),
          t.Null(),
        ]),
      ),
      validDatatypeLinks: t.Optional(t.Union([t.Array(ValidDataTypeLinksSchema), t.Null()])),
    }),
    ModifiedDatesSchema,
  ],
  {
    title: 'Tax Rate',
    description:
      '> View the coverage for tax rates in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=taxRates" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nAccounting systems typically store a set of taxes and associated rates within the accounting package. This means that users don\'t have to look up or remember the rates for each type of tax. For example, applying the tax "UK sales VAT" to line items of an invoice adds the correct rate of 20%. \n\n### Tax components\n\nIn some cases, a tax is made up of multiple sub taxes, often called _components_ of the tax.  For example, you may have an item that is charged a tax rate called "City import tax (8%)" that has two components: \n\n- A city tax of 5%  \n- An import tax of 3%\n\n> **Effective tax rates**  \n> - Where there are multiple components of a tax, each component may be calculated on the original amount and added together. Alternatively, one tax may be calculated on the sub-total of the original amount plus another tax, which is referred to as _compounding_. When there is compounding, the effective tax rate is the rate that, if applied to the original amount, would result in the total amount of tax with compounding.  \n>\n> **Example:**  \n> A tax has two components. Both components have a rate of 10%, and one component is compound. In this case, there is a total tax rate of 20% but an effective tax rate of 21%.\n>\n> - For QuickBooks Online, Codat doesn\'t use compound rates. Instead, the calculated effective tax rate for each component is shown. This means that the effective and total rates are the same because the total tax rate is a sum of the component rates.',
  },
)

export const TaxRatesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TaxRateSchema)) }),
  PagingInfoSchema,
])

export const TrackingCategorySchema = t.Intersect(
  [
    t.Object({
      hasChildren: t.Optional(
        t.Boolean({
          description: 'Boolean value indicating whether this category has SubCategories',
        }),
      ),
      id: t.Optional(
        t.Union([
          t.String({ description: 'The identifier for the item, unique per tracking category' }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([t.String({ description: 'The name of the tracking category' }), t.Null()]),
      ),
      parentId: t.Optional(
        t.Union([
          t.String({ description: "The identifier for this item's immediate parent" }),
          t.Null(),
        ]),
      ),
      status: t.Optional(t.Unknown()),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        hasChildren: true,
        id: 'string',
        modifiedDate: '2022-10-23T00:00:00Z',
        name: 'string',
        parentId: 'string',
        sourceModifiedDate: '2022-10-23T00:00:00Z',
        status: 'Unknown',
      },
    ],
    title: 'Tracking category',
    description:
      'Details of a category used for tracking transactions.\n\n> Language tip\n>\n> Parameters used to track types of spend in various parts of an organization can be called  **dimensions**, **projects**, **classes**, or **locations** in different accounting platforms. In Codat, we refer to these as tracking categories.\n\nView the coverage for tracking categories in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=trackingCategories" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nTracking categories are used to monitor cost centres and control budgets that sit outside the standard chart of accounts. Customers may use tracking categories to group together and track the income and costs of specific departments, projects, locations or customers.\n\nFrom their accounting system, customers can: \n\n- Create and maintain tracking categories and tracking category types.\n- View all tracking categories that are available for use.\n- View the relationships between the categories.\n- Assign invoices, bills, credit notes, or bill credit notes to one or more categories.\n- View the categories that a transaction belongs to.\n- View all transactions in a tracking category.\n\n> **Example use case**\n>\n> Monitor the budget for your annual conference using a tracking category called \'AnnualConference2020\' with the **type** set to **Costing**.\n\nIf a tracking category has a parent category, the ID of that parent category is displayed. There is also a `hasChildren` field that shows whether there are child subcategories nested beneath. ',
  },
)

export const TrackingCategoriesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TrackingCategorySchema)) }),
  PagingInfoSchema,
])

export const TrackingCategoryTreeSchema = t.Recursive((Self) =>
  t.Intersect(
    [
      t.Object({
        hasChildren: t.Optional(
          t.Boolean({
            description: 'Boolean value indicating whether this category has SubCategories',
          }),
        ),
        id: t.Optional(
          t.Union([
            t.String({ description: 'The identifier for the item, unique per tracking category' }),
            t.Null(),
          ]),
        ),
        name: t.Optional(
          t.Union([t.String({ description: 'The name of the tracking category' }), t.Null()]),
        ),
        parentId: t.Optional(
          t.Union([
            t.String({ description: "The identifier for this item's immediate parent" }),
            t.Null(),
          ]),
        ),
        status: t.Optional(t.Unknown()),
        subCategories: t.Optional(
          t.Union([
            t.Array(Self, {
              description: 'A collection of subcategories that are nested beneath this category.',
            }),
            t.Null(),
          ]),
        ),
      }),
      ModifiedDatesSchema,
    ],
    {
      title: 'Tracking category tree',
      description:
        'The full structure of a specific tracking category including any child or subcategories.',
    },
  ),
)

export const TransfersSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TransferSchema)) }),
  PagingInfoSchema,
])

export const UpdateBankAccountResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BankAccountSchema) }),
  PushOperationSummarySchema,
])

export const UpdateBillCreditNoteResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BillCreditNoteSchema) }),
  PushOperationSummarySchema,
])

export const UpdateBillResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BillSchema) }),
  PushOperationSummarySchema,
])

export const UpdateCreditNoteResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(CreditNoteSchema) }),
  PushOperationSummarySchema,
])

export const UpdateCustomerResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(CustomerSchema) }),
  PushOperationSummarySchema,
])

export const UpdateInvoiceResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(InvoiceSchema) }),
  PushOperationSummarySchema,
])

export const UpdatePurchaseOrderResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(PurchaseOrderSchema) }),
  PushOperationSummarySchema,
])
