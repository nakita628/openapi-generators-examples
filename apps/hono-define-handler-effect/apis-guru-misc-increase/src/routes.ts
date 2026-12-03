import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  balances: Schema.Struct({
    available_balance: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
    }),
    current_balance: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The Account's current balance, representing the sum of all posted Transactions on the Account.",
    }),
  }).annotate({
    description:
      "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
  }),
  entity_id: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier for the Entity the Account belongs to.',
  }),
  id: Schema.String.annotate({ description: 'The Account identifier.' }),
  informational_entity_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
  }),
  interest_accrued: Schema.String.annotate({
    description:
      'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
  }),
  interest_accrued_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({
    description:
      'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
  }),
  name: Schema.String.annotate({ description: 'The name you choose for the Account.' }),
  status: Schema.Literals(['open', 'closed']).annotate({
    description: 'The status of the Account.',
  }),
  type: Schema.Literal('account').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `account`.",
  }),
}).annotate({
  description:
    'Accounts are your bank accounts with Increase. They store money, receive transfers, and send payments. They earn interest and have depository insurance.',
  jsonSchemaExamples: [
    {
      balances: { available_balance: 100, current_balance: 100 },
      bank: 'first_internet_bank',
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      entity_id: 'entity_n8y8tnk2p9339ti393yi',
      id: 'account_in71c4amph0vgo2qllky',
      informational_entity_id: null,
      interest_accrued: '0.01',
      interest_accrued_at: '2020-01-31',
      name: 'My first account!',
      replacement: { replaced_account_id: null, replaced_by_account_id: null },
      status: 'open',
      type: 'account',
    },
  ],
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountListSchema = Schema.Struct({
  data: Schema.Array(AccountSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Account objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          balances: { available_balance: 100, current_balance: 100 },
          bank: 'first_internet_bank',
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          entity_id: 'entity_n8y8tnk2p9339ti393yi',
          id: 'account_in71c4amph0vgo2qllky',
          informational_entity_id: null,
          interest_accrued: '0.01',
          interest_accrued_at: '2020-01-31',
          name: 'My first account!',
          replacement: { replaced_account_id: null, replaced_by_account_id: null },
          status: 'open',
          type: 'account',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AccountList = Schema.Schema.Type<typeof AccountListSchema>

export const AccountNumberSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account this Account Number belongs to.',
  }),
  account_number: Schema.String.annotate({ description: 'The account number.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
  }),
  id: Schema.String.annotate({ description: 'The Account Number identifier.' }),
  name: Schema.String.annotate({ description: 'The name you choose for the Account Number.' }),
  routing_number: Schema.String.annotate({
    description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  }),
  status: Schema.Literals(['active', 'disabled', 'canceled']).annotate({
    description: 'This indicates if payments can be made to the Account Number.',
  }),
  type: Schema.Literal('account_number').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `account_number`.",
  }),
}).annotate({
  description:
    'Each account can have multiple account and routing numbers. We recommend that you use a set per vendor. This is similar to how you use different passwords for different websites. Account numbers can also be used to seamlessly reconcile inbound payments. Generating a unique account number per vendor ensures you always know the originator of an incoming payment.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      created_at: '2020-01-31T23:59:59Z',
      id: 'account_number_v18nkfqm6afpsrvy82b2',
      name: 'ACH',
      replacement: { replaced_account_number_id: null, replaced_by_account_number_id: null },
      routing_number: '101050001',
      status: 'active',
      type: 'account_number',
    },
  ],
})

export type AccountNumber = Schema.Schema.Type<typeof AccountNumberSchema>

export const AccountNumberListSchema = Schema.Struct({
  data: Schema.Array(AccountNumberSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Account Number objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          account_number: '987654321',
          created_at: '2020-01-31T23:59:59Z',
          id: 'account_number_v18nkfqm6afpsrvy82b2',
          name: 'ACH',
          replacement: { replaced_account_number_id: null, replaced_by_account_number_id: null },
          routing_number: '101050001',
          status: 'active',
          type: 'account_number',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AccountNumberList = Schema.Schema.Type<typeof AccountNumberListSchema>

export const AccountStatementSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the Account this Account Statement belongs to.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
  }),
  ending_balance: Schema.Number.check(Schema.isInt()).annotate({
    description: "The Account's balance at the start of its statement period.",
  }),
  file_id: Schema.String.annotate({
    description: 'The identifier of the File containing a PDF of the statement.',
  }),
  id: Schema.String.annotate({ description: 'The Account Statement identifier.' }),
  starting_balance: Schema.Number.check(Schema.isInt()).annotate({
    description: "The Account's balance at the start of its statement period.",
  }),
  statement_period_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
  }),
  statement_period_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
  }),
  type: Schema.Literal('account_statement').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `account_statement`.",
  }),
}).annotate({
  description:
    "Account Statements are generated monthly for every active Account. You can access the statement's data via the API or retrieve a PDF with its details via its associated File.",
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      created_at: '2020-01-31T23:59:59Z',
      ending_balance: 100,
      file_id: 'file_makxrc67oh9l6sg7w9yc',
      id: 'account_statement_lkc03a4skm2k7f38vj15',
      starting_balance: 0,
      statement_period_end: '2020-01-31T23:59:59Z',
      statement_period_start: '2020-01-31T23:59:59Z',
      type: 'account_statement',
    },
  ],
})

export type AccountStatement = Schema.Schema.Type<typeof AccountStatementSchema>

export const AccountStatementListSchema = Schema.Struct({
  data: Schema.Array(AccountStatementSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Account Statement objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          created_at: '2020-01-31T23:59:59Z',
          ending_balance: 100,
          file_id: 'file_makxrc67oh9l6sg7w9yc',
          id: 'account_statement_lkc03a4skm2k7f38vj15',
          starting_balance: 0,
          statement_period_end: '2020-01-31T23:59:59Z',
          statement_period_start: '2020-01-31T23:59:59Z',
          type: 'account_statement',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AccountStatementList = Schema.Schema.Type<typeof AccountStatementListSchema>

export const AccountTransferSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'The Account to which the transfer belongs.' }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
  }),
  approval: Schema.NullOr(
    Schema.Struct({
      approved_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    jsonSchemaExamples: [{ approved_at: '2020-01-31T23:59:59Z' }],
  }),
  cancellation: Schema.NullOr(
    Schema.Struct({
      canceled_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    jsonSchemaExamples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
  }),
  description: Schema.String.annotate({
    description: 'The description that will show on the transactions.',
  }),
  destination_account_id: Schema.String.annotate({
    description: "The destination account's identifier.",
  }),
  destination_transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction receiving the transfer.',
  }),
  id: Schema.String.annotate({ description: "The account transfer's identifier." }),
  network: Schema.Literal('account').annotate({ description: "The transfer's network." }),
  status: Schema.Literals([
    'pending_submission',
    'pending_approval',
    'canceled',
    'requires_attention',
    'flagged_by_operator',
    'complete',
  ]).annotate({ description: 'The lifecycle status of the transfer.' }),
  template_id: Schema.NullOr(Schema.String).annotate({
    description: "If the transfer was created from a template, this will be the template's ID.",
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction funding the transfer.',
  }),
  type: Schema.Literal('account_transfer').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `account_transfer`.",
  }),
}).annotate({
  description: 'Account transfers move funds between your own accounts at Increase.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 100,
      approval: { approved_at: '2020-01-31T23:59:59Z' },
      cancellation: null,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      description: 'Move money into savings',
      destination_account_id: 'account_uf16sut2ct5bevmq3eh',
      destination_transaction_id: 'transaction_j3itv8dtk5o8pw3p1xj4',
      id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
      network: 'account',
      status: 'complete',
      template_id: 'account_transfer_template_5nloco84eijzw0wcfhnn',
      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      type: 'account_transfer',
    },
  ],
})

export type AccountTransfer = Schema.Schema.Type<typeof AccountTransferSchema>

export const AccountTransferListSchema = Schema.Struct({
  data: Schema.Array(AccountTransferSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Account Transfer objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          amount: 100,
          approval: { approved_at: '2020-01-31T23:59:59Z' },
          cancellation: null,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          description: 'Move money into savings',
          destination_account_id: 'account_uf16sut2ct5bevmq3eh',
          destination_transaction_id: 'transaction_j3itv8dtk5o8pw3p1xj4',
          id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
          network: 'account',
          status: 'complete',
          template_id: 'account_transfer_template_5nloco84eijzw0wcfhnn',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          type: 'account_transfer',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AccountTransferList = Schema.Schema.Type<typeof AccountTransferListSchema>

export const AchPrenotificationSchema = Schema.Struct({
  account_number: Schema.String.annotate({ description: 'The destination account number.' }),
  addendum: Schema.NullOr(Schema.String).annotate({
    description: 'Additional information for the recipient.',
  }),
  company_descriptive_date: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the date of the notification.',
  }),
  company_discretionary_data: Schema.NullOr(Schema.String).annotate({
    description: 'Optional data associated with the notification.',
  }),
  company_entry_description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the notification.',
  }),
  company_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name by which you know the company.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
  }),
  credit_debit_indicator: Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
    description: 'If the notification is for a future credit or debit.',
  }),
  effective_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  id: Schema.String.annotate({ description: "The ACH Prenotification's identifier." }),
  prenotification_return: Schema.NullOr(
    Schema.Struct({
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
      }),
      return_reason_code: Schema.String.annotate({
        description: 'Why the Prenotification was returned.',
      }),
    }),
  ).annotate({
    description: 'If your prenotification is returned, this will contain details of the return.',
    jsonSchemaExamples: [
      {
        created_at: '2020-01-31T23:59:59Z',
        return_reason_code: 'corporate_customer_advised_not_authorized',
      },
    ],
  }),
  routing_number: Schema.String.annotate({
    description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  }),
  status: Schema.Literals([
    'pending_submitting',
    'requires_attention',
    'returned',
    'submitted',
  ]).annotate({ description: 'The lifecycle status of the ACH Prenotification.' }),
  type: Schema.Literal('ach_prenotification').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
  }),
}).annotate({
  description:
    'ACH Prenotifications are one way you can verify account and routing numbers by Automated Clearing House (ACH).',
  jsonSchemaExamples: [
    {
      account_number: '987654321',
      addendum: null,
      company_descriptive_date: null,
      company_discretionary_data: null,
      company_entry_description: null,
      company_name: null,
      created_at: '2020-01-31T23:59:59Z',
      credit_debit_indicator: null,
      effective_date: null,
      id: 'ach_prenotification_ubjf9qqsxl3obbcn1u34',
      prenotification_return: null,
      routing_number: '101050001',
      status: 'submitted',
      type: 'ach_prenotification',
    },
  ],
})

export type AchPrenotification = Schema.Schema.Type<typeof AchPrenotificationSchema>

export const AchPrenotificationListSchema = Schema.Struct({
  data: Schema.Array(AchPrenotificationSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of ACH Prenotification objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_number: '987654321',
          addendum: null,
          company_descriptive_date: null,
          company_discretionary_data: null,
          company_entry_description: null,
          company_name: null,
          created_at: '2020-01-31T23:59:59Z',
          credit_debit_indicator: null,
          effective_date: null,
          id: 'ach_prenotification_ubjf9qqsxl3obbcn1u34',
          prenotification_return: null,
          routing_number: '101050001',
          status: 'submitted',
          type: 'ach_prenotification',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AchPrenotificationList = Schema.Schema.Type<typeof AchPrenotificationListSchema>

export const AchTransferSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'The Account to which the transfer belongs.' }),
  account_number: Schema.String.annotate({ description: 'The destination account number.' }),
  addendum: Schema.NullOr(Schema.String).annotate({
    description: 'Additional information that will be sent to the recipient.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
  }),
  approval: Schema.NullOr(
    Schema.Struct({
      approved_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    jsonSchemaExamples: [{ approved_at: '2020-01-31T23:59:59Z' }],
  }),
  cancellation: Schema.NullOr(
    Schema.Struct({
      canceled_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    jsonSchemaExamples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
  }),
  company_descriptive_date: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the date of the transfer.',
  }),
  company_discretionary_data: Schema.NullOr(Schema.String).annotate({
    description: 'The data you chose to associate with the transfer.',
  }),
  company_entry_description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the transfer you set to be shown to the recipient.',
  }),
  company_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name by which the recipient knows you.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
  }),
  external_account_id: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier of the External Account the transfer was made to, if any.',
  }),
  funding: Schema.Literals(['checking', 'savings']).annotate({
    description: 'The type of the account to which the transfer will be sent.',
  }),
  id: Schema.String.annotate({ description: "The ACH transfer's identifier." }),
  individual_id: Schema.NullOr(Schema.String).annotate({
    description: 'Your identifer for the transfer recipient.',
  }),
  individual_name: Schema.NullOr(Schema.String).annotate({
    description:
      "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
  }),
  network: Schema.Literal('ach').annotate({ description: "The transfer's network." }),
  notification_of_change: Schema.NullOr(
    Schema.Struct({
      change_code: Schema.String.annotate({ description: 'The type of change that occurred.' }),
      corrected_data: Schema.String.annotate({ description: 'The corrected data.' }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
      }),
    }),
  ).annotate({
    description:
      'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
    jsonSchemaExamples: [
      {
        change_code: 'incorrect_transaction_code',
        corrected_data: '32',
        created_at: '2020-01-31T23:59:59Z',
      },
    ],
  }),
  return: Schema.NullOr(
    Schema.Struct({
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
      return_reason_code: Schema.Literals([
        'insufficient_fund',
        'no_account',
        'account_closed',
        'invalid_account_number_structure',
        'account_frozen_entry_returned_per_ofac_instruction',
        'credit_entry_refused_by_receiver',
        'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
        'corporate_customer_advised_not_authorized',
        'payment_stopped',
        'non_transaction_account',
        'uncollected_funds',
        'routing_number_check_digit_error',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'amount_field_error',
        'authorization_revoked_by_customer',
        'invalid_ach_routing_number',
        'file_record_edit_criteria',
        'enr_invalid_individual_name',
        'returned_per_odfi_request',
        'addenda_error',
        'limited_participation_dfi',
        'incorrectly_coded_outbound_international_payment',
        'other',
      ]).annotate({ description: 'Why the ACH Transfer was returned.' }),
      transaction_id: Schema.String.annotate({
        description: 'The identifier of the Tranasaction associated with this return.',
      }),
      transfer_id: Schema.String.annotate({
        description: 'The identifier of the ACH Transfer associated with this return.',
      }),
    }),
  ).annotate({
    description: 'If your transfer is returned, this will contain details of the return.',
    jsonSchemaExamples: [
      {
        created_at: '2020-01-31T23:59:59Z',
        return_reason_code: 'insufficient_fund',
        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
      },
    ],
  }),
  routing_number: Schema.String.annotate({
    description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  }),
  standard_entry_class_code: Schema.Literals([
    'corporate_credit_or_debit',
    'prearranged_payments_and_deposit',
    'internet_initiated',
  ]).annotate({ description: 'The Standard Entry Class (SEC) code to use for the transfer.' }),
  statement_descriptor: Schema.String.annotate({
    description: "The descriptor that will show on the recipient's bank statement.",
  }),
  status: Schema.Literals([
    'pending_approval',
    'canceled',
    'pending_submission',
    'submitted',
    'returned',
    'requires_attention',
    'rejected',
  ]).annotate({ description: 'The lifecycle status of the transfer.' }),
  submission: Schema.NullOr(
    Schema.Struct({
      submitted_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When the ACH transfer was sent to FedACH.' }),
      trace_number: Schema.String.annotate({ description: 'The trace number for the submission.' }),
    }),
  ).annotate({
    description:
      'After the transfer is submitted to FedACH, this will contain supplemental details.',
    jsonSchemaExamples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
  }),
  template_id: Schema.NullOr(Schema.String).annotate({
    description: "If the transfer was created from a template, this will be the template's ID.",
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction funding the transfer.',
  }),
  type: Schema.Literal('ach_transfer').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
  }),
}).annotate({
  description:
    'ACH transfers move funds between your Increase account and any other account accessible by the Automated Clearing House (ACH).',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      addendum: null,
      amount: 100,
      approval: { approved_at: '2020-01-31T23:59:59Z' },
      cancellation: null,
      company_descriptive_date: null,
      company_discretionary_data: null,
      company_entry_description: null,
      company_name: 'National Phonograph Company',
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      external_account_id: 'external_account_ukk55lr923a3ac0pp7iv',
      funding: 'checking',
      id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
      individual_id: null,
      individual_name: 'Ian Crease',
      network: 'ach',
      notification_of_change: null,
      return: null,
      routing_number: '101050001',
      standard_entry_class_code: 'corporate_credit_or_debit',
      statement_descriptor: 'Statement descriptor',
      status: 'returned',
      submission: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
      template_id: 'ach_transfer_template_wofoi8uhkjzi5rubh3kt',
      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      type: 'ach_transfer',
    },
  ],
})

export type AchTransfer = Schema.Schema.Type<typeof AchTransferSchema>

export const AchTransferListSchema = Schema.Struct({
  data: Schema.Array(AchTransferSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of ACH Transfer objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          account_number: '987654321',
          addendum: null,
          amount: 100,
          approval: { approved_at: '2020-01-31T23:59:59Z' },
          cancellation: null,
          company_descriptive_date: null,
          company_discretionary_data: null,
          company_entry_description: null,
          company_name: 'National Phonograph Company',
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          external_account_id: 'external_account_ukk55lr923a3ac0pp7iv',
          funding: 'checking',
          id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          individual_id: null,
          individual_name: 'Ian Crease',
          network: 'ach',
          notification_of_change: null,
          return: null,
          routing_number: '101050001',
          standard_entry_class_code: 'corporate_credit_or_debit',
          statement_descriptor: 'Statement descriptor',
          status: 'returned',
          submission: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
          template_id: 'ach_transfer_template_wofoi8uhkjzi5rubh3kt',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          type: 'ach_transfer',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type AchTransferList = Schema.Schema.Type<typeof AchTransferListSchema>

export const ActionARealTimeDecisionParametersSchema = Schema.Struct({
  card_authorization: Schema.optionalKey(
    Schema.Struct({
      decision: Schema.Literals(['approve', 'decline']).annotate({
        description: 'Whether the card authorization should be approved or declined.',
      }),
    }).annotate({
      description:
        'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
    }),
  ),
  digital_wallet_authentication: Schema.optionalKey(
    Schema.Struct({
      result: Schema.Literals(['success', 'failure']).annotate({
        description: 'Whether your application was able to deliver the one-time passcode.',
      }),
    }).annotate({
      description:
        'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
    }),
  ),
  digital_wallet_token: Schema.optionalKey(
    Schema.Struct({
      approval: Schema.optionalKey(
        Schema.Struct({
          card_profile_id: Schema.String.annotate({
            description:
              'The identifier of the Card Profile to assign to the Digital Wallet token.',
          }),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'An email address that can be used to verify the cardholder via one-time passcode.',
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            }),
          ),
        }).annotate({
          description:
            'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
        }),
      ),
      decline: Schema.optionalKey(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
            }),
          ),
        }).annotate({
          description:
            'If your application declines the provisioning attempt, this contains details about the decline.',
        }),
      ),
    }).annotate({
      description:
        'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ card_authorization: { decision: 'approve' } }] })

export type ActionARealTimeDecisionParameters = Schema.Schema.Type<
  typeof ActionARealTimeDecisionParametersSchema
>

export const CardSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account this card belongs to.',
  }),
  billing_address: Schema.Struct({
    city: Schema.NullOr(Schema.String).annotate({
      description: 'The city of the billing address.',
    }),
    line1: Schema.NullOr(Schema.String).annotate({
      description: 'The first line of the billing address.',
    }),
    line2: Schema.NullOr(Schema.String).annotate({
      description: 'The second line of the billing address.',
    }),
    postal_code: Schema.NullOr(Schema.String).annotate({
      description: 'The postal code of the billing address.',
    }),
    state: Schema.NullOr(Schema.String).annotate({
      description: 'The US state of the billing address.',
    }),
  }).annotate({
    description: "The Card's billing address.",
    jsonSchemaExamples: [
      {
        city: 'New York',
        line1: '33 Liberty Street',
        line2: null,
        postal_code: '10045',
        state: 'NY',
      },
    ],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "The card's description for display purposes.",
  }),
  digital_wallet: Schema.NullOr(
    Schema.Struct({
      card_profile_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
      }),
      email: Schema.NullOr(Schema.String).annotate({
        description:
          'An email address that can be used to verify the cardholder via one-time passcode over email.',
      }),
      phone: Schema.NullOr(Schema.String).annotate({
        description:
          'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
      }),
    }),
  ).annotate({
    description:
      'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
  }),
  expiration_month: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The month the card expires in M format (e.g., August is 8).',
  }),
  expiration_year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year the card expires in YYYY format (e.g., 2025).',
  }),
  id: Schema.String.annotate({ description: 'The card identifier.' }),
  last4: Schema.String.annotate({
    description: "The last 4 digits of the Card's Primary Account Number.",
  }),
  status: Schema.Literals(['active', 'disabled', 'canceled']).annotate({
    description: 'This indicates if payments can be made with the card.',
  }),
  type: Schema.Literal('card').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `card`.",
  }),
}).annotate({
  description:
    "Cards are commercial credit cards. They'll immediately work for online purchases after you create them. All cards maintain a credit limit of 100% of the Account’s available balance at the time of transaction. Funds are deducted from the Account upon transaction settlement.",
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      billing_address: {
        city: 'New York',
        line1: '33 Liberty Street',
        line2: null,
        postal_code: '10045',
        state: 'NY',
      },
      created_at: '2020-01-31T23:59:59Z',
      description: 'Office Expenses',
      digital_wallet: {
        card_profile_id: 'card_profile_cox5y73lob2eqly18piy',
        email: 'user@example.com',
        phone: '+15551234567',
      },
      expiration_month: 11,
      expiration_year: 2028,
      id: 'card_oubs0hwk5rn6knuecxg2',
      last4: '4242',
      replacement: { replaced_by_card_id: null, replaced_card_id: null },
      status: 'active',
      type: 'card',
    },
  ],
})

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardDetailsSchema = Schema.Struct({
  card_id: Schema.String.annotate({
    description: 'The identifier for the Card for which sensitive details have been returned.',
  }),
  expiration_month: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The month the card expires in M format (e.g., August is 8).',
  }),
  expiration_year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year the card expires in YYYY format (e.g., 2025).',
  }),
  primary_account_number: Schema.String.annotate({ description: 'The card number.' }),
  type: Schema.Literal('card_details').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `card_details`.",
  }),
  verification_code: Schema.String.annotate({
    description:
      "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
  }),
}).annotate({
  description: 'An object containing the sensitive details (card number, cvc, etc) for a Card.',
  jsonSchemaExamples: [
    {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      expiration_month: 7,
      expiration_year: 2025,
      primary_account_number: '4242424242424242',
      type: 'card_details',
      verification_code: '123',
    },
  ],
})

export type CardDetails = Schema.Schema.Type<typeof CardDetailsSchema>

export const CardDisputeSchema = Schema.Struct({
  acceptance: Schema.NullOr(
    Schema.Struct({
      accepted_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
      }),
      card_dispute_id: Schema.String.annotate({
        description: 'The identifier of the Card Dispute that was accepted.',
      }),
      transaction_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier of the Transaction that was created to return the disputed funds to your account.',
      }),
    }),
  ).annotate({
    description:
      "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
    jsonSchemaExamples: [
      {
        accepted_at: '2020-01-31T23:59:59Z',
        card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      },
    ],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
  }),
  disputed_transaction_id: Schema.String.annotate({
    description: 'The identifier of the Transaction that was disputed.',
  }),
  explanation: Schema.String.annotate({
    description: 'Why you disputed the Transaction in question.',
  }),
  id: Schema.String.annotate({ description: 'The Card Dispute identifier.' }),
  rejection: Schema.NullOr(
    Schema.Struct({
      card_dispute_id: Schema.String.annotate({
        description: 'The identifier of the Card Dispute that was rejected.',
      }),
      explanation: Schema.String.annotate({ description: 'Why the Card Dispute was rejected.' }),
      rejected_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
      }),
    }),
  ).annotate({
    description:
      "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
    jsonSchemaExamples: [
      {
        card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
        explanation: 'Acquirer provided evidence that the transaction was authorized.',
        rejected_at: '2020-01-31T23:59:59Z',
      },
    ],
  }),
  status: Schema.Literals(['pending_reviewing', 'accepted', 'rejected']).annotate({
    description: 'The results of the Dispute investigation.',
  }),
  type: Schema.Literal('card_dispute').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `card_dispute`.",
  }),
}).annotate({
  description:
    "If unauthorized activity occurs on a card, you can create a Card Dispute and we'll return the funds if appropriate.",
  jsonSchemaExamples: [
    {
      acceptance: null,
      created_at: '2020-01-31T23:59:59Z',
      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      explanation: 'Unauthorized recurring purchase',
      id: 'card_dispute_h9sc95nbl1cgltpp7men',
      rejection: null,
      status: 'pending_reviewing',
      type: 'card_dispute',
    },
  ],
})

export type CardDispute = Schema.Schema.Type<typeof CardDisputeSchema>

export const CardDisputeListSchema = Schema.Struct({
  data: Schema.Array(CardDisputeSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Card Dispute objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          acceptance: null,
          created_at: '2020-01-31T23:59:59Z',
          disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          explanation: 'Unauthorized recurring purchase',
          id: 'card_dispute_h9sc95nbl1cgltpp7men',
          rejection: null,
          status: 'pending_reviewing',
          type: 'card_dispute',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type CardDisputeList = Schema.Schema.Type<typeof CardDisputeListSchema>

export const CardListSchema = Schema.Struct({
  data: Schema.Array(CardSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Card objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          billing_address: {
            city: 'New York',
            line1: '33 Liberty Street',
            line2: null,
            postal_code: '10045',
            state: 'NY',
          },
          created_at: '2020-01-31T23:59:59Z',
          description: 'Office Expenses',
          digital_wallet: {
            card_profile_id: 'card_profile_cox5y73lob2eqly18piy',
            email: 'user@example.com',
            phone: '+15551234567',
          },
          expiration_month: 11,
          expiration_year: 2028,
          id: 'card_oubs0hwk5rn6knuecxg2',
          last4: '4242',
          replacement: { replaced_by_card_id: null, replaced_card_id: null },
          status: 'active',
          type: 'card',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type CardList = Schema.Schema.Type<typeof CardListSchema>

export const CardProfileSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
  }),
  description: Schema.String.annotate({
    description: 'A description you can use to identify the Card Profile.',
  }),
  digital_wallets: Schema.Struct({
    app_icon_file_id: Schema.String.annotate({
      description: "The identifier of the File containing the card's icon image.",
    }),
    background_image_file_id: Schema.String.annotate({
      description: "The identifier of the File containing the card's front image.",
    }),
    card_description: Schema.String.annotate({
      description: 'A user-facing description for the card itself.',
    }),
    contact_email: Schema.NullOr(Schema.String).annotate({
      description: 'An email address the user can contact to receive support for their card.',
    }),
    contact_phone: Schema.NullOr(Schema.String).annotate({
      description: 'A phone number the user can contact to receive support for their card.',
    }),
    contact_website: Schema.NullOr(Schema.String).annotate({
      description: 'A website the user can visit to view and receive support for their card.',
    }),
    issuer_name: Schema.String.annotate({
      description: 'A user-facing description for whoever is issuing the card.',
    }),
    text_color: Schema.Struct({
      blue: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The value of the blue channel in the RGB color.',
      }),
      green: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The value of the green channel in the RGB color.',
      }),
      red: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The value of the red channel in the RGB color.',
      }),
    }).annotate({ description: "The Card's text color, specified as an RGB triple." }),
  }).annotate({
    description:
      'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
  }),
  id: Schema.String.annotate({ description: 'The Card Profile identifier.' }),
  status: Schema.Literals(['pending', 'rejected', 'active', 'archived']).annotate({
    description: 'The status of the Card Profile.',
  }),
  type: Schema.Literal('card_profile').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `card_profile`.",
  }),
}).annotate({
  description:
    "This contains artwork and metadata relating to a Card's appearance in digital wallet apps like Apple Pay and Google Pay. For more information, see our guide on [digital card artwork](https://increase.com/documentation/card-art)",
  jsonSchemaExamples: [
    {
      created_at: '2020-01-31T23:59:59Z',
      description: 'My Card Profile',
      digital_wallets: {
        app_icon_file_id: 'file_8zxqkwlh43wo144u8yec',
        background_image_file_id: 'file_1ai913suu1zfn1pdetru',
        card_description: 'MyBank Signature Card',
        contact_email: 'user@example.com',
        contact_phone: '+18885551212',
        contact_website: 'https://example.com',
        issuer_name: 'MyBank',
        text_color: { blue: 59, green: 43, red: 26 },
      },
      id: 'card_profile_cox5y73lob2eqly18piy',
      status: 'active',
      type: 'card_profile',
    },
  ],
})

export type CardProfile = Schema.Schema.Type<typeof CardProfileSchema>

export const CardProfileListSchema = Schema.Struct({
  data: Schema.Array(CardProfileSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Card Profile objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          created_at: '2020-01-31T23:59:59Z',
          description: 'My Card Profile',
          digital_wallets: {
            app_icon_file_id: 'file_8zxqkwlh43wo144u8yec',
            background_image_file_id: 'file_1ai913suu1zfn1pdetru',
            card_description: 'MyBank Signature Card',
            contact_email: 'user@example.com',
            contact_phone: '+18885551212',
            contact_website: 'https://example.com',
            issuer_name: 'MyBank',
            text_color: { blue: 59, green: 43, red: 26 },
          },
          id: 'card_profile_cox5y73lob2eqly18piy',
          status: 'active',
          type: 'card_profile',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type CardProfileList = Schema.Schema.Type<typeof CardProfileListSchema>

export const CheckDepositSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'The Account the check was deposited into.' }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
  }),
  back_image_file_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the File containing the image of the back of the check.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description: 'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.',
  }),
  deposit_acceptance: Schema.NullOr(
    Schema.Struct({
      account_number: Schema.String.annotate({
        description: 'The account number printed on the check.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
      }),
      auxiliary_on_us: Schema.NullOr(Schema.String).annotate({
        description:
          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
      }),
      check_deposit_id: Schema.String.annotate({
        description: 'The ID of the Check Deposit that was accepted.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
      }),
      routing_number: Schema.String.annotate({
        description: 'The routing number printed on the check.',
      }),
      serial_number: Schema.NullOr(Schema.String).annotate({
        description:
          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
      }),
    }),
  ).annotate({
    description:
      'If your deposit is successfully parsed and accepted by Increase, this will contain details of the parsed check.',
    jsonSchemaExamples: [
      {
        account_number: '987654321',
        amount: 100,
        auxiliary_on_us: '101',
        check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
        currency: 'USD',
        routing_number: '101050001',
        serial_number: null,
      },
    ],
  }),
  deposit_rejection: Schema.NullOr(
    Schema.Struct({
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      }),
      reason: Schema.Literals([
        'incomplete_image',
        'duplicate',
        'poor_image_quality',
        'incorrect_amount',
        'incorrect_recipient',
        'not_eligible_for_mobile_deposit',
        'unknown',
      ]).annotate({ description: 'Why the check deposit was rejected.' }),
      rejected_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
      }),
    }),
  ).annotate({
    description:
      'If your deposit is rejected by Increase, this will contain details as to why it was rejected.',
    jsonSchemaExamples: [
      {
        amount: 1750,
        currency: 'USD',
        reason: 'incomplete_image',
        rejected_at: '2020-01-31T23:59:59Z',
      },
    ],
  }),
  deposit_return: Schema.NullOr(
    Schema.Struct({
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
      }),
      check_deposit_id: Schema.String.annotate({
        description: 'The identifier of the Check Deposit that was returned.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
      }),
      return_reason: Schema.Literals([
        'ach_conversion_not_supported',
        'closed_account',
        'duplicate_submission',
        'insufficient_funds',
        'no_account',
        'not_authorized',
        'stale_dated',
        'stop_payment',
        'unknown_reason',
        'unmatched_details',
        'unreadable_image',
      ]).annotate({ description: '' }),
      returned_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
      }),
      transaction_id: Schema.String.annotate({
        description:
          'The identifier of the transaction that reversed the original check deposit transaction.',
      }),
    }),
  ).annotate({
    description:
      'If your deposit is returned, this will contain details as to why it was returned.',
    jsonSchemaExamples: [
      {
        amount: 100,
        check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
        currency: 'USD',
        return_reason: 'insufficient_funds',
        returned_at: '2020-01-31T23:59:59Z',
        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      },
    ],
  }),
  front_image_file_id: Schema.String.annotate({
    description: 'The ID for the File containing the image of the front of the check.',
  }),
  id: Schema.String.annotate({ description: "The deposit's identifier." }),
  status: Schema.Literals(['pending', 'submitted', 'rejected', 'returned']).annotate({
    description: 'The status of the Check Deposit.',
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the Transaction created by the deposit.',
  }),
  type: Schema.Literal('check_deposit').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `check_deposit`.",
  }),
}).annotate({
  description: 'Check Deposits allow you to deposit images of paper checks into your account.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 1000,
      back_image_file_id: null,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      deposit_acceptance: null,
      deposit_rejection: null,
      deposit_return: null,
      front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
      id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
      status: 'submitted',
      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      type: 'check_deposit',
    },
  ],
})

export type CheckDeposit = Schema.Schema.Type<typeof CheckDepositSchema>

export const CheckDepositListSchema = Schema.Struct({
  data: Schema.Array(CheckDepositSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Check Deposit objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          amount: 1000,
          back_image_file_id: null,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          deposit_acceptance: null,
          deposit_rejection: null,
          deposit_return: null,
          front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
          id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
          status: 'submitted',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          type: 'check_deposit',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type CheckDepositList = Schema.Schema.Type<typeof CheckDepositListSchema>

export const CheckTransferSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier of the Account from which funds will be transferred.',
  }),
  address_city: Schema.String.annotate({ description: "The city of the check's destination." }),
  address_line1: Schema.String.annotate({
    description: "The street address of the check's destination.",
  }),
  address_line2: Schema.NullOr(Schema.String).annotate({
    description: "The second line of the address of the check's destination.",
  }),
  address_state: Schema.String.annotate({ description: "The state of the check's destination." }),
  address_zip: Schema.String.annotate({
    description: "The postal code of the check's destination.",
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The transfer amount in USD cents.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
  }),
  deposit: Schema.NullOr(
    Schema.Struct({
      back_image_file_id: Schema.NullOr(Schema.String).annotate({
        description: 'The ID for the File containing the image of the rear of the check.',
      }),
      front_image_file_id: Schema.NullOr(Schema.String).annotate({
        description: 'The ID for the File containing the image of the front of the check.',
      }),
      type: Schema.Literal('check_transfer_deposit').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
      }),
    }),
  ).annotate({
    description: 'After a check transfer is deposited, this will contain supplemental details.',
    jsonSchemaExamples: [
      {
        back_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
        front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
        type: 'check_transfer_deposit',
      },
    ],
  }),
  id: Schema.String.annotate({ description: "The Check transfer's identifier." }),
  mailed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
  }),
  message: Schema.String.annotate({
    description: 'The descriptor that will be printed on the memo field on the check.',
  }),
  note: Schema.NullOr(Schema.String).annotate({
    description: 'The descriptor that will be printed on the letter included with the check.',
  }),
  recipient_name: Schema.String.annotate({
    description: 'The name that will be printed on the check.',
  }),
  return_address: Schema.NullOr(
    Schema.Struct({
      city: Schema.NullOr(Schema.String).annotate({ description: 'The city of the address.' }),
      line1: Schema.NullOr(Schema.String).annotate({
        description: 'The first line of the address.',
      }),
      line2: Schema.NullOr(Schema.String).annotate({
        description: 'The second line of the address.',
      }),
      name: Schema.NullOr(Schema.String).annotate({ description: 'The name of the address.' }),
      state: Schema.NullOr(Schema.String).annotate({ description: 'The US state of the address.' }),
      zip: Schema.NullOr(Schema.String).annotate({
        description: 'The postal code of the address.',
      }),
    }),
  ).annotate({ description: 'The return address to be printed on the check.' }),
  status: Schema.Literals([
    'pending_approval',
    'pending_submission',
    'submitting',
    'submitted',
    'pending_mailing',
    'mailed',
    'canceled',
    'deposited',
    'stopped',
    'returned',
    'rejected',
    'requires_attention',
  ]).annotate({ description: 'The lifecycle status of the transfer.' }),
  stop_payment_request: Schema.NullOr(
    Schema.Struct({
      requested_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time the stop-payment was requested.' }),
      transaction_id: Schema.String.annotate({
        description: 'The transaction ID of the corresponding credit transaction.',
      }),
      transfer_id: Schema.String.annotate({
        description: 'The ID of the check transfer that was stopped.',
      }),
      type: Schema.Literal('check_transfer_stop_payment_request').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
      }),
    }),
  ).annotate({
    description:
      'After a stop-payment is requested on the check, this will contain supplemental details.',
    jsonSchemaExamples: [
      {
        requested_at: '2020-01-31T23:59:59Z',
        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
        type: 'check_transfer_stop_payment_request',
      },
    ],
  }),
  submission: Schema.NullOr(
    Schema.Struct({
      check_number: Schema.String.annotate({ description: 'The identitying number of the check.' }),
    }),
  ).annotate({
    description: 'After the transfer is submitted, this will contain supplemental details.',
    jsonSchemaExamples: [{ check_number: '130670' }],
  }),
  submitted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
  }),
  template_id: Schema.NullOr(Schema.String).annotate({
    description: "If the transfer was created from a template, this will be the template's ID.",
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction caused by the transfer.',
  }),
  type: Schema.Literal('check_transfer').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `check_transfer`.",
  }),
}).annotate({
  description: 'Check Transfers move funds from your Increase account by mailing a physical check.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      address_city: 'New York',
      address_line1: '33 Liberty Street',
      address_line2: null,
      address_state: 'NY',
      address_zip: '10045',
      amount: 1000,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      deposit: null,
      id: 'check_transfer_30b43acfu9vw8fyc4f5',
      mailed_at: '2020-01-31T23:59:59Z',
      message: 'Invoice 29582',
      note: null,
      recipient_name: 'Ian Crease',
      return_address: null,
      status: 'mailed',
      stop_payment_request: null,
      submission: { check_number: '130670' },
      submitted_at: '2020-01-31T23:59:59Z',
      template_id: 'check_transfer_template_tr96ajellz6awlki022o',
      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      type: 'check_transfer',
    },
  ],
})

export type CheckTransfer = Schema.Schema.Type<typeof CheckTransferSchema>

export const CheckTransferListSchema = Schema.Struct({
  data: Schema.Array(CheckTransferSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Check Transfer objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          address_city: 'New York',
          address_line1: '33 Liberty Street',
          address_line2: null,
          address_state: 'NY',
          address_zip: '10045',
          amount: 1000,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          deposit: null,
          id: 'check_transfer_30b43acfu9vw8fyc4f5',
          mailed_at: '2020-01-31T23:59:59Z',
          message: 'Invoice 29582',
          note: null,
          recipient_name: 'Ian Crease',
          return_address: null,
          status: 'mailed',
          stop_payment_request: null,
          submission: { check_number: '130670' },
          submitted_at: '2020-01-31T23:59:59Z',
          template_id: 'check_transfer_template_tr96ajellz6awlki022o',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          type: 'check_transfer',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type CheckTransferList = Schema.Schema.Type<typeof CheckTransferListSchema>

export const CreateACardDisputeParametersSchema = Schema.Struct({
  disputed_transaction_id: Schema.String.annotate({
    description:
      'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
  }),
  explanation: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Why you are disputing this Transaction.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      explanation: 'Unauthorized recurring transaction.',
    },
  ],
})

export type CreateACardDisputeParameters = Schema.Schema.Type<
  typeof CreateACardDisputeParametersSchema
>

export const CreateACardParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'The Account the card should belong to.' }),
  billing_address: Schema.optionalKey(
    Schema.Struct({
      city: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The city of the billing address.' }),
      line1: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The first line of the billing address.' }),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The second line of the billing address.' }),
      ),
      postal_code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The postal code of the billing address.' }),
      state: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The US state of the billing address.' }),
    }).annotate({ description: "The card's billing address." }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The description you choose to give the card.' }),
  ),
  digital_wallet: Schema.optionalKey(
    Schema.Struct({
      card_profile_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'An email address that can be used to verify the cardholder via one-time passcode over email.',
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
        }),
      ),
    }).annotate({
      description:
        'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { account_id: 'account_in71c4amph0vgo2qllky', description: 'Card for Ian Crease' },
  ],
})

export type CreateACardParameters = Schema.Schema.Type<typeof CreateACardParametersSchema>

export const CreateACardProfileParametersSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'A description you can use to identify the Card Profile.' }),
  digital_wallets: Schema.Struct({
    app_icon_file_id: Schema.String.annotate({
      description: "The identifier of the File containing the card's icon image.",
    }),
    background_image_file_id: Schema.String.annotate({
      description: "The identifier of the File containing the card's front image.",
    }),
    card_description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'A user-facing description for the card itself.' }),
    contact_email: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description: 'An email address the user can contact to receive support for their card.',
      }),
    ),
    contact_phone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description: 'A phone number the user can contact to receive support for their card.',
      }),
    ),
    contact_website: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A website the user can visit to view and receive support for their card.',
      }),
    ),
    issuer_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'A user-facing description for whoever is issuing the card.' }),
    text_color: Schema.optionalKey(
      Schema.Struct({
        blue: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(255),
        ).annotate({ description: 'The value of the blue channel in the RGB color.' }),
        green: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(255),
        ).annotate({ description: 'The value of the green channel in the RGB color.' }),
        red: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(255),
        ).annotate({ description: 'The value of the red channel in the RGB color.' }),
      }).annotate({
        description: "The Card's text color, specified as an RGB triple. The default is white.",
      }),
    ),
  }).annotate({
    description:
      'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      description: 'My Card Profile',
      digital_wallets: {
        app_icon_file_id: 'file_8zxqkwlh43wo144u8yec',
        background_image_file_id: 'file_1ai913suu1zfn1pdetru',
        card_description: 'MyBank Signature Card',
        contact_email: 'user@example.com',
        contact_phone: '+18885551212',
        contact_website: 'https://example.com',
        issuer_name: 'MyBank',
        text_color: { blue: 59, green: 43, red: 26 },
      },
    },
  ],
})

export type CreateACardProfileParameters = Schema.Schema.Type<
  typeof CreateACardProfileParametersSchema
>

export const CreateACheckDepositParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the Account to deposit the check in.',
  }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
  }),
  back_image_file_id: Schema.String.annotate({
    description: "The File containing the check's back image.",
  }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The currency to use for the deposit.' }),
  front_image_file_id: Schema.String.annotate({
    description: "The File containing the check's front image.",
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 1000,
      back_image_file_id: 'file_26khfk98mzfz90a11oqx',
      currency: 'USD',
      front_image_file_id: 'file_hkv175ovmc2tb2v2zbrm',
    },
  ],
})

export type CreateACheckDepositParameters = Schema.Schema.Type<
  typeof CreateACheckDepositParametersSchema
>

export const CreateACheckTransferParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account that will send the transfer.',
  }),
  address_city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: "The city of the check's destination." }),
  address_line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: "The street address of the check's destination." }),
  address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: "The second line of the address of the check's destination." }),
  ),
  address_state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The state of the check's destination." }),
  address_zip: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: "The postal code of the check's destination." }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The transfer amount in cents.',
  }),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 73, {
      expected: 'a string of at most 73 characters',
    }),
  ).annotate({
    description: 'The descriptor that will be printed on the memo field on the check.',
  }),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description: 'The descriptor that will be printed on the letter included with the check.',
    }),
  ),
  recipient_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The name that will be printed on the check.' }),
  require_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transfer requires explicit approval via the dashboard or API.',
    }),
  ),
  return_address: Schema.optionalKey(
    Schema.Struct({
      city: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The city of the return address.' }),
      line1: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The first line of the return address.' }),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The second line of the return address.' }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The name of the return address.' }),
      state: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The US state of the return address.' }),
      zip: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The postal code of the return address.' }),
    }).annotate({
      description:
        'The return address to be printed on the check. If omitted this will default to the address of the Entity of the Account used to make the Check Transfer.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      address_city: 'New York',
      address_line1: '33 Liberty Street',
      address_state: 'NY',
      address_zip: '10045',
      amount: 1000,
      currency: 'USD',
      message: 'Check payment',
      recipient_name: 'Ian Crease',
    },
  ],
})

export type CreateACheckTransferParameters = Schema.Schema.Type<
  typeof CreateACheckTransferParametersSchema
>

export const CreateAFileParametersSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The description you choose to give the File.' }),
  ),
  file: Schema.instanceOf(File).annotate({
    description:
      'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
  }),
  purpose: Schema.Literals([
    'check_image_front',
    'check_image_back',
    'form_ss_4',
    'identity_document',
    'other',
    'trust_formation_document',
    'digital_wallet_artwork',
    'digital_wallet_app_icon',
    'entity_supplemental_document',
  ]).annotate({ description: "What the File will be used for in Increase's systems." }),
}).annotate({ jsonSchemaExamples: [{ file: '"@tax_form.pdf"', purpose: 'check_image_front' }] })

export type CreateAFileParameters = Schema.Schema.Type<typeof CreateAFileParametersSchema>

export const CreateALimitParametersSchema = Schema.Struct({
  interval: Schema.optionalKey(
    Schema.Literals(['transaction', 'day', 'week', 'month', 'year', 'all_time']).annotate({
      description: 'The interval for the metric. Required if `metric` is `count` or `volume`.',
    }),
  ),
  metric: Schema.Literals(['count', 'volume']).annotate({
    description: 'The metric for the limit.',
  }),
  model_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description:
      'The identifier of the Account or Account Number you wish to associate the limit with.',
  }),
  value: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The value to test the limit against.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { interval: 'month', metric: 'volume', model_id: 'account_in71c4amph0vgo2qllky', value: 1234 },
  ],
})

export type CreateALimitParameters = Schema.Schema.Type<typeof CreateALimitParametersSchema>

export const CreateASupplementalDocumentForAnEntityParametersSchema = Schema.Struct({
  file_id: Schema.String.annotate({
    description: 'The identifier of the File containing the document.',
  }),
}).annotate({ jsonSchemaExamples: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }] })

export type CreateASupplementalDocumentForAnEntityParameters = Schema.Schema.Type<
  typeof CreateASupplementalDocumentForAnEntityParametersSchema
>

export const CreateAWireDrawdownRequestParametersSchema = Schema.Struct({
  account_number_id: Schema.String.annotate({
    description: 'The Account Number to which the recipient should send funds.',
  }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The amount requested from the recipient, in cents.',
  }),
  message_to_recipient: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({ description: 'A message the recipient will see as part of the request.' }),
  recipient_account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's recipient's account number." }),
  recipient_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 1 of the drawdown request's recipient's address." }),
  ),
  recipient_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 2 of the drawdown request's recipient's address." }),
  ),
  recipient_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 3 of the drawdown request's recipient's address." }),
  ),
  recipient_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({ description: "The drawdown request's recipient's name." }),
  recipient_routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's recipient's routing number." }),
}).annotate({
  jsonSchemaExamples: [
    {
      account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      amount: 10000,
      message_to_recipient: 'Invoice 29582',
      recipient_account_number: '987654321',
      recipient_address_line1: '33 Liberty Street',
      recipient_address_line2: 'New York, NY, 10045',
      recipient_name: 'Ian Crease',
      recipient_routing_number: '101050001',
    },
  ],
})

export type CreateAWireDrawdownRequestParameters = Schema.Schema.Type<
  typeof CreateAWireDrawdownRequestParametersSchema
>

export const CreateAWireTransferParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account that will send the transfer.',
  }),
  account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The account number for the destination account.' }),
  ),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The transfer amount in cents.',
  }),
  beneficiary_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: "The beneficiary's address line 1." }),
  ),
  beneficiary_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: "The beneficiary's address line 2." }),
  ),
  beneficiary_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: "The beneficiary's address line 3." }),
  ),
  beneficiary_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The beneficiary's name." }),
  external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
    }),
  ),
  message_to_recipient: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The message that will show on the recipient's bank statement." }),
  require_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transfer requires explicit approval via the dashboard or API.',
    }),
  ),
  routing_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      amount: 100,
      beneficiary_address_line1: '33 Liberty Street',
      beneficiary_address_line2: 'New York',
      beneficiary_address_line3: 'NY 10045',
      beneficiary_name: 'Ian Crease',
      message_to_recipient: 'New account transfer',
      routing_number: '101050001',
    },
  ],
})

export type CreateAWireTransferParameters = Schema.Schema.Type<
  typeof CreateAWireTransferParametersSchema
>

export const CreateAnAccountNumberParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The Account the Account Number should belong to.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name you choose for the Account Number.' }),
}).annotate({
  jsonSchemaExamples: [{ account_id: 'account_in71c4amph0vgo2qllky', name: 'Rent payments' }],
})

export type CreateAnAccountNumberParameters = Schema.Schema.Type<
  typeof CreateAnAccountNumberParametersSchema
>

export const CreateAnAccountParametersSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the Entity that will own the Account.',
    }),
  ),
  informational_entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name you choose for the Account.' }),
}).annotate({ jsonSchemaExamples: [{ name: 'New Account!' }] })

export type CreateAnAccountParameters = Schema.Schema.Type<typeof CreateAnAccountParametersSchema>

export const CreateAnAccountTransferParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account that will send the transfer.',
  }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The description you choose to give the transfer.' }),
  destination_account_id: Schema.String.annotate({
    description: 'The identifier for the account that will receive the transfer.',
  }),
  require_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transfer requires explicit approval via the dashboard or API.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 100,
      description: 'Creating liquidity',
      destination_account_id: 'account_uf16sut2ct5bevmq3eh',
    },
  ],
})

export type CreateAnAccountTransferParameters = Schema.Schema.Type<
  typeof CreateAnAccountTransferParametersSchema
>

export const CreateAnAchPrenotificationParametersSchema = Schema.Struct({
  account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The account number for the destination account.' }),
  addendum: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'Additional information that will be sent to the recipient.' }),
  ),
  company_descriptive_date: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({ description: 'The description of the date of the transfer.' }),
  ),
  company_discretionary_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The data you choose to associate with the transfer.' }),
  ),
  company_entry_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description: 'The description of the transfer you wish to be shown to the recipient.',
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({ description: 'The name by which the recipient knows you.' }),
  ),
  credit_debit_indicator: Schema.optionalKey(
    Schema.Literals(['credit', 'debit']).annotate({
      description: 'Whether the Prenotification is for a future debit or credit.',
    }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  individual_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({ description: 'Your identifer for the transfer recipient.' }),
  ),
  individual_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({
      description:
        "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
    }),
  ),
  routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  ).annotate({
    description:
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
  }),
  standard_entry_class_code: Schema.optionalKey(
    Schema.Literals([
      'corporate_credit_or_debit',
      'prearranged_payments_and_deposit',
      'internet_initiated',
    ]).annotate({
      description: 'The Standard Entry Class (SEC) code to use for the ACH Prenotification.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ account_number: '987654321', routing_number: '101050001' }] })

export type CreateAnAchPrenotificationParameters = Schema.Schema.Type<
  typeof CreateAnAchPrenotificationParametersSchema
>

export const CreateAnAchReturnParametersSchema = Schema.Struct({
  reason: Schema.Literals([
    'authorization_revoked_by_customer',
    'payment_stopped',
    'customer_advised_unauthorized_improper_ineligible_or_incomplete',
    'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
    'beneficiary_or_account_holder_deceased',
    'credit_entry_refused_by_receiver',
    'duplicate_entry',
    'corporate_customer_advised_not_authorized',
  ]).annotate({
    description:
      'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
  }),
  transaction_id: Schema.String.annotate({
    description:
      'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { reason: 'payment_stopped', transaction_id: 'transaction_uyrp7fld2ium70oa7oi' },
  ],
})

export type CreateAnAchReturnParameters = Schema.Schema.Type<
  typeof CreateAnAchReturnParametersSchema
>

export const CreateAnAchTransferParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The Increase identifier for the account that will send the transfer.',
  }),
  account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({ description: 'The account number for the destination account.' }),
  ),
  addendum: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description:
        'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
    }),
  ),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
  }),
  company_descriptive_date: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({
      description:
        'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
    }),
  ),
  company_discretionary_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
    }),
  ),
  company_entry_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({
      description:
        'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
    }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
    }),
  ),
  funding: Schema.optionalKey(
    Schema.Literals(['checking', 'savings']).annotate({
      description: 'The type of the account to which the transfer will be sent.',
    }),
  ),
  individual_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'Your identifer for the transfer recipient.' }),
  ),
  individual_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({
      description:
        "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
    }),
  ),
  require_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transfer requires explicit approval via the dashboard or API.',
    }),
  ),
  routing_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
  ),
  standard_entry_class_code: Schema.optionalKey(
    Schema.Literals([
      'corporate_credit_or_debit',
      'prearranged_payments_and_deposit',
      'internet_initiated',
    ]).annotate({ description: 'The Standard Entry Class (SEC) code to use for the transfer.' }),
  ),
  statement_descriptor: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description:
      'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      amount: 100,
      routing_number: '101050001',
      statement_descriptor: 'New ACH transfer',
    },
  ],
})

export type CreateAnAchTransferParameters = Schema.Schema.Type<
  typeof CreateAnAchTransferParametersSchema
>

export const CreateAnEntityParametersSchema = Schema.Struct({
  corporation: Schema.optionalKey(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The city of the address.' }),
        line1: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The first line of the address. This is usually the street number and street.',
        }),
        line2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description: 'The second line of the address. This might be the floor or room number.',
          }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({ description: "The corporation's address." }),
      beneficial_owners: Schema.Array(
        Schema.Struct({
          company_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: "This person's role or title within the entity." }),
          ),
          individual: Schema.Struct({
            address: Schema.Struct({
              city: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'The city of the address.' }),
              line1: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'The ZIP code of the address.' }),
            }).annotate({ description: "The individual's address." }),
            confirmed_no_us_tax_id: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
              }),
            ),
            date_of_birth: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
            identification: Schema.Struct({
              drivers_license: Schema.optionalKey(
                Schema.Struct({
                  expiration_date: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: "The driver's license's expiration date in YYYY-MM-DD format.",
                  }),
                  file_id: Schema.String.annotate({
                    description: "The identifier of the File containing the driver's license.",
                  }),
                  state: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 200, {
                      expected: 'a string of at most 200 characters',
                    }),
                  ).annotate({
                    description: "The state that issued the provided driver's license.",
                  }),
                }).annotate({
                  description:
                    "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                }),
              ),
              method: Schema.Literals([
                'social_security_number',
                'individual_taxpayer_identification_number',
                'passport',
                'drivers_license',
                'other',
              ]).annotate({
                description: "A method that can be used to verify the individual's identity.",
              }),
              number: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 4, {
                  expected: 'a string of at least 4 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({
                description:
                  "An identification number that can be used to verify the individual's identity, such as a social security number.",
              }),
              other: Schema.optionalKey(
                Schema.Struct({
                  country: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 200, {
                      expected: 'a string of at most 200 characters',
                    }),
                  ).annotate({
                    description:
                      'The two-character ISO 3166-1 code representing the country that issued the document.',
                  }),
                  description: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 200, {
                      expected: 'a string of at most 200 characters',
                    }),
                  ).annotate({ description: 'A description of the document submitted.' }),
                  expiration_date: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({
                      description: "The document's expiration date in YYYY-MM-DD format.",
                    }),
                  ),
                  file_id: Schema.String.annotate({
                    description: 'The identifier of the File containing the document.',
                  }),
                }).annotate({
                  description:
                    'Information about the identification document provided. Required if `method` is equal to `other`.',
                }),
              ),
              passport: Schema.optionalKey(
                Schema.Struct({
                  country: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 200, {
                      expected: 'a string of at most 200 characters',
                    }),
                  ).annotate({ description: 'The country that issued the passport.' }),
                  expiration_date: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: "The passport's expiration date in YYYY-MM-DD format.",
                  }),
                  file_id: Schema.String.annotate({
                    description: 'The identifier of the File containing the passport.',
                  }),
                }).annotate({
                  description:
                    'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                }),
              ),
            }).annotate({ description: "A means of verifying the person's identity." }),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: "The person's legal name." }),
          }).annotate({ description: 'Personal details for the beneficial owner.' }),
          prong: Schema.Literals(['ownership', 'control']).annotate({
            description: 'Why this person is considered a beneficial owner of the entity.',
          }),
        }),
      ).annotate({
        description:
          'The identifying details of anyone controlling or owning 25% or more of the corporation.',
      }),
      incorporation_state: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
        }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The legal name of the corporation.' }),
      tax_identifier: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The Employer Identification Number (EIN) for the corporation.' }),
      website: Schema.optionalKey(
        Schema.String.annotate({ description: 'The website of the corporation.' }),
      ),
    }).annotate({
      description:
        'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The description you choose to give the entity.' }),
  ),
  joint: Schema.optionalKey(
    Schema.Struct({
      individuals: Schema.Array(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The city of the address.' }),
            line1: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The first line of the address. This is usually the street number and street.',
            }),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({
                description:
                  'The second line of the address. This might be the floor or room number.',
              }),
            ),
            state: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            }),
            zip: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The ZIP code of the address.' }),
          }).annotate({ description: "The individual's address." }),
          confirmed_no_us_tax_id: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
            }),
          ),
          date_of_birth: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
          identification: Schema.Struct({
            drivers_license: Schema.optionalKey(
              Schema.Struct({
                expiration_date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: "The driver's license's expiration date in YYYY-MM-DD format.",
                }),
                file_id: Schema.String.annotate({
                  description: "The identifier of the File containing the driver's license.",
                }),
                state: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: "The state that issued the provided driver's license." }),
              }).annotate({
                description:
                  "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
              }),
            ),
            method: Schema.Literals([
              'social_security_number',
              'individual_taxpayer_identification_number',
              'passport',
              'drivers_license',
              'other',
            ]).annotate({
              description: "A method that can be used to verify the individual's identity.",
            }),
            number: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                "An identification number that can be used to verify the individual's identity, such as a social security number.",
            }),
            other: Schema.optionalKey(
              Schema.Struct({
                country: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    'The two-character ISO 3166-1 code representing the country that issued the document.',
                }),
                description: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'A description of the document submitted.' }),
                expiration_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: "The document's expiration date in YYYY-MM-DD format.",
                  }),
                ),
                file_id: Schema.String.annotate({
                  description: 'The identifier of the File containing the document.',
                }),
              }).annotate({
                description:
                  'Information about the identification document provided. Required if `method` is equal to `other`.',
              }),
            ),
            passport: Schema.optionalKey(
              Schema.Struct({
                country: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'The country that issued the passport.' }),
                expiration_date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The passport's expiration date in YYYY-MM-DD format." }),
                file_id: Schema.String.annotate({
                  description: 'The identifier of the File containing the passport.',
                }),
              }).annotate({
                description:
                  'Information about the passport used for identification. Required if `method` is equal to `passport`.',
              }),
            ),
          }).annotate({ description: "A means of verifying the person's identity." }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: "The person's legal name." }),
        }),
      ).annotate({ description: 'The two individuals that share control of the entity.' }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The name of the joint entity.' }),
      ),
    }).annotate({
      description:
        'Details of the joint entity to create. Required if `structure` is equal to `joint`.',
    }),
  ),
  natural_person: Schema.optionalKey(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The city of the address.' }),
        line1: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The first line of the address. This is usually the street number and street.',
        }),
        line2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description: 'The second line of the address. This might be the floor or room number.',
          }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({ description: "The individual's address." }),
      confirmed_no_us_tax_id: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
        }),
      ),
      date_of_birth: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
      identification: Schema.Struct({
        drivers_license: Schema.optionalKey(
          Schema.Struct({
            expiration_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: "The driver's license's expiration date in YYYY-MM-DD format.",
            }),
            file_id: Schema.String.annotate({
              description: "The identifier of the File containing the driver's license.",
            }),
            state: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: "The state that issued the provided driver's license." }),
          }).annotate({
            description:
              "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
          }),
        ),
        method: Schema.Literals([
          'social_security_number',
          'individual_taxpayer_identification_number',
          'passport',
          'drivers_license',
          'other',
        ]).annotate({
          description: "A method that can be used to verify the individual's identity.",
        }),
        number: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 4, {
            expected: 'a string of at least 4 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            "An identification number that can be used to verify the individual's identity, such as a social security number.",
        }),
        other: Schema.optionalKey(
          Schema.Struct({
            country: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The two-character ISO 3166-1 code representing the country that issued the document.',
            }),
            description: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'A description of the document submitted.' }),
            expiration_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "The document's expiration date in YYYY-MM-DD format." }),
            ),
            file_id: Schema.String.annotate({
              description: 'The identifier of the File containing the document.',
            }),
          }).annotate({
            description:
              'Information about the identification document provided. Required if `method` is equal to `other`.',
          }),
        ),
        passport: Schema.optionalKey(
          Schema.Struct({
            country: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The country that issued the passport.' }),
            expiration_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The passport's expiration date in YYYY-MM-DD format." }),
            file_id: Schema.String.annotate({
              description: 'The identifier of the File containing the passport.',
            }),
          }).annotate({
            description:
              'Information about the passport used for identification. Required if `method` is equal to `passport`.',
          }),
        ),
      }).annotate({ description: "A means of verifying the person's identity." }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: "The person's legal name." }),
    }).annotate({
      description:
        'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
    }),
  ),
  relationship: Schema.Literals(['affiliated', 'informational', 'unaffiliated']).annotate({
    description: 'The relationship between your group and the entity.',
  }),
  structure: Schema.Literals(['corporation', 'natural_person', 'joint', 'trust']).annotate({
    description: 'The type of Entity to create.',
  }),
  supplemental_documents: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        file_id: Schema.String.annotate({
          description: 'The identifier of the File containing the document.',
        }),
      }),
    ).annotate({ description: 'Additional documentation associated with the entity.' }),
  ),
  trust: Schema.optionalKey(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The city of the address.' }),
        line1: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The first line of the address. This is usually the street number and street.',
        }),
        line2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description: 'The second line of the address. This might be the floor or room number.',
          }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({ description: "The trust's address." }),
      category: Schema.Literals(['revocable', 'irrevocable']).annotate({
        description:
          'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
      }),
      formation_document_file_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The identifier of the File containing the formation document of the trust.',
        }),
      ),
      formation_state: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
        }),
      ),
      grantor: Schema.optionalKey(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The city of the address.' }),
            line1: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The first line of the address. This is usually the street number and street.',
            }),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({
                description:
                  'The second line of the address. This might be the floor or room number.',
              }),
            ),
            state: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            }),
            zip: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The ZIP code of the address.' }),
          }).annotate({ description: "The individual's address." }),
          confirmed_no_us_tax_id: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
            }),
          ),
          date_of_birth: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
          identification: Schema.Struct({
            drivers_license: Schema.optionalKey(
              Schema.Struct({
                expiration_date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: "The driver's license's expiration date in YYYY-MM-DD format.",
                }),
                file_id: Schema.String.annotate({
                  description: "The identifier of the File containing the driver's license.",
                }),
                state: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: "The state that issued the provided driver's license." }),
              }).annotate({
                description:
                  "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
              }),
            ),
            method: Schema.Literals([
              'social_security_number',
              'individual_taxpayer_identification_number',
              'passport',
              'drivers_license',
              'other',
            ]).annotate({
              description: "A method that can be used to verify the individual's identity.",
            }),
            number: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                "An identification number that can be used to verify the individual's identity, such as a social security number.",
            }),
            other: Schema.optionalKey(
              Schema.Struct({
                country: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    'The two-character ISO 3166-1 code representing the country that issued the document.',
                }),
                description: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'A description of the document submitted.' }),
                expiration_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: "The document's expiration date in YYYY-MM-DD format.",
                  }),
                ),
                file_id: Schema.String.annotate({
                  description: 'The identifier of the File containing the document.',
                }),
              }).annotate({
                description:
                  'Information about the identification document provided. Required if `method` is equal to `other`.',
              }),
            ),
            passport: Schema.optionalKey(
              Schema.Struct({
                country: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'The country that issued the passport.' }),
                expiration_date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The passport's expiration date in YYYY-MM-DD format." }),
                file_id: Schema.String.annotate({
                  description: 'The identifier of the File containing the passport.',
                }),
              }).annotate({
                description:
                  'Information about the passport used for identification. Required if `method` is equal to `passport`.',
              }),
            ),
          }).annotate({ description: "A means of verifying the person's identity." }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: "The person's legal name." }),
        }).annotate({
          description: 'The grantor of the trust. Required if `category` is equal to `revocable`.',
        }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The legal name of the trust.' }),
      tax_identifier: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
        }),
      ),
      trustees: Schema.Array(
        Schema.Struct({
          individual: Schema.optionalKey(
            Schema.Struct({
              address: Schema.Struct({
                city: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'The city of the address.' }),
                line1: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    'The first line of the address. This is usually the street number and street.',
                }),
                line2: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 200, {
                      expected: 'a string of at most 200 characters',
                    }),
                  ).annotate({
                    description:
                      'The second line of the address. This might be the floor or room number.',
                  }),
                ),
                state: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                }),
                zip: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({ description: 'The ZIP code of the address.' }),
              }).annotate({ description: "The individual's address." }),
              confirmed_no_us_tax_id: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                }),
              ),
              date_of_birth: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
              identification: Schema.Struct({
                drivers_license: Schema.optionalKey(
                  Schema.Struct({
                    expiration_date: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({
                      description: "The driver's license's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: Schema.String.annotate({
                      description: "The identifier of the File containing the driver's license.",
                    }),
                    state: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({
                      description: "The state that issued the provided driver's license.",
                    }),
                  }).annotate({
                    description:
                      "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                  }),
                ),
                method: Schema.Literals([
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ]).annotate({
                  description: "A method that can be used to verify the individual's identity.",
                }),
                number: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 4, {
                    expected: 'a string of at least 4 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ).annotate({
                  description:
                    "An identification number that can be used to verify the individual's identity, such as a social security number.",
                }),
                other: Schema.optionalKey(
                  Schema.Struct({
                    country: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({
                      description:
                        'The two-character ISO 3166-1 code representing the country that issued the document.',
                    }),
                    description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({ description: 'A description of the document submitted.' }),
                    expiration_date: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: "The document's expiration date in YYYY-MM-DD format.",
                      }),
                    ),
                    file_id: Schema.String.annotate({
                      description: 'The identifier of the File containing the document.',
                    }),
                  }).annotate({
                    description:
                      'Information about the identification document provided. Required if `method` is equal to `other`.',
                  }),
                ),
                passport: Schema.optionalKey(
                  Schema.Struct({
                    country: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({ description: 'The country that issued the passport.' }),
                    expiration_date: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({
                      description: "The passport's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: Schema.String.annotate({
                      description: 'The identifier of the File containing the passport.',
                    }),
                  }).annotate({
                    description:
                      'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                  }),
                ),
              }).annotate({ description: "A means of verifying the person's identity." }),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: "The person's legal name." }),
            }).annotate({
              description:
                'Details of the individual trustee. Required when the trustee `structure` is equal to `individual`.',
            }),
          ),
          structure: Schema.Literal('individual').annotate({
            description: 'The structure of the trustee.',
          }),
        }),
      ).annotate({ description: 'The trustees of the trust.' }),
    }).annotate({
      description:
        'Details of the trust entity to create. Required if `structure` is equal to `trust`.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      corporation: {
        address: { city: 'New York', line1: '33 Liberty Street', state: 'NY', zip: '10045' },
        beneficial_owners: [
          {
            company_title: 'CEO',
            individual: {
              address: { city: 'New York', line1: '33 Liberty Street', state: 'NY', zip: '10045' },
              date_of_birth: '1970-01-31',
              identification: { method: 'social_security_number', number: '078051120' },
              name: 'Ian Crease',
            },
            prong: 'control',
          },
        ],
        incorporation_state: 'NY',
        name: 'National Phonograph Company',
        tax_identifier: '602214076',
        website: 'https://example.com',
      },
      relationship: 'informational',
      structure: 'corporation',
      supplemental_documents: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }],
    },
  ],
})

export type CreateAnEntityParameters = Schema.Schema.Type<typeof CreateAnEntityParametersSchema>

export const CreateAnEventSubscriptionParametersSchema = Schema.Struct({
  selected_event_category: Schema.optionalKey(
    Schema.Literals([
      'account.created',
      'account.updated',
      'account_number.created',
      'account_number.updated',
      'account_statement.created',
      'account_transfer.created',
      'account_transfer.updated',
      'ach_prenotification.created',
      'ach_prenotification.updated',
      'ach_transfer.created',
      'ach_transfer.updated',
      'card.created',
      'card.updated',
      'card_dispute.created',
      'card_dispute.updated',
      'check_deposit.created',
      'check_deposit.updated',
      'check_transfer.created',
      'check_transfer.updated',
      'declined_transaction.created',
      'digital_wallet_token.created',
      'digital_wallet_token.updated',
      'document.created',
      'entity.created',
      'entity.updated',
      'external_account.created',
      'file.created',
      'group.updated',
      'group.heartbeat',
      'inbound_ach_transfer_return.created',
      'inbound_ach_transfer_return.updated',
      'inbound_wire_drawdown_request.created',
      'oauth_connection.created',
      'oauth_connection.deactivated',
      'pending_transaction.created',
      'pending_transaction.updated',
      'real_time_decision.card_authorization_requested',
      'real_time_decision.digital_wallet_token_requested',
      'real_time_decision.digital_wallet_authentication_requested',
      'real_time_payments_transfer.created',
      'real_time_payments_transfer.updated',
      'real_time_payments_request_for_payment.created',
      'real_time_payments_request_for_payment.updated',
      'transaction.created',
      'wire_drawdown_request.created',
      'wire_drawdown_request.updated',
      'wire_transfer.created',
      'wire_transfer.updated',
    ]).annotate({
      description:
        'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
    }),
  ),
  shared_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
    }),
  ),
  url: Schema.String.annotate({ description: "The URL you'd like us to send webhooks to." }),
}).annotate({ jsonSchemaExamples: [{ url: 'https://website.com/webhooks' }] })

export type CreateAnEventSubscriptionParameters = Schema.Schema.Type<
  typeof CreateAnEventSubscriptionParametersSchema
>

export const CreateAnExternalAccountParametersSchema = Schema.Struct({
  account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).annotate({ description: 'The account number for the destination account.' }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name you choose for the Account.' }),
  funding: Schema.optionalKey(
    Schema.Literals(['checking', 'savings', 'other']).annotate({
      description: 'The type of the destination account. Defaults to `checking`.',
    }),
  ),
  routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  ).annotate({
    description:
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
  }),
}).annotate({
  jsonSchemaExamples: [
    { account_number: '987654321', description: 'Landlord', routing_number: '101050001' },
  ],
})

export type CreateAnExternalAccountParameters = Schema.Schema.Type<
  typeof CreateAnExternalAccountParametersSchema
>

export const DeclinedTransactionSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the Account the Declined Transaction belongs to.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
  }),
  description: Schema.String.annotate({
    description: 'This is the description the vendor provides.',
  }),
  id: Schema.String.annotate({ description: 'The Declined Transaction identifier.' }),
  route_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
  }),
  route_type: Schema.NullOr(Schema.String).annotate({
    description: 'The type of the route this Declined Transaction came through.',
  }),
  source: Schema.Struct({
    ach_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_company_id: Schema.String.annotate({ description: '' }),
        originator_company_name: Schema.String.annotate({ description: '' }),
        reason: Schema.Literals([
          'ach_route_canceled',
          'ach_route_disabled',
          'breaches_limit',
          'credit_entry_refused_by_receiver',
          'duplicate_return',
          'entity_not_active',
          'transaction_not_allowed',
          'group_locked',
          'insufficient_funds',
          'no_ach_route',
          'originator_request',
        ]).annotate({ description: 'Why the ACH transfer was declined.' }),
        receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        trace_number: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
      jsonSchemaExamples: [
        {
          amount: 1750,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          reason: 'insufficient_funds',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
      ],
    }),
    card_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        }),
        digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
          description:
            'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
        }),
        merchant_acceptor_id: Schema.String.annotate({
          description:
            'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
        }),
        merchant_category_code: Schema.NullOr(Schema.String).annotate({
          description:
            'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
        }),
        merchant_city: Schema.NullOr(Schema.String).annotate({
          description: 'The city the merchant resides in.',
        }),
        merchant_country: Schema.NullOr(Schema.String).annotate({
          description: 'The country the merchant resides in.',
        }),
        merchant_descriptor: Schema.String.annotate({
          description: 'The merchant descriptor of the merchant the card is transacting with.',
        }),
        merchant_state: Schema.NullOr(Schema.String).annotate({
          description: 'The state the merchant resides in.',
        }),
        network: Schema.Literal('visa').annotate({
          description: 'The payment network used to process this card authorization',
        }),
        network_details: Schema.Struct({
          visa: Schema.Struct({
            electronic_commerce_indicator: Schema.NullOr(
              Schema.Literals([
                'mail_phone_order',
                'recurring',
                'installment',
                'unknown_mail_phone_order',
                'secure_electronic_commerce',
                'non_authenticated_security_transaction_at_3ds_capable_merchant',
                'non_authenticated_security_transaction',
                'non_secure_transaction',
              ]),
            ).annotate({
              description:
                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
            }),
            point_of_service_entry_mode: Schema.NullOr(
              Schema.Literals([
                'manual',
                'magnetic_stripe_no_cvv',
                'optical_code',
                'integrated_circuit_card',
                'contactless',
                'credential_on_file',
                'magnetic_stripe',
                'contactless_magnetic_stripe',
                'integrated_circuit_card_no_cvv',
              ]),
            ).annotate({
              description:
                "The method used to enter the cardholder's primary account number and card expiration date",
            }),
          }).annotate({ description: 'Fields specific to the `visa` network' }),
        }).annotate({ description: 'Fields specific to the `network`' }),
        real_time_decision_id: Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
        }),
        reason: Schema.Literals([
          'card_not_active',
          'entity_not_active',
          'group_locked',
          'insufficient_funds',
          'cvv2_mismatch',
          'transaction_not_allowed',
          'breaches_limit',
          'webhook_declined',
          'webhook_timed_out',
          'declined_by_stand_in_processing',
        ]).annotate({ description: 'Why the transaction was declined.' }),
      }),
    ).annotate({
      description:
        'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
      jsonSchemaExamples: [
        {
          amount: -1000,
          currency: 'USD',
          digital_wallet_token_id: null,
          merchant_acceptor_id: '372909060886',
          merchant_category_code: '5998',
          merchant_city: '5364086000',
          merchant_country: 'USA',
          merchant_descriptor: 'TENTS R US',
          merchant_state: 'CA',
          network: 'visa',
          network_details: {
            visa: {
              electronic_commerce_indicator: 'secure_electronic_commerce',
              point_of_service_entry_mode: 'manual',
            },
          },
          real_time_decision_id: null,
          reason: 'insufficient_funds',
        },
      ],
    }),
    card_route_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        }),
        merchant_acceptor_id: Schema.String.annotate({ description: '' }),
        merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_country: Schema.String.annotate({ description: '' }),
        merchant_descriptor: Schema.String.annotate({ description: '' }),
        merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
      jsonSchemaExamples: [
        {
          amount: -1000,
          currency: 'USD',
          merchant_acceptor_id: '372909060886',
          merchant_category_code: '5998',
          merchant_city: '5364086000',
          merchant_country: 'USA',
          merchant_descriptor: 'TENTS R US',
          merchant_state: 'CA',
        },
      ],
    }),
    category: Schema.Literals([
      'ach_decline',
      'card_decline',
      'check_decline',
      'inbound_real_time_payments_transfer_decline',
      'international_ach_decline',
      'card_route_decline',
      'other',
    ]).annotate({
      description:
        'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    }),
    check_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        auxiliary_on_us: Schema.NullOr(Schema.String).annotate({ description: '' }),
        reason: Schema.Literals([
          'ach_route_canceled',
          'ach_route_disabled',
          'breaches_limit',
          'entity_not_active',
          'group_locked',
          'insufficient_funds',
          'unable_to_locate_account',
          'unable_to_process',
          'refer_to_image',
          'stop_payment_requested',
          'returned',
        ]).annotate({ description: 'Why the check was declined.' }),
      }),
    ).annotate({
      description:
        'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
      jsonSchemaExamples: [
        { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
      ],
    }),
    inbound_real_time_payments_transfer_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        creditor_name: Schema.String.annotate({
          description:
            'The name the sender of the transfer specified as the recipient of the transfer.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
        }),
        debtor_account_number: Schema.String.annotate({
          description: 'The account number of the account that sent the transfer.',
        }),
        debtor_name: Schema.String.annotate({
          description: 'The name provided by the sender of the transfer.',
        }),
        debtor_routing_number: Schema.String.annotate({
          description: 'The routing number of the account that sent the transfer.',
        }),
        reason: Schema.Literals([
          'account_number_canceled',
          'account_number_disabled',
          'group_locked',
          'entity_not_active',
          'real_time_payments_not_enabled',
        ]).annotate({ description: 'Why the transfer was declined.' }),
        remittance_information: Schema.NullOr(Schema.String).annotate({
          description: 'Additional information included with the transfer.',
        }),
        transaction_identification: Schema.String.annotate({
          description: 'The Real Time Payments network identification of the declined transfer.',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          creditor_name: 'Ian Crease',
          currency: 'USD',
          debtor_account_number: '987654321',
          debtor_name: 'National Phonograph Company',
          debtor_routing_number: '101050001',
          reason: 'account_number_disabled',
          remittance_information: 'Invoice 29582',
          transaction_identification: '20220501234567891T1BSLZO01745013025',
        },
      ],
    }),
    international_ach_decline: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        destination_country_code: Schema.String.annotate({ description: '' }),
        destination_currency_code: Schema.String.annotate({ description: '' }),
        foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
        foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
        foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
        foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        international_transaction_type_code: Schema.String.annotate({ description: '' }),
        originating_currency_code: Schema.String.annotate({ description: '' }),
        originating_depository_financial_institution_branch_country: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_id: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_name: Schema.String.annotate({
          description: '',
        }),
        originator_city: Schema.String.annotate({ description: '' }),
        originator_company_entry_description: Schema.String.annotate({ description: '' }),
        originator_country: Schema.String.annotate({ description: '' }),
        originator_identification: Schema.String.annotate({ description: '' }),
        originator_name: Schema.String.annotate({ description: '' }),
        originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_street_address: Schema.String.annotate({ description: '' }),
        payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
        payment_related_information2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_city: Schema.String.annotate({ description: '' }),
        receiver_country: Schema.String.annotate({ description: '' }),
        receiver_identification_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_street_address: Schema.String.annotate({ description: '' }),
        receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
        receiving_depository_financial_institution_country: Schema.String.annotate({
          description: '',
        }),
        receiving_depository_financial_institution_id: Schema.String.annotate({ description: '' }),
        receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
          description: '',
        }),
        receiving_depository_financial_institution_name: Schema.String.annotate({
          description: '',
        }),
        trace_number: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
      jsonSchemaExamples: [
        {
          amount: -1000,
          destination_country_code: 'US',
          destination_currency_code: 'USD',
          foreign_exchange_indicator: 'fixed_to_fixed',
          foreign_exchange_reference: null,
          foreign_exchange_reference_indicator: 'blank',
          foreign_payment_amount: 199,
          foreign_trace_number: null,
          international_transaction_type_code: 'internet_initiated',
          originating_currency_code: 'USD',
          originating_depository_financial_institution_branch_country: 'US',
          originating_depository_financial_institution_id: '091000019',
          originating_depository_financial_institution_id_qualifier:
            'national_clearing_system_number',
          originating_depository_financial_institution_name: 'WELLS FARGO BANK',
          originator_city: 'BERLIN',
          originator_company_entry_description: 'RETRY PYMT',
          originator_country: 'DE',
          originator_identification: '770510487A',
          originator_name: 'BERGHAIN',
          originator_postal_code: '50825',
          originator_state_or_province: null,
          originator_street_address: 'Ruedersdorferstr. 7',
          payment_related_information: null,
          payment_related_information2: null,
          receiver_city: 'BEVERLY HILLS',
          receiver_country: 'US',
          receiver_identification_number: '1018790279274',
          receiver_postal_code: '90210',
          receiver_state_or_province: 'CA',
          receiver_street_address: '123 FAKE ST',
          receiving_company_or_individual_name: 'IAN CREASE',
          receiving_depository_financial_institution_country: 'US',
          receiving_depository_financial_institution_id: '101050001',
          receiving_depository_financial_institution_id_qualifier:
            'national_clearing_system_number',
          receiving_depository_financial_institution_name: 'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
          trace_number: '010202909100090',
        },
      ],
    }),
  }).annotate({
    description:
      "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
    jsonSchemaExamples: [
      {
        ach_decline: {
          amount: 1750,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          reason: 'insufficient_funds',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
        category: 'ach_decline',
      },
    ],
  }),
  type: Schema.Literal('declined_transaction').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
  }),
}).annotate({
  description:
    'Declined Transactions are refused additions and removals of money from your bank account. For example, Declined Transactions are caused when your Account has an insufficient balance or your Limits are triggered.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 1750,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      description: 'Frederick S. Holmes',
      id: 'declined_transaction_17jbn0yyhvkt4v4ooym8',
      route_id: 'account_number_v18nkfqm6afpsrvy82b2',
      route_type: 'account_number',
      source: {
        ach_decline: {
          amount: 1750,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          reason: 'insufficient_funds',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
        category: 'ach_decline',
      },
      type: 'declined_transaction',
    },
  ],
})

export type DeclinedTransaction = Schema.Schema.Type<typeof DeclinedTransactionSchema>

export const DeclinedTransactionListSchema = Schema.Struct({
  data: Schema.Array(DeclinedTransactionSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Declined Transaction objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          amount: 1750,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          description: 'Frederick S. Holmes',
          id: 'declined_transaction_17jbn0yyhvkt4v4ooym8',
          route_id: 'account_number_v18nkfqm6afpsrvy82b2',
          route_type: 'account_number',
          source: {
            ach_decline: {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
            category: 'ach_decline',
          },
          type: 'declined_transaction',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type DeclinedTransactionList = Schema.Schema.Type<typeof DeclinedTransactionListSchema>

export const DigitalWalletTokenSchema = Schema.Struct({
  card_id: Schema.String.annotate({
    description: 'The identifier for the Card this Digital Wallet Token belongs to.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
  }),
  id: Schema.String.annotate({ description: 'The Digital Wallet Token identifier.' }),
  status: Schema.Literals(['active', 'inactive', 'suspended', 'deactivated']).annotate({
    description: 'This indicates if payments can be made with the Digital Wallet Token.',
  }),
  token_requestor: Schema.Literals(['apple_pay', 'google_pay']).annotate({
    description: 'The digital wallet app being used.',
  }),
  type: Schema.Literal('digital_wallet_token').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
  }),
}).annotate({
  description:
    'A Digital Wallet Token is created when a user adds a Card to their Apple Pay or Google Pay app. The Digital Wallet Token can be used for purchases just like a Card.',
  jsonSchemaExamples: [
    {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      created_at: '2020-01-31T23:59:59Z',
      id: 'digital_wallet_token_izi62go3h51p369jrie0',
      status: 'active',
      token_requestor: 'apple_pay',
      type: 'digital_wallet_token',
    },
  ],
})

export type DigitalWalletToken = Schema.Schema.Type<typeof DigitalWalletTokenSchema>

export const DigitalWalletTokenListSchema = Schema.Struct({
  data: Schema.Array(DigitalWalletTokenSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Digital Wallet Token objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          card_id: 'card_oubs0hwk5rn6knuecxg2',
          created_at: '2020-01-31T23:59:59Z',
          id: 'digital_wallet_token_izi62go3h51p369jrie0',
          status: 'active',
          token_requestor: 'apple_pay',
          type: 'digital_wallet_token',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type DigitalWalletTokenList = Schema.Schema.Type<typeof DigitalWalletTokenListSchema>

export const DocumentSchema = Schema.Struct({
  category: Schema.Literal('form_1099_int').annotate({ description: 'The type of document.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
  }),
  entity_id: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier of the Entity the document was generated for.',
  }),
  file_id: Schema.String.annotate({
    description: "The identifier of the File containing the Document's contents.",
  }),
  id: Schema.String.annotate({ description: 'The Document identifier.' }),
  type: Schema.Literal('document').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `document`.",
  }),
}).annotate({
  description:
    'Increase generates certain documents / forms automatically for your application; they can be listed here. Currently the only supported document type is IRS Form 1099-INT.',
  jsonSchemaExamples: [
    {
      category: 'form_1099_int',
      created_at: '2020-01-31T23:59:59Z',
      entity_id: 'entity_n8y8tnk2p9339ti393yi',
      file_id: 'file_makxrc67oh9l6sg7w9yc',
      id: 'document_qjtqc6s4c14ve2q89izm',
      type: 'document',
    },
  ],
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentListSchema = Schema.Struct({
  data: Schema.Array(DocumentSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Document objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          category: 'form_1099_int',
          created_at: '2020-01-31T23:59:59Z',
          entity_id: 'entity_n8y8tnk2p9339ti393yi',
          file_id: 'file_makxrc67oh9l6sg7w9yc',
          id: 'document_qjtqc6s4c14ve2q89izm',
          type: 'document',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type DocumentList = Schema.Schema.Type<typeof DocumentListSchema>

export const EntitySchema = Schema.Struct({
  corporation: Schema.NullOr(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.annotate({ description: 'The city of the address.' }),
        line1: Schema.String.annotate({ description: 'The first line of the address.' }),
        line2: Schema.NullOr(Schema.String).annotate({
          description: 'The second line of the address.',
        }),
        state: Schema.String.annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({
        description: "The corporation's address.",
        jsonSchemaExamples: [
          { city: 'New York', line1: '33 Liberty Street', line2: null, state: 'NY', zip: '10045' },
        ],
      }),
      beneficial_owners: Schema.Array(
        Schema.Struct({
          company_title: Schema.NullOr(Schema.String).annotate({
            description: "This person's role or title within the entity.",
          }),
          individual: Schema.Struct({
            address: Schema.Struct({
              city: Schema.String.annotate({ description: 'The city of the address.' }),
              line1: Schema.String.annotate({ description: 'The first line of the address.' }),
              line2: Schema.NullOr(Schema.String).annotate({
                description: 'The second line of the address.',
              }),
              state: Schema.String.annotate({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
            }).annotate({
              description: "The person's address.",
              jsonSchemaExamples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            }),
            date_of_birth: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
            identification: Schema.Struct({
              method: Schema.Literals([
                'social_security_number',
                'individual_taxpayer_identification_number',
                'passport',
                'drivers_license',
                'other',
              ]).annotate({
                description: "A method that can be used to verify the individual's identity.",
              }),
              number_last4: Schema.String.annotate({
                description:
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
              }),
            }).annotate({ description: "A means of verifying the person's identity." }),
            name: Schema.String.annotate({ description: "The person's legal name." }),
          }).annotate({ description: 'Personal details for the beneficial owner.' }),
          prong: Schema.Literals(['ownership', 'control']).annotate({
            description: 'Why this person is considered a beneficial owner of the entity.',
          }),
        }),
      ).annotate({
        description:
          'The identifying details of anyone controlling or owning 25% or more of the corporation.',
      }),
      incorporation_state: Schema.NullOr(Schema.String).annotate({
        description:
          "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
      }),
      name: Schema.String.annotate({ description: 'The legal name of the corporation.' }),
      tax_identifier: Schema.NullOr(Schema.String).annotate({
        description: 'The Employer Identification Number (EIN) for the corporation.',
      }),
      website: Schema.NullOr(Schema.String).annotate({
        description: 'The website of the corporation.',
      }),
    }),
  ).annotate({
    description:
      'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: "The entity's description for display purposes.",
  }),
  id: Schema.String.annotate({ description: "The entity's identifier." }),
  joint: Schema.NullOr(
    Schema.Struct({
      individuals: Schema.Array(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String.annotate({ description: 'The city of the address.' }),
            line1: Schema.String.annotate({ description: 'The first line of the address.' }),
            line2: Schema.NullOr(Schema.String).annotate({
              description: 'The second line of the address.',
            }),
            state: Schema.String.annotate({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            }),
            zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
          }).annotate({
            description: "The person's address.",
            jsonSchemaExamples: [
              {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
            ],
          }),
          date_of_birth: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
          identification: Schema.Struct({
            method: Schema.Literals([
              'social_security_number',
              'individual_taxpayer_identification_number',
              'passport',
              'drivers_license',
              'other',
            ]).annotate({
              description: "A method that can be used to verify the individual's identity.",
            }),
            number_last4: Schema.String.annotate({
              description:
                "The last 4 digits of the identification number that can be used to verify the individual's identity.",
            }),
          }).annotate({ description: "A means of verifying the person's identity." }),
          name: Schema.String.annotate({ description: "The person's legal name." }),
        }),
      ).annotate({ description: 'The two individuals that share control of the entity.' }),
      name: Schema.String.annotate({ description: "The entity's name." }),
    }),
  ).annotate({
    description: 'Details of the joint entity. Will be present if `structure` is equal to `joint`.',
  }),
  natural_person: Schema.NullOr(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.annotate({ description: 'The city of the address.' }),
        line1: Schema.String.annotate({ description: 'The first line of the address.' }),
        line2: Schema.NullOr(Schema.String).annotate({
          description: 'The second line of the address.',
        }),
        state: Schema.String.annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({
        description: "The person's address.",
        jsonSchemaExamples: [
          { city: 'New York', line1: '33 Liberty Street', line2: null, state: 'NY', zip: '10045' },
        ],
      }),
      date_of_birth: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
      identification: Schema.Struct({
        method: Schema.Literals([
          'social_security_number',
          'individual_taxpayer_identification_number',
          'passport',
          'drivers_license',
          'other',
        ]).annotate({
          description: "A method that can be used to verify the individual's identity.",
        }),
        number_last4: Schema.String.annotate({
          description:
            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
        }),
      }).annotate({ description: "A means of verifying the person's identity." }),
      name: Schema.String.annotate({ description: "The person's legal name." }),
    }),
  ).annotate({
    description:
      'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
  }),
  relationship: Schema.Literals(['affiliated', 'informational', 'unaffiliated']).annotate({
    description: 'The relationship between your group and the entity.',
  }),
  structure: Schema.Literals(['corporation', 'natural_person', 'joint', 'trust']).annotate({
    description: "The entity's legal structure.",
  }),
  supplemental_documents: Schema.Array(
    Schema.Struct({
      file_id: Schema.String.annotate({ description: 'The File containing the document.' }),
    }),
  ).annotate({ description: 'Additional documentation associated with the entity.' }),
  trust: Schema.NullOr(
    Schema.Struct({
      address: Schema.Struct({
        city: Schema.String.annotate({ description: 'The city of the address.' }),
        line1: Schema.String.annotate({ description: 'The first line of the address.' }),
        line2: Schema.NullOr(Schema.String).annotate({
          description: 'The second line of the address.',
        }),
        state: Schema.String.annotate({
          description:
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        }),
        zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
      }).annotate({
        description: "The trust's address.",
        jsonSchemaExamples: [
          { city: 'New York', line1: '33 Liberty Street', line2: null, state: 'NY', zip: '10045' },
        ],
      }),
      category: Schema.Literals(['revocable', 'irrevocable']).annotate({
        description: 'Whether the trust is `revocable` or `irrevocable`.',
      }),
      formation_document_file_id: Schema.NullOr(Schema.String).annotate({
        description: 'The ID for the File containing the formation document of the trust.',
      }),
      formation_state: Schema.NullOr(Schema.String).annotate({
        description:
          'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
      }),
      grantor: Schema.NullOr(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String.annotate({ description: 'The city of the address.' }),
            line1: Schema.String.annotate({ description: 'The first line of the address.' }),
            line2: Schema.NullOr(Schema.String).annotate({
              description: 'The second line of the address.',
            }),
            state: Schema.String.annotate({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            }),
            zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
          }).annotate({
            description: "The person's address.",
            jsonSchemaExamples: [
              {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
            ],
          }),
          date_of_birth: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
          identification: Schema.Struct({
            method: Schema.Literals([
              'social_security_number',
              'individual_taxpayer_identification_number',
              'passport',
              'drivers_license',
              'other',
            ]).annotate({
              description: "A method that can be used to verify the individual's identity.",
            }),
            number_last4: Schema.String.annotate({
              description:
                "The last 4 digits of the identification number that can be used to verify the individual's identity.",
            }),
          }).annotate({ description: "A means of verifying the person's identity." }),
          name: Schema.String.annotate({ description: "The person's legal name." }),
        }),
      ).annotate({
        description: 'The grantor of the trust. Will be present if the `category` is `revocable`.',
      }),
      name: Schema.String.annotate({ description: "The trust's name" }),
      tax_identifier: Schema.NullOr(Schema.String).annotate({
        description: 'The Employer Identification Number (EIN) of the trust itself.',
      }),
      trustees: Schema.Array(
        Schema.Struct({
          individual: Schema.NullOr(
            Schema.Struct({
              address: Schema.Struct({
                city: Schema.String.annotate({ description: 'The city of the address.' }),
                line1: Schema.String.annotate({ description: 'The first line of the address.' }),
                line2: Schema.NullOr(Schema.String).annotate({
                  description: 'The second line of the address.',
                }),
                state: Schema.String.annotate({
                  description:
                    'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                }),
                zip: Schema.String.annotate({ description: 'The ZIP code of the address.' }),
              }).annotate({
                description: "The person's address.",
                jsonSchemaExamples: [
                  {
                    city: 'New York',
                    line1: '33 Liberty Street',
                    line2: null,
                    state: 'NY',
                    zip: '10045',
                  },
                ],
              }),
              date_of_birth: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: "The person's date of birth in YYYY-MM-DD format." }),
              identification: Schema.Struct({
                method: Schema.Literals([
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ]).annotate({
                  description: "A method that can be used to verify the individual's identity.",
                }),
                number_last4: Schema.String.annotate({
                  description:
                    "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                }),
              }).annotate({ description: "A means of verifying the person's identity." }),
              name: Schema.String.annotate({ description: "The person's legal name." }),
            }),
          ).annotate({
            description:
              "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
          }),
          structure: Schema.Literal('individual').annotate({
            description: 'The structure of the trustee. Will always be equal to `individual`.',
          }),
        }),
      ).annotate({ description: 'The trustees of the trust.' }),
    }),
  ).annotate({
    description: 'Details of the trust entity. Will be present if `structure` is equal to `trust`.',
  }),
  type: Schema.Literal('entity').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `entity`.",
  }),
}).annotate({
  description:
    'Entities are the legal entities that own accounts. They can be people, corporations, partnerships, or trusts.',
  jsonSchemaExamples: [
    {
      corporation: {
        address: {
          city: 'New York',
          line1: '33 Liberty Street',
          line2: null,
          state: 'NY',
          zip: '10045',
        },
        beneficial_owners: [
          {
            company_title: 'CEO',
            individual: {
              address: {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
              date_of_birth: '1970-01-31',
              identification: {
                country: 'US',
                method: 'social_security_number',
                number_last4: '1120',
              },
              name: 'Ian Crease',
            },
            prong: 'control',
          },
        ],
        incorporation_state: 'NY',
        name: 'National Phonograph Company',
        tax_identifier: '602214076',
        website: 'https://example.com',
      },
      description: null,
      id: 'entity_n8y8tnk2p9339ti393yi',
      joint: null,
      natural_person: null,
      relationship: 'informational',
      structure: 'corporation',
      supplemental_documents: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }],
      trust: null,
      type: 'entity',
    },
  ],
})

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const EntityListSchema = Schema.Struct({
  data: Schema.Array(EntitySchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Entity objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          corporation: {
            address: {
              city: 'New York',
              line1: '33 Liberty Street',
              line2: null,
              state: 'NY',
              zip: '10045',
            },
            beneficial_owners: [
              {
                company_title: 'CEO',
                individual: {
                  address: {
                    city: 'New York',
                    line1: '33 Liberty Street',
                    line2: null,
                    state: 'NY',
                    zip: '10045',
                  },
                  date_of_birth: '1970-01-31',
                  identification: {
                    country: 'US',
                    method: 'social_security_number',
                    number_last4: '1120',
                  },
                  name: 'Ian Crease',
                },
                prong: 'control',
              },
            ],
            incorporation_state: 'NY',
            name: 'National Phonograph Company',
            tax_identifier: '602214076',
            website: 'https://example.com',
          },
          description: null,
          id: 'entity_n8y8tnk2p9339ti393yi',
          joint: null,
          natural_person: null,
          relationship: 'informational',
          structure: 'corporation',
          supplemental_documents: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }],
          trust: null,
          type: 'entity',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type EntityList = Schema.Schema.Type<typeof EntityListSchema>

export const ErrorSchema = Schema.Union([
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(404),
    title: Schema.String,
    type: Schema.Literal('api_method_not_found_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(403),
    title: Schema.String,
    type: Schema.Literal('environment_mismatch_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(409),
    title: Schema.String,
    type: Schema.Literal('idempotency_conflict_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(422),
    title: Schema.String,
    type: Schema.Literal('idempotency_unprocessable_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(403),
    title: Schema.String,
    type: Schema.Literal('insufficient_permissions_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(500),
    title: Schema.String,
    type: Schema.Literal('internal_server_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(401),
    title: Schema.String,
    type: Schema.Literal('invalid_api_key_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(409),
    title: Schema.String,
    type: Schema.Literal('invalid_operation_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    errors: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description: 'All errors related to parsing the request parameters.',
      }),
    ),
    status: Schema.Literal(400),
    title: Schema.String,
    type: Schema.Literal('invalid_parameters_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(400),
    title: Schema.String,
    type: Schema.Literal('malformed_request_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(404),
    title: Schema.String,
    type: Schema.Literal('object_not_found_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    status: Schema.Literal(403),
    title: Schema.String,
    type: Schema.Literal('private_feature_error'),
  }),
  Schema.Struct({
    detail: Schema.NullOr(Schema.String),
    retry_after: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: '' }),
    ),
    status: Schema.Literal(429),
    title: Schema.String,
    type: Schema.Literal('rate_limited_error'),
  }),
])

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventSchema = Schema.Struct({
  associated_object_id: Schema.String.annotate({
    description: 'The identifier of the object that generated this Event.',
  }),
  associated_object_type: Schema.String.annotate({
    description: 'The type of the object that generated this Event.',
  }),
  category: Schema.Literals([
    'account.created',
    'account.updated',
    'account_number.created',
    'account_number.updated',
    'account_statement.created',
    'account_transfer.created',
    'account_transfer.updated',
    'ach_prenotification.created',
    'ach_prenotification.updated',
    'ach_transfer.created',
    'ach_transfer.updated',
    'card.created',
    'card.updated',
    'card_dispute.created',
    'card_dispute.updated',
    'check_deposit.created',
    'check_deposit.updated',
    'check_transfer.created',
    'check_transfer.updated',
    'declined_transaction.created',
    'digital_wallet_token.created',
    'digital_wallet_token.updated',
    'document.created',
    'entity.created',
    'entity.updated',
    'external_account.created',
    'file.created',
    'group.updated',
    'group.heartbeat',
    'inbound_ach_transfer_return.created',
    'inbound_ach_transfer_return.updated',
    'inbound_wire_drawdown_request.created',
    'oauth_connection.created',
    'oauth_connection.deactivated',
    'pending_transaction.created',
    'pending_transaction.updated',
    'real_time_decision.card_authorization_requested',
    'real_time_decision.digital_wallet_token_requested',
    'real_time_decision.digital_wallet_authentication_requested',
    'real_time_payments_transfer.created',
    'real_time_payments_transfer.updated',
    'real_time_payments_request_for_payment.created',
    'real_time_payments_request_for_payment.updated',
    'transaction.created',
    'wire_drawdown_request.created',
    'wire_drawdown_request.updated',
    'wire_transfer.created',
    'wire_transfer.updated',
  ]).annotate({
    description:
      'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the Event was created.' }),
  id: Schema.String.annotate({ description: 'The Event identifier.' }),
  type: Schema.Literal('event').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `event`.",
  }),
}).annotate({
  description:
    'Events are records of things that happened to objects in the API. They also result in webhooks being generated.',
  jsonSchemaExamples: [
    {
      associated_object_id: 'account_in71c4amph0vgo2qllky',
      associated_object_type: 'account',
      category: 'account.created',
      created_at: '2020-01-31T23:59:59Z',
      id: 'event_001dzz0r20rzr4zrhrr1364hy80',
      type: 'event',
    },
  ],
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventListSchema = Schema.Struct({
  data: Schema.Array(EventSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Event objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          associated_object_id: 'account_in71c4amph0vgo2qllky',
          associated_object_type: 'account',
          category: 'account.created',
          created_at: '2020-01-31T23:59:59Z',
          id: 'event_001dzz0r20rzr4zrhrr1364hy80',
          type: 'event',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type EventList = Schema.Schema.Type<typeof EventListSchema>

export const EventSubscriptionSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the event subscription was created.' }),
  id: Schema.String.annotate({ description: 'The event subscription identifier.' }),
  selected_event_category: Schema.NullOr(
    Schema.Literals([
      'account.created',
      'account.updated',
      'account_number.created',
      'account_number.updated',
      'account_statement.created',
      'account_transfer.created',
      'account_transfer.updated',
      'ach_prenotification.created',
      'ach_prenotification.updated',
      'ach_transfer.created',
      'ach_transfer.updated',
      'card.created',
      'card.updated',
      'card_dispute.created',
      'card_dispute.updated',
      'check_deposit.created',
      'check_deposit.updated',
      'check_transfer.created',
      'check_transfer.updated',
      'declined_transaction.created',
      'digital_wallet_token.created',
      'digital_wallet_token.updated',
      'document.created',
      'entity.created',
      'entity.updated',
      'external_account.created',
      'file.created',
      'group.updated',
      'group.heartbeat',
      'inbound_ach_transfer_return.created',
      'inbound_ach_transfer_return.updated',
      'inbound_wire_drawdown_request.created',
      'oauth_connection.created',
      'oauth_connection.deactivated',
      'pending_transaction.created',
      'pending_transaction.updated',
      'real_time_decision.card_authorization_requested',
      'real_time_decision.digital_wallet_token_requested',
      'real_time_decision.digital_wallet_authentication_requested',
      'real_time_payments_transfer.created',
      'real_time_payments_transfer.updated',
      'real_time_payments_request_for_payment.created',
      'real_time_payments_request_for_payment.updated',
      'transaction.created',
      'wire_drawdown_request.created',
      'wire_drawdown_request.updated',
      'wire_transfer.created',
      'wire_transfer.updated',
    ]),
  ).annotate({
    description:
      'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
  }),
  shared_secret: Schema.String.annotate({
    description: 'The key that will be used to sign webhooks.',
  }),
  status: Schema.Literals(['active', 'disabled', 'deleted', 'requires_attention']).annotate({
    description: "This indicates if we'll send notifications to this subscription.",
  }),
  type: Schema.Literal('event_subscription').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `event_subscription`.",
  }),
  url: Schema.String.annotate({ description: "The webhook url where we'll send notifications." }),
}).annotate({
  description:
    'Webhooks are event notifications we send to you by HTTPS POST requests. Event Subscriptions are how you configure your application to listen for them. You can create an Event Subscription through your [developer dashboard](https://dashboard.increase.com/developers/webhooks) or the API. For more information, see our [webhooks guide](https://increase.com/documentation/webhooks).',
  jsonSchemaExamples: [
    {
      created_at: '2020-01-31T23:59:59Z',
      id: 'event_subscription_001dzz0r20rcdxgb013zqb8m04g',
      selected_event_category: null,
      shared_secret: 'b88l20',
      status: 'active',
      type: 'event_subscription',
      url: 'https://website.com/webhooks',
    },
  ],
})

export type EventSubscription = Schema.Schema.Type<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = Schema.Struct({
  data: Schema.Array(EventSubscriptionSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Event Subscription objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          created_at: '2020-01-31T23:59:59Z',
          id: 'event_subscription_001dzz0r20rcdxgb013zqb8m04g',
          selected_event_category: null,
          shared_secret: 'b88l20',
          status: 'active',
          type: 'event_subscription',
          url: 'https://website.com/webhooks',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type EventSubscriptionList = Schema.Schema.Type<typeof EventSubscriptionListSchema>

export const ExternalAccountSchema = Schema.Struct({
  account_number: Schema.String.annotate({ description: 'The destination account number.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
  }),
  description: Schema.String.annotate({
    description: "The External Account's description for display purposes.",
  }),
  funding: Schema.Literals(['checking', 'savings', 'other']).annotate({
    description: 'The type of the account to which the transfer will be sent.',
  }),
  id: Schema.String.annotate({ description: "The External Account's identifier." }),
  routing_number: Schema.String.annotate({
    description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  }),
  status: Schema.Literals(['active', 'archived']).annotate({
    description: "The External Account's status.",
  }),
  type: Schema.Literal('external_account').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `external_account`.",
  }),
  verification_status: Schema.Literals(['unverified', 'pending', 'verified']).annotate({
    description: 'If you have verified ownership of the External Account.',
  }),
}).annotate({
  description:
    'External Accounts represent accounts at financial institutions other than Increase. You can use this API to store their details for reuse.',
  jsonSchemaExamples: [
    {
      account_number: '987654321',
      created_at: '2020-01-31T23:59:59Z',
      description: 'Landlord',
      funding: 'checking',
      id: 'external_account_ukk55lr923a3ac0pp7iv',
      routing_number: '101050001',
      status: 'active',
      type: 'external_account',
      verification_status: 'verified',
    },
  ],
})

export type ExternalAccount = Schema.Schema.Type<typeof ExternalAccountSchema>

export const ExternalAccountListSchema = Schema.Struct({
  data: Schema.Array(ExternalAccountSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of External Account objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_number: '987654321',
          created_at: '2020-01-31T23:59:59Z',
          description: 'Landlord',
          funding: 'checking',
          id: 'external_account_ukk55lr923a3ac0pp7iv',
          routing_number: '101050001',
          status: 'active',
          type: 'external_account',
          verification_status: 'verified',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type ExternalAccountList = Schema.Schema.Type<typeof ExternalAccountListSchema>

export const FileSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the File was created.' }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'A description of the File.' }),
  direction: Schema.Literals(['to_increase', 'from_increase']).annotate({
    description: 'Whether the File was generated by Increase or by you and sent to Increase.',
  }),
  download_url: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
  }),
  filename: Schema.NullOr(Schema.String).annotate({
    description: 'The filename that was provided upon upload or generated by Increase.',
  }),
  id: Schema.String.annotate({ description: "The File's identifier." }),
  purpose: Schema.Literals([
    'check_image_front',
    'check_image_back',
    'form_1099_int',
    'form_ss_4',
    'identity_document',
    'increase_statement',
    'other',
    'trust_formation_document',
    'digital_wallet_artwork',
    'digital_wallet_app_icon',
    'entity_supplemental_document',
  ]).annotate({
    description:
      'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
  }),
  type: Schema.Literal('file').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `file`.",
  }),
}).annotate({
  description:
    "Files are objects that represent a file hosted on Increase's servers. The file may have been uploaded by you (for example, when uploading a check image) or it may have been created by Increase (for example, an autogenerated statement PDF).",
  jsonSchemaExamples: [
    {
      created_at: '2020-01-31T23:59:59Z',
      description: '2022-05 statement for checking account',
      direction: 'from_increase',
      download_url: 'https://api.increase.com/files/file_makxrc67oh9l6sg7w9yc/download',
      filename: 'statement.pdf',
      id: 'file_makxrc67oh9l6sg7w9yc',
      purpose: 'increase_statement',
      type: 'file',
    },
  ],
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileListSchema = Schema.Struct({
  data: Schema.Array(FileSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of File objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          created_at: '2020-01-31T23:59:59Z',
          description: '2022-05 statement for checking account',
          direction: 'from_increase',
          download_url: 'https://api.increase.com/files/file_makxrc67oh9l6sg7w9yc/download',
          filename: 'statement.pdf',
          id: 'file_makxrc67oh9l6sg7w9yc',
          purpose: 'increase_statement',
          type: 'file',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type FileList = Schema.Schema.Type<typeof FileListSchema>

export const GroupSchema = Schema.Struct({
  ach_debit_status: Schema.Literals(['disabled', 'enabled']).annotate({
    description: 'If the Group is allowed to create ACH debits.',
  }),
  activation_status: Schema.Literals(['unactivated', 'activated']).annotate({
    description: 'If the Group is activated or not.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
  }),
  id: Schema.String.annotate({ description: 'The Group identifier.' }),
  type: Schema.Literal('group').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `group`.",
  }),
}).annotate({
  description:
    'Groups represent organizations using Increase. You can retrieve information about your own organization via the API, or (more commonly) OAuth platforms can retrieve information about the organizations that have granted them access.',
  jsonSchemaExamples: [
    {
      ach_debit_status: 'disabled',
      activation_status: 'activated',
      created_at: '2020-01-31T23:59:59Z',
      id: 'group_1g4mhziu6kvrs3vz35um',
      type: 'group',
    },
  ],
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const InboundAchTransferReturnSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Inbound ACH Transfer Return.' }),
  inbound_ach_transfer_transaction_id: Schema.String.annotate({
    description: 'The ID for the Transaction that is being returned.',
  }),
  reason: Schema.Literals([
    'authorization_revoked_by_customer',
    'payment_stopped',
    'customer_advised_unauthorized_improper_ineligible_or_incomplete',
    'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
    'beneficiary_or_account_holder_deceased',
    'credit_entry_refused_by_receiver',
    'duplicate_entry',
    'corporate_customer_advised_not_authorized',
  ]).annotate({
    description:
      'The reason why this transfer will be returned. This is sent to the initiating bank.',
  }),
  status: Schema.Literals(['pending_submitting', 'submitted']).annotate({
    description: 'The lifecycle status of the transfer.',
  }),
  submission: Schema.NullOr(
    Schema.Struct({
      submitted_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When the ACH transfer return was sent to FedACH.' }),
      trace_number: Schema.String.annotate({ description: 'The trace number for the submission.' }),
    }),
  ).annotate({
    description: 'After the return is submitted to FedACH, this will contain supplemental details.',
    jsonSchemaExamples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction refunding the transfer.',
  }),
  type: Schema.Literal('inbound_ach_transfer_return').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
  }),
}).annotate({
  description:
    "If unauthorized activity occurs via ACH, you can create an Inbound ACH Transfer Return and we'll reverse the transaction. You can create an Inbound ACH Transfer return the first two days after receiving an Inbound ACH Transfer.",
  jsonSchemaExamples: [
    {
      class_name: 'inbound_ach_transfer_return',
      id: 'inbound_ach_transfer_return_fhcxk5huskwhmt7iz0gk',
      inbound_ach_transfer_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      reason: 'payment_stopped',
      status: 'submitted',
      submission: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
      transaction_id: null,
      type: 'inbound_ach_transfer_return',
    },
  ],
})

export type InboundAchTransferReturn = Schema.Schema.Type<typeof InboundAchTransferReturnSchema>

export const InboundAchTransferReturnListSchema = Schema.Struct({
  data: Schema.Array(InboundAchTransferReturnSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Inbound ACH Transfer Return objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          class_name: 'inbound_ach_transfer_return',
          id: 'inbound_ach_transfer_return_fhcxk5huskwhmt7iz0gk',
          inbound_ach_transfer_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          reason: 'payment_stopped',
          status: 'submitted',
          submission: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
          transaction_id: null,
          type: 'inbound_ach_transfer_return',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type InboundAchTransferReturnList = Schema.Schema.Type<
  typeof InboundAchTransferReturnListSchema
>

export const InboundAchTransferSimulationResultSchema = Schema.Struct({
  declined_transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the Account the Declined Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description: 'This is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Declined Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Declined Transaction came through.',
      }),
      source: Schema.Struct({
        ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_id: Schema.String.annotate({ description: '' }),
            originator_company_name: Schema.String.annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'credit_entry_refused_by_receiver',
              'duplicate_return',
              'entity_not_active',
              'transaction_not_allowed',
              'group_locked',
              'insufficient_funds',
              'no_ach_route',
              'originator_request',
            ]).annotate({ description: 'Why the ACH transfer was declined.' }),
            receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          ],
        }),
        card_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
              description:
                'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            }),
            merchant_acceptor_id: Schema.String.annotate({
              description:
                'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            merchant_city: Schema.NullOr(Schema.String).annotate({
              description: 'The city the merchant resides in.',
            }),
            merchant_country: Schema.NullOr(Schema.String).annotate({
              description: 'The country the merchant resides in.',
            }),
            merchant_descriptor: Schema.String.annotate({
              description: 'The merchant descriptor of the merchant the card is transacting with.',
            }),
            merchant_state: Schema.NullOr(Schema.String).annotate({
              description: 'The state the merchant resides in.',
            }),
            network: Schema.Literal('visa').annotate({
              description: 'The payment network used to process this card authorization',
            }),
            network_details: Schema.Struct({
              visa: Schema.Struct({
                electronic_commerce_indicator: Schema.NullOr(
                  Schema.Literals([
                    'mail_phone_order',
                    'recurring',
                    'installment',
                    'unknown_mail_phone_order',
                    'secure_electronic_commerce',
                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                    'non_authenticated_security_transaction',
                    'non_secure_transaction',
                  ]),
                ).annotate({
                  description:
                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                }),
                point_of_service_entry_mode: Schema.NullOr(
                  Schema.Literals([
                    'manual',
                    'magnetic_stripe_no_cvv',
                    'optical_code',
                    'integrated_circuit_card',
                    'contactless',
                    'credential_on_file',
                    'magnetic_stripe',
                    'contactless_magnetic_stripe',
                    'integrated_circuit_card_no_cvv',
                  ]),
                ).annotate({
                  description:
                    "The method used to enter the cardholder's primary account number and card expiration date",
                }),
              }).annotate({ description: 'Fields specific to the `visa` network' }),
            }).annotate({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            }),
            reason: Schema.Literals([
              'card_not_active',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'cvv2_mismatch',
              'transaction_not_allowed',
              'breaches_limit',
              'webhook_declined',
              'webhook_timed_out',
              'declined_by_stand_in_processing',
            ]).annotate({ description: 'Why the transaction was declined.' }),
          }),
        ).annotate({
          description:
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              digital_wallet_token_id: null,
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
              network: 'visa',
              network_details: {
                visa: {
                  electronic_commerce_indicator: 'secure_electronic_commerce',
                  point_of_service_entry_mode: 'manual',
                },
              },
              real_time_decision_id: null,
              reason: 'insufficient_funds',
            },
          ],
        }),
        card_route_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        category: Schema.Literals([
          'ach_decline',
          'card_decline',
          'check_decline',
          'inbound_real_time_payments_transfer_decline',
          'international_ach_decline',
          'card_route_decline',
          'other',
        ]).annotate({
          description:
            'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            auxiliary_on_us: Schema.NullOr(Schema.String).annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'unable_to_locate_account',
              'unable_to_process',
              'refer_to_image',
              'stop_payment_requested',
              'returned',
            ]).annotate({ description: 'Why the check was declined.' }),
          }),
        ).annotate({
          description:
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          jsonSchemaExamples: [
            { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
          ],
        }),
        inbound_real_time_payments_transfer_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            creditor_name: Schema.String.annotate({
              description:
                'The name the sender of the transfer specified as the recipient of the transfer.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            }),
            debtor_account_number: Schema.String.annotate({
              description: 'The account number of the account that sent the transfer.',
            }),
            debtor_name: Schema.String.annotate({
              description: 'The name provided by the sender of the transfer.',
            }),
            debtor_routing_number: Schema.String.annotate({
              description: 'The routing number of the account that sent the transfer.',
            }),
            reason: Schema.Literals([
              'account_number_canceled',
              'account_number_disabled',
              'group_locked',
              'entity_not_active',
              'real_time_payments_not_enabled',
            ]).annotate({ description: 'Why the transfer was declined.' }),
            remittance_information: Schema.NullOr(Schema.String).annotate({
              description: 'Additional information included with the transfer.',
            }),
            transaction_identification: Schema.String.annotate({
              description:
                'The Real Time Payments network identification of the declined transfer.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              creditor_name: 'Ian Crease',
              currency: 'USD',
              debtor_account_number: '987654321',
              debtor_name: 'National Phonograph Company',
              debtor_routing_number: '101050001',
              reason: 'account_number_disabled',
              remittance_information: 'Invoice 29582',
              transaction_identification: '20220501234567891T1BSLZO01745013025',
            },
          ],
        }),
        international_ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            destination_country_code: Schema.String.annotate({ description: '' }),
            destination_currency_code: Schema.String.annotate({ description: '' }),
            foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
            foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
            foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            international_transaction_type_code: Schema.String.annotate({ description: '' }),
            originating_currency_code: Schema.String.annotate({ description: '' }),
            originating_depository_financial_institution_branch_country: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            originator_city: Schema.String.annotate({ description: '' }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_country: Schema.String.annotate({ description: '' }),
            originator_identification: Schema.String.annotate({ description: '' }),
            originator_name: Schema.String.annotate({ description: '' }),
            originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_state_or_province: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_street_address: Schema.String.annotate({ description: '' }),
            payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
            payment_related_information2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_city: Schema.String.annotate({ description: '' }),
            receiver_country: Schema.String.annotate({ description: '' }),
            receiver_identification_number: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_street_address: Schema.String.annotate({ description: '' }),
            receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
            receiving_depository_financial_institution_country: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              destination_country_code: 'US',
              destination_currency_code: 'USD',
              foreign_exchange_indicator: 'fixed_to_fixed',
              foreign_exchange_reference: null,
              foreign_exchange_reference_indicator: 'blank',
              foreign_payment_amount: 199,
              foreign_trace_number: null,
              international_transaction_type_code: 'internet_initiated',
              originating_currency_code: 'USD',
              originating_depository_financial_institution_branch_country: 'US',
              originating_depository_financial_institution_id: '091000019',
              originating_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              originating_depository_financial_institution_name: 'WELLS FARGO BANK',
              originator_city: 'BERLIN',
              originator_company_entry_description: 'RETRY PYMT',
              originator_country: 'DE',
              originator_identification: '770510487A',
              originator_name: 'BERGHAIN',
              originator_postal_code: '50825',
              originator_state_or_province: null,
              originator_street_address: 'Ruedersdorferstr. 7',
              payment_related_information: null,
              payment_related_information2: null,
              receiver_city: 'BEVERLY HILLS',
              receiver_country: 'US',
              receiver_identification_number: '1018790279274',
              receiver_postal_code: '90210',
              receiver_state_or_province: 'CA',
              receiver_street_address: '123 FAKE ST',
              receiving_company_or_individual_name: 'IAN CREASE',
              receiving_depository_financial_institution_country: 'US',
              receiving_depository_financial_institution_id: '101050001',
              receiving_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              receiving_depository_financial_institution_name:
                'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
              trace_number: '010202909100090',
            },
          ],
        }),
      }).annotate({
        description:
          "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
        jsonSchemaExamples: [
          {
            ach_decline: {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
            category: 'ach_decline',
          },
        ],
      }),
      type: Schema.Literal('declined_transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the ACH Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_ach_transfer`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1750,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'declined_transaction_17jbn0yyhvkt4v4ooym8',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          ach_decline: {
            amount: 1750,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            reason: 'insufficient_funds',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
          category: 'ach_decline',
        },
        type: 'declined_transaction',
      },
    ],
  }),
  transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the Account the Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description:
          'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Transaction came through.',
      }),
      source: Schema.Struct({
        account_transfer_intention: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            description: Schema.String.annotate({
              description: 'The description you chose to give the transfer.',
            }),
            destination_account_id: Schema.String.annotate({
              description: 'The identifier of the Account to where the Account Transfer was sent.',
            }),
            source_account_id: Schema.String.annotate({
              description:
                'The identifier of the Account from where the Account Transfer was sent.',
            }),
            transfer_id: Schema.String.annotate({
              description:
                'The identifier of the Account Transfer that led to this Pending Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              description: 'Frederick S. Holmes',
              destination_account_id: 'account_uf16sut2ct5bevmq3eh',
              source_account_id: 'account_in71c4amph0vgo2qllky',
              transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
            },
          ],
        }),
        ach_check_conversion: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            file_id: Schema.String.annotate({
              description: 'The identifier of the File containing an image of the returned check.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
          jsonSchemaExamples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
        }),
        ach_check_conversion_return: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            return_reason_code: Schema.String.annotate({
              description: 'Why the transfer was returned.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
          jsonSchemaExamples: [{ amount: 100, return_reason_code: '' }],
        }),
        ach_transfer_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            routing_number: Schema.String.annotate({ description: '' }),
            statement_descriptor: Schema.String.annotate({ description: '' }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              routing_number: '101050001',
              statement_descriptor: 'Frederick S. Holmes',
              transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
            },
          ],
        }),
        ach_transfer_rejection: Schema.NullOr(
          Schema.Struct({
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
        }),
        ach_transfer_return: Schema.NullOr(
          Schema.Struct({
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
            }),
            return_reason_code: Schema.Literals([
              'insufficient_fund',
              'no_account',
              'account_closed',
              'invalid_account_number_structure',
              'account_frozen_entry_returned_per_ofac_instruction',
              'credit_entry_refused_by_receiver',
              'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
              'corporate_customer_advised_not_authorized',
              'payment_stopped',
              'non_transaction_account',
              'uncollected_funds',
              'routing_number_check_digit_error',
              'customer_advised_unauthorized_improper_ineligible_or_incomplete',
              'amount_field_error',
              'authorization_revoked_by_customer',
              'invalid_ach_routing_number',
              'file_record_edit_criteria',
              'enr_invalid_individual_name',
              'returned_per_odfi_request',
              'addenda_error',
              'limited_participation_dfi',
              'incorrectly_coded_outbound_international_payment',
              'other',
            ]).annotate({ description: 'Why the ACH Transfer was returned.' }),
            transaction_id: Schema.String.annotate({
              description: 'The identifier of the Tranasaction associated with this return.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer associated with this return.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
          jsonSchemaExamples: [
            {
              created_at: '2020-01-31T23:59:59Z',
              return_reason_code: 'insufficient_fund',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
          ],
        }),
        card_dispute_acceptance: Schema.NullOr(
          Schema.Struct({
            accepted_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
            }),
            card_dispute_id: Schema.String.annotate({
              description: 'The identifier of the Card Dispute that was accepted.',
            }),
            transaction_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Transaction that was created to return the disputed funds to your account.',
            }),
          }),
        ).annotate({
          description:
            'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
          jsonSchemaExamples: [
            {
              accepted_at: '2020-01-31T23:59:59Z',
              card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        card_refund: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            card_settlement_transaction_id: Schema.NullOr(Schema.String).annotate({
              description: 'The identifier for the Transaction this refunds, if any.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            type: Schema.Literal('card_refund').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `card_refund`.",
            }),
          }),
        ).annotate({
          description:
            'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              currency: 'USD',
              type: 'card_refund',
            },
          ],
        }),
        card_route_refund: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
          jsonSchemaExamples: [
            {
              amount: 1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        card_route_settlement: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
          jsonSchemaExamples: [
            {
              amount: 1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        card_settlement: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
            }),
            merchant_category_code: Schema.String.annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
            pending_transaction_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Pending Transaction associated with this Transaction.',
            }),
            presentment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's presentment currency.",
            }),
            presentment_currency: Schema.String.annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
            }),
            type: Schema.Literal('card_settlement').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `card_settlement`.",
            }),
          }),
        ).annotate({
          description:
            'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              merchant_category_code: '5734',
              merchant_city: 'New York',
              merchant_country: 'US',
              merchant_name: 'AMAZON.COM',
              merchant_state: 'NY',
              pending_transaction_id: null,
              presentment_amount: 100,
              presentment_currency: 'USD',
              type: 'card_settlement',
            },
          ],
        }),
        category: Schema.Literals([
          'account_transfer_intention',
          'ach_check_conversion_return',
          'ach_check_conversion',
          'ach_transfer_intention',
          'ach_transfer_rejection',
          'ach_transfer_return',
          'card_dispute_acceptance',
          'card_refund',
          'card_settlement',
          'check_deposit_acceptance',
          'check_deposit_return',
          'check_transfer_intention',
          'check_transfer_return',
          'check_transfer_rejection',
          'check_transfer_stop_payment_request',
          'dispute_resolution',
          'empyreal_cash_deposit',
          'inbound_ach_transfer',
          'inbound_ach_transfer_return_intention',
          'inbound_check',
          'inbound_international_ach_transfer',
          'inbound_real_time_payments_transfer_confirmation',
          'inbound_wire_drawdown_payment_reversal',
          'inbound_wire_drawdown_payment',
          'inbound_wire_reversal',
          'inbound_wire_transfer',
          'interest_payment',
          'internal_general_ledger_transaction',
          'internal_source',
          'card_route_refund',
          'card_route_settlement',
          'real_time_payments_transfer_acknowledgement',
          'sample_funds',
          'wire_drawdown_payment_intention',
          'wire_drawdown_payment_rejection',
          'wire_transfer_intention',
          'wire_transfer_rejection',
          'other',
        ]).annotate({
          description:
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_deposit_acceptance: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({
              description: 'The account number printed on the check.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            auxiliary_on_us: Schema.NullOr(Schema.String).annotate({
              description:
                'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            }),
            check_deposit_id: Schema.String.annotate({
              description: 'The ID of the Check Deposit that was accepted.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            routing_number: Schema.String.annotate({
              description: 'The routing number printed on the check.',
            }),
            serial_number: Schema.NullOr(Schema.String).annotate({
              description:
                'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            }),
          }),
        ).annotate({
          description:
            'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              auxiliary_on_us: '101',
              check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
              currency: 'USD',
              routing_number: '101050001',
              serial_number: null,
            },
          ],
        }),
        check_deposit_return: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            check_deposit_id: Schema.String.annotate({
              description: 'The identifier of the Check Deposit that was returned.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            return_reason: Schema.Literals([
              'ach_conversion_not_supported',
              'closed_account',
              'duplicate_submission',
              'insufficient_funds',
              'no_account',
              'not_authorized',
              'stale_dated',
              'stop_payment',
              'unknown_reason',
              'unmatched_details',
              'unreadable_image',
            ]).annotate({ description: '' }),
            returned_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
            }),
            transaction_id: Schema.String.annotate({
              description:
                'The identifier of the transaction that reversed the original check deposit transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
              currency: 'USD',
              return_reason: 'insufficient_funds',
              returned_at: '2020-01-31T23:59:59Z',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        check_transfer_intention: Schema.NullOr(
          Schema.Struct({
            address_city: Schema.String.annotate({
              description: "The city of the check's destination.",
            }),
            address_line1: Schema.String.annotate({
              description: "The street address of the check's destination.",
            }),
            address_line2: Schema.NullOr(Schema.String).annotate({
              description: "The second line of the address of the check's destination.",
            }),
            address_state: Schema.String.annotate({
              description: "The state of the check's destination.",
            }),
            address_zip: Schema.String.annotate({
              description: "The postal code of the check's destination.",
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            }),
            recipient_name: Schema.String.annotate({
              description: 'The name that will be printed on the check.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the Check Transfer with which this is associated.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
          jsonSchemaExamples: [
            {
              address_city: 'New York',
              address_line1: '33 Liberty Street',
              address_line2: null,
              address_state: 'NY',
              address_zip: '10045',
              amount: 1000,
              currency: 'USD',
              recipient_name: 'Ian Crease',
              transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
            },
          ],
        }),
        check_transfer_rejection: Schema.NullOr(
          Schema.Struct({
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the Check Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
        }),
        check_transfer_return: Schema.NullOr(
          Schema.Struct({
            file_id: Schema.NullOr(Schema.String).annotate({
              description: 'If available, a document with additional information about the return.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the returned Check Transfer.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
          jsonSchemaExamples: [
            { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
          ],
        }),
        check_transfer_stop_payment_request: Schema.NullOr(
          Schema.Struct({
            requested_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time the stop-payment was requested.' }),
            transaction_id: Schema.String.annotate({
              description: 'The transaction ID of the corresponding credit transaction.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The ID of the check transfer that was stopped.',
            }),
            type: Schema.Literal('check_transfer_stop_payment_request').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
          jsonSchemaExamples: [
            {
              requested_at: '2020-01-31T23:59:59Z',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
              type: 'check_transfer_stop_payment_request',
            },
          ],
        }),
        dispute_resolution: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            disputed_transaction_id: Schema.String.annotate({
              description: 'The identifier of the Transaction that was disputed.',
            }),
          }),
        ).annotate({
          description:
            'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        empyreal_cash_deposit: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            bag_id: Schema.String.annotate({ description: '' }),
            deposit_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
          jsonSchemaExamples: [
            { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
          ],
        }),
        inbound_ach_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_company_id: Schema.String.annotate({ description: '' }),
            originator_company_name: Schema.String.annotate({ description: '' }),
            receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_entry_description: 'RESERVE',
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          ],
        }),
        inbound_check: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            check_front_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
            check_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            check_rear_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
          }),
        ).annotate({
          description:
            'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              check_number: '       00000123',
              check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              currency: 'USD',
            },
          ],
        }),
        inbound_international_ach_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            destination_country_code: Schema.String.annotate({ description: '' }),
            destination_currency_code: Schema.String.annotate({ description: '' }),
            foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
            foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
            foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            international_transaction_type_code: Schema.String.annotate({ description: '' }),
            originating_currency_code: Schema.String.annotate({ description: '' }),
            originating_depository_financial_institution_branch_country: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            originator_city: Schema.String.annotate({ description: '' }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_country: Schema.String.annotate({ description: '' }),
            originator_identification: Schema.String.annotate({ description: '' }),
            originator_name: Schema.String.annotate({ description: '' }),
            originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_state_or_province: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_street_address: Schema.String.annotate({ description: '' }),
            payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
            payment_related_information2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_city: Schema.String.annotate({ description: '' }),
            receiver_country: Schema.String.annotate({ description: '' }),
            receiver_identification_number: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_street_address: Schema.String.annotate({ description: '' }),
            receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
            receiving_depository_financial_institution_country: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              destination_country_code: 'US',
              destination_currency_code: 'USD',
              foreign_exchange_indicator: 'fixed_to_fixed',
              foreign_exchange_reference: null,
              foreign_exchange_reference_indicator: 'blank',
              foreign_payment_amount: 199,
              foreign_trace_number: null,
              international_transaction_type_code: 'internet_initiated',
              originating_currency_code: 'USD',
              originating_depository_financial_institution_branch_country: 'US',
              originating_depository_financial_institution_id: '091000019',
              originating_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              originating_depository_financial_institution_name: 'WELLS FARGO BANK',
              originator_city: 'BERLIN',
              originator_company_entry_description: 'RETRY PYMT',
              originator_country: 'DE',
              originator_identification: '770510487A',
              originator_name: 'BERGHAIN',
              originator_postal_code: '50825',
              originator_state_or_province: null,
              originator_street_address: 'Ruedersdorferstr. 7',
              payment_related_information: null,
              payment_related_information2: null,
              receiver_city: 'BEVERLY HILLS',
              receiver_country: 'US',
              receiver_identification_number: '1018790279274',
              receiver_postal_code: '90210',
              receiver_state_or_province: 'CA',
              receiver_street_address: '123 FAKE ST',
              receiving_company_or_individual_name: 'IAN CREASE',
              receiving_depository_financial_institution_country: 'US',
              receiving_depository_financial_institution_id: '101050001',
              receiving_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              receiving_depository_financial_institution_name:
                'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
              trace_number: '010202909100090',
            },
          ],
        }),
        inbound_real_time_payments_transfer_confirmation: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
            }),
            creditor_name: Schema.String.annotate({
              description:
                'The name the sender of the transfer specified as the recipient of the transfer.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            }),
            debtor_account_number: Schema.String.annotate({
              description: 'The account number of the account that sent the transfer.',
            }),
            debtor_name: Schema.String.annotate({
              description: 'The name provided by the sender of the transfer.',
            }),
            debtor_routing_number: Schema.String.annotate({
              description: 'The routing number of the account that sent the transfer.',
            }),
            remittance_information: Schema.NullOr(Schema.String).annotate({
              description: 'Additional information included with the transfer.',
            }),
            transaction_identification: Schema.String.annotate({
              description: 'The Real Time Payments network identification of the transfer',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              creditor_name: 'Ian Crease',
              currency: 'USD',
              debtor_account_number: '987654321',
              debtor_name: 'National Phonograph Company',
              debtor_routing_number: '101050001',
              remittance_information: 'Invoice 29582',
              transaction_identification: '20220501234567891T1BSLZO01745013025',
            },
          ],
        }),
        inbound_wire_drawdown_payment: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            description: Schema.String.annotate({ description: '' }),
            input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              beneficiary_address_line1: null,
              beneficiary_address_line2: null,
              beneficiary_address_line3: null,
              beneficiary_name: null,
              beneficiary_reference: null,
              description: 'Inbound wire drawdown payment',
              input_message_accountability_data: null,
              originator_address_line1: null,
              originator_address_line2: null,
              originator_address_line3: null,
              originator_name: null,
              originator_to_beneficiary_information: null,
            },
          ],
        }),
        inbound_wire_drawdown_payment_reversal: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The amount that was reversed.',
            }),
            description: Schema.String.annotate({
              description: 'The description on the reversal message from Fedwire.',
            }),
            input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: Schema.String.annotate({
              description: 'The Fedwire transaction identifier.',
            }),
            input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number.',
            }),
            input_source: Schema.String.annotate({
              description: 'The Fedwire input source identifier.',
            }),
            previous_message_input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The Fedwire cycle date for the wire transfer that was reversed.',
            }),
            previous_message_input_message_accountability_data: Schema.String.annotate({
              description:
                'The Fedwire transaction identifier for the wire transfer that was reversed.',
            }),
            previous_message_input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number for the wire transfer that was reversed.',
            }),
            previous_message_input_source: Schema.String.annotate({
              description:
                'The Fedwire input source identifier for the wire transfer that was reversed.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
          jsonSchemaExamples: [
            {
              amount: 12345,
              description: 'Inbound wire reversal 2022021100335128',
              input_cycle_date: '2022-02-11',
              input_message_accountability_data: '20220211B6B7HU2R011023',
              input_sequence_number: '11023',
              input_source: 'B6B7HU2R',
              previous_message_input_cycle_date: '2022-02-10',
              previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
              previous_message_input_sequence_number: '3',
              previous_message_input_source: 'MMQFMP0P',
            },
          ],
        }),
        inbound_wire_reversal: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The amount that was reversed.',
            }),
            description: Schema.String.annotate({
              description: 'The description on the reversal message from Fedwire.',
            }),
            financial_institution_to_financial_institution_information: Schema.NullOr(
              Schema.String,
            ).annotate({
              description:
                'Additional financial institution information included in the wire reversal.',
            }),
            input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: Schema.String.annotate({
              description: 'The Fedwire transaction identifier.',
            }),
            input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number.',
            }),
            input_source: Schema.String.annotate({
              description: 'The Fedwire input source identifier.',
            }),
            previous_message_input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The Fedwire cycle date for the wire transfer that was reversed.',
            }),
            previous_message_input_message_accountability_data: Schema.String.annotate({
              description:
                'The Fedwire transaction identifier for the wire transfer that was reversed.',
            }),
            previous_message_input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number for the wire transfer that was reversed.',
            }),
            previous_message_input_source: Schema.String.annotate({
              description:
                'The Fedwire input source identifier for the wire transfer that was reversed.',
            }),
            receiver_financial_institution_information: Schema.NullOr(Schema.String).annotate({
              description:
                'Information included in the wire reversal for the receiving financial institution.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
          jsonSchemaExamples: [
            {
              amount: 12345,
              description: 'Inbound wire reversal 2022021100335128',
              financial_institution_to_financial_institution_information: null,
              input_cycle_date: '2022-02-11',
              input_message_accountability_data: '20220211B6B7HU2R011023',
              input_sequence_number: '11023',
              input_source: 'B6B7HU2R',
              previous_message_input_cycle_date: '2022-02-10',
              previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
              previous_message_input_sequence_number: '3',
              previous_message_input_source: 'MMQFMP0P',
              receiver_financial_institution_information: null,
            },
          ],
        }),
        inbound_wire_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            description: Schema.String.annotate({ description: '' }),
            input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line1: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line3: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line4: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              beneficiary_address_line1: null,
              beneficiary_address_line2: null,
              beneficiary_address_line3: null,
              beneficiary_name: null,
              beneficiary_reference: null,
              description: 'Inbound wire transfer',
              input_message_accountability_data: null,
              originator_address_line1: null,
              originator_address_line2: null,
              originator_address_line3: null,
              originator_name: null,
              originator_to_beneficiary_information: null,
              originator_to_beneficiary_information_line1: null,
              originator_to_beneficiary_information_line2: null,
              originator_to_beneficiary_information_line3: null,
              originator_to_beneficiary_information_line4: null,
            },
          ],
        }),
        interest_payment: Schema.NullOr(
          Schema.Struct({
            accrued_on_account_id: Schema.NullOr(Schema.String).annotate({
              description: 'The account on which the interest was accrued.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            }),
            period_end: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period for which this transaction paid interest.',
            }),
            period_start: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start of the period for which this transaction paid interest.',
            }),
          }),
        ).annotate({
          description:
            'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
          jsonSchemaExamples: [
            {
              accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
              amount: 100,
              currency: 'USD',
              period_end: '2023-03-31T23:59:59Z',
              period_start: '2023-03-01T00:00:00Z',
            },
          ],
        }),
        internal_source: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            }),
            reason: Schema.Literals([
              'bank_migration',
              'cashback',
              'empyreal_adjustment',
              'error',
              'error_correction',
              'fees',
              'interest',
              'sample_funds',
              'sample_funds_return',
            ]).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
          jsonSchemaExamples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
        }),
        sample_funds: Schema.NullOr(
          Schema.Struct({
            originator: Schema.String.annotate({
              description: 'Where the sample funds came from.',
            }),
          }),
        ).annotate({
          description:
            'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
          jsonSchemaExamples: [{ originator: 'dashboard' }],
        }),
        wire_drawdown_payment_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            message_to_recipient: Schema.String.annotate({ description: '' }),
            routing_number: Schema.String.annotate({ description: '' }),
            transfer_id: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
              transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
            },
          ],
        }),
        wire_drawdown_payment_rejection: Schema.NullOr(
          Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
        ).annotate({
          description:
            'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
        }),
        wire_transfer_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({
              description: 'The destination account number.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            message_to_recipient: Schema.String.annotate({
              description: "The message that will show on the recipient's bank statement.",
            }),
            routing_number: Schema.String.annotate({
              description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
            }),
            transfer_id: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
              transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
            },
          ],
        }),
        wire_transfer_rejection: Schema.NullOr(
          Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
        ).annotate({
          description:
            'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
        }),
      }).annotate({
        description:
          'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
        jsonSchemaExamples: [
          {
            category: 'inbound_ach_transfer',
            inbound_ach_transfer: {
              amount: 100,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_entry_description: 'RESERVE',
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          },
        ],
      }),
      type: Schema.Literal('transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the ACH Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_ach_transfer`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_ach_transfer',
          inbound_ach_transfer: {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        },
        type: 'transaction',
      },
    ],
  }),
  type: Schema.Literal('inbound_ach_transfer_simulation_result').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
  }),
}).annotate({
  description: 'The results of an inbound ACH Transfer simulation.',
  jsonSchemaExamples: [
    {
      declined_transaction: null,
      transaction: {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_ach_transfer',
          inbound_ach_transfer: {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        },
        type: 'transaction',
      },
      type: 'inbound_ach_transfer_simulation_result',
    },
  ],
})

export type InboundAchTransferSimulationResult = Schema.Schema.Type<
  typeof InboundAchTransferSimulationResultSchema
>

export const InboundCardAuthorizationSimulationResultSchema = Schema.Struct({
  declined_transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the Account the Declined Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description: 'This is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Declined Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Declined Transaction came through.',
      }),
      source: Schema.Struct({
        ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_id: Schema.String.annotate({ description: '' }),
            originator_company_name: Schema.String.annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'credit_entry_refused_by_receiver',
              'duplicate_return',
              'entity_not_active',
              'transaction_not_allowed',
              'group_locked',
              'insufficient_funds',
              'no_ach_route',
              'originator_request',
            ]).annotate({ description: 'Why the ACH transfer was declined.' }),
            receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          ],
        }),
        card_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
              description:
                'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            }),
            merchant_acceptor_id: Schema.String.annotate({
              description:
                'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            merchant_city: Schema.NullOr(Schema.String).annotate({
              description: 'The city the merchant resides in.',
            }),
            merchant_country: Schema.NullOr(Schema.String).annotate({
              description: 'The country the merchant resides in.',
            }),
            merchant_descriptor: Schema.String.annotate({
              description: 'The merchant descriptor of the merchant the card is transacting with.',
            }),
            merchant_state: Schema.NullOr(Schema.String).annotate({
              description: 'The state the merchant resides in.',
            }),
            network: Schema.Literal('visa').annotate({
              description: 'The payment network used to process this card authorization',
            }),
            network_details: Schema.Struct({
              visa: Schema.Struct({
                electronic_commerce_indicator: Schema.NullOr(
                  Schema.Literals([
                    'mail_phone_order',
                    'recurring',
                    'installment',
                    'unknown_mail_phone_order',
                    'secure_electronic_commerce',
                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                    'non_authenticated_security_transaction',
                    'non_secure_transaction',
                  ]),
                ).annotate({
                  description:
                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                }),
                point_of_service_entry_mode: Schema.NullOr(
                  Schema.Literals([
                    'manual',
                    'magnetic_stripe_no_cvv',
                    'optical_code',
                    'integrated_circuit_card',
                    'contactless',
                    'credential_on_file',
                    'magnetic_stripe',
                    'contactless_magnetic_stripe',
                    'integrated_circuit_card_no_cvv',
                  ]),
                ).annotate({
                  description:
                    "The method used to enter the cardholder's primary account number and card expiration date",
                }),
              }).annotate({ description: 'Fields specific to the `visa` network' }),
            }).annotate({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            }),
            reason: Schema.Literals([
              'card_not_active',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'cvv2_mismatch',
              'transaction_not_allowed',
              'breaches_limit',
              'webhook_declined',
              'webhook_timed_out',
              'declined_by_stand_in_processing',
            ]).annotate({ description: 'Why the transaction was declined.' }),
          }),
        ).annotate({
          description:
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              digital_wallet_token_id: null,
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
              network: 'visa',
              network_details: {
                visa: {
                  electronic_commerce_indicator: 'secure_electronic_commerce',
                  point_of_service_entry_mode: 'manual',
                },
              },
              real_time_decision_id: null,
              reason: 'insufficient_funds',
            },
          ],
        }),
        card_route_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        category: Schema.Literals([
          'ach_decline',
          'card_decline',
          'check_decline',
          'inbound_real_time_payments_transfer_decline',
          'international_ach_decline',
          'card_route_decline',
          'other',
        ]).annotate({
          description:
            'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            auxiliary_on_us: Schema.NullOr(Schema.String).annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'unable_to_locate_account',
              'unable_to_process',
              'refer_to_image',
              'stop_payment_requested',
              'returned',
            ]).annotate({ description: 'Why the check was declined.' }),
          }),
        ).annotate({
          description:
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          jsonSchemaExamples: [
            { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
          ],
        }),
        inbound_real_time_payments_transfer_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            creditor_name: Schema.String.annotate({
              description:
                'The name the sender of the transfer specified as the recipient of the transfer.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            }),
            debtor_account_number: Schema.String.annotate({
              description: 'The account number of the account that sent the transfer.',
            }),
            debtor_name: Schema.String.annotate({
              description: 'The name provided by the sender of the transfer.',
            }),
            debtor_routing_number: Schema.String.annotate({
              description: 'The routing number of the account that sent the transfer.',
            }),
            reason: Schema.Literals([
              'account_number_canceled',
              'account_number_disabled',
              'group_locked',
              'entity_not_active',
              'real_time_payments_not_enabled',
            ]).annotate({ description: 'Why the transfer was declined.' }),
            remittance_information: Schema.NullOr(Schema.String).annotate({
              description: 'Additional information included with the transfer.',
            }),
            transaction_identification: Schema.String.annotate({
              description:
                'The Real Time Payments network identification of the declined transfer.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              creditor_name: 'Ian Crease',
              currency: 'USD',
              debtor_account_number: '987654321',
              debtor_name: 'National Phonograph Company',
              debtor_routing_number: '101050001',
              reason: 'account_number_disabled',
              remittance_information: 'Invoice 29582',
              transaction_identification: '20220501234567891T1BSLZO01745013025',
            },
          ],
        }),
        international_ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            destination_country_code: Schema.String.annotate({ description: '' }),
            destination_currency_code: Schema.String.annotate({ description: '' }),
            foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
            foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
            foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            international_transaction_type_code: Schema.String.annotate({ description: '' }),
            originating_currency_code: Schema.String.annotate({ description: '' }),
            originating_depository_financial_institution_branch_country: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            originator_city: Schema.String.annotate({ description: '' }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_country: Schema.String.annotate({ description: '' }),
            originator_identification: Schema.String.annotate({ description: '' }),
            originator_name: Schema.String.annotate({ description: '' }),
            originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_state_or_province: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_street_address: Schema.String.annotate({ description: '' }),
            payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
            payment_related_information2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_city: Schema.String.annotate({ description: '' }),
            receiver_country: Schema.String.annotate({ description: '' }),
            receiver_identification_number: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_street_address: Schema.String.annotate({ description: '' }),
            receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
            receiving_depository_financial_institution_country: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              destination_country_code: 'US',
              destination_currency_code: 'USD',
              foreign_exchange_indicator: 'fixed_to_fixed',
              foreign_exchange_reference: null,
              foreign_exchange_reference_indicator: 'blank',
              foreign_payment_amount: 199,
              foreign_trace_number: null,
              international_transaction_type_code: 'internet_initiated',
              originating_currency_code: 'USD',
              originating_depository_financial_institution_branch_country: 'US',
              originating_depository_financial_institution_id: '091000019',
              originating_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              originating_depository_financial_institution_name: 'WELLS FARGO BANK',
              originator_city: 'BERLIN',
              originator_company_entry_description: 'RETRY PYMT',
              originator_country: 'DE',
              originator_identification: '770510487A',
              originator_name: 'BERGHAIN',
              originator_postal_code: '50825',
              originator_state_or_province: null,
              originator_street_address: 'Ruedersdorferstr. 7',
              payment_related_information: null,
              payment_related_information2: null,
              receiver_city: 'BEVERLY HILLS',
              receiver_country: 'US',
              receiver_identification_number: '1018790279274',
              receiver_postal_code: '90210',
              receiver_state_or_province: 'CA',
              receiver_street_address: '123 FAKE ST',
              receiving_company_or_individual_name: 'IAN CREASE',
              receiving_depository_financial_institution_country: 'US',
              receiving_depository_financial_institution_id: '101050001',
              receiving_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              receiving_depository_financial_institution_name:
                'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
              trace_number: '010202909100090',
            },
          ],
        }),
      }).annotate({
        description:
          "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
        jsonSchemaExamples: [
          {
            ach_decline: {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
            category: 'ach_decline',
          },
        ],
      }),
      type: Schema.Literal('declined_transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the authorization attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: card_decline`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1750,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'declined_transaction_17jbn0yyhvkt4v4ooym8',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          ach_decline: {
            amount: 1750,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            reason: 'insufficient_funds',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
          category: 'ach_decline',
        },
        type: 'declined_transaction',
      },
    ],
  }),
  pending_transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the account this Pending Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description:
          'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Pending Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Pending Transaction came through.',
      }),
      source: Schema.Struct({
        account_transfer_instruction: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            transfer_id: Schema.String.annotate({
              description:
                'The identifier of the Account Transfer that led to this Pending Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
          jsonSchemaExamples: [
            { amount: 100, currency: 'USD', transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
          ],
        }),
        ach_transfer_instruction: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            transfer_id: Schema.String.annotate({
              description:
                'The identifier of the ACH Transfer that led to this Pending Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
          jsonSchemaExamples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
        }),
        card_authorization: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
              description:
                'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            }),
            merchant_acceptor_id: Schema.String.annotate({
              description:
                'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            merchant_city: Schema.NullOr(Schema.String).annotate({
              description: 'The city the merchant resides in.',
            }),
            merchant_country: Schema.NullOr(Schema.String).annotate({
              description: 'The country the merchant resides in.',
            }),
            merchant_descriptor: Schema.String.annotate({
              description: 'The merchant descriptor of the merchant the card is transacting with.',
            }),
            network: Schema.Literal('visa').annotate({
              description: 'The payment network used to process this card authorization',
            }),
            network_details: Schema.Struct({
              visa: Schema.Struct({
                electronic_commerce_indicator: Schema.NullOr(
                  Schema.Literals([
                    'mail_phone_order',
                    'recurring',
                    'installment',
                    'unknown_mail_phone_order',
                    'secure_electronic_commerce',
                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                    'non_authenticated_security_transaction',
                    'non_secure_transaction',
                  ]),
                ).annotate({
                  description:
                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                }),
                point_of_service_entry_mode: Schema.NullOr(
                  Schema.Literals([
                    'manual',
                    'magnetic_stripe_no_cvv',
                    'optical_code',
                    'integrated_circuit_card',
                    'contactless',
                    'credential_on_file',
                    'magnetic_stripe',
                    'contactless_magnetic_stripe',
                    'integrated_circuit_card_no_cvv',
                  ]),
                ).annotate({
                  description:
                    "The method used to enter the cardholder's primary account number and card expiration date",
                }),
              }).annotate({ description: 'Fields specific to the `visa` network' }),
            }).annotate({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              digital_wallet_token_id: null,
              merchant_acceptor_id: '5665270011000168',
              merchant_category_code: '5734',
              merchant_city: 'New York',
              merchant_country: 'US',
              merchant_descriptor: 'AMAZON.COM',
              network: 'visa',
              network_details: {
                visa: {
                  electronic_commerce_indicator: 'secure_electronic_commerce',
                  point_of_service_entry_mode: 'manual',
                },
              },
              real_time_decision_id: null,
            },
          ],
        }),
        card_route_authorization: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.String.annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              merchant_acceptor_id: '6631945550173363',
              merchant_category_code: '5734',
              merchant_city: 'New York',
              merchant_country: 'US',
              merchant_descriptor: 'THUMP COFFEE',
              merchant_state: 'NY',
            },
          ],
        }),
        category: Schema.Literals([
          'account_transfer_instruction',
          'ach_transfer_instruction',
          'card_authorization',
          'check_deposit_instruction',
          'check_transfer_instruction',
          'inbound_funds_hold',
          'card_route_authorization',
          'real_time_payments_transfer_instruction',
          'wire_drawdown_payment_instruction',
          'wire_transfer_instruction',
          'other',
        ]).annotate({
          description:
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_deposit_instruction: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            back_image_file_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the File containing the image of the back of the check that was deposited.',
            }),
            check_deposit_id: Schema.NullOr(Schema.String).annotate({
              description: 'The identifier of the Check Deposit.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            front_image_file_id: Schema.String.annotate({
              description:
                'The identifier of the File containing the image of the front of the check that was deposited.',
            }),
          }),
        ).annotate({
          description:
            'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              back_image_file_id: 'file_26khfk98mzfz90a11oqx',
              check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
              currency: 'USD',
              front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            },
          ],
        }),
        check_transfer_instruction: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            }),
            transfer_id: Schema.String.annotate({
              description:
                'The identifier of the Check Transfer that led to this Pending Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
          jsonSchemaExamples: [
            { amount: 100, currency: 'USD', transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
          ],
        }),
        inbound_funds_hold: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
            }),
            automatically_releases_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
            }),
            held_transaction_id: Schema.NullOr(Schema.String).annotate({
              description: 'The ID of the Transaction for which funds were held.',
            }),
            released_at: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the hold was released (if it has been released).' }),
            status: Schema.Literals(['held', 'complete']).annotate({
              description: 'The status of the hold.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              automatically_releases_at: '2020-01-31T23:59:59Z',
              currency: 'USD',
              held_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              released_at: null,
              status: 'held',
            },
          ],
        }),
        wire_drawdown_payment_instruction: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            message_to_recipient: Schema.String.annotate({ description: '' }),
            routing_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
            },
          ],
        }),
        wire_transfer_instruction: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            message_to_recipient: Schema.String.annotate({ description: '' }),
            routing_number: Schema.String.annotate({ description: '' }),
            transfer_id: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
              transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
            },
          ],
        }),
      }).annotate({
        description:
          "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
        jsonSchemaExamples: [
          {
            ach_transfer_instruction: {
              amount: 100,
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
            category: 'ach_transfer_instruction',
          },
        ],
      }),
      status: Schema.Literals(['pending', 'complete']).annotate({
        description:
          'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
      }),
      type: Schema.Literal('pending_transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the authorization attempt succeeds, this will contain the resulting Pending Transaction object. The Pending Transaction's `source` will be of `category: card_authorization`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
        route_id: 'card_route_jk5pd79u6ydmbf9qzu6i',
        route_type: 'transfer_instruction',
        source: {
          ach_transfer_instruction: {
            amount: 100,
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
          category: 'ach_transfer_instruction',
        },
        status: 'pending',
        type: 'pending_transaction',
      },
    ],
  }),
  type: Schema.Literal('inbound_card_authorization_simulation_result').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
  }),
}).annotate({
  description: 'The results of a Card Authorization simulation.',
  jsonSchemaExamples: [
    {
      declined_transaction: null,
      pending_transaction: {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
        route_id: 'card_route_jk5pd79u6ydmbf9qzu6i',
        route_type: 'transfer_instruction',
        source: {
          card_authorization: {
            amount: 100,
            currency: 'USD',
            digital_wallet_token_id: null,
            merchant_acceptor_id: '5665270011000168',
            merchant_category_code: '5734',
            merchant_city: 'New York',
            merchant_country: 'US',
            merchant_descriptor: 'AMAZON.COM',
            network: 'visa',
            network_details: {
              visa: {
                electronic_commerce_indicator: 'secure_electronic_commerce',
                point_of_service_entry_mode: 'manual',
              },
            },
            real_time_decision_id: null,
          },
          category: 'card_authorization',
        },
        status: 'pending',
        type: 'pending_transaction',
      },
      type: 'inbound_card_authorization_simulation_result',
    },
  ],
})

export type InboundCardAuthorizationSimulationResult = Schema.Schema.Type<
  typeof InboundCardAuthorizationSimulationResultSchema
>

export const InboundDigitalWalletTokenRequestSimulationResultSchema = Schema.Struct({
  decline_reason: Schema.NullOr(
    Schema.Literals([
      'card_not_active',
      'no_verification_method',
      'webhook_timed_out',
      'webhook_declined',
    ]),
  ).annotate({
    description:
      'If the simulated tokenization attempt was declined, this field contains details as to why.',
  }),
  digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
    description:
      'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
  }),
  type: Schema.Literal('inbound_digital_wallet_token_request_simulation_result').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
  }),
}).annotate({
  description: 'The results of a Digital Wallet Token simulation.',
  jsonSchemaExamples: [
    {
      decline_reason: null,
      digital_wallet_token_id: 'digital_wallet_token_izi62go3h51p369jrie0',
      type: 'inbound_digital_wallet_token_request_simulation_result',
    },
  ],
})

export type InboundDigitalWalletTokenRequestSimulationResult = Schema.Schema.Type<
  typeof InboundDigitalWalletTokenRequestSimulationResultSchema
>

export const InboundRealTimePaymentsTransferSimulationResultSchema = Schema.Struct({
  declined_transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the Account the Declined Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description: 'This is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Declined Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Declined Transaction came through.',
      }),
      source: Schema.Struct({
        ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_id: Schema.String.annotate({ description: '' }),
            originator_company_name: Schema.String.annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'credit_entry_refused_by_receiver',
              'duplicate_return',
              'entity_not_active',
              'transaction_not_allowed',
              'group_locked',
              'insufficient_funds',
              'no_ach_route',
              'originator_request',
            ]).annotate({ description: 'Why the ACH transfer was declined.' }),
            receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          ],
        }),
        card_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
              description:
                'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            }),
            merchant_acceptor_id: Schema.String.annotate({
              description:
                'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            merchant_city: Schema.NullOr(Schema.String).annotate({
              description: 'The city the merchant resides in.',
            }),
            merchant_country: Schema.NullOr(Schema.String).annotate({
              description: 'The country the merchant resides in.',
            }),
            merchant_descriptor: Schema.String.annotate({
              description: 'The merchant descriptor of the merchant the card is transacting with.',
            }),
            merchant_state: Schema.NullOr(Schema.String).annotate({
              description: 'The state the merchant resides in.',
            }),
            network: Schema.Literal('visa').annotate({
              description: 'The payment network used to process this card authorization',
            }),
            network_details: Schema.Struct({
              visa: Schema.Struct({
                electronic_commerce_indicator: Schema.NullOr(
                  Schema.Literals([
                    'mail_phone_order',
                    'recurring',
                    'installment',
                    'unknown_mail_phone_order',
                    'secure_electronic_commerce',
                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                    'non_authenticated_security_transaction',
                    'non_secure_transaction',
                  ]),
                ).annotate({
                  description:
                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                }),
                point_of_service_entry_mode: Schema.NullOr(
                  Schema.Literals([
                    'manual',
                    'magnetic_stripe_no_cvv',
                    'optical_code',
                    'integrated_circuit_card',
                    'contactless',
                    'credential_on_file',
                    'magnetic_stripe',
                    'contactless_magnetic_stripe',
                    'integrated_circuit_card_no_cvv',
                  ]),
                ).annotate({
                  description:
                    "The method used to enter the cardholder's primary account number and card expiration date",
                }),
              }).annotate({ description: 'Fields specific to the `visa` network' }),
            }).annotate({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            }),
            reason: Schema.Literals([
              'card_not_active',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'cvv2_mismatch',
              'transaction_not_allowed',
              'breaches_limit',
              'webhook_declined',
              'webhook_timed_out',
              'declined_by_stand_in_processing',
            ]).annotate({ description: 'Why the transaction was declined.' }),
          }),
        ).annotate({
          description:
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              digital_wallet_token_id: null,
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
              network: 'visa',
              network_details: {
                visa: {
                  electronic_commerce_indicator: 'secure_electronic_commerce',
                  point_of_service_entry_mode: 'manual',
                },
              },
              real_time_decision_id: null,
              reason: 'insufficient_funds',
            },
          ],
        }),
        card_route_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        category: Schema.Literals([
          'ach_decline',
          'card_decline',
          'check_decline',
          'inbound_real_time_payments_transfer_decline',
          'international_ach_decline',
          'card_route_decline',
          'other',
        ]).annotate({
          description:
            'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            auxiliary_on_us: Schema.NullOr(Schema.String).annotate({ description: '' }),
            reason: Schema.Literals([
              'ach_route_canceled',
              'ach_route_disabled',
              'breaches_limit',
              'entity_not_active',
              'group_locked',
              'insufficient_funds',
              'unable_to_locate_account',
              'unable_to_process',
              'refer_to_image',
              'stop_payment_requested',
              'returned',
            ]).annotate({ description: 'Why the check was declined.' }),
          }),
        ).annotate({
          description:
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          jsonSchemaExamples: [
            { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
          ],
        }),
        inbound_real_time_payments_transfer_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            creditor_name: Schema.String.annotate({
              description:
                'The name the sender of the transfer specified as the recipient of the transfer.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            }),
            debtor_account_number: Schema.String.annotate({
              description: 'The account number of the account that sent the transfer.',
            }),
            debtor_name: Schema.String.annotate({
              description: 'The name provided by the sender of the transfer.',
            }),
            debtor_routing_number: Schema.String.annotate({
              description: 'The routing number of the account that sent the transfer.',
            }),
            reason: Schema.Literals([
              'account_number_canceled',
              'account_number_disabled',
              'group_locked',
              'entity_not_active',
              'real_time_payments_not_enabled',
            ]).annotate({ description: 'Why the transfer was declined.' }),
            remittance_information: Schema.NullOr(Schema.String).annotate({
              description: 'Additional information included with the transfer.',
            }),
            transaction_identification: Schema.String.annotate({
              description:
                'The Real Time Payments network identification of the declined transfer.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              creditor_name: 'Ian Crease',
              currency: 'USD',
              debtor_account_number: '987654321',
              debtor_name: 'National Phonograph Company',
              debtor_routing_number: '101050001',
              reason: 'account_number_disabled',
              remittance_information: 'Invoice 29582',
              transaction_identification: '20220501234567891T1BSLZO01745013025',
            },
          ],
        }),
        international_ach_decline: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            destination_country_code: Schema.String.annotate({ description: '' }),
            destination_currency_code: Schema.String.annotate({ description: '' }),
            foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
            foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
            foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            international_transaction_type_code: Schema.String.annotate({ description: '' }),
            originating_currency_code: Schema.String.annotate({ description: '' }),
            originating_depository_financial_institution_branch_country: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            originator_city: Schema.String.annotate({ description: '' }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_country: Schema.String.annotate({ description: '' }),
            originator_identification: Schema.String.annotate({ description: '' }),
            originator_name: Schema.String.annotate({ description: '' }),
            originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_state_or_province: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_street_address: Schema.String.annotate({ description: '' }),
            payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
            payment_related_information2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_city: Schema.String.annotate({ description: '' }),
            receiver_country: Schema.String.annotate({ description: '' }),
            receiver_identification_number: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_street_address: Schema.String.annotate({ description: '' }),
            receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
            receiving_depository_financial_institution_country: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              destination_country_code: 'US',
              destination_currency_code: 'USD',
              foreign_exchange_indicator: 'fixed_to_fixed',
              foreign_exchange_reference: null,
              foreign_exchange_reference_indicator: 'blank',
              foreign_payment_amount: 199,
              foreign_trace_number: null,
              international_transaction_type_code: 'internet_initiated',
              originating_currency_code: 'USD',
              originating_depository_financial_institution_branch_country: 'US',
              originating_depository_financial_institution_id: '091000019',
              originating_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              originating_depository_financial_institution_name: 'WELLS FARGO BANK',
              originator_city: 'BERLIN',
              originator_company_entry_description: 'RETRY PYMT',
              originator_country: 'DE',
              originator_identification: '770510487A',
              originator_name: 'BERGHAIN',
              originator_postal_code: '50825',
              originator_state_or_province: null,
              originator_street_address: 'Ruedersdorferstr. 7',
              payment_related_information: null,
              payment_related_information2: null,
              receiver_city: 'BEVERLY HILLS',
              receiver_country: 'US',
              receiver_identification_number: '1018790279274',
              receiver_postal_code: '90210',
              receiver_state_or_province: 'CA',
              receiver_street_address: '123 FAKE ST',
              receiving_company_or_individual_name: 'IAN CREASE',
              receiving_depository_financial_institution_country: 'US',
              receiving_depository_financial_institution_id: '101050001',
              receiving_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              receiving_depository_financial_institution_name:
                'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
              trace_number: '010202909100090',
            },
          ],
        }),
      }).annotate({
        description:
          "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
        jsonSchemaExamples: [
          {
            ach_decline: {
              amount: 1750,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              reason: 'insufficient_funds',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
            category: 'ach_decline',
          },
        ],
      }),
      type: Schema.Literal('declined_transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the Real Time Payments Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_real_time_payments_transfer_decline`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1750,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'declined_transaction_17jbn0yyhvkt4v4ooym8',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          ach_decline: {
            amount: 1750,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            reason: 'insufficient_funds',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
          category: 'ach_decline',
        },
        type: 'declined_transaction',
      },
    ],
  }),
  transaction: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier for the Account the Transaction belongs to.',
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
      currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      }),
      description: Schema.String.annotate({
        description:
          'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      }),
      id: Schema.String.annotate({ description: 'The Transaction identifier.' }),
      route_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      }),
      route_type: Schema.NullOr(Schema.String).annotate({
        description: 'The type of the route this Transaction came through.',
      }),
      source: Schema.Struct({
        account_transfer_intention: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            }),
            description: Schema.String.annotate({
              description: 'The description you chose to give the transfer.',
            }),
            destination_account_id: Schema.String.annotate({
              description: 'The identifier of the Account to where the Account Transfer was sent.',
            }),
            source_account_id: Schema.String.annotate({
              description:
                'The identifier of the Account from where the Account Transfer was sent.',
            }),
            transfer_id: Schema.String.annotate({
              description:
                'The identifier of the Account Transfer that led to this Pending Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              description: 'Frederick S. Holmes',
              destination_account_id: 'account_uf16sut2ct5bevmq3eh',
              source_account_id: 'account_in71c4amph0vgo2qllky',
              transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
            },
          ],
        }),
        ach_check_conversion: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            file_id: Schema.String.annotate({
              description: 'The identifier of the File containing an image of the returned check.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
          jsonSchemaExamples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
        }),
        ach_check_conversion_return: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            return_reason_code: Schema.String.annotate({
              description: 'Why the transfer was returned.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
          jsonSchemaExamples: [{ amount: 100, return_reason_code: '' }],
        }),
        ach_transfer_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            routing_number: Schema.String.annotate({ description: '' }),
            statement_descriptor: Schema.String.annotate({ description: '' }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              routing_number: '101050001',
              statement_descriptor: 'Frederick S. Holmes',
              transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
            },
          ],
        }),
        ach_transfer_rejection: Schema.NullOr(
          Schema.Struct({
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
        }),
        ach_transfer_return: Schema.NullOr(
          Schema.Struct({
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
            }),
            return_reason_code: Schema.Literals([
              'insufficient_fund',
              'no_account',
              'account_closed',
              'invalid_account_number_structure',
              'account_frozen_entry_returned_per_ofac_instruction',
              'credit_entry_refused_by_receiver',
              'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
              'corporate_customer_advised_not_authorized',
              'payment_stopped',
              'non_transaction_account',
              'uncollected_funds',
              'routing_number_check_digit_error',
              'customer_advised_unauthorized_improper_ineligible_or_incomplete',
              'amount_field_error',
              'authorization_revoked_by_customer',
              'invalid_ach_routing_number',
              'file_record_edit_criteria',
              'enr_invalid_individual_name',
              'returned_per_odfi_request',
              'addenda_error',
              'limited_participation_dfi',
              'incorrectly_coded_outbound_international_payment',
              'other',
            ]).annotate({ description: 'Why the ACH Transfer was returned.' }),
            transaction_id: Schema.String.annotate({
              description: 'The identifier of the Tranasaction associated with this return.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the ACH Transfer associated with this return.',
            }),
          }),
        ).annotate({
          description:
            'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
          jsonSchemaExamples: [
            {
              created_at: '2020-01-31T23:59:59Z',
              return_reason_code: 'insufficient_fund',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
          ],
        }),
        card_dispute_acceptance: Schema.NullOr(
          Schema.Struct({
            accepted_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
            }),
            card_dispute_id: Schema.String.annotate({
              description: 'The identifier of the Card Dispute that was accepted.',
            }),
            transaction_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Transaction that was created to return the disputed funds to your account.',
            }),
          }),
        ).annotate({
          description:
            'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
          jsonSchemaExamples: [
            {
              accepted_at: '2020-01-31T23:59:59Z',
              card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        card_refund: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            card_settlement_transaction_id: Schema.NullOr(Schema.String).annotate({
              description: 'The identifier for the Transaction this refunds, if any.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            type: Schema.Literal('card_refund').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `card_refund`.",
            }),
          }),
        ).annotate({
          description:
            'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              currency: 'USD',
              type: 'card_refund',
            },
          ],
        }),
        card_route_refund: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
          jsonSchemaExamples: [
            {
              amount: 1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        card_route_settlement: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
            }),
            merchant_acceptor_id: Schema.String.annotate({ description: '' }),
            merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_descriptor: Schema.String.annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
          jsonSchemaExamples: [
            {
              amount: 1000,
              currency: 'USD',
              merchant_acceptor_id: '372909060886',
              merchant_category_code: '5998',
              merchant_city: '5364086000',
              merchant_country: 'USA',
              merchant_descriptor: 'TENTS R US',
              merchant_state: 'CA',
            },
          ],
        }),
        card_settlement: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
            }),
            merchant_category_code: Schema.String.annotate({ description: '' }),
            merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_country: Schema.String.annotate({ description: '' }),
            merchant_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
            pending_transaction_id: Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier of the Pending Transaction associated with this Transaction.',
            }),
            presentment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's presentment currency.",
            }),
            presentment_currency: Schema.String.annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
            }),
            type: Schema.Literal('card_settlement').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `card_settlement`.",
            }),
          }),
        ).annotate({
          description:
            'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              merchant_category_code: '5734',
              merchant_city: 'New York',
              merchant_country: 'US',
              merchant_name: 'AMAZON.COM',
              merchant_state: 'NY',
              pending_transaction_id: null,
              presentment_amount: 100,
              presentment_currency: 'USD',
              type: 'card_settlement',
            },
          ],
        }),
        category: Schema.Literals([
          'account_transfer_intention',
          'ach_check_conversion_return',
          'ach_check_conversion',
          'ach_transfer_intention',
          'ach_transfer_rejection',
          'ach_transfer_return',
          'card_dispute_acceptance',
          'card_refund',
          'card_settlement',
          'check_deposit_acceptance',
          'check_deposit_return',
          'check_transfer_intention',
          'check_transfer_return',
          'check_transfer_rejection',
          'check_transfer_stop_payment_request',
          'dispute_resolution',
          'empyreal_cash_deposit',
          'inbound_ach_transfer',
          'inbound_ach_transfer_return_intention',
          'inbound_check',
          'inbound_international_ach_transfer',
          'inbound_real_time_payments_transfer_confirmation',
          'inbound_wire_drawdown_payment_reversal',
          'inbound_wire_drawdown_payment',
          'inbound_wire_reversal',
          'inbound_wire_transfer',
          'interest_payment',
          'internal_general_ledger_transaction',
          'internal_source',
          'card_route_refund',
          'card_route_settlement',
          'real_time_payments_transfer_acknowledgement',
          'sample_funds',
          'wire_drawdown_payment_intention',
          'wire_drawdown_payment_rejection',
          'wire_transfer_intention',
          'wire_transfer_rejection',
          'other',
        ]).annotate({
          description:
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        }),
        check_deposit_acceptance: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({
              description: 'The account number printed on the check.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            auxiliary_on_us: Schema.NullOr(Schema.String).annotate({
              description:
                'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            }),
            check_deposit_id: Schema.String.annotate({
              description: 'The ID of the Check Deposit that was accepted.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            routing_number: Schema.String.annotate({
              description: 'The routing number printed on the check.',
            }),
            serial_number: Schema.NullOr(Schema.String).annotate({
              description:
                'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            }),
          }),
        ).annotate({
          description:
            'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              auxiliary_on_us: '101',
              check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
              currency: 'USD',
              routing_number: '101050001',
              serial_number: null,
            },
          ],
        }),
        check_deposit_return: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            check_deposit_id: Schema.String.annotate({
              description: 'The identifier of the Check Deposit that was returned.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            return_reason: Schema.Literals([
              'ach_conversion_not_supported',
              'closed_account',
              'duplicate_submission',
              'insufficient_funds',
              'no_account',
              'not_authorized',
              'stale_dated',
              'stop_payment',
              'unknown_reason',
              'unmatched_details',
              'unreadable_image',
            ]).annotate({ description: '' }),
            returned_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
            }),
            transaction_id: Schema.String.annotate({
              description:
                'The identifier of the transaction that reversed the original check deposit transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
              currency: 'USD',
              return_reason: 'insufficient_funds',
              returned_at: '2020-01-31T23:59:59Z',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        check_transfer_intention: Schema.NullOr(
          Schema.Struct({
            address_city: Schema.String.annotate({
              description: "The city of the check's destination.",
            }),
            address_line1: Schema.String.annotate({
              description: "The street address of the check's destination.",
            }),
            address_line2: Schema.NullOr(Schema.String).annotate({
              description: "The second line of the address of the check's destination.",
            }),
            address_state: Schema.String.annotate({
              description: "The state of the check's destination.",
            }),
            address_zip: Schema.String.annotate({
              description: "The postal code of the check's destination.",
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            }),
            recipient_name: Schema.String.annotate({
              description: 'The name that will be printed on the check.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the Check Transfer with which this is associated.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
          jsonSchemaExamples: [
            {
              address_city: 'New York',
              address_line1: '33 Liberty Street',
              address_line2: null,
              address_state: 'NY',
              address_zip: '10045',
              amount: 1000,
              currency: 'USD',
              recipient_name: 'Ian Crease',
              transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
            },
          ],
        }),
        check_transfer_rejection: Schema.NullOr(
          Schema.Struct({
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the Check Transfer that led to this Transaction.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
        }),
        check_transfer_return: Schema.NullOr(
          Schema.Struct({
            file_id: Schema.NullOr(Schema.String).annotate({
              description: 'If available, a document with additional information about the return.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The identifier of the returned Check Transfer.',
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
          jsonSchemaExamples: [
            { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
          ],
        }),
        check_transfer_stop_payment_request: Schema.NullOr(
          Schema.Struct({
            requested_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time the stop-payment was requested.' }),
            transaction_id: Schema.String.annotate({
              description: 'The transaction ID of the corresponding credit transaction.',
            }),
            transfer_id: Schema.String.annotate({
              description: 'The ID of the check transfer that was stopped.',
            }),
            type: Schema.Literal('check_transfer_stop_payment_request').annotate({
              description:
                "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
            }),
          }),
        ).annotate({
          description:
            'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
          jsonSchemaExamples: [
            {
              requested_at: '2020-01-31T23:59:59Z',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
              type: 'check_transfer_stop_payment_request',
            },
          ],
        }),
        dispute_resolution: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
            disputed_transaction_id: Schema.String.annotate({
              description: 'The identifier of the Transaction that was disputed.',
            }),
          }),
        ).annotate({
          description:
            'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              currency: 'USD',
              disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        }),
        empyreal_cash_deposit: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            bag_id: Schema.String.annotate({ description: '' }),
            deposit_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
          jsonSchemaExamples: [
            { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
          ],
        }),
        inbound_ach_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_company_id: Schema.String.annotate({ description: '' }),
            originator_company_name: Schema.String.annotate({ description: '' }),
            receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_entry_description: 'RESERVE',
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          ],
        }),
        inbound_check: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            check_front_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
            check_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            check_rear_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            }),
          }),
        ).annotate({
          description:
            'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              check_number: '       00000123',
              check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              currency: 'USD',
            },
          ],
        }),
        inbound_international_ach_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            }),
            destination_country_code: Schema.String.annotate({ description: '' }),
            destination_currency_code: Schema.String.annotate({ description: '' }),
            foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
            foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
            foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({
              description: '',
            }),
            foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
            international_transaction_type_code: Schema.String.annotate({ description: '' }),
            originating_currency_code: Schema.String.annotate({ description: '' }),
            originating_depository_financial_institution_branch_country: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            originating_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            originator_city: Schema.String.annotate({ description: '' }),
            originator_company_entry_description: Schema.String.annotate({ description: '' }),
            originator_country: Schema.String.annotate({ description: '' }),
            originator_identification: Schema.String.annotate({ description: '' }),
            originator_name: Schema.String.annotate({ description: '' }),
            originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_state_or_province: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_street_address: Schema.String.annotate({ description: '' }),
            payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
            payment_related_information2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_city: Schema.String.annotate({ description: '' }),
            receiver_country: Schema.String.annotate({ description: '' }),
            receiver_identification_number: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
            receiver_street_address: Schema.String.annotate({ description: '' }),
            receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
            receiving_depository_financial_institution_country: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
              description: '',
            }),
            receiving_depository_financial_institution_name: Schema.String.annotate({
              description: '',
            }),
            trace_number: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
          jsonSchemaExamples: [
            {
              amount: -1000,
              destination_country_code: 'US',
              destination_currency_code: 'USD',
              foreign_exchange_indicator: 'fixed_to_fixed',
              foreign_exchange_reference: null,
              foreign_exchange_reference_indicator: 'blank',
              foreign_payment_amount: 199,
              foreign_trace_number: null,
              international_transaction_type_code: 'internet_initiated',
              originating_currency_code: 'USD',
              originating_depository_financial_institution_branch_country: 'US',
              originating_depository_financial_institution_id: '091000019',
              originating_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              originating_depository_financial_institution_name: 'WELLS FARGO BANK',
              originator_city: 'BERLIN',
              originator_company_entry_description: 'RETRY PYMT',
              originator_country: 'DE',
              originator_identification: '770510487A',
              originator_name: 'BERGHAIN',
              originator_postal_code: '50825',
              originator_state_or_province: null,
              originator_street_address: 'Ruedersdorferstr. 7',
              payment_related_information: null,
              payment_related_information2: null,
              receiver_city: 'BEVERLY HILLS',
              receiver_country: 'US',
              receiver_identification_number: '1018790279274',
              receiver_postal_code: '90210',
              receiver_state_or_province: 'CA',
              receiver_street_address: '123 FAKE ST',
              receiving_company_or_individual_name: 'IAN CREASE',
              receiving_depository_financial_institution_country: 'US',
              receiving_depository_financial_institution_id: '101050001',
              receiving_depository_financial_institution_id_qualifier:
                'national_clearing_system_number',
              receiving_depository_financial_institution_name:
                'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
              trace_number: '010202909100090',
            },
          ],
        }),
        inbound_real_time_payments_transfer_confirmation: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
            }),
            creditor_name: Schema.String.annotate({
              description:
                'The name the sender of the transfer specified as the recipient of the transfer.',
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            }),
            debtor_account_number: Schema.String.annotate({
              description: 'The account number of the account that sent the transfer.',
            }),
            debtor_name: Schema.String.annotate({
              description: 'The name provided by the sender of the transfer.',
            }),
            debtor_routing_number: Schema.String.annotate({
              description: 'The routing number of the account that sent the transfer.',
            }),
            remittance_information: Schema.NullOr(Schema.String).annotate({
              description: 'Additional information included with the transfer.',
            }),
            transaction_identification: Schema.String.annotate({
              description: 'The Real Time Payments network identification of the transfer',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              creditor_name: 'Ian Crease',
              currency: 'USD',
              debtor_account_number: '987654321',
              debtor_name: 'National Phonograph Company',
              debtor_routing_number: '101050001',
              remittance_information: 'Invoice 29582',
              transaction_identification: '20220501234567891T1BSLZO01745013025',
            },
          ],
        }),
        inbound_wire_drawdown_payment: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            description: Schema.String.annotate({ description: '' }),
            input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              beneficiary_address_line1: null,
              beneficiary_address_line2: null,
              beneficiary_address_line3: null,
              beneficiary_name: null,
              beneficiary_reference: null,
              description: 'Inbound wire drawdown payment',
              input_message_accountability_data: null,
              originator_address_line1: null,
              originator_address_line2: null,
              originator_address_line3: null,
              originator_name: null,
              originator_to_beneficiary_information: null,
            },
          ],
        }),
        inbound_wire_drawdown_payment_reversal: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The amount that was reversed.',
            }),
            description: Schema.String.annotate({
              description: 'The description on the reversal message from Fedwire.',
            }),
            input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: Schema.String.annotate({
              description: 'The Fedwire transaction identifier.',
            }),
            input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number.',
            }),
            input_source: Schema.String.annotate({
              description: 'The Fedwire input source identifier.',
            }),
            previous_message_input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The Fedwire cycle date for the wire transfer that was reversed.',
            }),
            previous_message_input_message_accountability_data: Schema.String.annotate({
              description:
                'The Fedwire transaction identifier for the wire transfer that was reversed.',
            }),
            previous_message_input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number for the wire transfer that was reversed.',
            }),
            previous_message_input_source: Schema.String.annotate({
              description:
                'The Fedwire input source identifier for the wire transfer that was reversed.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
          jsonSchemaExamples: [
            {
              amount: 12345,
              description: 'Inbound wire reversal 2022021100335128',
              input_cycle_date: '2022-02-11',
              input_message_accountability_data: '20220211B6B7HU2R011023',
              input_sequence_number: '11023',
              input_source: 'B6B7HU2R',
              previous_message_input_cycle_date: '2022-02-10',
              previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
              previous_message_input_sequence_number: '3',
              previous_message_input_source: 'MMQFMP0P',
            },
          ],
        }),
        inbound_wire_reversal: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The amount that was reversed.',
            }),
            description: Schema.String.annotate({
              description: 'The description on the reversal message from Fedwire.',
            }),
            financial_institution_to_financial_institution_information: Schema.NullOr(
              Schema.String,
            ).annotate({
              description:
                'Additional financial institution information included in the wire reversal.',
            }),
            input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: Schema.String.annotate({
              description: 'The Fedwire transaction identifier.',
            }),
            input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number.',
            }),
            input_source: Schema.String.annotate({
              description: 'The Fedwire input source identifier.',
            }),
            previous_message_input_cycle_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The Fedwire cycle date for the wire transfer that was reversed.',
            }),
            previous_message_input_message_accountability_data: Schema.String.annotate({
              description:
                'The Fedwire transaction identifier for the wire transfer that was reversed.',
            }),
            previous_message_input_sequence_number: Schema.String.annotate({
              description: 'The Fedwire sequence number for the wire transfer that was reversed.',
            }),
            previous_message_input_source: Schema.String.annotate({
              description:
                'The Fedwire input source identifier for the wire transfer that was reversed.',
            }),
            receiver_financial_institution_information: Schema.NullOr(Schema.String).annotate({
              description:
                'Information included in the wire reversal for the receiving financial institution.',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
          jsonSchemaExamples: [
            {
              amount: 12345,
              description: 'Inbound wire reversal 2022021100335128',
              financial_institution_to_financial_institution_information: null,
              input_cycle_date: '2022-02-11',
              input_message_accountability_data: '20220211B6B7HU2R011023',
              input_sequence_number: '11023',
              input_source: 'B6B7HU2R',
              previous_message_input_cycle_date: '2022-02-10',
              previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
              previous_message_input_sequence_number: '3',
              previous_message_input_source: 'MMQFMP0P',
              receiver_financial_institution_information: null,
            },
          ],
        }),
        inbound_wire_transfer: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
            description: Schema.String.annotate({ description: '' }),
            input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
            originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line1: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line2: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line3: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
            originator_to_beneficiary_information_line4: Schema.NullOr(Schema.String).annotate({
              description: '',
            }),
          }),
        ).annotate({
          description:
            'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
          jsonSchemaExamples: [
            {
              amount: 100,
              beneficiary_address_line1: null,
              beneficiary_address_line2: null,
              beneficiary_address_line3: null,
              beneficiary_name: null,
              beneficiary_reference: null,
              description: 'Inbound wire transfer',
              input_message_accountability_data: null,
              originator_address_line1: null,
              originator_address_line2: null,
              originator_address_line3: null,
              originator_name: null,
              originator_to_beneficiary_information: null,
              originator_to_beneficiary_information_line1: null,
              originator_to_beneficiary_information_line2: null,
              originator_to_beneficiary_information_line3: null,
              originator_to_beneficiary_information_line4: null,
            },
          ],
        }),
        interest_payment: Schema.NullOr(
          Schema.Struct({
            accrued_on_account_id: Schema.NullOr(Schema.String).annotate({
              description: 'The account on which the interest was accrued.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            }),
            period_end: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the period for which this transaction paid interest.',
            }),
            period_start: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start of the period for which this transaction paid interest.',
            }),
          }),
        ).annotate({
          description:
            'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
          jsonSchemaExamples: [
            {
              accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
              amount: 100,
              currency: 'USD',
              period_end: '2023-03-31T23:59:59Z',
              period_start: '2023-03-01T00:00:00Z',
            },
          ],
        }),
        internal_source: Schema.NullOr(
          Schema.Struct({
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            }),
            currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
              description:
                'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            }),
            reason: Schema.Literals([
              'bank_migration',
              'cashback',
              'empyreal_adjustment',
              'error',
              'error_correction',
              'fees',
              'interest',
              'sample_funds',
              'sample_funds_return',
            ]).annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
          jsonSchemaExamples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
        }),
        sample_funds: Schema.NullOr(
          Schema.Struct({
            originator: Schema.String.annotate({
              description: 'Where the sample funds came from.',
            }),
          }),
        ).annotate({
          description:
            'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
          jsonSchemaExamples: [{ originator: 'dashboard' }],
        }),
        wire_drawdown_payment_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({ description: '' }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            message_to_recipient: Schema.String.annotate({ description: '' }),
            routing_number: Schema.String.annotate({ description: '' }),
            transfer_id: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
              transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
            },
          ],
        }),
        wire_drawdown_payment_rejection: Schema.NullOr(
          Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
        ).annotate({
          description:
            'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
        }),
        wire_transfer_intention: Schema.NullOr(
          Schema.Struct({
            account_number: Schema.String.annotate({
              description: 'The destination account number.',
            }),
            amount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The transfer amount in USD cents.',
            }),
            message_to_recipient: Schema.String.annotate({
              description: "The message that will show on the recipient's bank statement.",
            }),
            routing_number: Schema.String.annotate({
              description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
            }),
            transfer_id: Schema.String.annotate({ description: '' }),
          }),
        ).annotate({
          description:
            'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
          jsonSchemaExamples: [
            {
              account_number: '987654321',
              amount: 100,
              message_to_recipient: 'HELLO',
              routing_number: '101050001',
              transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
            },
          ],
        }),
        wire_transfer_rejection: Schema.NullOr(
          Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
        ).annotate({
          description:
            'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
          jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
        }),
      }).annotate({
        description:
          'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
        jsonSchemaExamples: [
          {
            category: 'inbound_ach_transfer',
            inbound_ach_transfer: {
              amount: 100,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_entry_description: 'RESERVE',
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          },
        ],
      }),
      type: Schema.Literal('transaction').annotate({
        description:
          "A constant representing the object's type. For this resource it will always be `transaction`.",
      }),
    }),
  ).annotate({
    description:
      "If the Real Time Payments Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_real_time_payments_transfer_confirmation`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_ach_transfer',
          inbound_ach_transfer: {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        },
        type: 'transaction',
      },
    ],
  }),
  type: Schema.Literal('inbound_real_time_payments_transfer_simulation_result').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
  }),
}).annotate({
  description: 'The results of an inbound Real Time Payments Transfer simulation.',
  jsonSchemaExamples: [
    {
      declined_transaction: null,
      transaction: {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_real_time_payments_transfer_confirmation',
          inbound_real_time_payments_transfer_confirmation: {
            amount: 100,
            creditor_name: 'Ian Crease',
            currency: 'USD',
            debtor_account_number: '987654321',
            debtor_name: 'National Phonograph Company',
            debtor_routing_number: '101050001',
            remittance_information: 'Invoice 29582',
            transaction_identification: '20220501234567891T1BSLZO01745013025',
          },
        },
        type: 'transaction',
      },
      type: 'inbound_real_time_payments_transfer_simulation_result',
    },
  ],
})

export type InboundRealTimePaymentsTransferSimulationResult = Schema.Schema.Type<
  typeof InboundRealTimePaymentsTransferSimulationResultSchema
>

export const InboundWireDrawdownRequestSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount being requested in cents.',
  }),
  beneficiary_account_number: Schema.String.annotate({
    description: "The drawdown request's beneficiary's account number.",
  }),
  beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({
    description: "Line 1 of the drawdown request's beneficiary's address.",
  }),
  beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({
    description: "Line 2 of the drawdown request's beneficiary's address.",
  }),
  beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({
    description: "Line 3 of the drawdown request's beneficiary's address.",
  }),
  beneficiary_name: Schema.NullOr(Schema.String).annotate({
    description: "The drawdown request's beneficiary's name.",
  }),
  beneficiary_routing_number: Schema.String.annotate({
    description: "The drawdown request's beneficiary's routing number.",
  }),
  currency: Schema.String.annotate({
    description:
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
  }),
  id: Schema.String.annotate({ description: 'The Wire drawdown request identifier.' }),
  message_to_recipient: Schema.NullOr(Schema.String).annotate({
    description: "A message from the drawdown request's originator.",
  }),
  originator_account_number: Schema.String.annotate({
    description: "The drawdown request's originator's account number.",
  }),
  originator_address_line1: Schema.NullOr(Schema.String).annotate({
    description: "Line 1 of the drawdown request's originator's address.",
  }),
  originator_address_line2: Schema.NullOr(Schema.String).annotate({
    description: "Line 2 of the drawdown request's originator's address.",
  }),
  originator_address_line3: Schema.NullOr(Schema.String).annotate({
    description: "Line 3 of the drawdown request's originator's address.",
  }),
  originator_name: Schema.NullOr(Schema.String).annotate({
    description: "The drawdown request's originator's name.",
  }),
  originator_routing_number: Schema.String.annotate({
    description: "The drawdown request's originator's routing number.",
  }),
  originator_to_beneficiary_information_line1: Schema.NullOr(Schema.String).annotate({
    description:
      'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
  }),
  originator_to_beneficiary_information_line2: Schema.NullOr(Schema.String).annotate({
    description:
      'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
  }),
  originator_to_beneficiary_information_line3: Schema.NullOr(Schema.String).annotate({
    description:
      'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
  }),
  originator_to_beneficiary_information_line4: Schema.NullOr(Schema.String).annotate({
    description:
      'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
  }),
  recipient_account_number_id: Schema.String.annotate({
    description:
      'The Account Number from which the recipient of this request is being requested to send funds.',
  }),
  type: Schema.Literal('inbound_wire_drawdown_request').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
  }),
}).annotate({
  description:
    'Inbound wire drawdown requests are requests from someone else to send them a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  jsonSchemaExamples: [
    {
      amount: 10000,
      beneficiary_account_number: '987654321',
      beneficiary_address_line1: '33 Liberty Street',
      beneficiary_address_line2: 'New York, NY, 10045',
      beneficiary_address_line3: null,
      beneficiary_name: 'Ian Crease',
      beneficiary_routing_number: '101050001',
      currency: 'USD',
      id: 'inbound_wire_drawdown_request_u5a92ikqhz1ytphn799e',
      message_to_recipient: 'Invoice 29582',
      originator_account_number: '987654321',
      originator_address_line1: '33 Liberty Street',
      originator_address_line2: 'New York, NY, 10045',
      originator_address_line3: null,
      originator_name: 'Ian Crease',
      originator_routing_number: '101050001',
      originator_to_beneficiary_information_line1: null,
      originator_to_beneficiary_information_line2: null,
      originator_to_beneficiary_information_line3: null,
      originator_to_beneficiary_information_line4: null,
      recipient_account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      type: 'inbound_wire_drawdown_request',
    },
  ],
})

export type InboundWireDrawdownRequest = Schema.Schema.Type<typeof InboundWireDrawdownRequestSchema>

export const InboundWireDrawdownRequestListSchema = Schema.Struct({
  data: Schema.Array(InboundWireDrawdownRequestSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Inbound Wire Drawdown Request objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          amount: 10000,
          beneficiary_account_number: '987654321',
          beneficiary_address_line1: '33 Liberty Street',
          beneficiary_address_line2: 'New York, NY, 10045',
          beneficiary_address_line3: null,
          beneficiary_name: 'Ian Crease',
          beneficiary_routing_number: '101050001',
          currency: 'USD',
          id: 'inbound_wire_drawdown_request_u5a92ikqhz1ytphn799e',
          message_to_recipient: 'Invoice 29582',
          originator_account_number: '987654321',
          originator_address_line1: '33 Liberty Street',
          originator_address_line2: 'New York, NY, 10045',
          originator_address_line3: null,
          originator_name: 'Ian Crease',
          originator_routing_number: '101050001',
          originator_to_beneficiary_information_line1: null,
          originator_to_beneficiary_information_line2: null,
          originator_to_beneficiary_information_line3: null,
          originator_to_beneficiary_information_line4: null,
          recipient_account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
          type: 'inbound_wire_drawdown_request',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type InboundWireDrawdownRequestList = Schema.Schema.Type<
  typeof InboundWireDrawdownRequestListSchema
>

export const InboundWireTransferSimulationResultSchema = Schema.Struct({
  transaction: Schema.Struct({
    account_id: Schema.String.annotate({
      description: 'The identifier for the Account the Transaction belongs to.',
    }),
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    }),
    currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
    }),
    description: Schema.String.annotate({
      description:
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
    }),
    id: Schema.String.annotate({ description: 'The Transaction identifier.' }),
    route_id: Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
    }),
    route_type: Schema.NullOr(Schema.String).annotate({
      description: 'The type of the route this Transaction came through.',
    }),
    source: Schema.Struct({
      account_transfer_intention: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
          }),
          description: Schema.String.annotate({
            description: 'The description you chose to give the transfer.',
          }),
          destination_account_id: Schema.String.annotate({
            description: 'The identifier of the Account to where the Account Transfer was sent.',
          }),
          source_account_id: Schema.String.annotate({
            description: 'The identifier of the Account from where the Account Transfer was sent.',
          }),
          transfer_id: Schema.String.annotate({
            description:
              'The identifier of the Account Transfer that led to this Pending Transaction.',
          }),
        }),
      ).annotate({
        description:
          'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            currency: 'USD',
            description: 'Frederick S. Holmes',
            destination_account_id: 'account_uf16sut2ct5bevmq3eh',
            source_account_id: 'account_in71c4amph0vgo2qllky',
            transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
          },
        ],
      }),
      ach_check_conversion: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          file_id: Schema.String.annotate({
            description: 'The identifier of the File containing an image of the returned check.',
          }),
        }),
      ).annotate({
        description:
          'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
        jsonSchemaExamples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
      }),
      ach_check_conversion_return: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          return_reason_code: Schema.String.annotate({
            description: 'Why the transfer was returned.',
          }),
        }),
      ).annotate({
        description:
          'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
        jsonSchemaExamples: [{ amount: 100, return_reason_code: '' }],
      }),
      ach_transfer_intention: Schema.NullOr(
        Schema.Struct({
          account_number: Schema.String.annotate({ description: '' }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          routing_number: Schema.String.annotate({ description: '' }),
          statement_descriptor: Schema.String.annotate({ description: '' }),
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer that led to this Transaction.',
          }),
        }),
      ).annotate({
        description:
          'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
        jsonSchemaExamples: [
          {
            account_number: '987654321',
            amount: 100,
            routing_number: '101050001',
            statement_descriptor: 'Frederick S. Holmes',
            transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
          },
        ],
      }),
      ach_transfer_rejection: Schema.NullOr(
        Schema.Struct({
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer that led to this Transaction.',
          }),
        }),
      ).annotate({
        description:
          'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
        jsonSchemaExamples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
      }),
      ach_transfer_return: Schema.NullOr(
        Schema.Struct({
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
          }),
          return_reason_code: Schema.Literals([
            'insufficient_fund',
            'no_account',
            'account_closed',
            'invalid_account_number_structure',
            'account_frozen_entry_returned_per_ofac_instruction',
            'credit_entry_refused_by_receiver',
            'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
            'corporate_customer_advised_not_authorized',
            'payment_stopped',
            'non_transaction_account',
            'uncollected_funds',
            'routing_number_check_digit_error',
            'customer_advised_unauthorized_improper_ineligible_or_incomplete',
            'amount_field_error',
            'authorization_revoked_by_customer',
            'invalid_ach_routing_number',
            'file_record_edit_criteria',
            'enr_invalid_individual_name',
            'returned_per_odfi_request',
            'addenda_error',
            'limited_participation_dfi',
            'incorrectly_coded_outbound_international_payment',
            'other',
          ]).annotate({ description: 'Why the ACH Transfer was returned.' }),
          transaction_id: Schema.String.annotate({
            description: 'The identifier of the Tranasaction associated with this return.',
          }),
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer associated with this return.',
          }),
        }),
      ).annotate({
        description:
          'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
        jsonSchemaExamples: [
          {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'insufficient_fund',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
        ],
      }),
      card_dispute_acceptance: Schema.NullOr(
        Schema.Struct({
          accepted_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
          }),
          card_dispute_id: Schema.String.annotate({
            description: 'The identifier of the Card Dispute that was accepted.',
          }),
          transaction_id: Schema.NullOr(Schema.String).annotate({
            description:
              'The identifier of the Transaction that was created to return the disputed funds to your account.',
          }),
        }),
      ).annotate({
        description:
          'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
        jsonSchemaExamples: [
          {
            accepted_at: '2020-01-31T23:59:59Z',
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
        ],
      }),
      card_refund: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          card_settlement_transaction_id: Schema.NullOr(Schema.String).annotate({
            description: 'The identifier for the Transaction this refunds, if any.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
          type: Schema.Literal('card_refund').annotate({
            description:
              "A constant representing the object's type. For this resource it will always be `card_refund`.",
          }),
        }),
      ).annotate({
        description:
          'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            currency: 'USD',
            type: 'card_refund',
          },
        ],
      }),
      card_route_refund: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
          }),
          merchant_acceptor_id: Schema.String.annotate({ description: '' }),
          merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_country: Schema.String.annotate({ description: '' }),
          merchant_descriptor: Schema.String.annotate({ description: '' }),
          merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
        jsonSchemaExamples: [
          {
            amount: 1000,
            currency: 'USD',
            merchant_acceptor_id: '372909060886',
            merchant_category_code: '5998',
            merchant_city: '5364086000',
            merchant_country: 'USA',
            merchant_descriptor: 'TENTS R US',
            merchant_state: 'CA',
          },
        ],
      }),
      card_route_settlement: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
          }),
          merchant_acceptor_id: Schema.String.annotate({ description: '' }),
          merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_country: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_descriptor: Schema.String.annotate({ description: '' }),
          merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
        jsonSchemaExamples: [
          {
            amount: 1000,
            currency: 'USD',
            merchant_acceptor_id: '372909060886',
            merchant_category_code: '5998',
            merchant_city: '5364086000',
            merchant_country: 'USA',
            merchant_descriptor: 'TENTS R US',
            merchant_state: 'CA',
          },
        ],
      }),
      card_settlement: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
          }),
          merchant_category_code: Schema.String.annotate({ description: '' }),
          merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_country: Schema.String.annotate({ description: '' }),
          merchant_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
          pending_transaction_id: Schema.NullOr(Schema.String).annotate({
            description:
              'The identifier of the Pending Transaction associated with this Transaction.',
          }),
          presentment_amount: Schema.Number.check(Schema.isInt()).annotate({
            description: "The amount in the minor unit of the transaction's presentment currency.",
          }),
          presentment_currency: Schema.String.annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
          }),
          type: Schema.Literal('card_settlement').annotate({
            description:
              "A constant representing the object's type. For this resource it will always be `card_settlement`.",
          }),
        }),
      ).annotate({
        description:
          'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            currency: 'USD',
            merchant_category_code: '5734',
            merchant_city: 'New York',
            merchant_country: 'US',
            merchant_name: 'AMAZON.COM',
            merchant_state: 'NY',
            pending_transaction_id: null,
            presentment_amount: 100,
            presentment_currency: 'USD',
            type: 'card_settlement',
          },
        ],
      }),
      category: Schema.Literals([
        'account_transfer_intention',
        'ach_check_conversion_return',
        'ach_check_conversion',
        'ach_transfer_intention',
        'ach_transfer_rejection',
        'ach_transfer_return',
        'card_dispute_acceptance',
        'card_refund',
        'card_settlement',
        'check_deposit_acceptance',
        'check_deposit_return',
        'check_transfer_intention',
        'check_transfer_return',
        'check_transfer_rejection',
        'check_transfer_stop_payment_request',
        'dispute_resolution',
        'empyreal_cash_deposit',
        'inbound_ach_transfer',
        'inbound_ach_transfer_return_intention',
        'inbound_check',
        'inbound_international_ach_transfer',
        'inbound_real_time_payments_transfer_confirmation',
        'inbound_wire_drawdown_payment_reversal',
        'inbound_wire_drawdown_payment',
        'inbound_wire_reversal',
        'inbound_wire_transfer',
        'interest_payment',
        'internal_general_ledger_transaction',
        'internal_source',
        'card_route_refund',
        'card_route_settlement',
        'real_time_payments_transfer_acknowledgement',
        'sample_funds',
        'wire_drawdown_payment_intention',
        'wire_drawdown_payment_rejection',
        'wire_transfer_intention',
        'wire_transfer_rejection',
        'other',
      ]).annotate({
        description:
          'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      }),
      check_deposit_acceptance: Schema.NullOr(
        Schema.Struct({
          account_number: Schema.String.annotate({
            description: 'The account number printed on the check.',
          }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          auxiliary_on_us: Schema.NullOr(Schema.String).annotate({
            description:
              'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
          }),
          check_deposit_id: Schema.String.annotate({
            description: 'The ID of the Check Deposit that was accepted.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
          routing_number: Schema.String.annotate({
            description: 'The routing number printed on the check.',
          }),
          serial_number: Schema.NullOr(Schema.String).annotate({
            description:
              'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
          }),
        }),
      ).annotate({
        description:
          'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
        jsonSchemaExamples: [
          {
            account_number: '987654321',
            amount: 100,
            auxiliary_on_us: '101',
            check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
            currency: 'USD',
            routing_number: '101050001',
            serial_number: null,
          },
        ],
      }),
      check_deposit_return: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit that was returned.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
          return_reason: Schema.Literals([
            'ach_conversion_not_supported',
            'closed_account',
            'duplicate_submission',
            'insufficient_funds',
            'no_account',
            'not_authorized',
            'stale_dated',
            'stop_payment',
            'unknown_reason',
            'unmatched_details',
            'unreadable_image',
          ]).annotate({ description: '' }),
          returned_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
          }),
          transaction_id: Schema.String.annotate({
            description:
              'The identifier of the transaction that reversed the original check deposit transaction.',
          }),
        }),
      ).annotate({
        description:
          'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
            currency: 'USD',
            return_reason: 'insufficient_funds',
            returned_at: '2020-01-31T23:59:59Z',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
        ],
      }),
      check_transfer_intention: Schema.NullOr(
        Schema.Struct({
          address_city: Schema.String.annotate({
            description: "The city of the check's destination.",
          }),
          address_line1: Schema.String.annotate({
            description: "The street address of the check's destination.",
          }),
          address_line2: Schema.NullOr(Schema.String).annotate({
            description: "The second line of the address of the check's destination.",
          }),
          address_state: Schema.String.annotate({
            description: "The state of the check's destination.",
          }),
          address_zip: Schema.String.annotate({
            description: "The postal code of the check's destination.",
          }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The transfer amount in USD cents.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
          }),
          recipient_name: Schema.String.annotate({
            description: 'The name that will be printed on the check.',
          }),
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer with which this is associated.',
          }),
        }),
      ).annotate({
        description:
          'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
        jsonSchemaExamples: [
          {
            address_city: 'New York',
            address_line1: '33 Liberty Street',
            address_line2: null,
            address_state: 'NY',
            address_zip: '10045',
            amount: 1000,
            currency: 'USD',
            recipient_name: 'Ian Crease',
            transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
          },
        ],
      }),
      check_transfer_rejection: Schema.NullOr(
        Schema.Struct({
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer that led to this Transaction.',
          }),
        }),
      ).annotate({
        description:
          'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
        jsonSchemaExamples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
      }),
      check_transfer_return: Schema.NullOr(
        Schema.Struct({
          file_id: Schema.NullOr(Schema.String).annotate({
            description: 'If available, a document with additional information about the return.',
          }),
          transfer_id: Schema.String.annotate({
            description: 'The identifier of the returned Check Transfer.',
          }),
        }),
      ).annotate({
        description:
          'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
        jsonSchemaExamples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
      }),
      check_transfer_stop_payment_request: Schema.NullOr(
        Schema.Struct({
          requested_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The time the stop-payment was requested.' }),
          transaction_id: Schema.String.annotate({
            description: 'The transaction ID of the corresponding credit transaction.',
          }),
          transfer_id: Schema.String.annotate({
            description: 'The ID of the check transfer that was stopped.',
          }),
          type: Schema.Literal('check_transfer_stop_payment_request').annotate({
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
          }),
        }),
      ).annotate({
        description:
          'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
        jsonSchemaExamples: [
          {
            requested_at: '2020-01-31T23:59:59Z',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
            type: 'check_transfer_stop_payment_request',
          },
        ],
      }),
      dispute_resolution: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
          disputed_transaction_id: Schema.String.annotate({
            description: 'The identifier of the Transaction that was disputed.',
          }),
        }),
      ).annotate({
        description:
          'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            currency: 'USD',
            disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
        ],
      }),
      empyreal_cash_deposit: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          bag_id: Schema.String.annotate({ description: '' }),
          deposit_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
        jsonSchemaExamples: [
          { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
        ],
      }),
      inbound_ach_transfer: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          }),
          originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_company_entry_description: Schema.String.annotate({ description: '' }),
          originator_company_id: Schema.String.annotate({ description: '' }),
          originator_company_name: Schema.String.annotate({ description: '' }),
          receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
          receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          trace_number: Schema.String.annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        ],
      }),
      inbound_check: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          }),
          check_front_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
          check_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
          check_rear_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
        }),
      ).annotate({
        description:
          'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            check_number: '       00000123',
            check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            currency: 'USD',
          },
        ],
      }),
      inbound_international_ach_transfer: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          }),
          destination_country_code: Schema.String.annotate({ description: '' }),
          destination_currency_code: Schema.String.annotate({ description: '' }),
          foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
          foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
          foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
          foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
          international_transaction_type_code: Schema.String.annotate({ description: '' }),
          originating_currency_code: Schema.String.annotate({ description: '' }),
          originating_depository_financial_institution_branch_country: Schema.String.annotate({
            description: '',
          }),
          originating_depository_financial_institution_id: Schema.String.annotate({
            description: '',
          }),
          originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
            description: '',
          }),
          originating_depository_financial_institution_name: Schema.String.annotate({
            description: '',
          }),
          originator_city: Schema.String.annotate({ description: '' }),
          originator_company_entry_description: Schema.String.annotate({ description: '' }),
          originator_country: Schema.String.annotate({ description: '' }),
          originator_identification: Schema.String.annotate({ description: '' }),
          originator_name: Schema.String.annotate({ description: '' }),
          originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_street_address: Schema.String.annotate({ description: '' }),
          payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
          payment_related_information2: Schema.NullOr(Schema.String).annotate({ description: '' }),
          receiver_city: Schema.String.annotate({ description: '' }),
          receiver_country: Schema.String.annotate({ description: '' }),
          receiver_identification_number: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
          receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
          receiver_street_address: Schema.String.annotate({ description: '' }),
          receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
          receiving_depository_financial_institution_country: Schema.String.annotate({
            description: '',
          }),
          receiving_depository_financial_institution_id: Schema.String.annotate({
            description: '',
          }),
          receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
            description: '',
          }),
          receiving_depository_financial_institution_name: Schema.String.annotate({
            description: '',
          }),
          trace_number: Schema.String.annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
        jsonSchemaExamples: [
          {
            amount: -1000,
            destination_country_code: 'US',
            destination_currency_code: 'USD',
            foreign_exchange_indicator: 'fixed_to_fixed',
            foreign_exchange_reference: null,
            foreign_exchange_reference_indicator: 'blank',
            foreign_payment_amount: 199,
            foreign_trace_number: null,
            international_transaction_type_code: 'internet_initiated',
            originating_currency_code: 'USD',
            originating_depository_financial_institution_branch_country: 'US',
            originating_depository_financial_institution_id: '091000019',
            originating_depository_financial_institution_id_qualifier:
              'national_clearing_system_number',
            originating_depository_financial_institution_name: 'WELLS FARGO BANK',
            originator_city: 'BERLIN',
            originator_company_entry_description: 'RETRY PYMT',
            originator_country: 'DE',
            originator_identification: '770510487A',
            originator_name: 'BERGHAIN',
            originator_postal_code: '50825',
            originator_state_or_province: null,
            originator_street_address: 'Ruedersdorferstr. 7',
            payment_related_information: null,
            payment_related_information2: null,
            receiver_city: 'BEVERLY HILLS',
            receiver_country: 'US',
            receiver_identification_number: '1018790279274',
            receiver_postal_code: '90210',
            receiver_state_or_province: 'CA',
            receiver_street_address: '123 FAKE ST',
            receiving_company_or_individual_name: 'IAN CREASE',
            receiving_depository_financial_institution_country: 'US',
            receiving_depository_financial_institution_id: '101050001',
            receiving_depository_financial_institution_id_qualifier:
              'national_clearing_system_number',
            receiving_depository_financial_institution_name: 'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
            trace_number: '010202909100090',
          },
        ],
      }),
      inbound_real_time_payments_transfer_confirmation: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
          }),
          creditor_name: Schema.String.annotate({
            description:
              'The name the sender of the transfer specified as the recipient of the transfer.',
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
          }),
          debtor_account_number: Schema.String.annotate({
            description: 'The account number of the account that sent the transfer.',
          }),
          debtor_name: Schema.String.annotate({
            description: 'The name provided by the sender of the transfer.',
          }),
          debtor_routing_number: Schema.String.annotate({
            description: 'The routing number of the account that sent the transfer.',
          }),
          remittance_information: Schema.NullOr(Schema.String).annotate({
            description: 'Additional information included with the transfer.',
          }),
          transaction_identification: Schema.String.annotate({
            description: 'The Real Time Payments network identification of the transfer',
          }),
        }),
      ).annotate({
        description:
          'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            creditor_name: 'Ian Crease',
            currency: 'USD',
            debtor_account_number: '987654321',
            debtor_name: 'National Phonograph Company',
            debtor_routing_number: '101050001',
            remittance_information: 'Invoice 29582',
            transaction_identification: '20220501234567891T1BSLZO01745013025',
          },
        ],
      }),
      inbound_wire_drawdown_payment: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
          description: Schema.String.annotate({ description: '' }),
          input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
        }),
      ).annotate({
        description:
          'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            beneficiary_address_line1: null,
            beneficiary_address_line2: null,
            beneficiary_address_line3: null,
            beneficiary_name: null,
            beneficiary_reference: null,
            description: 'Inbound wire drawdown payment',
            input_message_accountability_data: null,
            originator_address_line1: null,
            originator_address_line2: null,
            originator_address_line3: null,
            originator_name: null,
            originator_to_beneficiary_information: null,
          },
        ],
      }),
      inbound_wire_drawdown_payment_reversal: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The amount that was reversed.',
          }),
          description: Schema.String.annotate({
            description: 'The description on the reversal message from Fedwire.',
          }),
          input_cycle_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
          input_message_accountability_data: Schema.String.annotate({
            description: 'The Fedwire transaction identifier.',
          }),
          input_sequence_number: Schema.String.annotate({
            description: 'The Fedwire sequence number.',
          }),
          input_source: Schema.String.annotate({
            description: 'The Fedwire input source identifier.',
          }),
          previous_message_input_cycle_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'The Fedwire cycle date for the wire transfer that was reversed.',
          }),
          previous_message_input_message_accountability_data: Schema.String.annotate({
            description:
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
          }),
          previous_message_input_sequence_number: Schema.String.annotate({
            description: 'The Fedwire sequence number for the wire transfer that was reversed.',
          }),
          previous_message_input_source: Schema.String.annotate({
            description:
              'The Fedwire input source identifier for the wire transfer that was reversed.',
          }),
        }),
      ).annotate({
        description:
          'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
        jsonSchemaExamples: [
          {
            amount: 12345,
            description: 'Inbound wire reversal 2022021100335128',
            input_cycle_date: '2022-02-11',
            input_message_accountability_data: '20220211B6B7HU2R011023',
            input_sequence_number: '11023',
            input_source: 'B6B7HU2R',
            previous_message_input_cycle_date: '2022-02-10',
            previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
            previous_message_input_sequence_number: '3',
            previous_message_input_source: 'MMQFMP0P',
          },
        ],
      }),
      inbound_wire_reversal: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The amount that was reversed.',
          }),
          description: Schema.String.annotate({
            description: 'The description on the reversal message from Fedwire.',
          }),
          financial_institution_to_financial_institution_information: Schema.NullOr(
            Schema.String,
          ).annotate({
            description:
              'Additional financial institution information included in the wire reversal.',
          }),
          input_cycle_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
          input_message_accountability_data: Schema.String.annotate({
            description: 'The Fedwire transaction identifier.',
          }),
          input_sequence_number: Schema.String.annotate({
            description: 'The Fedwire sequence number.',
          }),
          input_source: Schema.String.annotate({
            description: 'The Fedwire input source identifier.',
          }),
          previous_message_input_cycle_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'The Fedwire cycle date for the wire transfer that was reversed.',
          }),
          previous_message_input_message_accountability_data: Schema.String.annotate({
            description:
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
          }),
          previous_message_input_sequence_number: Schema.String.annotate({
            description: 'The Fedwire sequence number for the wire transfer that was reversed.',
          }),
          previous_message_input_source: Schema.String.annotate({
            description:
              'The Fedwire input source identifier for the wire transfer that was reversed.',
          }),
          receiver_financial_institution_information: Schema.NullOr(Schema.String).annotate({
            description:
              'Information included in the wire reversal for the receiving financial institution.',
          }),
        }),
      ).annotate({
        description:
          'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
        jsonSchemaExamples: [
          {
            amount: 12345,
            description: 'Inbound wire reversal 2022021100335128',
            financial_institution_to_financial_institution_information: null,
            input_cycle_date: '2022-02-11',
            input_message_accountability_data: '20220211B6B7HU2R011023',
            input_sequence_number: '11023',
            input_source: 'B6B7HU2R',
            previous_message_input_cycle_date: '2022-02-10',
            previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
            previous_message_input_sequence_number: '3',
            previous_message_input_source: 'MMQFMP0P',
            receiver_financial_institution_information: null,
          },
        ],
      }),
      inbound_wire_transfer: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
          description: Schema.String.annotate({ description: '' }),
          input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
          originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_to_beneficiary_information_line1: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_to_beneficiary_information_line2: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_to_beneficiary_information_line3: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
          originator_to_beneficiary_information_line4: Schema.NullOr(Schema.String).annotate({
            description: '',
          }),
        }),
      ).annotate({
        description:
          'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
        jsonSchemaExamples: [
          {
            amount: 100,
            beneficiary_address_line1: null,
            beneficiary_address_line2: null,
            beneficiary_address_line3: null,
            beneficiary_name: null,
            beneficiary_reference: null,
            description: 'Inbound wire transfer',
            input_message_accountability_data: null,
            originator_address_line1: null,
            originator_address_line2: null,
            originator_address_line3: null,
            originator_name: null,
            originator_to_beneficiary_information: null,
            originator_to_beneficiary_information_line1: null,
            originator_to_beneficiary_information_line2: null,
            originator_to_beneficiary_information_line3: null,
            originator_to_beneficiary_information_line4: null,
          },
        ],
      }),
      interest_payment: Schema.NullOr(
        Schema.Struct({
          accrued_on_account_id: Schema.NullOr(Schema.String).annotate({
            description: 'The account on which the interest was accrued.',
          }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
          }),
          period_end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The end of the period for which this transaction paid interest.',
          }),
          period_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The start of the period for which this transaction paid interest.',
          }),
        }),
      ).annotate({
        description:
          'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
        jsonSchemaExamples: [
          {
            accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
            amount: 100,
            currency: 'USD',
            period_end: '2023-03-31T23:59:59Z',
            period_start: '2023-03-01T00:00:00Z',
          },
        ],
      }),
      internal_source: Schema.NullOr(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
          }),
          reason: Schema.Literals([
            'bank_migration',
            'cashback',
            'empyreal_adjustment',
            'error',
            'error_correction',
            'fees',
            'interest',
            'sample_funds',
            'sample_funds_return',
          ]).annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
        jsonSchemaExamples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
      }),
      sample_funds: Schema.NullOr(
        Schema.Struct({
          originator: Schema.String.annotate({ description: 'Where the sample funds came from.' }),
        }),
      ).annotate({
        description:
          'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
        jsonSchemaExamples: [{ originator: 'dashboard' }],
      }),
      wire_drawdown_payment_intention: Schema.NullOr(
        Schema.Struct({
          account_number: Schema.String.annotate({ description: '' }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The transfer amount in USD cents.',
          }),
          message_to_recipient: Schema.String.annotate({ description: '' }),
          routing_number: Schema.String.annotate({ description: '' }),
          transfer_id: Schema.String.annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
        jsonSchemaExamples: [
          {
            account_number: '987654321',
            amount: 100,
            message_to_recipient: 'HELLO',
            routing_number: '101050001',
            transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
          },
        ],
      }),
      wire_drawdown_payment_rejection: Schema.NullOr(
        Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
      ).annotate({
        description:
          'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
        jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
      }),
      wire_transfer_intention: Schema.NullOr(
        Schema.Struct({
          account_number: Schema.String.annotate({
            description: 'The destination account number.',
          }),
          amount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The transfer amount in USD cents.',
          }),
          message_to_recipient: Schema.String.annotate({
            description: "The message that will show on the recipient's bank statement.",
          }),
          routing_number: Schema.String.annotate({
            description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
          }),
          transfer_id: Schema.String.annotate({ description: '' }),
        }),
      ).annotate({
        description:
          'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
        jsonSchemaExamples: [
          {
            account_number: '987654321',
            amount: 100,
            message_to_recipient: 'HELLO',
            routing_number: '101050001',
            transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
          },
        ],
      }),
      wire_transfer_rejection: Schema.NullOr(
        Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
      ).annotate({
        description:
          'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
        jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
      }),
    }).annotate({
      description:
        'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
      jsonSchemaExamples: [
        {
          category: 'inbound_ach_transfer',
          inbound_ach_transfer: {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        },
      ],
    }),
    type: Schema.Literal('transaction').annotate({
      description:
        "A constant representing the object's type. For this resource it will always be `transaction`.",
    }),
  }).annotate({
    description:
      "If the Wire Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_wire_transfer`.",
    jsonSchemaExamples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_ach_transfer',
          inbound_ach_transfer: {
            amount: 100,
            originator_company_descriptive_date: null,
            originator_company_discretionary_data: null,
            originator_company_entry_description: 'RESERVE',
            originator_company_id: '0987654321',
            originator_company_name: 'BIG BANK',
            receiver_id_number: '12345678900',
            receiver_name: 'IAN CREASE',
            trace_number: '021000038461022',
          },
        },
        type: 'transaction',
      },
    ],
  }),
  type: Schema.Literal('inbound_wire_transfer_simulation_result').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
  }),
}).annotate({
  description: 'The results of an inbound Wire Transfer simulation.',
  jsonSchemaExamples: [
    {
      transaction: {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        created_at: '2020-01-31T23:59:59Z',
        currency: 'USD',
        description: 'Frederick S. Holmes',
        id: 'transaction_uyrp7fld2ium70oa7oi',
        route_id: 'account_number_v18nkfqm6afpsrvy82b2',
        route_type: 'account_number',
        source: {
          category: 'inbound_wire_transfer',
          inbound_wire_transfer: {
            amount: 100,
            beneficiary_address_line1: null,
            beneficiary_address_line2: null,
            beneficiary_address_line3: null,
            beneficiary_name: null,
            beneficiary_reference: null,
            description: 'Inbound wire transfer',
            input_message_accountability_data: null,
            originator_address_line1: null,
            originator_address_line2: null,
            originator_address_line3: null,
            originator_name: null,
            originator_to_beneficiary_information: null,
            originator_to_beneficiary_information_line1: null,
            originator_to_beneficiary_information_line2: null,
            originator_to_beneficiary_information_line3: null,
            originator_to_beneficiary_information_line4: null,
          },
        },
        type: 'transaction',
      },
      type: 'inbound_wire_transfer_simulation_result',
    },
  ],
})

export type InboundWireTransferSimulationResult = Schema.Schema.Type<
  typeof InboundWireTransferSimulationResultSchema
>

export const LimitSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The Limit identifier.' }),
  interval: Schema.NullOr(
    Schema.Literals(['transaction', 'day', 'week', 'month', 'year', 'all_time']),
  ).annotate({
    description:
      'The interval for the metric. This is required if `metric` is `count` or `volume`.',
  }),
  metric: Schema.Literals(['count', 'volume']).annotate({
    description: 'The metric for the Limit.',
  }),
  model_id: Schema.String.annotate({
    description: 'The identifier of the Account Number, Account, or Card the Limit applies to.',
  }),
  model_type: Schema.Literals(['account', 'account_number', 'card']).annotate({
    description: 'The type of the model you wish to associate the Limit with.',
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'The current status of the Limit.',
  }),
  type: Schema.Literal('limit').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `limit`.",
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The value to evaluate the Limit against.',
  }),
}).annotate({
  description:
    'You can set limits at the Account, Account Number, or Card level. Limits applied to Accounts will apply to all Account Numbers and Cards in the Account. You can specify any number of Limits and they will all be applied to inbound debits and card authorizations. Volume and count Limits are designed to prevent unauthorized debits.',
  jsonSchemaExamples: [
    {
      id: 'limit_fku42k0qtc8ulsuas38q',
      interval: 'month',
      metric: 'volume',
      model_id: 'account_number_v18nkfqm6afpsrvy82b2',
      model_type: 'account_number',
      status: 'active',
      type: 'limit',
      value: 0,
    },
  ],
})

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const LimitListSchema = Schema.Struct({
  data: Schema.Array(LimitSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Limit objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          id: 'limit_fku42k0qtc8ulsuas38q',
          interval: 'month',
          metric: 'volume',
          model_id: 'account_number_v18nkfqm6afpsrvy82b2',
          model_type: 'account_number',
          status: 'active',
          type: 'limit',
          value: 0,
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type LimitList = Schema.Schema.Type<typeof LimitListSchema>

export const OauthConnectionSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
  }),
  group_id: Schema.String.annotate({
    description: 'The identifier of the Group that has authorized your OAuth application.',
  }),
  id: Schema.String.annotate({ description: "The OAuth Connection's identifier." }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'Whether the connection is active.',
  }),
  type: Schema.Literal('oauth_connection').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
  }),
}).annotate({
  description:
    'When a user authorizes your OAuth application, an OAuth Connection object is created.',
  jsonSchemaExamples: [
    {
      created_at: '2020-01-31T23:59:59Z',
      group_id: 'group_1g4mhziu6kvrs3vz35um',
      id: 'connection_dauknoksyr4wilz4e6my',
      status: 'active',
      type: 'oauth_connection',
    },
  ],
})

export type OauthConnection = Schema.Schema.Type<typeof OauthConnectionSchema>

export const OauthConnectionListSchema = Schema.Struct({
  data: Schema.Array(OauthConnectionSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of OAuth Connection objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          created_at: '2020-01-31T23:59:59Z',
          group_id: 'group_1g4mhziu6kvrs3vz35um',
          id: 'connection_dauknoksyr4wilz4e6my',
          status: 'active',
          type: 'oauth_connection',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type OauthConnectionList = Schema.Schema.Type<typeof OauthConnectionListSchema>

export const PendingTransactionSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the account this Pending Transaction belongs to.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
  }),
  description: Schema.String.annotate({
    description:
      'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
  }),
  id: Schema.String.annotate({ description: 'The Pending Transaction identifier.' }),
  route_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
  }),
  route_type: Schema.NullOr(Schema.String).annotate({
    description: 'The type of the route this Pending Transaction came through.',
  }),
  source: Schema.Struct({
    account_transfer_instruction: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        }),
        transfer_id: Schema.String.annotate({
          description:
            'The identifier of the Account Transfer that led to this Pending Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
      jsonSchemaExamples: [
        { amount: 100, currency: 'USD', transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
      ],
    }),
    ach_transfer_instruction: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the ACH Transfer that led to this Pending Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
      jsonSchemaExamples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
    }),
    card_authorization: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        digital_wallet_token_id: Schema.NullOr(Schema.String).annotate({
          description:
            'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
        }),
        merchant_acceptor_id: Schema.String.annotate({
          description:
            'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
        }),
        merchant_category_code: Schema.NullOr(Schema.String).annotate({
          description:
            'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
        }),
        merchant_city: Schema.NullOr(Schema.String).annotate({
          description: 'The city the merchant resides in.',
        }),
        merchant_country: Schema.NullOr(Schema.String).annotate({
          description: 'The country the merchant resides in.',
        }),
        merchant_descriptor: Schema.String.annotate({
          description: 'The merchant descriptor of the merchant the card is transacting with.',
        }),
        network: Schema.Literal('visa').annotate({
          description: 'The payment network used to process this card authorization',
        }),
        network_details: Schema.Struct({
          visa: Schema.Struct({
            electronic_commerce_indicator: Schema.NullOr(
              Schema.Literals([
                'mail_phone_order',
                'recurring',
                'installment',
                'unknown_mail_phone_order',
                'secure_electronic_commerce',
                'non_authenticated_security_transaction_at_3ds_capable_merchant',
                'non_authenticated_security_transaction',
                'non_secure_transaction',
              ]),
            ).annotate({
              description:
                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
            }),
            point_of_service_entry_mode: Schema.NullOr(
              Schema.Literals([
                'manual',
                'magnetic_stripe_no_cvv',
                'optical_code',
                'integrated_circuit_card',
                'contactless',
                'credential_on_file',
                'magnetic_stripe',
                'contactless_magnetic_stripe',
                'integrated_circuit_card_no_cvv',
              ]),
            ).annotate({
              description:
                "The method used to enter the cardholder's primary account number and card expiration date",
            }),
          }).annotate({ description: 'Fields specific to the `visa` network' }),
        }).annotate({ description: 'Fields specific to the `network`' }),
        real_time_decision_id: Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          currency: 'USD',
          digital_wallet_token_id: null,
          merchant_acceptor_id: '5665270011000168',
          merchant_category_code: '5734',
          merchant_city: 'New York',
          merchant_country: 'US',
          merchant_descriptor: 'AMAZON.COM',
          network: 'visa',
          network_details: {
            visa: {
              electronic_commerce_indicator: 'secure_electronic_commerce',
              point_of_service_entry_mode: 'manual',
            },
          },
          real_time_decision_id: null,
        },
      ],
    }),
    card_route_authorization: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        merchant_acceptor_id: Schema.String.annotate({ description: '' }),
        merchant_category_code: Schema.String.annotate({ description: '' }),
        merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_country: Schema.String.annotate({ description: '' }),
        merchant_descriptor: Schema.String.annotate({ description: '' }),
        merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          currency: 'USD',
          merchant_acceptor_id: '6631945550173363',
          merchant_category_code: '5734',
          merchant_city: 'New York',
          merchant_country: 'US',
          merchant_descriptor: 'THUMP COFFEE',
          merchant_state: 'NY',
        },
      ],
    }),
    category: Schema.Literals([
      'account_transfer_instruction',
      'ach_transfer_instruction',
      'card_authorization',
      'check_deposit_instruction',
      'check_transfer_instruction',
      'inbound_funds_hold',
      'card_route_authorization',
      'real_time_payments_transfer_instruction',
      'wire_drawdown_payment_instruction',
      'wire_transfer_instruction',
      'other',
    ]).annotate({
      description:
        'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    }),
    check_deposit_instruction: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        back_image_file_id: Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier of the File containing the image of the back of the check that was deposited.',
        }),
        check_deposit_id: Schema.NullOr(Schema.String).annotate({
          description: 'The identifier of the Check Deposit.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        front_image_file_id: Schema.String.annotate({
          description:
            'The identifier of the File containing the image of the front of the check that was deposited.',
        }),
      }),
    ).annotate({
      description:
        'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          back_image_file_id: 'file_26khfk98mzfz90a11oqx',
          check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
          currency: 'USD',
          front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
        },
      ],
    }),
    check_transfer_instruction: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
        }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the Check Transfer that led to this Pending Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
      jsonSchemaExamples: [
        { amount: 100, currency: 'USD', transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
      ],
    }),
    inbound_funds_hold: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
        }),
        automatically_releases_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
        }),
        held_transaction_id: Schema.NullOr(Schema.String).annotate({
          description: 'The ID of the Transaction for which funds were held.',
        }),
        released_at: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'When the hold was released (if it has been released).' }),
        status: Schema.Literals(['held', 'complete']).annotate({
          description: 'The status of the hold.',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          automatically_releases_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          held_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          released_at: null,
          status: 'held',
        },
      ],
    }),
    wire_drawdown_payment_instruction: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({ description: '' }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        message_to_recipient: Schema.String.annotate({ description: '' }),
        routing_number: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          message_to_recipient: 'HELLO',
          routing_number: '101050001',
        },
      ],
    }),
    wire_transfer_instruction: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({ description: '' }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        message_to_recipient: Schema.String.annotate({ description: '' }),
        routing_number: Schema.String.annotate({ description: '' }),
        transfer_id: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          message_to_recipient: 'HELLO',
          routing_number: '101050001',
          transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
        },
      ],
    }),
  }).annotate({
    description:
      "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
    jsonSchemaExamples: [
      {
        ach_transfer_instruction: { amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' },
        category: 'ach_transfer_instruction',
      },
    ],
  }),
  status: Schema.Literals(['pending', 'complete']).annotate({
    description:
      'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
  }),
  type: Schema.Literal('pending_transaction').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
  }),
}).annotate({
  description:
    'Pending Transactions are potential future additions and removals of money from your bank account.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 100,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      description: 'Frederick S. Holmes',
      id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
      route_id: 'card_route_jk5pd79u6ydmbf9qzu6i',
      route_type: 'transfer_instruction',
      source: {
        ach_transfer_instruction: { amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' },
        category: 'ach_transfer_instruction',
      },
      status: 'pending',
      type: 'pending_transaction',
    },
  ],
})

export type PendingTransaction = Schema.Schema.Type<typeof PendingTransactionSchema>

export const PendingTransactionListSchema = Schema.Struct({
  data: Schema.Array(PendingTransactionSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Pending Transaction objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          amount: 100,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          description: 'Frederick S. Holmes',
          id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
          route_id: 'card_route_jk5pd79u6ydmbf9qzu6i',
          route_type: 'transfer_instruction',
          source: {
            ach_transfer_instruction: {
              amount: 100,
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
            category: 'ach_transfer_instruction',
          },
          status: 'pending',
          type: 'pending_transaction',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type PendingTransactionList = Schema.Schema.Type<typeof PendingTransactionListSchema>

export const RealTimeDecisionSchema = Schema.Struct({
  card_authorization: Schema.NullOr(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier of the Account the authorization will debit.',
      }),
      card_id: Schema.String.annotate({
        description: 'The identifier of the Card that is being authorized.',
      }),
      decision: Schema.NullOr(Schema.Literals(['approve', 'decline'])).annotate({
        description: 'Whether or not the authorization was approved.',
      }),
      merchant_acceptor_id: Schema.String.annotate({
        description:
          'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
      }),
      merchant_category_code: Schema.NullOr(Schema.String).annotate({
        description:
          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
      }),
      merchant_city: Schema.NullOr(Schema.String).annotate({
        description: 'The city the merchant resides in.',
      }),
      merchant_country: Schema.NullOr(Schema.String).annotate({
        description: 'The country the merchant resides in.',
      }),
      merchant_descriptor: Schema.String.annotate({
        description: 'The merchant descriptor of the merchant the card is transacting with.',
      }),
      network: Schema.Literal('visa').annotate({
        description: 'The payment network used to process this card authorization',
      }),
      network_details: Schema.Struct({
        visa: Schema.Struct({
          electronic_commerce_indicator: Schema.NullOr(
            Schema.Literals([
              'mail_phone_order',
              'recurring',
              'installment',
              'unknown_mail_phone_order',
              'secure_electronic_commerce',
              'non_authenticated_security_transaction_at_3ds_capable_merchant',
              'non_authenticated_security_transaction',
              'non_secure_transaction',
            ]),
          ).annotate({
            description:
              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
          }),
          point_of_service_entry_mode: Schema.NullOr(
            Schema.Literals([
              'manual',
              'magnetic_stripe_no_cvv',
              'optical_code',
              'integrated_circuit_card',
              'contactless',
              'credential_on_file',
              'magnetic_stripe',
              'contactless_magnetic_stripe',
              'integrated_circuit_card_no_cvv',
            ]),
          ).annotate({
            description:
              "The method used to enter the cardholder's primary account number and card expiration date",
          }),
        }).annotate({ description: 'Fields specific to the `visa` network' }),
      }).annotate({ description: 'Fields specific to the `network`' }),
      presentment_amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
      }),
      presentment_currency: Schema.String.annotate({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
      }),
      settlement_amount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
      }),
      settlement_currency: Schema.String.annotate({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
      }),
    }),
  ).annotate({ description: 'Fields related to a card authorization.' }),
  category: Schema.Literals([
    'card_authorization_requested',
    'digital_wallet_token_requested',
    'digital_wallet_authentication_requested',
  ]).annotate({ description: 'The category of the Real-Time Decision.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
  }),
  digital_wallet_authentication: Schema.NullOr(
    Schema.Struct({
      card_id: Schema.String.annotate({
        description: 'The identifier of the Card that is being tokenized.',
      }),
      channel: Schema.Literals(['sms', 'email']).annotate({
        description: 'The channel to send the card user their one-time passcode.',
      }),
      digital_wallet: Schema.Literals(['apple_pay', 'google_pay']).annotate({
        description: 'The digital wallet app being used.',
      }),
      email: Schema.NullOr(Schema.String).annotate({
        description: 'The email to send the one-time passcode to if `channel` is equal to `email`.',
      }),
      one_time_passcode: Schema.String.annotate({
        description: 'The one-time passcode to send the card user.',
      }),
      phone: Schema.NullOr(Schema.String).annotate({
        description:
          'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
      }),
      result: Schema.NullOr(Schema.Literals(['success', 'failure'])).annotate({
        description: 'Whether your application successfully delivered the one-time passcode.',
      }),
    }),
  ).annotate({ description: 'Fields related to a digital wallet authentication attempt.' }),
  digital_wallet_token: Schema.NullOr(
    Schema.Struct({
      card_id: Schema.String.annotate({
        description: 'The identifier of the Card that is being tokenized.',
      }),
      card_profile_id: Schema.NullOr(Schema.String).annotate({
        description:
          'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
      }),
      decision: Schema.NullOr(Schema.Literals(['approve', 'decline'])).annotate({
        description:
          'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
      }),
      digital_wallet: Schema.Literals(['apple_pay', 'google_pay']).annotate({
        description: 'The digital wallet app being used.',
      }),
    }),
  ).annotate({ description: 'Fields related to a digital wallet token provisioning attempt.' }),
  id: Schema.String.annotate({ description: 'The Real-Time Decision identifier.' }),
  status: Schema.Literals(['pending', 'responded', 'timed_out']).annotate({
    description: 'The status of the Real-Time Decision.',
  }),
  timeout_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
  }),
  type: Schema.Literal('real_time_decision').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
  }),
}).annotate({
  description:
    "Real Time Decisions are created when your application needs to take action in real-time to some event such as a card authorization. Real time decisions are currently in beta; please contact support@increase.com if you're interested in trying them out!",
  jsonSchemaExamples: [
    {
      card_authorization: {
        account_id: 'account_in71c4amph0vgo2qllky',
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        decision: 'approve',
        merchant_acceptor_id: '5665270011000168',
        merchant_category_code: '5734',
        merchant_city: 'New York',
        merchant_country: 'US',
        merchant_descriptor: 'AMAZON.COM',
        network: 'visa',
        network_details: {
          visa: {
            electronic_commerce_indicator: 'secure_electronic_commerce',
            point_of_service_entry_mode: 'manual',
          },
        },
        presentment_amount: 100,
        presentment_currency: 'USD',
        settlement_amount: 100,
        settlement_currency: 'USD',
      },
      category: 'card_authorization_requested',
      created_at: '2020-01-31T23:59:59Z',
      digital_wallet_authentication: null,
      digital_wallet_token: null,
      id: 'real_time_decision_j76n2e810ezcg3zh5qtn',
      status: 'pending',
      timeout_at: '2020-01-31T23:59:59Z',
      type: 'real_time_decision',
    },
  ],
})

export type RealTimeDecision = Schema.Schema.Type<typeof RealTimeDecisionSchema>

export const ReturnASandboxAchTransferParametersSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals([
      'insufficient_fund',
      'no_account',
      'account_closed',
      'invalid_account_number_structure',
      'account_frozen_entry_returned_per_ofac_instruction',
      'credit_entry_refused_by_receiver',
      'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
      'corporate_customer_advised_not_authorized',
      'payment_stopped',
      'non_transaction_account',
      'uncollected_funds',
      'routing_number_check_digit_error',
      'customer_advised_unauthorized_improper_ineligible_or_incomplete',
      'amount_field_error',
      'authorization_revoked_by_customer',
      'invalid_ach_routing_number',
      'file_record_edit_criteria',
      'enr_invalid_individual_name',
      'returned_per_odfi_request',
      'addenda_error',
      'limited_participation_dfi',
      'incorrectly_coded_outbound_international_payment',
      'other',
    ]).annotate({
      description:
        'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{}] })

export type ReturnASandboxAchTransferParameters = Schema.Schema.Type<
  typeof ReturnASandboxAchTransferParametersSchema
>

export const RoutingNumberSchema = Schema.Struct({
  ach_transfers: Schema.Literals(['supported', 'not_supported']).annotate({
    description: "This routing number's support for ACH Transfers.",
  }),
  name: Schema.String.annotate({
    description: 'The name of the financial institution belonging to a routing number.',
  }),
  real_time_payments_transfers: Schema.Literals(['supported', 'not_supported']).annotate({
    description: "This routing number's support for Real Time Payments Transfers.",
  }),
  routing_number: Schema.String.annotate({
    description: 'The nine digit routing number identifier.',
  }),
  type: Schema.Literal('routing_number').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `routing_number`.",
  }),
  wire_transfers: Schema.Literals(['supported', 'not_supported']).annotate({
    description: "This routing number's support for Wire Transfers.",
  }),
}).annotate({
  description: 'Routing numbers are used to identify your bank in a financial transaction.',
  jsonSchemaExamples: [
    {
      ach_transfers: 'supported',
      name: 'Chase',
      real_time_payments_transfers: 'supported',
      routing_number: '021000021',
      type: 'routing_number',
      wire_transfers: 'supported',
    },
  ],
})

export type RoutingNumber = Schema.Schema.Type<typeof RoutingNumberSchema>

export const RoutingNumberListSchema = Schema.Struct({
  data: Schema.Array(RoutingNumberSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Routing Number objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          ach_transfers: 'supported',
          name: 'Chase',
          real_time_payments_transfers: 'supported',
          routing_number: '021000021',
          type: 'routing_number',
          wire_transfers: 'supported',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type RoutingNumberList = Schema.Schema.Type<typeof RoutingNumberListSchema>

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = Schema.Struct({
  account_number_id: Schema.String.annotate({
    description:
      'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
  }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The transfer amount in USD cents. Must be positive.',
  }),
  debtor_account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The account number of the account that sent the transfer.' }),
  ),
  debtor_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The name provided by the sender of the transfer.' }),
  ),
  debtor_routing_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({ description: 'The routing number of the account that sent the transfer.' }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Additional information included with the transfer.' }),
  ),
  request_for_payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of a pending Request for Payment that this transfer will fulfill.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      amount: 1000,
      request_for_payment_id: 'real_time_payments_request_for_payment_28kcliz1oevcnqyn9qp7',
    },
  ],
})

export type SimulateARealTimePaymentsTransferToYourAccountParameters = Schema.Schema.Type<
  typeof SimulateARealTimePaymentsTransferToYourAccountParametersSchema
>

export const SimulateARefundOnACardParametersSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
  }),
}).annotate({ jsonSchemaExamples: [{ transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }] })

export type SimulateARefundOnACardParameters = Schema.Schema.Type<
  typeof SimulateARefundOnACardParametersSchema
>

export const SimulateATaxDocumentBeingCreatedParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier of the Account the tax document is for.',
  }),
}).annotate({ jsonSchemaExamples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] })

export type SimulateATaxDocumentBeingCreatedParameters = Schema.Schema.Type<
  typeof SimulateATaxDocumentBeingCreatedParametersSchema
>

export const SimulateAWireTransferToYourAccountParametersSchema = Schema.Struct({
  account_number_id: Schema.String.annotate({
    description: 'The identifier of the Account Number the inbound Wire Transfer is for.',
  }),
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The transfer amount in cents. Must be positive.',
  }),
  beneficiary_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
    }),
  ),
  beneficiary_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
    }),
  ),
  beneficiary_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
    }),
  ),
  beneficiary_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set beneficiary_name in production. You can simulate any value here.',
    }),
  ),
  beneficiary_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
    }),
  ),
  originator_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
    }),
  ),
  originator_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
    }),
  ),
  originator_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
    }),
  ),
  originator_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_name in production. You can simulate any value here.',
    }),
  ),
  originator_to_beneficiary_information_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
    }),
  ),
  originator_to_beneficiary_information_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
    }),
  ),
  originator_to_beneficiary_information_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
    }),
  ),
  originator_to_beneficiary_information_line4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
})

export type SimulateAWireTransferToYourAccountParameters = Schema.Schema.Type<
  typeof SimulateAWireTransferToYourAccountParametersSchema
>

export const SimulateAnAccountStatementBeingCreatedParametersSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier of the Account the statement is for.',
  }),
}).annotate({ jsonSchemaExamples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] })

export type SimulateAnAccountStatementBeingCreatedParameters = Schema.Schema.Type<
  typeof SimulateAnAccountStatementBeingCreatedParametersSchema
>

export const SimulateAnAchTransferToYourAccountParametersSchema = Schema.Struct({
  account_number_id: Schema.String.annotate({
    description: 'The identifier of the Account Number the inbound ACH Transfer is for.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
  }),
  company_descriptive_date: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({ description: 'The description of the date of the transfer.' }),
  ),
  company_discretionary_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Data associated with the transfer set by the sender.' }),
  ),
  company_entry_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The description of the transfer set by the sender.' }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: "The sender's company id." }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({ description: 'The name of the sender.' }),
  ),
}).annotate({
  jsonSchemaExamples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
})

export type SimulateAnAchTransferToYourAccountParameters = Schema.Schema.Type<
  typeof SimulateAnAchTransferToYourAccountParametersSchema
>

export const SimulateAnAuthorizationOnACardParametersSchema = Schema.Struct({
  amount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000000000),
  ).annotate({ description: 'The authorization amount in cents.' }),
  card_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the Card to be authorized.' }),
  ),
  digital_wallet_token_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the Digital Wallet Token to be authorized.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ amount: 1000, card_id: 'card_oubs0hwk5rn6knuecxg2' }] })

export type SimulateAnAuthorizationOnACardParameters = Schema.Schema.Type<
  typeof SimulateAnAuthorizationOnACardParametersSchema
>

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount being requested in cents.',
  }),
  beneficiary_account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's beneficiary's account number." }),
  beneficiary_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 1 of the drawdown request's beneficiary's address." }),
  ),
  beneficiary_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 2 of the drawdown request's beneficiary's address." }),
  ),
  beneficiary_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 3 of the drawdown request's beneficiary's address." }),
  ),
  beneficiary_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "The drawdown request's beneficiary's name." }),
  ),
  beneficiary_routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's beneficiary's routing number." }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description:
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
  }),
  message_to_recipient: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({ description: "A message from the drawdown request's originator." }),
  originator_account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's originator's account number." }),
  originator_address_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 1 of the drawdown request's originator's address." }),
  ),
  originator_address_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 2 of the drawdown request's originator's address." }),
  ),
  originator_address_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "Line 3 of the drawdown request's originator's address." }),
  ),
  originator_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: "The drawdown request's originator's name." }),
  ),
  originator_routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: "The drawdown request's originator's routing number." }),
  originator_to_beneficiary_information_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
    }),
  ),
  originator_to_beneficiary_information_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
    }),
  ),
  originator_to_beneficiary_information_line3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
    }),
  ),
  originator_to_beneficiary_information_line4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
    }),
  ),
  recipient_account_number_id: Schema.String.annotate({
    description:
      'The Account Number to which the recipient of this request is being requested to send funds from.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 10000,
      beneficiary_account_number: '987654321',
      beneficiary_address_line1: '33 Liberty Street',
      beneficiary_address_line2: 'New York, NY, 10045',
      beneficiary_name: 'Ian Crease',
      beneficiary_routing_number: '101050001',
      currency: 'USD',
      message_to_recipient: 'Invoice 29582',
      originator_account_number: '987654321',
      originator_address_line1: '33 Liberty Street',
      originator_address_line2: 'New York, NY, 10045',
      originator_name: 'Ian Crease',
      originator_routing_number: '101050001',
      recipient_account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
    },
  ],
})

export type SimulateAnInboundWireDrawdownRequestBeingCreatedParameters = Schema.Schema.Type<
  typeof SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema
>

export const SimulateDigitalWalletProvisioningForACardParametersSchema = Schema.Struct({
  card_id: Schema.String.annotate({ description: 'The identifier of the Card to be authorized.' }),
}).annotate({ jsonSchemaExamples: [{ card_id: 'card_oubs0hwk5rn6knuecxg2' }] })

export type SimulateDigitalWalletProvisioningForACardParameters = Schema.Schema.Type<
  typeof SimulateDigitalWalletProvisioningForACardParametersSchema
>

export const SimulateSettlingACardAuthorizationParametersSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
    }),
  ),
  card_id: Schema.String.annotate({
    description: 'The identifier of the Card to create a settlement on.',
  }),
  pending_transaction_id: Schema.String.annotate({
    description:
      'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      pending_transaction_id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
    },
  ],
})

export type SimulateSettlingACardAuthorizationParameters = Schema.Schema.Type<
  typeof SimulateSettlingACardAuthorizationParametersSchema
>

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = Schema.Struct({
  explanation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description: 'Why the dispute was rejected. Not required for accepting disputes.',
    }),
  ),
  status: Schema.Literals(['accepted', 'rejected']).annotate({
    description: 'The status to move the dispute to.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { explanation: 'This was a valid recurring transaction', status: 'rejected' },
  ],
})

export type SimulatesAdvancingTheStateOfACardDisputeParameters = Schema.Schema.Type<
  typeof SimulatesAdvancingTheStateOfACardDisputeParametersSchema
>

export const TransactionSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'The identifier for the Account the Transaction belongs to.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
  }),
  description: Schema.String.annotate({
    description:
      'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
  }),
  id: Schema.String.annotate({ description: 'The Transaction identifier.' }),
  route_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
  }),
  route_type: Schema.NullOr(Schema.String).annotate({
    description: 'The type of the route this Transaction came through.',
  }),
  source: Schema.Struct({
    account_transfer_intention: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        }),
        description: Schema.String.annotate({
          description: 'The description you chose to give the transfer.',
        }),
        destination_account_id: Schema.String.annotate({
          description: 'The identifier of the Account to where the Account Transfer was sent.',
        }),
        source_account_id: Schema.String.annotate({
          description: 'The identifier of the Account from where the Account Transfer was sent.',
        }),
        transfer_id: Schema.String.annotate({
          description:
            'The identifier of the Account Transfer that led to this Pending Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          currency: 'USD',
          description: 'Frederick S. Holmes',
          destination_account_id: 'account_uf16sut2ct5bevmq3eh',
          source_account_id: 'account_in71c4amph0vgo2qllky',
          transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
        },
      ],
    }),
    ach_check_conversion: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        file_id: Schema.String.annotate({
          description: 'The identifier of the File containing an image of the returned check.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
      jsonSchemaExamples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
    }),
    ach_check_conversion_return: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        return_reason_code: Schema.String.annotate({
          description: 'Why the transfer was returned.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
      jsonSchemaExamples: [{ amount: 100, return_reason_code: '' }],
    }),
    ach_transfer_intention: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({ description: '' }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        routing_number: Schema.String.annotate({ description: '' }),
        statement_descriptor: Schema.String.annotate({ description: '' }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the ACH Transfer that led to this Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          routing_number: '101050001',
          statement_descriptor: 'Frederick S. Holmes',
          transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
        },
      ],
    }),
    ach_transfer_rejection: Schema.NullOr(
      Schema.Struct({
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the ACH Transfer that led to this Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
      jsonSchemaExamples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
    }),
    ach_transfer_return: Schema.NullOr(
      Schema.Struct({
        created_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
        }),
        return_reason_code: Schema.Literals([
          'insufficient_fund',
          'no_account',
          'account_closed',
          'invalid_account_number_structure',
          'account_frozen_entry_returned_per_ofac_instruction',
          'credit_entry_refused_by_receiver',
          'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
          'corporate_customer_advised_not_authorized',
          'payment_stopped',
          'non_transaction_account',
          'uncollected_funds',
          'routing_number_check_digit_error',
          'customer_advised_unauthorized_improper_ineligible_or_incomplete',
          'amount_field_error',
          'authorization_revoked_by_customer',
          'invalid_ach_routing_number',
          'file_record_edit_criteria',
          'enr_invalid_individual_name',
          'returned_per_odfi_request',
          'addenda_error',
          'limited_participation_dfi',
          'incorrectly_coded_outbound_international_payment',
          'other',
        ]).annotate({ description: 'Why the ACH Transfer was returned.' }),
        transaction_id: Schema.String.annotate({
          description: 'The identifier of the Tranasaction associated with this return.',
        }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the ACH Transfer associated with this return.',
        }),
      }),
    ).annotate({
      description:
        'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
      jsonSchemaExamples: [
        {
          created_at: '2020-01-31T23:59:59Z',
          return_reason_code: 'insufficient_fund',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
        },
      ],
    }),
    card_dispute_acceptance: Schema.NullOr(
      Schema.Struct({
        accepted_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
        }),
        card_dispute_id: Schema.String.annotate({
          description: 'The identifier of the Card Dispute that was accepted.',
        }),
        transaction_id: Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier of the Transaction that was created to return the disputed funds to your account.',
        }),
      }),
    ).annotate({
      description:
        'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
      jsonSchemaExamples: [
        {
          accepted_at: '2020-01-31T23:59:59Z',
          card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        },
      ],
    }),
    card_refund: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        card_settlement_transaction_id: Schema.NullOr(Schema.String).annotate({
          description: 'The identifier for the Transaction this refunds, if any.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        type: Schema.Literal('card_refund').annotate({
          description:
            "A constant representing the object's type. For this resource it will always be `card_refund`.",
        }),
      }),
    ).annotate({
      description:
        'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          currency: 'USD',
          type: 'card_refund',
        },
      ],
    }),
    card_route_refund: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
        }),
        merchant_acceptor_id: Schema.String.annotate({ description: '' }),
        merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_country: Schema.String.annotate({ description: '' }),
        merchant_descriptor: Schema.String.annotate({ description: '' }),
        merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
      jsonSchemaExamples: [
        {
          amount: 1000,
          currency: 'USD',
          merchant_acceptor_id: '372909060886',
          merchant_category_code: '5998',
          merchant_city: '5364086000',
          merchant_country: 'USA',
          merchant_descriptor: 'TENTS R US',
          merchant_state: 'CA',
        },
      ],
    }),
    card_route_settlement: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
        }),
        merchant_acceptor_id: Schema.String.annotate({ description: '' }),
        merchant_category_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_country: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_descriptor: Schema.String.annotate({ description: '' }),
        merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
      jsonSchemaExamples: [
        {
          amount: 1000,
          currency: 'USD',
          merchant_acceptor_id: '372909060886',
          merchant_category_code: '5998',
          merchant_city: '5364086000',
          merchant_country: 'USA',
          merchant_descriptor: 'TENTS R US',
          merchant_state: 'CA',
        },
      ],
    }),
    card_settlement: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
        }),
        merchant_category_code: Schema.String.annotate({ description: '' }),
        merchant_city: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_country: Schema.String.annotate({ description: '' }),
        merchant_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        merchant_state: Schema.NullOr(Schema.String).annotate({ description: '' }),
        pending_transaction_id: Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier of the Pending Transaction associated with this Transaction.',
        }),
        presentment_amount: Schema.Number.check(Schema.isInt()).annotate({
          description: "The amount in the minor unit of the transaction's presentment currency.",
        }),
        presentment_currency: Schema.String.annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
        }),
        type: Schema.Literal('card_settlement').annotate({
          description:
            "A constant representing the object's type. For this resource it will always be `card_settlement`.",
        }),
      }),
    ).annotate({
      description:
        'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          currency: 'USD',
          merchant_category_code: '5734',
          merchant_city: 'New York',
          merchant_country: 'US',
          merchant_name: 'AMAZON.COM',
          merchant_state: 'NY',
          pending_transaction_id: null,
          presentment_amount: 100,
          presentment_currency: 'USD',
          type: 'card_settlement',
        },
      ],
    }),
    category: Schema.Literals([
      'account_transfer_intention',
      'ach_check_conversion_return',
      'ach_check_conversion',
      'ach_transfer_intention',
      'ach_transfer_rejection',
      'ach_transfer_return',
      'card_dispute_acceptance',
      'card_refund',
      'card_settlement',
      'check_deposit_acceptance',
      'check_deposit_return',
      'check_transfer_intention',
      'check_transfer_return',
      'check_transfer_rejection',
      'check_transfer_stop_payment_request',
      'dispute_resolution',
      'empyreal_cash_deposit',
      'inbound_ach_transfer',
      'inbound_ach_transfer_return_intention',
      'inbound_check',
      'inbound_international_ach_transfer',
      'inbound_real_time_payments_transfer_confirmation',
      'inbound_wire_drawdown_payment_reversal',
      'inbound_wire_drawdown_payment',
      'inbound_wire_reversal',
      'inbound_wire_transfer',
      'interest_payment',
      'internal_general_ledger_transaction',
      'internal_source',
      'card_route_refund',
      'card_route_settlement',
      'real_time_payments_transfer_acknowledgement',
      'sample_funds',
      'wire_drawdown_payment_intention',
      'wire_drawdown_payment_rejection',
      'wire_transfer_intention',
      'wire_transfer_rejection',
      'other',
    ]).annotate({
      description:
        'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    }),
    check_deposit_acceptance: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({
          description: 'The account number printed on the check.',
        }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        auxiliary_on_us: Schema.NullOr(Schema.String).annotate({
          description:
            'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
        }),
        check_deposit_id: Schema.String.annotate({
          description: 'The ID of the Check Deposit that was accepted.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        routing_number: Schema.String.annotate({
          description: 'The routing number printed on the check.',
        }),
        serial_number: Schema.NullOr(Schema.String).annotate({
          description:
            'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
        }),
      }),
    ).annotate({
      description:
        'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          auxiliary_on_us: '101',
          check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
          currency: 'USD',
          routing_number: '101050001',
          serial_number: null,
        },
      ],
    }),
    check_deposit_return: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        check_deposit_id: Schema.String.annotate({
          description: 'The identifier of the Check Deposit that was returned.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        return_reason: Schema.Literals([
          'ach_conversion_not_supported',
          'closed_account',
          'duplicate_submission',
          'insufficient_funds',
          'no_account',
          'not_authorized',
          'stale_dated',
          'stop_payment',
          'unknown_reason',
          'unmatched_details',
          'unreadable_image',
        ]).annotate({ description: '' }),
        returned_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
        }),
        transaction_id: Schema.String.annotate({
          description:
            'The identifier of the transaction that reversed the original check deposit transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
          currency: 'USD',
          return_reason: 'insufficient_funds',
          returned_at: '2020-01-31T23:59:59Z',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        },
      ],
    }),
    check_transfer_intention: Schema.NullOr(
      Schema.Struct({
        address_city: Schema.String.annotate({
          description: "The city of the check's destination.",
        }),
        address_line1: Schema.String.annotate({
          description: "The street address of the check's destination.",
        }),
        address_line2: Schema.NullOr(Schema.String).annotate({
          description: "The second line of the address of the check's destination.",
        }),
        address_state: Schema.String.annotate({
          description: "The state of the check's destination.",
        }),
        address_zip: Schema.String.annotate({
          description: "The postal code of the check's destination.",
        }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The transfer amount in USD cents.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
        }),
        recipient_name: Schema.String.annotate({
          description: 'The name that will be printed on the check.',
        }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the Check Transfer with which this is associated.',
        }),
      }),
    ).annotate({
      description:
        'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
      jsonSchemaExamples: [
        {
          address_city: 'New York',
          address_line1: '33 Liberty Street',
          address_line2: null,
          address_state: 'NY',
          address_zip: '10045',
          amount: 1000,
          currency: 'USD',
          recipient_name: 'Ian Crease',
          transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
        },
      ],
    }),
    check_transfer_rejection: Schema.NullOr(
      Schema.Struct({
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the Check Transfer that led to this Transaction.',
        }),
      }),
    ).annotate({
      description:
        'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
      jsonSchemaExamples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
    }),
    check_transfer_return: Schema.NullOr(
      Schema.Struct({
        file_id: Schema.NullOr(Schema.String).annotate({
          description: 'If available, a document with additional information about the return.',
        }),
        transfer_id: Schema.String.annotate({
          description: 'The identifier of the returned Check Transfer.',
        }),
      }),
    ).annotate({
      description:
        'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
      jsonSchemaExamples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
    }),
    check_transfer_stop_payment_request: Schema.NullOr(
      Schema.Struct({
        requested_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The time the stop-payment was requested.' }),
        transaction_id: Schema.String.annotate({
          description: 'The transaction ID of the corresponding credit transaction.',
        }),
        transfer_id: Schema.String.annotate({
          description: 'The ID of the check transfer that was stopped.',
        }),
        type: Schema.Literal('check_transfer_stop_payment_request').annotate({
          description:
            "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
        }),
      }),
    ).annotate({
      description:
        'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
      jsonSchemaExamples: [
        {
          requested_at: '2020-01-31T23:59:59Z',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
          type: 'check_transfer_stop_payment_request',
        },
      ],
    }),
    dispute_resolution: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
        disputed_transaction_id: Schema.String.annotate({
          description: 'The identifier of the Transaction that was disputed.',
        }),
      }),
    ).annotate({
      description:
        'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          currency: 'USD',
          disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        },
      ],
    }),
    empyreal_cash_deposit: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        bag_id: Schema.String.annotate({ description: '' }),
        deposit_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
      jsonSchemaExamples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
    }),
    inbound_ach_transfer: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        originator_company_descriptive_date: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_company_discretionary_data: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_company_entry_description: Schema.String.annotate({ description: '' }),
        originator_company_id: Schema.String.annotate({ description: '' }),
        originator_company_name: Schema.String.annotate({ description: '' }),
        receiver_id_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        trace_number: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_entry_description: 'RESERVE',
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
      ],
    }),
    inbound_check: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        check_front_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
        check_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        check_rear_image_file_id: Schema.NullOr(Schema.String).annotate({ description: '' }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        }),
      }),
    ).annotate({
      description:
        'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
          check_number: '       00000123',
          check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
          currency: 'USD',
        },
      ],
    }),
    inbound_international_ach_transfer: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        }),
        destination_country_code: Schema.String.annotate({ description: '' }),
        destination_currency_code: Schema.String.annotate({ description: '' }),
        foreign_exchange_indicator: Schema.String.annotate({ description: '' }),
        foreign_exchange_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
        foreign_exchange_reference_indicator: Schema.String.annotate({ description: '' }),
        foreign_payment_amount: Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
        foreign_trace_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        international_transaction_type_code: Schema.String.annotate({ description: '' }),
        originating_currency_code: Schema.String.annotate({ description: '' }),
        originating_depository_financial_institution_branch_country: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_id: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_id_qualifier: Schema.String.annotate({
          description: '',
        }),
        originating_depository_financial_institution_name: Schema.String.annotate({
          description: '',
        }),
        originator_city: Schema.String.annotate({ description: '' }),
        originator_company_entry_description: Schema.String.annotate({ description: '' }),
        originator_country: Schema.String.annotate({ description: '' }),
        originator_identification: Schema.String.annotate({ description: '' }),
        originator_name: Schema.String.annotate({ description: '' }),
        originator_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_street_address: Schema.String.annotate({ description: '' }),
        payment_related_information: Schema.NullOr(Schema.String).annotate({ description: '' }),
        payment_related_information2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_city: Schema.String.annotate({ description: '' }),
        receiver_country: Schema.String.annotate({ description: '' }),
        receiver_identification_number: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_postal_code: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_state_or_province: Schema.NullOr(Schema.String).annotate({ description: '' }),
        receiver_street_address: Schema.String.annotate({ description: '' }),
        receiving_company_or_individual_name: Schema.String.annotate({ description: '' }),
        receiving_depository_financial_institution_country: Schema.String.annotate({
          description: '',
        }),
        receiving_depository_financial_institution_id: Schema.String.annotate({ description: '' }),
        receiving_depository_financial_institution_id_qualifier: Schema.String.annotate({
          description: '',
        }),
        receiving_depository_financial_institution_name: Schema.String.annotate({
          description: '',
        }),
        trace_number: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
      jsonSchemaExamples: [
        {
          amount: -1000,
          destination_country_code: 'US',
          destination_currency_code: 'USD',
          foreign_exchange_indicator: 'fixed_to_fixed',
          foreign_exchange_reference: null,
          foreign_exchange_reference_indicator: 'blank',
          foreign_payment_amount: 199,
          foreign_trace_number: null,
          international_transaction_type_code: 'internet_initiated',
          originating_currency_code: 'USD',
          originating_depository_financial_institution_branch_country: 'US',
          originating_depository_financial_institution_id: '091000019',
          originating_depository_financial_institution_id_qualifier:
            'national_clearing_system_number',
          originating_depository_financial_institution_name: 'WELLS FARGO BANK',
          originator_city: 'BERLIN',
          originator_company_entry_description: 'RETRY PYMT',
          originator_country: 'DE',
          originator_identification: '770510487A',
          originator_name: 'BERGHAIN',
          originator_postal_code: '50825',
          originator_state_or_province: null,
          originator_street_address: 'Ruedersdorferstr. 7',
          payment_related_information: null,
          payment_related_information2: null,
          receiver_city: 'BEVERLY HILLS',
          receiver_country: 'US',
          receiver_identification_number: '1018790279274',
          receiver_postal_code: '90210',
          receiver_state_or_province: 'CA',
          receiver_street_address: '123 FAKE ST',
          receiving_company_or_individual_name: 'IAN CREASE',
          receiving_depository_financial_institution_country: 'US',
          receiving_depository_financial_institution_id: '101050001',
          receiving_depository_financial_institution_id_qualifier:
            'national_clearing_system_number',
          receiving_depository_financial_institution_name: 'BLUE RIDGE BANK, NATIONAL ASSOCIATI',
          trace_number: '010202909100090',
        },
      ],
    }),
    inbound_real_time_payments_transfer_confirmation: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
        }),
        creditor_name: Schema.String.annotate({
          description:
            'The name the sender of the transfer specified as the recipient of the transfer.',
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
        }),
        debtor_account_number: Schema.String.annotate({
          description: 'The account number of the account that sent the transfer.',
        }),
        debtor_name: Schema.String.annotate({
          description: 'The name provided by the sender of the transfer.',
        }),
        debtor_routing_number: Schema.String.annotate({
          description: 'The routing number of the account that sent the transfer.',
        }),
        remittance_information: Schema.NullOr(Schema.String).annotate({
          description: 'Additional information included with the transfer.',
        }),
        transaction_identification: Schema.String.annotate({
          description: 'The Real Time Payments network identification of the transfer',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          creditor_name: 'Ian Crease',
          currency: 'USD',
          debtor_account_number: '987654321',
          debtor_name: 'National Phonograph Company',
          debtor_routing_number: '101050001',
          remittance_information: 'Invoice 29582',
          transaction_identification: '20220501234567891T1BSLZO01745013025',
        },
      ],
    }),
    inbound_wire_drawdown_payment: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
        description: Schema.String.annotate({ description: '' }),
        input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          beneficiary_address_line1: null,
          beneficiary_address_line2: null,
          beneficiary_address_line3: null,
          beneficiary_name: null,
          beneficiary_reference: null,
          description: 'Inbound wire drawdown payment',
          input_message_accountability_data: null,
          originator_address_line1: null,
          originator_address_line2: null,
          originator_address_line3: null,
          originator_name: null,
          originator_to_beneficiary_information: null,
        },
      ],
    }),
    inbound_wire_drawdown_payment_reversal: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount that was reversed.',
        }),
        description: Schema.String.annotate({
          description: 'The description on the reversal message from Fedwire.',
        }),
        input_cycle_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
        input_message_accountability_data: Schema.String.annotate({
          description: 'The Fedwire transaction identifier.',
        }),
        input_sequence_number: Schema.String.annotate({
          description: 'The Fedwire sequence number.',
        }),
        input_source: Schema.String.annotate({
          description: 'The Fedwire input source identifier.',
        }),
        previous_message_input_cycle_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'The Fedwire cycle date for the wire transfer that was reversed.',
        }),
        previous_message_input_message_accountability_data: Schema.String.annotate({
          description:
            'The Fedwire transaction identifier for the wire transfer that was reversed.',
        }),
        previous_message_input_sequence_number: Schema.String.annotate({
          description: 'The Fedwire sequence number for the wire transfer that was reversed.',
        }),
        previous_message_input_source: Schema.String.annotate({
          description:
            'The Fedwire input source identifier for the wire transfer that was reversed.',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
      jsonSchemaExamples: [
        {
          amount: 12345,
          description: 'Inbound wire reversal 2022021100335128',
          input_cycle_date: '2022-02-11',
          input_message_accountability_data: '20220211B6B7HU2R011023',
          input_sequence_number: '11023',
          input_source: 'B6B7HU2R',
          previous_message_input_cycle_date: '2022-02-10',
          previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
          previous_message_input_sequence_number: '3',
          previous_message_input_source: 'MMQFMP0P',
        },
      ],
    }),
    inbound_wire_reversal: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount that was reversed.',
        }),
        description: Schema.String.annotate({
          description: 'The description on the reversal message from Fedwire.',
        }),
        financial_institution_to_financial_institution_information: Schema.NullOr(
          Schema.String,
        ).annotate({
          description:
            'Additional financial institution information included in the wire reversal.',
        }),
        input_cycle_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
        input_message_accountability_data: Schema.String.annotate({
          description: 'The Fedwire transaction identifier.',
        }),
        input_sequence_number: Schema.String.annotate({
          description: 'The Fedwire sequence number.',
        }),
        input_source: Schema.String.annotate({
          description: 'The Fedwire input source identifier.',
        }),
        previous_message_input_cycle_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'The Fedwire cycle date for the wire transfer that was reversed.',
        }),
        previous_message_input_message_accountability_data: Schema.String.annotate({
          description:
            'The Fedwire transaction identifier for the wire transfer that was reversed.',
        }),
        previous_message_input_sequence_number: Schema.String.annotate({
          description: 'The Fedwire sequence number for the wire transfer that was reversed.',
        }),
        previous_message_input_source: Schema.String.annotate({
          description:
            'The Fedwire input source identifier for the wire transfer that was reversed.',
        }),
        receiver_financial_institution_information: Schema.NullOr(Schema.String).annotate({
          description:
            'Information included in the wire reversal for the receiving financial institution.',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
      jsonSchemaExamples: [
        {
          amount: 12345,
          description: 'Inbound wire reversal 2022021100335128',
          financial_institution_to_financial_institution_information: null,
          input_cycle_date: '2022-02-11',
          input_message_accountability_data: '20220211B6B7HU2R011023',
          input_sequence_number: '11023',
          input_source: 'B6B7HU2R',
          previous_message_input_cycle_date: '2022-02-10',
          previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
          previous_message_input_sequence_number: '3',
          previous_message_input_source: 'MMQFMP0P',
          receiver_financial_institution_information: null,
        },
      ],
    }),
    inbound_wire_transfer: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        beneficiary_reference: Schema.NullOr(Schema.String).annotate({ description: '' }),
        description: Schema.String.annotate({ description: '' }),
        input_message_accountability_data: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_address_line1: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_address_line2: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_address_line3: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_name: Schema.NullOr(Schema.String).annotate({ description: '' }),
        originator_to_beneficiary_information: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_to_beneficiary_information_line1: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_to_beneficiary_information_line2: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_to_beneficiary_information_line3: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
        originator_to_beneficiary_information_line4: Schema.NullOr(Schema.String).annotate({
          description: '',
        }),
      }),
    ).annotate({
      description:
        'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
      jsonSchemaExamples: [
        {
          amount: 100,
          beneficiary_address_line1: null,
          beneficiary_address_line2: null,
          beneficiary_address_line3: null,
          beneficiary_name: null,
          beneficiary_reference: null,
          description: 'Inbound wire transfer',
          input_message_accountability_data: null,
          originator_address_line1: null,
          originator_address_line2: null,
          originator_address_line3: null,
          originator_name: null,
          originator_to_beneficiary_information: null,
          originator_to_beneficiary_information_line1: null,
          originator_to_beneficiary_information_line2: null,
          originator_to_beneficiary_information_line3: null,
          originator_to_beneficiary_information_line4: null,
        },
      ],
    }),
    interest_payment: Schema.NullOr(
      Schema.Struct({
        accrued_on_account_id: Schema.NullOr(Schema.String).annotate({
          description: 'The account on which the interest was accrued.',
        }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
        }),
        period_end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The end of the period for which this transaction paid interest.',
        }),
        period_start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The start of the period for which this transaction paid interest.',
        }),
      }),
    ).annotate({
      description:
        'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
      jsonSchemaExamples: [
        {
          accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
          amount: 100,
          currency: 'USD',
          period_end: '2023-03-31T23:59:59Z',
          period_start: '2023-03-01T00:00:00Z',
        },
      ],
    }),
    internal_source: Schema.NullOr(
      Schema.Struct({
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        }),
        currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
          description:
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
        }),
        reason: Schema.Literals([
          'bank_migration',
          'cashback',
          'empyreal_adjustment',
          'error',
          'error_correction',
          'fees',
          'interest',
          'sample_funds',
          'sample_funds_return',
        ]).annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
      jsonSchemaExamples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
    }),
    sample_funds: Schema.NullOr(
      Schema.Struct({
        originator: Schema.String.annotate({ description: 'Where the sample funds came from.' }),
      }),
    ).annotate({
      description:
        'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
      jsonSchemaExamples: [{ originator: 'dashboard' }],
    }),
    wire_drawdown_payment_intention: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({ description: '' }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The transfer amount in USD cents.',
        }),
        message_to_recipient: Schema.String.annotate({ description: '' }),
        routing_number: Schema.String.annotate({ description: '' }),
        transfer_id: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          message_to_recipient: 'HELLO',
          routing_number: '101050001',
          transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
        },
      ],
    }),
    wire_drawdown_payment_rejection: Schema.NullOr(
      Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
    ).annotate({
      description:
        'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
      jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
    }),
    wire_transfer_intention: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.String.annotate({ description: 'The destination account number.' }),
        amount: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The transfer amount in USD cents.',
        }),
        message_to_recipient: Schema.String.annotate({
          description: "The message that will show on the recipient's bank statement.",
        }),
        routing_number: Schema.String.annotate({
          description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
        }),
        transfer_id: Schema.String.annotate({ description: '' }),
      }),
    ).annotate({
      description:
        'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
      jsonSchemaExamples: [
        {
          account_number: '987654321',
          amount: 100,
          message_to_recipient: 'HELLO',
          routing_number: '101050001',
          transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
        },
      ],
    }),
    wire_transfer_rejection: Schema.NullOr(
      Schema.Struct({ transfer_id: Schema.String.annotate({ description: '' }) }),
    ).annotate({
      description:
        'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
      jsonSchemaExamples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
    }),
  }).annotate({
    description:
      'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
    jsonSchemaExamples: [
      {
        category: 'inbound_ach_transfer',
        inbound_ach_transfer: {
          amount: 100,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_entry_description: 'RESERVE',
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
      },
    ],
  }),
  type: Schema.Literal('transaction').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `transaction`.",
  }),
}).annotate({
  description:
    "Transactions are the immutable additions and removals of money from your bank account. They're the equivalent of line items on your bank statement.",
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 100,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      description: 'Frederick S. Holmes',
      id: 'transaction_uyrp7fld2ium70oa7oi',
      route_id: 'account_number_v18nkfqm6afpsrvy82b2',
      route_type: 'account_number',
      source: {
        category: 'inbound_ach_transfer',
        inbound_ach_transfer: {
          amount: 100,
          originator_company_descriptive_date: null,
          originator_company_discretionary_data: null,
          originator_company_entry_description: 'RESERVE',
          originator_company_id: '0987654321',
          originator_company_name: 'BIG BANK',
          receiver_id_number: '12345678900',
          receiver_name: 'IAN CREASE',
          trace_number: '021000038461022',
        },
      },
      type: 'transaction',
    },
  ],
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionListSchema = Schema.Struct({
  data: Schema.Array(TransactionSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Transaction objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          amount: 100,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          description: 'Frederick S. Holmes',
          id: 'transaction_uyrp7fld2ium70oa7oi',
          route_id: 'account_number_v18nkfqm6afpsrvy82b2',
          route_type: 'account_number',
          source: {
            category: 'inbound_ach_transfer',
            inbound_ach_transfer: {
              amount: 100,
              originator_company_descriptive_date: null,
              originator_company_discretionary_data: null,
              originator_company_entry_description: 'RESERVE',
              originator_company_id: '0987654321',
              originator_company_name: 'BIG BANK',
              receiver_id_number: '12345678900',
              receiver_name: 'IAN CREASE',
              trace_number: '021000038461022',
            },
          },
          type: 'transaction',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type TransactionList = Schema.Schema.Type<typeof TransactionListSchema>

export const UpdateACardParametersSchema = Schema.Struct({
  billing_address: Schema.optionalKey(
    Schema.Struct({
      city: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The city of the billing address.' }),
      line1: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The first line of the billing address.' }),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The second line of the billing address.' }),
      ),
      postal_code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The postal code of the billing address.' }),
      state: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'The US state of the billing address.' }),
    }).annotate({ description: "The card's updated billing address." }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The description you choose to give the card.' }),
  ),
  digital_wallet: Schema.optionalKey(
    Schema.Struct({
      card_profile_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'An email address that can be used to verify the cardholder via one-time passcode over email.',
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
        }),
      ),
    }).annotate({
      description:
        'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'disabled', 'canceled']).annotate({
      description: 'The status to update the Card with.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'New description' }] })

export type UpdateACardParameters = Schema.Schema.Type<typeof UpdateACardParametersSchema>

export const UpdateALimitParametersSchema = Schema.Struct({
  status: Schema.Literals(['inactive', 'active']).annotate({
    description: 'The status to update the limit with.',
  }),
}).annotate({ jsonSchemaExamples: [{ status: 'inactive' }] })

export type UpdateALimitParameters = Schema.Schema.Type<typeof UpdateALimitParametersSchema>

export const UpdateAnAccountNumberParametersSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The name you choose for the Account Number.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'disabled', 'canceled']).annotate({
      description: 'This indicates if transfers can be made to the Account Number.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ status: 'disabled' }] })

export type UpdateAnAccountNumberParameters = Schema.Schema.Type<
  typeof UpdateAnAccountNumberParametersSchema
>

export const UpdateAnAccountParametersSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The new name of the Account.' }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'My renamed account' }] })

export type UpdateAnAccountParameters = Schema.Schema.Type<typeof UpdateAnAccountParametersSchema>

export const UpdateAnEventSubscriptionParametersSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['active', 'disabled', 'deleted']).annotate({
      description: 'The status to update the Event Subscription with.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{}] })

export type UpdateAnEventSubscriptionParameters = Schema.Schema.Type<
  typeof UpdateAnEventSubscriptionParametersSchema
>

export const UpdateAnExternalAccountParametersSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The description you choose to give the external account.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'archived']).annotate({
      description: 'The status of the External Account.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'New description' }] })

export type UpdateAnExternalAccountParameters = Schema.Schema.Type<
  typeof UpdateAnExternalAccountParametersSchema
>

export const WireDrawdownRequestSchema = Schema.Struct({
  account_number_id: Schema.String.annotate({
    description:
      'The Account Number to which the recipient of this request is being requested to send funds.',
  }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount being requested in cents.',
  }),
  currency: Schema.String.annotate({
    description:
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
  }),
  fulfillment_transaction_id: Schema.NullOr(Schema.String).annotate({
    description:
      'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
  }),
  id: Schema.String.annotate({ description: 'The Wire drawdown request identifier.' }),
  message_to_recipient: Schema.String.annotate({
    description: 'The message the recipient will see as part of the drawdown request.',
  }),
  recipient_account_number: Schema.String.annotate({
    description: "The drawdown request's recipient's account number.",
  }),
  recipient_address_line1: Schema.NullOr(Schema.String).annotate({
    description: "Line 1 of the drawdown request's recipient's address.",
  }),
  recipient_address_line2: Schema.NullOr(Schema.String).annotate({
    description: "Line 2 of the drawdown request's recipient's address.",
  }),
  recipient_address_line3: Schema.NullOr(Schema.String).annotate({
    description: "Line 3 of the drawdown request's recipient's address.",
  }),
  recipient_name: Schema.NullOr(Schema.String).annotate({
    description: "The drawdown request's recipient's name.",
  }),
  recipient_routing_number: Schema.String.annotate({
    description: "The drawdown request's recipient's routing number.",
  }),
  status: Schema.Literals([
    'pending_submission',
    'pending_response',
    'fulfilled',
    'refused',
  ]).annotate({ description: 'The lifecycle status of the drawdown request.' }),
  submission: Schema.NullOr(
    Schema.Struct({
      input_message_accountability_data: Schema.String.annotate({
        description:
          'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
      }),
    }),
  ).annotate({
    description:
      'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
    jsonSchemaExamples: [{ input_message_accountability_data: '20220118MMQFMP0P000003' }],
  }),
  type: Schema.Literal('wire_drawdown_request').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
  }),
}).annotate({
  description:
    'Wire drawdown requests enable you to request that someone else send you a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  jsonSchemaExamples: [
    {
      account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      amount: 10000,
      currency: 'USD',
      fulfillment_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      id: 'wire_drawdown_request_q6lmocus3glo0lr2bfv3',
      message_to_recipient: 'Invoice 29582',
      recipient_account_number: '987654321',
      recipient_address_line1: '33 Liberty Street',
      recipient_address_line2: 'New York, NY, 10045',
      recipient_address_line3: null,
      recipient_name: 'Ian Crease',
      recipient_routing_number: '101050001',
      status: 'fulfilled',
      submission: { input_message_accountability_data: '20220118MMQFMP0P000003' },
      type: 'wire_drawdown_request',
    },
  ],
})

export type WireDrawdownRequest = Schema.Schema.Type<typeof WireDrawdownRequestSchema>

export const WireDrawdownRequestListSchema = Schema.Struct({
  data: Schema.Array(WireDrawdownRequestSchema).annotate({
    description: 'The contents of the list.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Wire Drawdown Request objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
          amount: 10000,
          currency: 'USD',
          fulfillment_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          id: 'wire_drawdown_request_q6lmocus3glo0lr2bfv3',
          message_to_recipient: 'Invoice 29582',
          recipient_account_number: '987654321',
          recipient_address_line1: '33 Liberty Street',
          recipient_address_line2: 'New York, NY, 10045',
          recipient_address_line3: null,
          recipient_name: 'Ian Crease',
          recipient_routing_number: '101050001',
          status: 'fulfilled',
          submission: { input_message_accountability_data: '20220118MMQFMP0P000003' },
          type: 'wire_drawdown_request',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type WireDrawdownRequestList = Schema.Schema.Type<typeof WireDrawdownRequestListSchema>

export const WireTransferSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'The Account to which the transfer belongs.' }),
  account_number: Schema.String.annotate({ description: 'The destination account number.' }),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The transfer amount in USD cents.',
  }),
  approval: Schema.NullOr(
    Schema.Struct({
      approved_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    jsonSchemaExamples: [{ approved_at: '2020-01-31T23:59:59Z' }],
  }),
  beneficiary_address_line1: Schema.NullOr(Schema.String).annotate({
    description: "The beneficiary's address line 1.",
  }),
  beneficiary_address_line2: Schema.NullOr(Schema.String).annotate({
    description: "The beneficiary's address line 2.",
  }),
  beneficiary_address_line3: Schema.NullOr(Schema.String).annotate({
    description: "The beneficiary's address line 3.",
  }),
  beneficiary_name: Schema.NullOr(Schema.String).annotate({
    description: "The beneficiary's name.",
  }),
  cancellation: Schema.NullOr(
    Schema.Struct({
      canceled_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      }),
    }),
  ).annotate({
    description:
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    jsonSchemaExamples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  }),
  currency: Schema.Literals(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']).annotate({
    description:
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
  }),
  external_account_id: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier of the External Account the transfer was made to, if any.',
  }),
  id: Schema.String.annotate({ description: "The wire transfer's identifier." }),
  message_to_recipient: Schema.NullOr(Schema.String).annotate({
    description: "The message that will show on the recipient's bank statement.",
  }),
  network: Schema.Literal('wire').annotate({ description: "The transfer's network." }),
  reversal: Schema.NullOr(
    Schema.Struct({
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The amount that was reversed.',
      }),
      description: Schema.String.annotate({
        description: 'The description on the reversal message from Fedwire.',
      }),
      financial_institution_to_financial_institution_information: Schema.NullOr(
        Schema.String,
      ).annotate({
        description: 'Additional financial institution information included in the wire reversal.',
      }),
      input_cycle_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'The Fedwire cycle date for the wire reversal.' }),
      input_message_accountability_data: Schema.String.annotate({
        description: 'The Fedwire transaction identifier.',
      }),
      input_sequence_number: Schema.String.annotate({
        description: 'The Fedwire sequence number.',
      }),
      input_source: Schema.String.annotate({ description: 'The Fedwire input source identifier.' }),
      previous_message_input_cycle_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'The Fedwire cycle date for the wire transfer that was reversed.',
      }),
      previous_message_input_message_accountability_data: Schema.String.annotate({
        description: 'The Fedwire transaction identifier for the wire transfer that was reversed.',
      }),
      previous_message_input_sequence_number: Schema.String.annotate({
        description: 'The Fedwire sequence number for the wire transfer that was reversed.',
      }),
      previous_message_input_source: Schema.String.annotate({
        description: 'The Fedwire input source identifier for the wire transfer that was reversed.',
      }),
      receiver_financial_institution_information: Schema.NullOr(Schema.String).annotate({
        description:
          'Information included in the wire reversal for the receiving financial institution.',
      }),
    }),
  ).annotate({
    description: 'If your transfer is reversed, this will contain details of the reversal.',
    jsonSchemaExamples: [
      {
        amount: 12345,
        description: 'Inbound wire reversal 2022021100335128',
        financial_institution_to_financial_institution_information: null,
        input_cycle_date: '2022-02-11',
        input_message_accountability_data: '20220211B6B7HU2R011023',
        input_sequence_number: '11023',
        input_source: 'B6B7HU2R',
        previous_message_input_cycle_date: '2022-02-10',
        previous_message_input_message_accountability_data: '20220210MMQFMP0P000007',
        previous_message_input_sequence_number: '3',
        previous_message_input_source: 'MMQFMP0P',
        receiver_financial_institution_information: null,
      },
    ],
  }),
  routing_number: Schema.String.annotate({
    description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  }),
  status: Schema.Literals([
    'canceled',
    'requires_attention',
    'pending_approval',
    'rejected',
    'reversed',
    'complete',
    'pending_creating',
  ]).annotate({ description: 'The lifecycle status of the transfer.' }),
  submission: Schema.NullOr(
    Schema.Struct({
      input_message_accountability_data: Schema.String.annotate({
        description: 'The accountability data for the submission.',
      }),
      submitted_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When this wire transfer was submitted to Fedwire.' }),
    }),
  ).annotate({
    description:
      'After the transfer is submitted to Fedwire, this will contain supplemental details.',
    jsonSchemaExamples: [
      {
        input_message_accountability_data: '20220118MMQFMP0P000002',
        submitted_at: '2020-01-31T23:59:59Z',
      },
    ],
  }),
  template_id: Schema.NullOr(Schema.String).annotate({
    description: "If the transfer was created from a template, this will be the template's ID.",
  }),
  transaction_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID for the transaction funding the transfer.',
  }),
  type: Schema.Literal('wire_transfer').annotate({
    description:
      "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
  }),
}).annotate({
  description:
    'Wire transfers move funds between your Increase account and any other account accessible by Fedwire.',
  jsonSchemaExamples: [
    {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      amount: 100,
      approval: { approved_at: '2020-01-31T23:59:59Z' },
      beneficiary_address_line1: null,
      beneficiary_address_line2: null,
      beneficiary_address_line3: null,
      beneficiary_financial_institution_address_line1: null,
      beneficiary_financial_institution_address_line2: null,
      beneficiary_financial_institution_address_line3: null,
      beneficiary_financial_institution_identifier: null,
      beneficiary_financial_institution_identifier_type: null,
      beneficiary_financial_institution_name: null,
      beneficiary_name: null,
      cancellation: null,
      created_at: '2020-01-31T23:59:59Z',
      currency: 'USD',
      external_account_id: 'external_account_ukk55lr923a3ac0pp7iv',
      id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
      message_to_recipient: 'Message to recipient',
      network: 'wire',
      reversal: null,
      routing_number: '101050001',
      status: 'complete',
      submission: null,
      template_id: 'wire_transfer_template_1brjk98vuwdd2er5o5sy',
      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      type: 'wire_transfer',
    },
  ],
})

export type WireTransfer = Schema.Schema.Type<typeof WireTransferSchema>

export const WireTransferListSchema = Schema.Struct({
  data: Schema.Array(WireTransferSchema).annotate({ description: 'The contents of the list.' }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'A pointer to a place in the list.',
  }),
}).annotate({
  description: 'A list of Wire Transfer objects',
  jsonSchemaExamples: [
    {
      data: [
        {
          account_id: 'account_in71c4amph0vgo2qllky',
          account_number: '987654321',
          amount: 100,
          approval: { approved_at: '2020-01-31T23:59:59Z' },
          beneficiary_address_line1: null,
          beneficiary_address_line2: null,
          beneficiary_address_line3: null,
          beneficiary_financial_institution_address_line1: null,
          beneficiary_financial_institution_address_line2: null,
          beneficiary_financial_institution_address_line3: null,
          beneficiary_financial_institution_identifier: null,
          beneficiary_financial_institution_identifier_type: null,
          beneficiary_financial_institution_name: null,
          beneficiary_name: null,
          cancellation: null,
          created_at: '2020-01-31T23:59:59Z',
          currency: 'USD',
          external_account_id: 'external_account_ukk55lr923a3ac0pp7iv',
          id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
          message_to_recipient: 'Message to recipient',
          network: 'wire',
          reversal: null,
          routing_number: '101050001',
          status: 'complete',
          submission: null,
          template_id: 'wire_transfer_template_1brjk98vuwdd2er5o5sy',
          transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          type: 'wire_transfer',
        },
      ],
      next_cursor: 'v57w5d',
    },
  ],
})

export type WireTransferList = Schema.Schema.Type<typeof WireTransferListSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['active', 'disabled', 'canceled']).annotate({
          description: 'The status to retrieve Account Numbers for.',
        }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Account Numbers to those belonging to the specified Account.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountNumberListSchema),
})

export const postAccountNumbersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAccountNumberParametersSchema),
  response: Schema.toStandardSchemaV1(AccountNumberSchema),
})

export const getAccountNumbersAccountNumberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_number_id: Schema.String.annotate({
        description: 'The identifier of the Account Number to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountNumberSchema),
})

export const patchAccountNumbersAccountNumberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_number_id: Schema.String.annotate({
        description: 'The identifier of the Account Number.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAnAccountNumberParametersSchema),
  response: Schema.toStandardSchemaV1(AccountNumberSchema),
})

export const getAccountStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Account Statements to those belonging to the specified Account.',
        }),
      ),
      'statement_period_start.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'statement_period_start.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'statement_period_start.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'statement_period_start.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountStatementListSchema),
})

export const getAccountStatementsAccountStatementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_statement_id: Schema.String.annotate({
        description: 'The identifier of the Account Statement to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountStatementSchema),
})

export const getAccountTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter Account Transfers to those that originated from the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransferListSchema),
})

export const postAccountTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAccountTransferParametersSchema),
  response: Schema.toStandardSchemaV1(AccountTransferSchema),
})

export const getAccountTransfersAccountTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Account Transfer.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransferSchema),
})

export const postAccountTransfersAccountTransferIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Account Transfer to approve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransferSchema),
})

export const postAccountTransfersAccountTransferIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_transfer_id: Schema.String.annotate({
        description: 'The identifier of the pending Account Transfer to cancel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransferSchema),
})

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      entity_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Accounts for those belonging to the specified Entity.',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['open', 'closed']).annotate({
          description: 'Filter Accounts for those with the specified status.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountListSchema),
})

export const postAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAccountParametersSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier of the Account to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const patchAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier of the Account to update.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAnAccountParametersSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postAccountsAccountIdCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.annotate({
        description: 'The identifier of the Account to close.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAchPrenotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchPrenotificationListSchema),
})

export const postAchPrenotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAchPrenotificationParametersSchema),
  response: Schema.toStandardSchemaV1(AchPrenotificationSchema),
})

export const getAchPrenotificationsAchPrenotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_prenotification_id: Schema.String.annotate({
        description: 'The identifier of the ACH Prenotification to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchPrenotificationSchema),
})

export const getAchTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter ACH Transfers to those that originated from the specified Account.',
        }),
      ),
      external_account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter ACH Transfers to those made to the specified External Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchTransferListSchema),
})

export const postAchTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAchTransferParametersSchema),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const getAchTransfersAchTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_transfer_id: Schema.String.annotate({
        description: 'The identifier of the ACH Transfer.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const postAchTransfersAchTransferIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_transfer_id: Schema.String.annotate({
        description: 'The identifier of the ACH Transfer to approve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const postAchTransfersAchTransferIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_transfer_id: Schema.String.annotate({
        description: 'The identifier of the pending ACH Transfer to cancel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const getCardDisputesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'status.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['pending_reviewing', 'accepted', 'rejected'])),
          ),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardDisputeListSchema),
})

export const postCardDisputesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateACardDisputeParametersSchema),
  response: Schema.toStandardSchemaV1(CardDisputeSchema),
})

export const getCardDisputesCardDisputeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_dispute_id: Schema.String.annotate({
        description: 'The identifier of the Card Dispute.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardDisputeSchema),
})

export const getCardProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'status.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['pending', 'rejected', 'active', 'archived'])),
          ),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardProfileListSchema),
})

export const postCardProfilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateACardProfileParametersSchema),
  response: Schema.toStandardSchemaV1(CardProfileSchema),
})

export const getCardProfilesCardProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_profile_id: Schema.String.annotate({
        description: 'The identifier of the Card Profile.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardProfileSchema),
})

export const getCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Cards to ones belonging to the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardListSchema),
})

export const postCardsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateACardParametersSchema),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_id: Schema.String.annotate({ description: 'The identifier of the Card.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const patchCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.annotate({ description: 'The card identifier.' }) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateACardParametersSchema),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getCardsCardIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_id: Schema.String.annotate({
        description: 'The identifier of the Card to retrieve details for.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardDetailsSchema),
})

export const getCheckDepositsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Check Deposits to those belonging to the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDepositListSchema),
})

export const postCheckDepositsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateACheckDepositParametersSchema),
  response: Schema.toStandardSchemaV1(CheckDepositSchema),
})

export const getCheckDepositsCheckDepositIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_deposit_id: Schema.String.annotate({
        description: 'The identifier of the Check Deposit to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDepositSchema),
})

export const getCheckTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter Check Transfers to those that originated from the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferListSchema),
})

export const postCheckTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateACheckTransferParametersSchema),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const getCheckTransfersCheckTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Check Transfer.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const postCheckTransfersCheckTransferIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Check Transfer to approve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const postCheckTransfersCheckTransferIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the pending Check Transfer to cancel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const postCheckTransfersCheckTransferIdStopPaymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Check Transfer.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const getDeclinedTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Declined Transactions to ones belonging to the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      route_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Declined Transactions to those belonging to the specified route.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeclinedTransactionListSchema),
})

export const getDeclinedTransactionsDeclinedTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      declined_transaction_id: Schema.String.annotate({
        description: 'The identifier of the Declined Transaction.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeclinedTransactionSchema),
})

export const getDigitalWalletTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      card_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DigitalWalletTokenListSchema),
})

export const getDigitalWalletTokensDigitalWalletTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      digital_wallet_token_id: Schema.String.annotate({
        description: 'The identifier of the Digital Wallet Token.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DigitalWalletTokenSchema),
})

export const getDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      entity_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Documents to ones belonging to the specified Entity.',
        }),
      ),
      'category.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('form_1099_int'))),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      document_id: Schema.String.annotate({
        description: 'The identifier of the Document to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityListSchema),
})

export const postEntitiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnEntityParametersSchema),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const getEntitiesEntityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String.annotate({
        description: 'The identifier of the Entity to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const postEntitiesEntityIdSupplementalDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String.annotate({
        description: 'The identifier of the Entity to retrieve.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateASupplementalDocumentForAnEntityParametersSchema),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const getEventSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSubscriptionListSchema),
})

export const postEventSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnEventSubscriptionParametersSchema),
  response: Schema.toStandardSchemaV1(EventSubscriptionSchema),
})

export const getEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_subscription_id: Schema.String.annotate({
        description: 'The identifier of the Event Subscription.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSubscriptionSchema),
})

export const patchEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_subscription_id: Schema.String.annotate({
        description: 'The identifier of the Event Subscription.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAnEventSubscriptionParametersSchema),
  response: Schema.toStandardSchemaV1(EventSubscriptionSchema),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'category.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'account.created',
                'account.updated',
                'account_number.created',
                'account_number.updated',
                'account_statement.created',
                'account_transfer.created',
                'account_transfer.updated',
                'ach_prenotification.created',
                'ach_prenotification.updated',
                'ach_transfer.created',
                'ach_transfer.updated',
                'card.created',
                'card.updated',
                'card_dispute.created',
                'card_dispute.updated',
                'check_deposit.created',
                'check_deposit.updated',
                'check_transfer.created',
                'check_transfer.updated',
                'declined_transaction.created',
                'digital_wallet_token.created',
                'digital_wallet_token.updated',
                'document.created',
                'entity.created',
                'entity.updated',
                'external_account.created',
                'file.created',
                'group.updated',
                'group.heartbeat',
                'inbound_ach_transfer_return.created',
                'inbound_ach_transfer_return.updated',
                'inbound_wire_drawdown_request.created',
                'oauth_connection.created',
                'oauth_connection.deactivated',
                'pending_transaction.created',
                'pending_transaction.updated',
                'real_time_decision.card_authorization_requested',
                'real_time_decision.digital_wallet_token_requested',
                'real_time_decision.digital_wallet_authentication_requested',
                'real_time_payments_transfer.created',
                'real_time_payments_transfer.updated',
                'real_time_payments_request_for_payment.created',
                'real_time_payments_request_for_payment.updated',
                'transaction.created',
                'wire_drawdown_request.created',
                'wire_drawdown_request.updated',
                'wire_transfer.created',
                'wire_transfer.updated',
              ]),
            ),
          ),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
      associated_object_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter Events to those belonging to the object with the provided identifier.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_id: Schema.String.annotate({ description: 'The identifier of the Event.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getExternalAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'status.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['active', 'archived']))),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalAccountListSchema),
})

export const postExternalAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnExternalAccountParametersSchema),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const getExternalAccountsExternalAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_account_id: Schema.String.annotate({
        description: 'The identifier of the External Account.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const patchExternalAccountsExternalAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_account_id: Schema.String.annotate({
        description: 'The external account identifier.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAnExternalAccountParametersSchema),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const getFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'purpose.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'check_image_front',
                'check_image_back',
                'form_1099_int',
                'form_ss_4',
                'identity_document',
                'increase_statement',
                'other',
                'trust_formation_document',
                'digital_wallet_artwork',
                'digital_wallet_app_icon',
                'entity_supplemental_document',
              ]),
            ),
          ),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileListSchema),
})

export const postFilesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(CreateAFileParametersSchema),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_id: Schema.String.annotate({ description: 'The identifier of the File.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getGroupsCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getInboundAchTransferReturnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboundAchTransferReturnListSchema),
})

export const postInboundAchTransferReturnsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAnAchReturnParametersSchema),
  response: Schema.toStandardSchemaV1(InboundAchTransferReturnSchema),
})

export const getInboundAchTransferReturnsInboundAchTransferReturnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_ach_transfer_return_id: Schema.String.annotate({
        description: 'The identifier of the Inbound ACH Transfer Return to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboundAchTransferReturnSchema),
})

export const getInboundWireDrawdownRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboundWireDrawdownRequestListSchema),
})

export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_wire_drawdown_request_id: Schema.String.annotate({
        description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema),
})

export const getLimitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      model_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The model to retrieve limits for.' }),
      ),
      status: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'The status to retrieve limits for.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LimitListSchema),
})

export const postLimitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateALimitParametersSchema),
  response: Schema.toStandardSchemaV1(LimitSchema),
})

export const getLimitsLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit_id: Schema.String.annotate({ description: 'The identifier of the Limit to retrieve.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LimitSchema),
})

export const patchLimitsLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ limit_id: Schema.String.annotate({ description: 'The limit to update.' }) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateALimitParametersSchema),
  response: Schema.toStandardSchemaV1(LimitSchema),
})

export const getOauthConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OauthConnectionListSchema),
})

export const getOauthConnectionsOauthConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_connection_id: Schema.String.annotate({
        description: 'The identifier of the OAuth Connection.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OauthConnectionSchema),
})

export const getPendingTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter pending transactions to those belonging to the specified Account.',
        }),
      ),
      route_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter pending transactions to those belonging to the specified Route.',
        }),
      ),
      source_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter pending transactions to those caused by the specified source.',
        }),
      ),
      'status.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'complete']))),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PendingTransactionListSchema),
})

export const getPendingTransactionsPendingTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pending_transaction_id: Schema.String.annotate({
        description: 'The identifier of the Pending Transaction.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PendingTransactionSchema),
})

export const getRealTimeDecisionsRealTimeDecisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      real_time_decision_id: Schema.String.annotate({
        description: 'The identifier of the Real-Time Decision.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RealTimeDecisionSchema),
})

export const postRealTimeDecisionsRealTimeDecisionIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      real_time_decision_id: Schema.String.annotate({
        description: 'The identifier of the Real-Time Decision.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActionARealTimeDecisionParametersSchema),
  response: Schema.toStandardSchemaV1(RealTimeDecisionSchema),
})

export const getRoutingNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      routing_number: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 9, {
          expected: 'a string of 9 characters',
        }),
      ).annotate({ description: 'Filter financial institutions by routing number.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoutingNumberListSchema),
})

export const postSimulationsAccountStatementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateAnAccountStatementBeingCreatedParametersSchema),
  response: Schema.toStandardSchemaV1(AccountStatementSchema),
})

export const postSimulationsAccountTransfersAccountTransferIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Account Transfer you wish to complete.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransferSchema),
})

export const postSimulationsAchTransfersAchTransferIdReturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_transfer_id: Schema.String.annotate({
        description: 'The identifier of the ACH Transfer you wish to return.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnASandboxAchTransferParametersSchema),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const postSimulationsAchTransfersAchTransferIdSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ach_transfer_id: Schema.String.annotate({
        description: 'The identifier of the ACH Transfer you wish to submit.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AchTransferSchema),
})

export const postSimulationsCardAuthorizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateAnAuthorizationOnACardParametersSchema),
  response: Schema.toStandardSchemaV1(InboundCardAuthorizationSimulationResultSchema),
})

export const postSimulationsCardDisputesCardDisputeIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_dispute_id: Schema.String.annotate({
        description: 'The dispute you would like to action.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SimulatesAdvancingTheStateOfACardDisputeParametersSchema),
  response: Schema.toStandardSchemaV1(CardDisputeSchema),
})

export const postSimulationsCardRefundsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateARefundOnACardParametersSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const postSimulationsCardSettlementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateSettlingACardAuthorizationParametersSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const postSimulationsCheckDepositsCheckDepositIdRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_deposit_id: Schema.String.annotate({
        description: 'The identifier of the Check Deposit you wish to reject.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDepositSchema),
})

export const postSimulationsCheckDepositsCheckDepositIdReturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_deposit_id: Schema.String.annotate({
        description: 'The identifier of the Check Deposit you wish to return.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDepositSchema),
})

export const postSimulationsCheckDepositsCheckDepositIdSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_deposit_id: Schema.String.annotate({
        description: 'The identifier of the Check Deposit you wish to submit.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckDepositSchema),
})

export const postSimulationsCheckTransfersCheckTransferIdDepositHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Check Transfer you wish to mark deposited.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const postSimulationsCheckTransfersCheckTransferIdMailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Check Transfer you wish to mail.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckTransferSchema),
})

export const postSimulationsDigitalWalletTokenRequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateDigitalWalletProvisioningForACardParametersSchema),
  response: Schema.toStandardSchemaV1(InboundDigitalWalletTokenRequestSimulationResultSchema),
})

export const postSimulationsDocumentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateATaxDocumentBeingCreatedParametersSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postSimulationsInboundAchTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateAnAchTransferToYourAccountParametersSchema),
  response: Schema.toStandardSchemaV1(InboundAchTransferSimulationResultSchema),
})

export const postSimulationsInboundRealTimePaymentsTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
  response: Schema.toStandardSchemaV1(InboundRealTimePaymentsTransferSimulationResultSchema),
})

export const postSimulationsInboundWireDrawdownRequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
  response: Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema),
})

export const postSimulationsInboundWireTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulateAWireTransferToYourAccountParametersSchema),
  response: Schema.toStandardSchemaV1(InboundWireTransferSimulationResultSchema),
})

export const postSimulationsWireTransfersWireTransferIdReverseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Wire Transfer you wish to reverse.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})

export const postSimulationsWireTransfersWireTransferIdSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Wire Transfer you wish to submit.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Transactions for those belonging to the specified Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'category.in': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'account_transfer_intention',
                'ach_check_conversion_return',
                'ach_check_conversion',
                'ach_transfer_intention',
                'ach_transfer_rejection',
                'ach_transfer_return',
                'card_dispute_acceptance',
                'card_refund',
                'card_settlement',
                'check_deposit_acceptance',
                'check_deposit_return',
                'check_transfer_intention',
                'check_transfer_return',
                'check_transfer_rejection',
                'check_transfer_stop_payment_request',
                'dispute_resolution',
                'empyreal_cash_deposit',
                'inbound_ach_transfer',
                'inbound_ach_transfer_return_intention',
                'inbound_check',
                'inbound_international_ach_transfer',
                'inbound_real_time_payments_transfer_confirmation',
                'inbound_wire_drawdown_payment_reversal',
                'inbound_wire_drawdown_payment',
                'inbound_wire_reversal',
                'inbound_wire_transfer',
                'interest_payment',
                'internal_general_ledger_transaction',
                'internal_source',
                'card_route_refund',
                'card_route_settlement',
                'real_time_payments_transfer_acknowledgement',
                'sample_funds',
                'wire_drawdown_payment_intention',
                'wire_drawdown_payment_rejection',
                'wire_transfer_intention',
                'wire_transfer_rejection',
                'other',
              ]),
            ),
          ),
        ).annotate({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        }),
      ),
      route_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Transactions for those belonging to the specified route.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionListSchema),
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction_id: Schema.String.annotate({
        description: 'The identifier of the Transaction to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getWireDrawdownRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireDrawdownRequestListSchema),
})

export const postWireDrawdownRequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAWireDrawdownRequestParametersSchema),
  response: Schema.toStandardSchemaV1(WireDrawdownRequestSchema),
})

export const getWireDrawdownRequestsWireDrawdownRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_drawdown_request_id: Schema.String.annotate({
        description: 'The identifier of the Wire Drawdown Request to retrieve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireDrawdownRequestSchema),
})

export const getWireTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          }),
      ),
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Wire Transfers to those belonging to the specified Account.',
        }),
      ),
      external_account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter Wire Transfers to those made to the specified External Account.',
        }),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
      'created_at.on_or_before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferListSchema),
})

export const postWireTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAWireTransferParametersSchema),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})

export const getWireTransfersWireTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Wire Transfer.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})

export const postWireTransfersWireTransferIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_transfer_id: Schema.String.annotate({
        description: 'The identifier of the Wire Transfer to approve.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})

export const postWireTransfersWireTransferIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      wire_transfer_id: Schema.String.annotate({
        description: 'The identifier of the pending Wire Transfer to cancel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WireTransferSchema),
})
